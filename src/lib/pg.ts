import fs from 'fs';
import path from 'path';
import mysql from 'mysql2/promise';
import { Pool } from 'pg';
import { PGlite } from '@electric-sql/pglite';
import { hashPassword, verifyPassword } from './auth';
import type {
  BlogArticle,
  Coupon,
  CustomerProfile,
  CustomerSummary,
  Enquiry,
  FarmerReview,
  NotificationEventKey,
  NotificationLog,
  NotificationTemplate,
  Order,
  OrderItem,
  OrderPricing,
  Product,
  ProductPack,
  ReturnRequest,
  SavedAddress,
  StoreSettings,
} from '@/types';
import { DEFAULT_NOTIFICATION_TEMPLATES } from './notifications';

/* =========================================================================
   Triple-Mode Database Driver:
   - GoDaddy cPanel / MySQL & MariaDB: Uses `mysql2/promise` Pool when
     MYSQL_HOST + MYSQL_DATABASE + MYSQL_USER, MYSQL_URL, or DATABASE_URL=mysql:// is set
   - External PostgreSQL: Uses `pg` Pool when DATABASE_URL=postgres:// is set
   - Zero-Config Local Server: Uses embedded PostgreSQL 16 (PGlite) stored on
     disk at ./data/pgdata so local dev/IIS runs immediately!
   ========================================================================= */

interface QueryResult<T = Record<string, unknown>> {
  rows: T[];
  rowCount?: number | null;
}

export interface PgClientLike {
  query<T = Record<string, unknown>>(sql: string, params?: unknown[]): Promise<QueryResult<T>>;
  exec(sql: string): Promise<void>;
  nextSeq(table: 'order_seq' | 'invoice_seq'): Promise<number>;
  close?: () => Promise<void>;
  mode: 'mysql-server' | 'postgresql-server' | 'pglite-embedded-postgres';
}

declare global {
  // eslint-disable-next-line no-var
  var __GNX_PG_PROMISE__: Promise<PgClientLike> | undefined;
}

const ROOT = process.cwd();
const SCHEMA_SQL_PATH = path.join(ROOT, 'db', 'schema.sql');
const SCHEMA_MYSQL_PATH = path.join(ROOT, 'db', 'schema-mysql.sql');
const SEED_JSON_PATH = path.join(ROOT, 'db', 'seed-data.json');
const PGDATA_DIR = path.join(ROOT, 'data', 'pgdata');

function parseJson<T>(val: unknown, fallback: T): T {
  if (val == null) return fallback;
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!trimmed) return fallback;
    try {
      return JSON.parse(trimmed) as T;
    } catch {
      return fallback;
    }
  }
  return val as T;
}

export function translatePgToMySql(sql: string, params?: unknown[]): { sql: string; params: unknown[] } {
  let out = sql
    .replace(/::jsonb\b/gi, '')
    .replace(/::timestamptz\b/gi, '')
    .replace(/::text\b/gi, '');

  // INSERT INTO ... ON CONFLICT (...) DO NOTHING -> INSERT IGNORE INTO ...
  if (/ON\s+CONFLICT\s*\([^)]*\)\s*DO\s+NOTHING/i.test(out)) {
    out = out
      .replace(/\bINSERT\s+INTO\b/i, 'INSERT IGNORE INTO')
      .replace(/\s+ON\s+CONFLICT\s*\([^)]*\)\s*DO\s+NOTHING/gi, '');
  }

  // ON CONFLICT (...) DO UPDATE SET ... EXCLUDED.col -> ON DUPLICATE KEY UPDATE ... VALUES(col)
  if (/ON\s+CONFLICT\s*\([^)]*\)\s*DO\s+UPDATE\s+SET/i.test(out)) {
    out = out
      .replace(/\bON\s+CONFLICT\s*\([^)]*\)\s*DO\s+UPDATE\s+SET\b/gi, 'ON DUPLICATE KEY UPDATE')
      .replace(/\bEXCLUDED\.([a-zA-Z_][a-zA-Z0-9_]*)/g, 'VALUES($1)');
  }

  const orderedParams: unknown[] = [];
  if (params && params.length > 0) {
    out = out.replace(/\$(\d+)/g, (_, idxStr: string) => {
      const idx = Number(idxStr) - 1;
      const v = params[idx];
      if (typeof v === 'boolean') {
        orderedParams.push(v ? 1 : 0);
      } else {
        orderedParams.push(v === undefined ? null : v);
      }
      return '?';
    });
  }

  return { sql: out, params: orderedParams };
}

export function getMySqlConfigFromEnv(): mysql.PoolOptions | null {
  const mysqlUrl = (process.env.MYSQL_URL || '').trim();
  const dbUrl = (process.env.DATABASE_URL || '').trim();
  const urlStr = mysqlUrl || (/^mysql2?:\/\//i.test(dbUrl) ? dbUrl : '');

  if (urlStr) {
    const parsed = new URL(urlStr.replace(/^mysql2:\/\//i, 'mysql://'));
    return {
      host: parsed.hostname || 'localhost',
      port: Number(parsed.port || 3306),
      user: decodeURIComponent(parsed.username || ''),
      password: decodeURIComponent(parsed.password || ''),
      database: parsed.pathname.replace(/^\/+/, ''),
      charset: 'utf8mb4',
      waitForConnections: true,
      connectionLimit: 10,
      multipleStatements: true,
      ssl: process.env.MYSQL_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
    };
  }

  const host = (process.env.MYSQL_HOST || '').trim();
  const database = (process.env.MYSQL_DATABASE || '').trim();
  const user = (process.env.MYSQL_USER || '').trim();
  if (host && database && user) {
    return {
      host,
      port: Number(process.env.MYSQL_PORT || 3306),
      user,
      password: process.env.MYSQL_PASSWORD || '',
      database,
      charset: 'utf8mb4',
      waitForConnections: true,
      connectionLimit: 10,
      multipleStatements: true,
      ssl: process.env.MYSQL_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
    };
  }

  return null;
}

const CAT_TAX: Record<string, { hsn: string; gst: number }> = {
  'bio-stimulant':  { hsn: '31010099', gst: 5 },
  'mycorrhiza':     { hsn: '31010099', gst: 5 },
  'water-soluble':  { hsn: '31052000', gst: 5 },
  'bio-fertilizer': { hsn: '31010099', gst: 5 },
  'kit':            { hsn: '31010099', gst: 5 },
  'sulphate':       { hsn: '28332100', gst: 12 },
  'organic':        { hsn: '31010010', gst: 5 },
};

export function parseWeightKg(sizeStr: string): number {
  const s = String(sizeStr || '').toLowerCase();
  const m = s.match(/([\d.]+)\s*(kg|g|ml|l|kit)/);
  if (!m) return 1.0;
  const val = parseFloat(m[1]);
  const unit = m[2];
  if (unit === 'kg') return val;
  if (unit === 'g') return Math.max(0.15, +(val / 1000).toFixed(3));
  if (unit === 'l') return +(val * 1.15).toFixed(2);
  if (unit === 'ml') return Math.max(0.35, +((val / 1000) * 1.15).toFixed(2));
  if (unit === 'kit') return 2.8;
  return 1.0;
}

function defaultAcreDose(id: string, cat: string) {
  const map: Record<string, { qtyPerAcre: number; unit: string; label: string }> = {
    novel:         { qtyPerAcre: 250, unit: 'ml',  label: '250 ml / acre (foliar spray)' },
    mycognx:       { qtyPerAcre: 4,   unit: 'kg',  label: '4 kg / acre (soil with FYM/compost)' },
    gold:          { qtyPerAcre: 100, unit: 'g',   label: '100 g / acre (drip fertigation)' },
    ws_191919:     { qtyPerAcre: 3,   unit: 'kg',  label: '3 kg / acre (drip) or 5 g/L foliar' },
    ws_134013:     { qtyPerAcre: 3,   unit: 'kg',  label: '3 kg / acre (early rooting stage)' },
    ws_126100:     { qtyPerAcre: 3,   unit: 'kg',  label: '3 kg / acre (phosphorus push)' },
    ws_005234:     { qtyPerAcre: 3,   unit: 'kg',  label: '3 kg / acre (flowering & fruit set)' },
    ws_130045:     { qtyPerAcre: 3,   unit: 'kg',  label: '3 kg / acre (fruit filling & shine)' },
    ws_000050:     { qtyPerAcre: 3,   unit: 'kg',  label: '3 kg / acre (maturity & sweetness)' },
    ws_calnit:     { qtyPerAcre: 5,   unit: 'kg',  label: '5 kg / acre (drip) or 25 kg soil' },
    mic_boron:     { qtyPerAcre: 0.5, unit: 'kg',  label: '250–500 g / acre (1–2 g/L foliar)' },
    mic_mag:       { qtyPerAcre: 10,  unit: 'kg',  label: '10 kg / acre (soil) or 10 g/L foliar' },
    bio_sanjivani: { qtyPerAcre: 10,  unit: 'kg',  label: '10 kg / acre (broadcast with compost)' },
    bf_carrier_consortia: { qtyPerAcre: 1, unit: 'L', label: '1–2 L / acre (soil with organic matter)' },
  };
  if (map[id]) return map[id];
  if (cat === 'bio-fertilizer') return { qtyPerAcre: 1, unit: 'L', label: '1 L / acre (drip or soil drench)' };
  if (cat === 'kit') return { qtyPerAcre: 1, unit: 'kit', label: '1 complete kit / acre (200 L drip/drench)' };
  if (cat === 'organic') return { qtyPerAcre: 50, unit: 'kg', label: '50–100 kg / acre (basal soil application)' };
  return { qtyPerAcre: 1, unit: 'kg', label: 'As per crop stage recommendation' };
}

export const DEFAULT_SETTINGS: StoreSettings = {
  storeName: 'GNX Biochem',
  legalName: 'GNX Agro Biochem Pvt. Ltd.',
  gstin: '27AAJCG0045R1Z7',
  fcoLicence: 'LCFWD2022100814',
  helplinePhone: '919076417777',
  supportEmail: 'info@gnxbiochem.com',
  freeShippingAbove: 1499,
  codEnabled: true,
  codMaxOrder: 10000,
  codFee: 40,
  lowStockThreshold: 15,
  dispatchOrigin: 'Taloja MIDC, Navi Mumbai, Maharashtra',
  invoiceSeries: 'GNX-ECM/26-27/',
  erpAutoSync: true,
  erpEndpointUrl: process.env.GNX_ERP_ENDPOINT_URL || '',
  erpApiKey: process.env.GNX_ERP_API_KEY || 'GNX-ONE-ERP-KEY-2026',
};

async function createAndInitClient(): Promise<PgClientLike> {
  let client: PgClientLike;
  const mysqlCfg = getMySqlConfigFromEnv();
  const dbUrl = (process.env.DATABASE_URL || '').trim();

  if (mysqlCfg) {
    const pool = mysql.createPool(mysqlCfg);
    client = {
      mode: 'mysql-server',
      async query<T = Record<string, unknown>>(sql: string, params?: unknown[]) {
        const translated = translatePgToMySql(sql, params);
        const [result] = await pool.query(translated.sql, translated.params);
        if (Array.isArray(result)) {
          return { rows: result as T[], rowCount: result.length };
        }
        const header = result as mysql.ResultSetHeader;
        return { rows: [] as T[], rowCount: header?.affectedRows ?? 0 };
      },
      async exec(sql: string) {
        await pool.query(sql);
      },
      async nextSeq(table: 'order_seq' | 'invoice_seq') {
        const conn = await pool.getConnection();
        try {
          await conn.query(`UPDATE ${table} SET last_seq = LAST_INSERT_ID(last_seq + 1) WHERE id = 1`);
          const [rows] = await conn.query('SELECT LAST_INSERT_ID() AS last_seq');
          const arr = rows as { last_seq: number }[];
          return Number(arr[0]?.last_seq || (table === 'order_seq' ? 1001 : 1));
        } finally {
          conn.release();
        }
      },
      async close() {
        await pool.end();
      },
    };

    const schemaSql = fs.readFileSync(SCHEMA_MYSQL_PATH, 'utf8');
    await client.exec(schemaSql);
    await client.query(`INSERT IGNORE INTO invoice_seq (id, last_seq) VALUES (1, 0)`);
  } else if (dbUrl) {
    const pool = new Pool({ connectionString: dbUrl });
    client = {
      mode: 'postgresql-server',
      async query<T = Record<string, unknown>>(sql: string, params?: unknown[]) {
        const res = await pool.query(sql, params);
        return { rows: res.rows as T[], rowCount: res.rowCount };
      },
      async exec(sql: string) {
        await pool.query(sql);
      },
      async nextSeq(table: 'order_seq' | 'invoice_seq') {
        const { rows } = await pool.query<{ last_seq: number }>(
          `UPDATE ${table} SET last_seq = last_seq + 1 WHERE id = 1 RETURNING last_seq`
        );
        return Number(rows[0]?.last_seq || (table === 'order_seq' ? 1001 : 1));
      },
      async close() {
        await pool.end();
      },
    };
  } else {
    fs.mkdirSync(PGDATA_DIR, { recursive: true });
    const pglite = new PGlite(PGDATA_DIR);
    await pglite.waitReady;
    client = {
      mode: 'pglite-embedded-postgres',
      async query<T = Record<string, unknown>>(sql: string, params?: unknown[]) {
        const res = await pglite.query<T>(sql, params);
        return { rows: res.rows, rowCount: res.affectedRows ?? res.rows.length };
      },
      async exec(sql: string) {
        await pglite.exec(sql);
      },
      async nextSeq(table: 'order_seq' | 'invoice_seq') {
        const res = await pglite.query<{ last_seq: number }>(
          `UPDATE ${table} SET last_seq = last_seq + 1 WHERE id = 1 RETURNING last_seq`
        );
        return Number(res.rows[0]?.last_seq || (table === 'order_seq' ? 1001 : 1));
      },
    };
  }

  if (client.mode !== 'mysql-server') {
    // Apply PostgreSQL DDL schema
    const schemaSql = fs.readFileSync(SCHEMA_SQL_PATH, 'utf8');
    await client.exec(schemaSql);

    // Idempotent schema migrations for existing PostgreSQL databases
    await client.exec(`
      ALTER TABLE orders ADD COLUMN IF NOT EXISTS erp_sync_status TEXT NOT NULL DEFAULT 'Ready for ERP';
      ALTER TABLE orders ADD COLUMN IF NOT EXISTS erp_voucher_no TEXT NOT NULL DEFAULT '';
      ALTER TABLE orders ADD COLUMN IF NOT EXISTS erp_synced_at TIMESTAMPTZ;
      ALTER TABLE orders ADD COLUMN IF NOT EXISTS erp_error TEXT NOT NULL DEFAULT '';
      INSERT INTO invoice_seq (id, last_seq) VALUES (1, 0) ON CONFLICT (id) DO NOTHING;
    `);
  }

  // Ensure default Email / WhatsApp / SMS templates exist
  for (const tpl of DEFAULT_NOTIFICATION_TEMPLATES) {
    await client.query(
      `INSERT INTO notification_templates (event_key, label, enabled, email_subject, email_body, whatsapp_text, sms_text, dlt_template_id)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (event_key) DO NOTHING`,
      [tpl.eventKey, tpl.label, tpl.enabled, tpl.emailSubject, tpl.emailBody, tpl.whatsappText, tpl.smsText, tpl.dltTemplateId]
    );
  }

  // Auto-seed if products table is empty
  const { rows: cntRows } = await client.query<{ cnt: string | number }>('SELECT COUNT(*)::text AS cnt FROM products');
  if (Number(cntRows[0]?.cnt || 0) === 0) {
    await seedDatabase(client);
  }

  // Idempotent catalog data repairs (syncs existing MySQL / PostgreSQL / PGlite databases on deploy)
  try {
    await client.query(
      `UPDATE products
       SET img = $1, dose = $2::jsonb, acre_dose = $3::jsonb
       WHERE id = 'bf_carrier_consortia'`,
      [
        'bf_carrier_consortia.jpg',
        JSON.stringify([['All crops', '1–2 L / acre', 'Soil application with organic matter']]),
        JSON.stringify({ qtyPerAcre: 1, unit: 'L', label: '1–2 L / acre (soil with organic matter)' }),
      ]
    );
    await client.query(
      `UPDATE product_packs SET size = '500 ml' WHERE product_id = 'bf_carrier_consortia' AND size = '500 g'`
    );
    await client.query(
      `UPDATE product_packs SET size = '1 L' WHERE product_id = 'bf_carrier_consortia' AND size = '1 kg'`
    );
    await client.query(
      `UPDATE products SET img = 'kit_fruit_booster.jpg' WHERE id = 'kit_fruit_booster' AND img = 'kit_tom_rep.jpg'`
    );
    await client.query(
      `UPDATE products SET img = 'bio_sanjivani.jpg' WHERE id = 'bio_sanjivani' AND img = 'org_manure.jpg'`
    );
    await client.query(
      `UPDATE product_packs SET price = 750 WHERE product_id = 'novel' AND size = '500 ml' AND price = 751`
    );

    // One-time December 19, 2026 Official Online Price List & Catalog Sync Migration
    // Stored safely inside store_settings (id = 1) JSON data so CHECK (id = 1) is respected!
    const { rows: curSetRows } = await client.query<{ data: Record<string, unknown> | string }>(
      `SELECT data FROM store_settings WHERE id = 1`
    );
    const curSetObj = parseJson<Record<string, unknown>>(curSetRows[0]?.data, {});
    const appliedMigs = (curSetObj.appliedMigrations && typeof curSetObj.appliedMigrations === 'object')
      ? (curSetObj.appliedMigrations as Record<string, string>)
      : {};

    if (!appliedMigs['price_list_2026_12_19_v2']) {
      // 1. Clean UTF-8 subscript formulas on sulphate names & fix dedicated product images
      await client.query(`UPDATE products SET name = 'Magnesium Sulphate (MgSO₄)' WHERE id = 'mic_mag'`);
      await client.query(`UPDATE products SET name = 'Ferrous Sulphate (FeSO₄)' WHERE id = 'mic_fer'`);
      await client.query(`UPDATE products SET name = 'Copper Sulphate (CuSO₄)' WHERE id = 'mic_cu'`);
      await client.query(`UPDATE products SET img = 'bio_sanjivani.jpg' WHERE id = 'bio_sanjivani'`);
      await client.query(`UPDATE products SET img = 'ws_ureaphos.jpg' WHERE id = 'ws_174400'`);

      // 2. Ensure Vermi Compost (org_vermi) exists with its studio bag image
      await client.query(
        `INSERT INTO products (
          id, name, cat, img, crops, season, badge, rating, base_reviews, enquire,
          description, dose, bullets, hsn, gst_rate, acre_dose, form_key, name_i18n, desc_i18n, active, sort_order
        ) VALUES (
          'org_vermi', 'GNX Vermi Compost', 'organic', 'org_vermi.jpg',
          '["All crops","Vegetables","Fruits","Sugarcane","Turmeric"]'::jsonb,
          '["Kharif","Rabi","Summer"]'::jsonb, '100% Organic', 4.8, 34, FALSE,
          '100% pure earthworm-processed organic manure rich in humic acid, beneficial soil microbes, and slow-release plant nutrients that boost soil porosity and water retention.',
          '[["All crops","50–100 kg / acre or 1–2 kg / plant","Mix into topsoil near root zone"]]'::jsonb,
          '["100% pure earthworm-digested organic compost","Improves soil aeration, humus & moisture holding","Zero chemical residue — safe for kitchen gardens & farms"]'::jsonb,
          '31010010', 5, '{"qtyPerAcre":50,"unit":"kg","label":"50–100 kg / acre (basal soil application)"}'::jsonb,
          'powder', '[]'::jsonb, '{}'::jsonb, TRUE, 49
        ) ON CONFLICT (id) DO UPDATE SET img = 'org_vermi.jpg', enquire = FALSE, active = TRUE`
      );

      // 3. Full Excel-verified pack matrix (Product ID -> ordered packs [size, mrp, sellingPrice])
      const excelPackCatalog: Record<string, [string, number, number][]> = {
        // Bio-Stimulant Novel
        novel: [['250 ml', 450, 300], ['500 ml', 650, 600], ['1 L', 1200, 1000]],
        // 11 Liquid Bio Fertilizers (250 ml / 500 ml / 1 L)
        bf_azospirillum: [['250 ml', 450, 300], ['500 ml', 650, 550], ['1 L', 850, 750]],
        bf_rhizobium: [['250 ml', 450, 300], ['500 ml', 650, 550], ['1 L', 850, 750]],
        bf_azotobacter: [['250 ml', 450, 300], ['500 ml', 650, 550], ['1 L', 850, 750]],
        bf_acetobacter: [['250 ml', 450, 300], ['500 ml', 650, 550], ['1 L', 850, 750]],
        bf_psb: [['250 ml', 450, 300], ['500 ml', 650, 550], ['1 L', 850, 750]],
        bf_consortia: [['250 ml', 450, 300], ['500 ml', 650, 550], ['1 L', 850, 750]],
        bf_carrier_consortia: [['250 ml', 450, 300], ['500 ml', 650, 550], ['1 L', 850, 750]],
        bf_ferm_liquid: [['250 ml', 450, 300], ['500 ml', 650, 550], ['1 L', 850, 750]],
        bf_psfb: [['250 ml', 450, 300], ['500 ml', 650, 550], ['1 L', 850, 750]],
        bf_kmb: [['250 ml', 450, 300], ['500 ml', 650, 550], ['1 L', 850, 750]],
        bf_zsb: [['250 ml', 450, 300], ['500 ml', 650, 550], ['1 L', 850, 750]],
        // Mycorrhizal Biofertilizers
        mycognx: [['1 kg', 550, 450], ['4 kg', 2200, 1800]],
        gold: [['100 g', 500, 400], ['200 g', 1000, 800]],
        // 8 Crop Bio Fertilizer Kits
        kit_turm_veg: [['1 kit', 1600, 1500]],
        kit_turm_rep: [['1 kit', 1500, 1400]],
        kit_cane_veg: [['1 kit', 1600, 1500]],
        kit_cane_rep: [['1 kit', 1500, 1400]],
        kit_tom_rep: [['1 kit', 1600, 1500]],
        kit_tom_veg: [['1 kit', 1500, 1400]],
        kit_veg_rep: [['1 kit', 1600, 1500]],
        kit_veg_veg: [['1 kit', 1500, 1400]],
        // 9 Organic Fertilizers (1 kg & 5 kg online retail packs)
        org_xceltrio: [['1 kg', 400, 280], ['5 kg', 700, 400]],
        org_city: [['1 kg', 400, 280], ['5 kg', 700, 400]],
        org_ferm: [['1 kg', 400, 280], ['5 kg', 700, 400]],
        org_manure: [['1 kg', 400, 280], ['5 kg', 700, 400]],
        org_maize: [['1 kg', 400, 280], ['5 kg', 700, 400]],
        org_cane: [['1 kg', 400, 280], ['5 kg', 700, 400]],
        org_prom: [['1 kg', 350, 260], ['5 kg', 1500, 600]],
        org_pdm: [['1 kg', 350, 260], ['5 kg', 1500, 600]],
        org_vermi: [['1 kg', 350, 250], ['5 kg', 800, 500]],
        // 10 Water Soluble Fertilizers & Magnesium Sulphate (1 kg & 25 kg)
        ws_zincchel: [['1 kg', 650, 550], ['25 kg', 16250, 13750]],
        ws_191919: [['1 kg', 600, 500], ['25 kg', 8750, 7500]],
        ws_126100: [['1 kg', 850, 500], ['25 kg', 8750, 7500]],
        ws_005234: [['1 kg', 660, 500], ['25 kg', 11250, 10000]],
        ws_130045: [['1 kg', 600, 500], ['25 kg', 8750, 7500]],
        ws_134013: [['1 kg', 700, 400], ['25 kg', 8750, 7500]],
        ws_000050: [['1 kg', 750, 650], ['25 kg', 10000, 8500]],
        ws_calnit: [['1 kg', 400, 300], ['25 kg', 8750, 6000]],
        ws_174400: [['1 kg', 600, 350], ['25 kg', 8750, 6500]],
        mic_mag: [['1 kg', 400, 250], ['25 kg', 8750, 6500]],
      };

      for (const [pid, packs] of Object.entries(excelPackCatalog)) {
        const { rows: existingPacks } = await client.query<{ sku: string; size: string; stock: number }>(
          `SELECT sku, size, stock FROM product_packs WHERE product_id = $1`,
          [pid]
        );
        const bySize = new Map(existingPacks.map(r => [r.size.toLowerCase().trim(), r]));
        const keepSizes = new Set(packs.map(([sz]) => sz.toLowerCase().trim()));

        // Remove obsolete 50 kg ₹0 enquire placeholders on organic retail products
        for (const ep of existingPacks) {
          if (!keepSizes.has(ep.size.toLowerCase().trim()) && pid.startsWith('org_')) {
            await client.query(`DELETE FROM product_packs WHERE sku = $1`, [ep.sku]);
          }
        }

        for (let idx = 0; idx < packs.length; idx++) {
          const [sz, mrp, sellPrice] = packs[idx];
          const found = bySize.get(sz.toLowerCase().trim());
          if (found) {
            const nextStock = Number(found.stock) > 0 ? Number(found.stock) : 120;
            await client.query(
              `UPDATE product_packs SET price = $1, mrp = $2, stock = $3, sort_order = $4 WHERE sku = $5`,
              [sellPrice, mrp, nextStock, idx, found.sku]
            );
          } else {
            const cleanCode = sz.toUpperCase().replace(/[^A-Z0-9]+/g, '');
            const sku = `GNX-${pid.toUpperCase()}-${cleanCode}`;
            await client.query(
              `INSERT INTO product_packs (sku, product_id, size, price, mrp, weight_kg, stock, sort_order)
               VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
               ON CONFLICT (sku) DO UPDATE SET price = EXCLUDED.price, mrp = EXCLUDED.mrp, sort_order = EXCLUDED.sort_order`,
              [sku, pid, sz, sellPrice, mrp, parseWeightKg(sz), 120, idx]
            );
          }
        }
        // Mark product as directly buyable online
        await client.query(`UPDATE products SET enquire = FALSE WHERE id = $1`, [pid]);
      }

      // 4. Clean up all legacy duplicate products created when adding pack varieties
      // Always preserve the 49 canonical product IDs first!
      const canonicalIds = new Set([
        'novel', 'mycognx', 'gold',
        'ws_191919', 'ws_134013', 'ws_126100', 'ws_005234', 'ws_130045', 'ws_174400', 'ws_000050', 'ws_calnit', 'ws_zincchel',
        'bf_rhizobium', 'bf_azospirillum', 'bf_azotobacter', 'bf_acetobacter', 'bf_psb', 'bf_psfb', 'bf_kmb', 'bf_zsb',
        'bf_consortia', 'bf_ferm_liquid', 'bf_carrier_consortia', 'bio_sanjivani',
        'kit_tom_veg', 'kit_turm_veg', 'kit_veg_veg', 'kit_cane_veg', 'kit_tom_rep', 'kit_turm_rep', 'kit_veg_rep', 'kit_cane_rep', 'kit_fruit_booster',
        'mic_mag', 'mic_fer', 'mic_znmono', 'mic_cu', 'mic_znhepta', 'mic_boron', 'mic_silicon',
        'org_manure', 'org_xceltrio', 'org_city', 'org_prom', 'org_pdm', 'org_ferm', 'org_maize', 'org_cane', 'org_vermi',
      ]);
      const knownDuplicatePrefixes = [
        'urea_phosphate_17_44_00', 'zinc_12_edta_chelated', 'gnx_novel',
        'zinc_solubilizing_bacteria_zsb', 'potassium_mobilizing_biofertilizer_kmb',
        'phosphate_solubilising_fungal_bacteria', 'liquid_fermented_organic_manure',
        'carrier_based_consortia', 'liquid_consortia', 'phosphate_solubilizing_bacteria_psb',
        'acetobacter', 'azotobacter', 'liquid_azospirillum', 'rhizobium',
        'potash_derived_from_molasses_pdm', 'phosphate_rich_organic_manure_prom',
        'sugarcane_special_organic_manure', 'maize_special_organic_manure',
        'gnx_amrut_organic_manure', 'fermented_organic_manure', 'bhumi_poshan_city_compost',
        'gnx_xcel_trio_bio_enriched_organci_manure', 'xcel_trio_bio_enriched_organic_manure',
      ];
      const { rows: allProdRows } = await client.query<{ id: string; name: string; sort_order: number }>(
        `SELECT id, name, sort_order FROM products`
      );
      allProdRows.sort((a, b) => {
        const aCan = canonicalIds.has(a.id) ? 0 : 1;
        const bCan = canonicalIds.has(b.id) ? 0 : 1;
        if (aCan !== bCan) return aCan - bCan;
        return Number(a.sort_order || 0) - Number(b.sort_order || 0);
      });
      const seenNorm = new Set<string>();
      for (const pr of allProdRows) {
        const norm = String(pr.name || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
        const isKnownDup = !canonicalIds.has(pr.id) && knownDuplicatePrefixes.some(pref => pr.id === pref || pr.id.startsWith(pref + '_'));
        if (isKnownDup || (norm && seenNorm.has(norm) && !canonicalIds.has(pr.id))) {
          await client.query(`DELETE FROM product_packs WHERE product_id = $1`, [pr.id]);
          await client.query(`DELETE FROM products WHERE id = $1`, [pr.id]);
        } else if (norm) {
          seenNorm.add(norm);
        }
      }

      const nextSetObj = {
        ...curSetObj,
        appliedMigrations: {
          ...appliedMigs,
          price_list_2026_12_19: appliedMigs['price_list_2026_12_19'] || new Date().toISOString(),
          price_list_2026_12_19_v2: new Date().toISOString(),
        },
      };
      await client.query(
        `INSERT INTO store_settings (id, data) VALUES (1, $1::jsonb)
         ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data`,
        [JSON.stringify(nextSetObj)]
      );
    }

    // Replace legacy phone number (+91 84228 44244 / 8422844244) in existing blogs & notification templates
    const { rows: blogRows } = await client.query<{
      slug: string;
      body_en: string;
      faq_en: unknown;
      translations: unknown;
    }>(`SELECT slug, body_en, faq_en, translations FROM blogs`);
    for (const b of blogRows) {
      const bodyStr = String(b.body_en || '');
      const faqStr = typeof b.faq_en === 'string' ? b.faq_en : JSON.stringify(b.faq_en ?? []);
      const trStr = typeof b.translations === 'string' ? b.translations : JSON.stringify(b.translations ?? {});
      if (bodyStr.includes('84228') || faqStr.includes('84228') || trStr.includes('84228')) {
        const nextBody = bodyStr.replaceAll('+91 84228 44244', '+91 90764 17777').replaceAll('8422844244', '9076417777');
        const nextFaq = faqStr.replaceAll('+91 84228 44244', '+91 90764 17777').replaceAll('8422844244', '9076417777');
        const nextTr = trStr.replaceAll('+91 84228 44244', '+91 90764 17777').replaceAll('8422844244', '9076417777');
        await client.query(
          `UPDATE blogs SET body_en = $1, faq_en = $2::jsonb, translations = $3::jsonb WHERE slug = $4`,
          [nextBody, nextFaq, nextTr, b.slug]
        );
      }
    }

    const { rows: tplRows } = await client.query<{
      event_key: string;
      email_body: string;
      whatsapp_text: string;
      sms_text: string;
    }>(`SELECT event_key, email_body, whatsapp_text, sms_text FROM notification_templates`);
    for (const t of tplRows) {
      const e = String(t.email_body || '');
      const w = String(t.whatsapp_text || '');
      const s = String(t.sms_text || '');
      if (e.includes('84228') || w.includes('84228') || s.includes('84228')) {
        await client.query(
          `UPDATE notification_templates SET email_body = $1, whatsapp_text = $2, sms_text = $3 WHERE event_key = $4`,
          [
            e.replaceAll('+91 84228 44244', '+91 90764 17777').replaceAll('8422844244', '9076417777'),
            w.replaceAll('+91 84228 44244', '+91 90764 17777').replaceAll('8422844244', '9076417777'),
            s.replaceAll('+91 84228 44244', '+91 90764 17777').replaceAll('8422844244', '9076417777'),
            t.event_key,
          ]
        );
      }
    }
  } catch (repairErr) {
    console.warn('[GNX DB] Non-fatal catalog repair notice:', repairErr);
  }

  return client;
}

export async function resetDbConnection(): Promise<void> {
  if (global.__GNX_PG_PROMISE__) {
    try {
      const existing = await global.__GNX_PG_PROMISE__;
      if (existing.close) await existing.close();
    } catch {
      /* ignore close errors */
    }
    global.__GNX_PG_PROMISE__ = undefined;
  }
}

export async function dbUpsertAdminUser(username: string, password: string): Promise<void> {
  const pg = await getPg();
  await pg.query(
    `INSERT INTO admin_users (username, password_hash) VALUES ($1, $2)
     ON CONFLICT (username) DO UPDATE SET password_hash = EXCLUDED.password_hash`,
    [username, hashPassword(password)]
  );
}

export async function getPg(): Promise<PgClientLike> {
  if (!global.__GNX_PG_PROMISE__) {
    global.__GNX_PG_PROMISE__ = createAndInitClient();
  }
  return global.__GNX_PG_PROMISE__;
}

export async function seedDatabase(client: PgClientLike): Promise<void> {
  const raw = JSON.parse(fs.readFileSync(SEED_JSON_PATH, 'utf8'));

  // 1. Seed Settings, Order Seq, Admin User
  await client.query(
    `INSERT INTO store_settings (id, data) VALUES (1, $1::jsonb) ON CONFLICT (id) DO NOTHING`,
    [JSON.stringify(DEFAULT_SETTINGS)]
  );
  await client.query(
    `INSERT INTO order_seq (id, last_seq) VALUES (1, 1000) ON CONFLICT (id) DO NOTHING`
  );
  const adminUser = process.env.GNX_ADMIN_USER || 'admin';
  const adminPass = process.env.GNX_ADMIN_PASS || 'GNX@2026';
  await client.query(
    `INSERT INTO admin_users (username, password_hash) VALUES ($1, $2) ON CONFLICT (username) DO NOTHING`,
    [adminUser, hashPassword(adminPass)]
  );

  // 2. Seed Coupons
  const seedCoupons = [
    ['KISAN10', 'percent', 10, 500, 500, true, 0, '10% off for Indian Farmers (up to Rs. 500)'],
    ['GNX100', 'flat', 100, 999, 100, true, 0, 'Flat Rs. 100 off on orders above Rs. 999'],
    ['FREESHIP', 'freeship', 0, 499, 300, true, 0, 'Free delivery on orders above Rs. 499'],
  ];
  for (const c of seedCoupons) {
    await client.query(
      `INSERT INTO coupons (code, type, value, min_order, max_discount, active, uses, description)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (code) DO NOTHING`,
      c
    );
  }

  // 3. Seed 48 Products & 75 Packs
  const nameTl = raw.nameTl || {};
  const descTl = raw.descTl || {};
  const formById = raw.formById || {};

  for (let i = 0; i < (raw.products || []).length; i++) {
    const p = raw.products[i];
    const tax = CAT_TAX[p.cat] || { hsn: '31010099', gst: 5 };
    await client.query(
      `INSERT INTO products (
        id, name, cat, img, crops, season, badge, rating, base_reviews, enquire,
        description, dose, bullets, hsn, gst_rate, acre_dose, form_key, name_i18n, desc_i18n, active, sort_order
      ) VALUES (
        $1,$2,$3,$4,$5::jsonb,$6::jsonb,$7,$8,$9,$10,
        $11,$12::jsonb,$13::jsonb,$14,$15,$16::jsonb,$17,$18::jsonb,$19::jsonb,TRUE,$20
      ) ON CONFLICT (id) DO NOTHING`,
      [
        p.id, p.name, p.cat, p.img,
        JSON.stringify(p.crops || []), JSON.stringify(p.season || []),
        p.badge || '', Number(p.rating || 4.6), Number(p.reviews || 0), !!p.enquire,
        p.desc || '', JSON.stringify(p.dose || []), JSON.stringify(p.bullets || []),
        tax.hsn, tax.gst, JSON.stringify(defaultAcreDose(p.id, p.cat)),
        formById[p.id] || 'powder',
        JSON.stringify(nameTl[p.id] || []),
        JSON.stringify(descTl[p.id] || {}),
        i + 1,
      ]
    );

    const packs = p.packs || [];
    for (let pi = 0; pi < packs.length; pi++) {
      const pk = packs[pi];
      const price = Number(pk.price || 0);
      const mrp = pk.mrp ? Number(pk.mrp) : (price > 0 ? Math.round((price * 1.12) / 10) * 10 : null);
      const sku = `GNX-${String(p.id).toUpperCase()}-${pi + 1}`;
      await client.query(
        `INSERT INTO product_packs (sku, product_id, size, price, mrp, weight_kg, stock, sort_order)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (sku) DO NOTHING`,
        [sku, p.id, pk.size, price, mrp, parseWeightKg(pk.size), price > 0 ? 120 : 0, pi]
      );
    }
  }

  // 4. Seed Verified Farmer Reviews
  const seedRevs = [
    ['rev-1', 'novel', 'Ramesh Patil', 'Nashik, Maharashtra', 'Grapes', 5, 'Used GNX Novel at flowering stage on 4 acres of grapes. Flower drop reduced visibly in 10 days and bunch setting is much more uniform.', '2026-10-18'],
    ['rev-2', 'novel', 'Maheshbhai Patel', 'Navsari, Gujarat', 'Banana', 5, 'Genuine patented NAU formula. Finger length and green shine in banana improved a lot compared to local tonics.', '2026-11-02'],
    ['rev-3', 'mycognx', 'Suresh Deshmukh', 'Kolhapur, Maharashtra', 'Sugarcane', 5, 'Mixed 4 kg per acre with FYM at planting. White root growth is double compared to my neighbour plot.', '2026-09-25'],
    ['rev-4', 'kit_fruit_booster', 'Prakash Jadhav', 'Solapur, Maharashtra', 'Pomegranate', 5, 'Very convenient 1-acre kit. No confusion about mixing 5 different bottles. Pomegranate size and red colour improved.', '2026-10-29'],
    ['rev-5', 'ws_191919', 'Vijay Verma', 'Indore, Madhya Pradesh', 'Tomato', 5, '100% water soluble, zero clogging in drip venturi. Fast greening after transplanting.', '2026-11-10'],
  ];
  for (const r of seedRevs) {
    await client.query(
      `INSERT INTO reviews (id, product_id, name, location, crop, rating, text, review_date, verified, approved, reply)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,TRUE,TRUE,'') ON CONFLICT (id) DO NOTHING`,
      r
    );
  }

  // 5. Seed 21 Multilingual Agricultural Insights Articles
  for (let bi = 0; bi < (raw.blogs || []).length; bi++) {
    const b = raw.blogs[bi];
    await client.query(
      `INSERT INTO blogs (slug, topic, title, title_i18n, excerpt, excerpt_i18n, img, published_date, read_min, body_en, faq_en, translations, sort_order)
       VALUES ($1,$2,$3,$4::jsonb,$5,$6::jsonb,$7,$8,$9,$10,$11::jsonb,$12::jsonb,$13) ON CONFLICT (slug) DO NOTHING`,
      [
        b.slug, b.topic, b.title, JSON.stringify(b.titleI18n || []),
        b.excerpt || '', JSON.stringify(b.excerptI18n || []),
        b.img || 'bg_field.jpg', b.date || '2026-06-01', Number(b.readMin || 5),
        b.bodyEn || '', JSON.stringify(b.faqEn || []), JSON.stringify(b.translations || {}), bi + 1,
      ]
    );
  }
}

/* ==================== REPOSITORY FUNCTIONS ==================== */

export async function dbGetProducts(includeInactive = false): Promise<Product[]> {
  const pg = await getPg();
  const where = includeInactive ? '' : 'WHERE active = TRUE';
  const { rows: prods } = await pg.query<Record<string, unknown>>(
    `SELECT * FROM products ${where} ORDER BY sort_order ASC, created_at DESC`
  );
  const { rows: packs } = await pg.query<Record<string, unknown>>(
    `SELECT * FROM product_packs ORDER BY sort_order ASC`
  );
  const { rows: revs } = await pg.query<Record<string, unknown>>(
    `SELECT * FROM reviews WHERE approved = TRUE ORDER BY created_at DESC`
  );

  const packsByProd = new Map<string, ProductPack[]>();
  for (const r of packs) {
    const pid = String(r.product_id);
    const list = packsByProd.get(pid) || [];
    list.push({
      sku: String(r.sku),
      size: String(r.size),
      price: Number(r.price),
      mrp: r.mrp != null ? Number(r.mrp) : null,
      weightKg: Number(r.weight_kg),
      stock: Number(r.stock),
    });
    packsByProd.set(pid, list);
  }

  const revsByProd = new Map<string, FarmerReview[]>();
  for (const r of revs) {
    const pid = String(r.product_id);
    const list = revsByProd.get(pid) || [];
    list.push({
      id: String(r.id),
      productId: pid,
      name: String(r.name),
      location: String(r.location),
      crop: String(r.crop),
      rating: Number(r.rating),
      text: String(r.text),
      date: String(r.review_date),
      verified: Boolean(r.verified),
      approved: Boolean(r.approved),
      reply: String(r.reply || ''),
    });
    revsByProd.set(pid, list);
  }

  return prods.map(p => {
    const id = String(p.id);
    const vRevs = revsByProd.get(id) || [];
    const baseRating = Number(p.rating || 4.6);
    const avgRating = vRevs.length
      ? +(((baseRating * 5 + vRevs.reduce((s, r) => s + r.rating, 0)) / (5 + vRevs.length))).toFixed(1)
      : baseRating;

    return {
      id,
      name: String(p.name),
      cat: String(p.cat),
      img: String(p.img),
      crops: parseJson<string[]>(p.crops, []),
      season: parseJson<string[]>(p.season, []),
      badge: String(p.badge || ''),
      rating: avgRating,
      reviews: Number(p.base_reviews || 0) + vRevs.length,
      enquire: Boolean(p.enquire),
      desc: String(p.description || ''),
      dose: parseJson<[string, string, string][]>(p.dose, []),
      bullets: parseJson<string[]>(p.bullets, []),
      hsn: String(p.hsn || '31010099'),
      gstRate: Number(p.gst_rate || 5),
      acreDose: parseJson<Product['acreDose']>(p.acre_dose, { qtyPerAcre: 1, unit: 'kg', label: '1 pack / acre' }),
      formKey: String(p.form_key || 'powder'),
      nameI18n: parseJson<string[]>(p.name_i18n, []),
      descI18n: parseJson<Record<string, string>>(p.desc_i18n, {}),
      active: Boolean(p.active),
      packs: packsByProd.get(id) || [],
      verifiedReviews: vRevs,
    };
  });
}

export async function dbGetProductById(id: string): Promise<Product | null> {
  const all = await dbGetProducts(true);
  return all.find(p => p.id === id) || null;
}

export class DuplicateProductError extends Error {
  duplicateId: string;
  duplicateName: string;
  constructor(duplicateId: string, duplicateName: string) {
    super(`A product named "${duplicateName}" already exists. Edit the existing product to update prices or add pack sizes — duplicate products are not allowed.`);
    this.name = 'DuplicateProductError';
    this.duplicateId = duplicateId;
    this.duplicateName = duplicateName;
  }
}

export function normalizeProductName(name: string): string {
  return String(name || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

export async function dbAddProduct(input: {
  name: string;
  cat: string;
  img?: string;
  hsn?: string;
  gstRate?: number;
  dose?: string;
  desc?: string;
  badge?: string;
  mergeIfExists?: boolean;
  packs: { size: string; price: number; mrp?: number; stock: number }[];
}): Promise<Product> {
  const pg = await getPg();
  const cleanName = String(input.name || '').trim();
  const normName = normalizeProductName(cleanName);
  const baseId = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || ('prod_' + Date.now());

  // Prevent duplicate product creation by ID OR normalized name (case/space insensitive)
  const allExisting = await dbGetProducts(true);
  const dup = allExisting.find(p => p.id === baseId || normalizeProductName(p.name) === normName);
  if (dup) {
    if (input.mergeIfExists) {
      const packMap: Record<string, { price?: number; mrp?: number; stock?: number }> = {};
      for (const pk of (input.packs || [])) {
        const sz = String(pk.size || '').trim();
        if (!sz) continue;
        packMap[sz] = {
          price: Math.max(0, Number(pk.price) || 0),
          mrp: pk.mrp && Number(pk.mrp) > 0 ? Number(pk.mrp) : undefined,
          stock: Math.max(0, Math.round(pk.stock || 0)),
        };
      }
      const merged = await dbUpdateProduct(dup.id, {
        ...(input.img && input.img !== 'novel.jpg' ? { img: input.img } : {}),
        ...(input.desc && input.desc.trim() ? { desc: input.desc.trim() } : {}),
        packs: packMap,
      });
      return merged!;
    }
    throw new DuplicateProductError(dup.id, dup.name);
  }

  const id = baseId;
  const tax = CAT_TAX[input.cat] || { hsn: '31010099', gst: 5 };
  const rawPacks = input.packs?.length ? input.packs : [{ size: '1 L', price: 500, stock: 50 }];

  // Deduplicate pack sizes inside the same submission
  const seenSizes = new Set<string>();
  const packs = rawPacks.filter(pk => {
    const k = String(pk.size || '').trim().toLowerCase();
    if (!k || seenSizes.has(k)) return false;
    seenSizes.add(k);
    return true;
  });

  await pg.query(
    `INSERT INTO products (
      id, name, cat, img, crops, season, badge, rating, base_reviews, enquire,
      description, dose, bullets, hsn, gst_rate, acre_dose, form_key, name_i18n, desc_i18n, active, sort_order
    ) VALUES (
      $1,$2,$3,$4,'["All crops"]'::jsonb,'["Kharif","Rabi","Summer"]'::jsonb,$5,4.8,0,$6,
      $7,$8::jsonb,'["FCO-licensed genuine GNX input","Tested for Indian soil and crop conditions"]'::jsonb,
      $9,$10,$11::jsonb,'liquid','[]'::jsonb,'{}'::jsonb,TRUE,0
    )`,
    [
      id, cleanName, input.cat || 'bio-fertilizer', input.img || 'novel.jpg',
      input.badge || 'New', packs.every(x => Number(x.price) <= 0),
      input.desc || '',
      JSON.stringify([['All crops', input.dose || 'As recommended', 'Soil or foliar application']]),
      input.hsn || tax.hsn, input.gstRate ?? tax.gst,
      JSON.stringify({ qtyPerAcre: 1, unit: 'L', label: input.dose || '1 pack / acre' }),
    ]
  );

  for (let i = 0; i < packs.length; i++) {
    const pk = packs[i];
    const price = Math.max(0, Number(pk.price) || 0);
    const mrp = pk.mrp && Number(pk.mrp) > 0 ? Number(pk.mrp) : (price > 0 ? Math.round((price * 1.12) / 10) * 10 : null);
    const cleanCode = String(pk.size).toUpperCase().replace(/[^A-Z0-9]+/g, '') || String(i + 1);
    await pg.query(
      `INSERT INTO product_packs (sku, product_id, size, price, mrp, weight_kg, stock, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
      [`GNX-${id.toUpperCase()}-${cleanCode}`, id, pk.size.trim(), price, mrp, parseWeightKg(pk.size), Math.max(0, Math.round(pk.stock || 0)), i]
    );
  }
  return (await dbGetProductById(id))!;
}

export async function dbUpdateProduct(
  id: string,
  patch: {
    name?: string;
    img?: string;
    badge?: string;
    hsn?: string;
    gstRate?: number;
    desc?: string;
    active?: boolean;
    enquire?: boolean;
    packs?: Record<string, { price?: number; mrp?: number; stock?: number }>;
    addPacks?: { size: string; price: number; mrp?: number; stock: number }[];
  }
): Promise<Product | null> {
  const pg = await getPg();
  const cur = await dbGetProductById(id);
  if (!cur) return null;

  if (patch.name !== undefined) {
    const normNext = normalizeProductName(patch.name);
    const allExisting = await dbGetProducts(true);
    const dup = allExisting.find(p => p.id !== id && normalizeProductName(p.name) === normNext);
    if (dup) throw new DuplicateProductError(dup.id, dup.name);
  }

  await pg.query(
    `UPDATE products SET
       name = $2, img = $3, badge = $4, hsn = $5, gst_rate = $6,
       description = $7, active = $8, enquire = $9
     WHERE id = $1`,
    [
      id,
      patch.name !== undefined ? patch.name.trim() : cur.name,
      patch.img !== undefined && patch.img.trim() ? patch.img.trim() : cur.img,
      patch.badge !== undefined ? patch.badge.trim() : cur.badge,
      patch.hsn !== undefined ? patch.hsn.trim() : cur.hsn,
      patch.gstRate !== undefined ? Number(patch.gstRate) : cur.gstRate,
      patch.desc !== undefined ? patch.desc : cur.desc,
      patch.active !== undefined ? !!patch.active : cur.active,
      patch.enquire !== undefined ? !!patch.enquire : cur.enquire,
    ]
  );

  if (patch.packs) {
    const normSz = (s: string) => s.toLowerCase().replace(/\s+/g, '').trim();
    for (const [size, pp] of Object.entries(patch.packs)) {
      const existingPk = cur.packs.find(x => normSz(x.size) === normSz(size));
      if (existingPk) {
        await pg.query(
          `UPDATE product_packs SET price = $2, mrp = $3, stock = $4 WHERE sku = $1`,
          [
            existingPk.sku,
            pp.price !== undefined ? Math.max(0, Number(pp.price)) : existingPk.price,
            pp.mrp !== undefined ? Math.max(0, Number(pp.mrp)) : existingPk.mrp,
            pp.stock !== undefined ? Math.max(0, parseInt(String(pp.stock), 10) || 0) : existingPk.stock,
          ]
        );
      } else if (size.trim()) {
        const price = Math.max(0, Number(pp.price || 0));
        const mrp = pp.mrp && Number(pp.mrp) > 0 ? Number(pp.mrp) : (price > 0 ? Math.round((price * 1.12) / 10) * 10 : null);
        const cleanCode = size.toUpperCase().replace(/[^A-Z0-9]+/g, '') || String(Date.now()).slice(-4);
        await pg.query(
          `INSERT INTO product_packs (sku, product_id, size, price, mrp, weight_kg, stock, sort_order)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (sku) DO UPDATE SET price = EXCLUDED.price, mrp = EXCLUDED.mrp, stock = EXCLUDED.stock`,
          [`GNX-${id.toUpperCase()}-${cleanCode}`, id, size.trim(), price, mrp, parseWeightKg(size), Math.max(0, parseInt(String(pp.stock ?? 100), 10) || 0), cur.packs.length]
        );
      }
    }
  }

  if (patch.addPacks?.length) {
    const normSz = (s: string) => s.toLowerCase().replace(/\s+/g, '').trim();
    const refreshed = await dbGetProductById(id);
    const existingByNorm = new Map((refreshed?.packs || []).map(p => [normSz(p.size), p]));
    let nextOrder = (refreshed?.packs || []).length;
    for (const np of patch.addPacks) {
      const sz = String(np.size || '').trim();
      if (!sz) continue;
      const price = Math.max(0, Number(np.price || 0));
      const mrp = np.mrp && Number(np.mrp) > 0 ? Number(np.mrp) : (price > 0 ? Math.round((price * 1.12) / 10) * 10 : null);
      const stock = Math.max(0, Math.round(np.stock || 0));
      const existingPk = existingByNorm.get(normSz(sz));
      if (existingPk) {
        await pg.query(
          `UPDATE product_packs SET price = $2, mrp = $3, stock = $4 WHERE sku = $1`,
          [existingPk.sku, price, mrp ?? existingPk.mrp, stock]
        );
        continue;
      }
      const cleanCode = sz.toUpperCase().replace(/[^A-Z0-9]+/g, '') || String(nextOrder + 1);
      await pg.query(
        `INSERT INTO product_packs (sku, product_id, size, price, mrp, weight_kg, stock, sort_order)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
         ON CONFLICT (sku) DO UPDATE SET price = EXCLUDED.price, mrp = EXCLUDED.mrp, stock = EXCLUDED.stock`,
        [`GNX-${id.toUpperCase()}-${cleanCode}`, id, sz, price, mrp, parseWeightKg(sz), stock, nextOrder++]
      );
      existingByNorm.set(normSz(sz), { sku: `GNX-${id.toUpperCase()}-${cleanCode}`, size: sz, price, mrp, weightKg: parseWeightKg(sz), stock });
    }
  }

  // Keep enquire flag synced with whether any pack has a live price > 0
  const updated = await dbGetProductById(id);
  if (updated && patch.enquire === undefined) {
    const shouldBeEnquire = updated.packs.every(pk => pk.price <= 0);
    if (shouldBeEnquire !== updated.enquire) {
      await pg.query(`UPDATE products SET enquire = $2 WHERE id = $1`, [id, shouldBeEnquire]);
      updated.enquire = shouldBeEnquire;
    }
  }
  return updated;
}

export async function dbDeleteProduct(id: string): Promise<boolean> {
  const pg = await getPg();
  const cur = await dbGetProductById(id);
  if (!cur) return false;
  await pg.query(`DELETE FROM product_packs WHERE product_id = $1`, [id]);
  await pg.query(`DELETE FROM products WHERE id = $1`, [id]);
  return true;
}

export async function dbDeleteProductPack(productId: string, sku: string): Promise<{ ok: boolean; error?: string; product?: Product | null }> {
  const pg = await getPg();
  const cur = await dbGetProductById(productId);
  if (!cur) return { ok: false, error: 'Product not found' };
  if (cur.packs.length <= 1) {
    return { ok: false, error: 'Cannot remove the last pack variety. Use Delete Product to remove the entire product.' };
  }
  const target = cur.packs.find(pk => pk.sku === sku);
  if (!target) return { ok: false, error: 'Pack SKU not found' };
  await pg.query(`DELETE FROM product_packs WHERE sku = $1 AND product_id = $2`, [sku, productId]);
  const updated = await dbGetProductById(productId);
  return { ok: true, product: updated };
}

export async function dbAdjustStock(items: { id: string; size: string; qty: number }[], sign: -1 | 1): Promise<void> {
  const pg = await getPg();
  for (const it of items) {
    await pg.query(
      `UPDATE product_packs SET stock = GREATEST(0, stock + $3) WHERE product_id = $1 AND size = $2`,
      [it.id, it.size, sign * it.qty]
    );
  }
}

export async function dbGetSettings(): Promise<StoreSettings> {
  const pg = await getPg();
  const { rows } = await pg.query<{ data: StoreSettings | string }>('SELECT data FROM store_settings WHERE id = 1');
  return { ...DEFAULT_SETTINGS, ...parseJson<Partial<StoreSettings>>(rows[0]?.data, {}) };
}

export async function dbUpdateSettings(patch: Partial<StoreSettings>): Promise<StoreSettings> {
  const pg = await getPg();
  const cur = await dbGetSettings();
  const next: StoreSettings = {
    ...cur,
    storeName: patch.storeName !== undefined ? String(patch.storeName).trim() : cur.storeName,
    helplinePhone: patch.helplinePhone !== undefined ? String(patch.helplinePhone).replace(/\D/g, '') : cur.helplinePhone,
    supportEmail: patch.supportEmail !== undefined ? String(patch.supportEmail).trim() : cur.supportEmail,
    freeShippingAbove: patch.freeShippingAbove !== undefined ? Math.max(0, Number(patch.freeShippingAbove) || 0) : cur.freeShippingAbove,
    codEnabled: patch.codEnabled !== undefined ? !!patch.codEnabled : cur.codEnabled,
    codMaxOrder: patch.codMaxOrder !== undefined ? Math.max(0, Number(patch.codMaxOrder) || 0) : cur.codMaxOrder,
    codFee: patch.codFee !== undefined ? Math.max(0, Number(patch.codFee) || 0) : cur.codFee,
    lowStockThreshold: patch.lowStockThreshold !== undefined ? Math.max(1, parseInt(String(patch.lowStockThreshold), 10) || 15) : cur.lowStockThreshold,
    invoiceSeries: patch.invoiceSeries !== undefined && String(patch.invoiceSeries).trim()
      ? (String(patch.invoiceSeries).trim().endsWith('/') ? String(patch.invoiceSeries).trim() : String(patch.invoiceSeries).trim() + '/')
      : cur.invoiceSeries,
    erpAutoSync: patch.erpAutoSync !== undefined ? !!patch.erpAutoSync : cur.erpAutoSync,
    erpEndpointUrl: patch.erpEndpointUrl !== undefined ? String(patch.erpEndpointUrl).trim() : cur.erpEndpointUrl,
    erpApiKey: patch.erpApiKey !== undefined ? String(patch.erpApiKey).trim() : cur.erpApiKey,
  };
  await pg.query(
    `INSERT INTO store_settings (id, data) VALUES (1, $1::jsonb)
     ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data`,
    [JSON.stringify(next)]
  );
  return next;
}

export async function dbGetCoupons(): Promise<Coupon[]> {
  const pg = await getPg();
  const { rows } = await pg.query<Record<string, unknown>>('SELECT * FROM coupons ORDER BY code ASC');
  return rows.map(r => ({
    code: String(r.code),
    type: r.type as Coupon['type'],
    value: Number(r.value),
    minOrder: Number(r.min_order),
    maxDiscount: Number(r.max_discount),
    active: Boolean(r.active),
    uses: Number(r.uses || 0),
    desc: String(r.description || ''),
  }));
}

export async function dbSaveCoupon(c: Partial<Coupon>): Promise<Coupon> {
  const pg = await getPg();
  const code = String(c.code || '').trim().toUpperCase();
  if (!code) throw new Error('Coupon code is required');
  const type: Coupon['type'] = (c.type === 'flat' || c.type === 'freeship') ? c.type : 'percent';
  await pg.query(
    `INSERT INTO coupons (code, type, value, min_order, max_discount, active, uses, description)
     VALUES ($1,$2,$3,$4,$5,$6,0,$7)
     ON CONFLICT (code) DO UPDATE SET
       type = EXCLUDED.type, value = EXCLUDED.value, min_order = EXCLUDED.min_order,
       max_discount = EXCLUDED.max_discount, active = EXCLUDED.active, description = EXCLUDED.description`,
    [code, type, Math.max(0, Number(c.value) || 0), Math.max(0, Number(c.minOrder) || 0), Math.max(0, Number(c.maxDiscount) || 500), c.active !== false, String(c.desc || '').trim().slice(0, 140)]
  );
  const all = await dbGetCoupons();
  return all.find(x => x.code === code)!;
}

export async function dbDeleteCoupon(code: string): Promise<boolean> {
  const pg = await getPg();
  const res = await pg.query('DELETE FROM coupons WHERE code = $1', [code.toUpperCase()]);
  return (res.rowCount || 0) > 0;
}

function mapOrderRow(o: Record<string, unknown>, items: OrderItem[]): Order {
  return {
    id: String(o.id),
    invoiceNo: String(o.invoice_no),
    source: String(o.source || 'Website'),
    status: String(o.status),
    paymentMethod: o.payment_method as 'ONLINE' | 'COD',
    paymentStatus: String(o.payment_status),
    couponCode: String(o.coupon_code || ''),
    razorpayOrderId: o.razorpay_order_id ? String(o.razorpay_order_id) : null,
    razorpayPaymentId: o.razorpay_payment_id ? String(o.razorpay_payment_id) : null,
    courier: String(o.courier || ''),
    awb: String(o.awb || ''),
    adminNotes: String(o.admin_notes || ''),
    etaDays: String(o.eta_days || '3-5 days'),
    erpSyncStatus: (String(o.erp_sync_status || 'Ready for ERP') as Order['erpSyncStatus']),
    erpVoucherNo: String(o.erp_voucher_no || ''),
    erpSyncedAt: o.erp_synced_at ? (o.erp_synced_at instanceof Date ? o.erp_synced_at.toISOString() : String(o.erp_synced_at)) : null,
    erpError: String(o.erp_error || ''),
    pricing: parseJson<OrderPricing>(o.pricing, {} as OrderPricing),
    customer: parseJson<Order['customer']>(o.customer, {} as Order['customer']),
    timeline: parseJson<Order['timeline']>(o.timeline, []),
    createdAt: o.created_at instanceof Date ? o.created_at.toISOString() : String(o.created_at),
    updatedAt: o.updated_at instanceof Date ? o.updated_at.toISOString() : String(o.updated_at),
    items,
  };
}

export async function dbGetOrders(): Promise<Order[]> {
  const pg = await getPg();
  const { rows: ords } = await pg.query<Record<string, unknown>>('SELECT * FROM orders ORDER BY created_at DESC');
  const { rows: its } = await pg.query<Record<string, unknown>>('SELECT * FROM order_items ORDER BY id ASC');
  const byOrder = new Map<string, OrderItem[]>();
  for (const r of its) {
    const oid = String(r.order_id);
    const list = byOrder.get(oid) || [];
    list.push({
      id: String(r.product_id),
      sku: String(r.sku),
      name: String(r.name),
      cat: String(r.cat),
      img: String(r.img),
      size: String(r.size),
      qty: Number(r.qty),
      unitPrice: Number(r.unit_price),
      lineTotal: Number(r.line_total),
      weightKg: Number(r.weight_kg),
      hsn: String(r.hsn),
      gstRate: Number(r.gst_rate),
      taxableValue: Number(r.taxable_value),
      gstAmount: Number(r.gst_amount),
    });
    byOrder.set(oid, list);
  }
  return ords.map(o => mapOrderRow(o, byOrder.get(String(o.id)) || []));
}

export async function dbGetOrderById(id: string): Promise<Order | null> {
  const all = await dbGetOrders();
  return all.find(o => o.id.toLowerCase() === id.toLowerCase()) || null;
}

export async function dbFindOrdersByQuery(q: string): Promise<Order[]> {
  const clean = q.trim().toLowerCase();
  const digits = clean.replace(/\D/g, '').slice(-10);
  if (!clean) return [];
  const all = await dbGetOrders();
  return all.filter(o => {
    if (o.id.toLowerCase() === clean || o.invoiceNo.toLowerCase() === clean) return true;
    const phoneDigits = String(o.customer.phone || '').replace(/\D/g, '').slice(-10);
    return digits.length === 10 && phoneDigits === digits;
  });
}

export async function dbCreateOrder(input: {
  source: string;
  paymentMethod: 'ONLINE' | 'COD';
  couponCode: string;
  razorpayOrderId: string | null;
  adminNotes?: string;
  etaDays: string;
  items: OrderItem[];
  pricing: OrderPricing;
  customer: Order['customer'];
}): Promise<Order> {
  const pg = await getPg();
  const settings = await dbGetSettings();
  const seq = await pg.nextSeq('order_seq');
  const invSeq = await pg.nextSeq('invoice_seq');
  const now = new Date();
  const ym = String(now.getFullYear()).slice(-2) + String(now.getMonth() + 1).padStart(2, '0');
  const id = `GNX${ym}-${seq}`;
  const rawSeries = (settings.invoiceSeries || 'GNX-ECM/26-27/').trim();
  const series = rawSeries.endsWith('/') ? rawSeries : rawSeries + '/';
  const invoiceNo = `${series}${String(invSeq).padStart(4, '0')}`;
  const isManualPaid = input.source === 'Admin' && input.paymentMethod === 'ONLINE';
  const status = (input.paymentMethod === 'COD' || isManualPaid) ? 'Confirmed' : 'Pending Payment';
  const paymentStatus = input.paymentMethod === 'COD'
    ? 'COD - Pay on Delivery'
    : (isManualPaid ? 'Paid (Manual / Phone Order)' : 'Pending');

  const timeline = [{ status: 'Placed', at: now.toISOString(), note: `Order placed via ${input.source}` }];
  if (status === 'Confirmed') {
    timeline.push({ status: 'Confirmed', at: now.toISOString(), note: paymentStatus });
  }

  await pg.query(
    `INSERT INTO orders (
      id, invoice_no, source, status, payment_method, payment_status, coupon_code,
      razorpay_order_id, courier, awb, admin_notes, eta_days, pricing, customer, timeline
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,'','',$9,$10,$11::jsonb,$12::jsonb,$13::jsonb)`,
    [
      id, invoiceNo, input.source, status, input.paymentMethod, paymentStatus,
      input.couponCode || '', input.razorpayOrderId, input.adminNotes || '', input.etaDays,
      JSON.stringify(input.pricing), JSON.stringify(input.customer), JSON.stringify(timeline),
    ]
  );

  for (const it of input.items) {
    await pg.query(
      `INSERT INTO order_items (
        order_id, product_id, sku, name, cat, img, size, qty, unit_price, line_total,
        weight_kg, hsn, gst_rate, taxable_value, gst_amount
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)`,
      [
        id, it.id, it.sku, it.name, it.cat, it.img, it.size, it.qty, it.unitPrice,
        it.lineTotal, it.weightKg, it.hsn, it.gstRate, it.taxableValue, it.gstAmount,
      ]
    );
  }

  if (input.couponCode) {
    await pg.query('UPDATE coupons SET uses = uses + 1 WHERE code = $1', [input.couponCode]);
  }
  if (status === 'Confirmed') {
    await dbAdjustStock(input.items, -1);
  }

  return (await dbGetOrderById(id))!;
}

export async function dbUpdateOrder(
  id: string,
  patch: {
    status?: string;
    paymentStatus?: string;
    razorpayPaymentId?: string;
    courier?: string;
    awb?: string;
    adminNotes?: string;
    note?: string;
  }
): Promise<Order | null> {
  const pg = await getPg();
  const cur = await dbGetOrderById(id);
  if (!cur) return null;

  const timeline = [...cur.timeline];
  const nextStatus = patch.status || cur.status;
  if (patch.status && patch.status !== cur.status) {
    timeline.push({ status: patch.status, at: new Date().toISOString(), note: patch.note || `Status updated to ${patch.status}` });
    if ((patch.status === 'Cancelled' || patch.status === 'Returned') && !['Cancelled', 'Returned', 'Pending Payment'].includes(cur.status)) {
      await dbAdjustStock(cur.items, +1);
    }
    if (cur.status === 'Pending Payment' && patch.status === 'Confirmed') {
      await dbAdjustStock(cur.items, -1);
    }
  }

  await pg.query(
    `UPDATE orders SET
       status = $2, payment_status = $3, razorpay_payment_id = $4,
       courier = $5, awb = $6, admin_notes = $7, timeline = $8::jsonb, updated_at = NOW()
     WHERE id = $1`,
    [
      cur.id,
      nextStatus,
      patch.paymentStatus !== undefined ? patch.paymentStatus : cur.paymentStatus,
      patch.razorpayPaymentId !== undefined ? patch.razorpayPaymentId : cur.razorpayPaymentId,
      patch.courier !== undefined ? patch.courier.trim() : cur.courier,
      patch.awb !== undefined ? patch.awb.trim() : cur.awb,
      patch.adminNotes !== undefined ? patch.adminNotes.trim() : cur.adminNotes,
      JSON.stringify(timeline),
    ]
  );
  return dbGetOrderById(cur.id);
}

export async function dbAddReview(productId: string, review: { name: string; location?: string; crop?: string; rating: number; text: string }): Promise<FarmerReview | null> {
  const pg = await getPg();
  const prod = await dbGetProductById(productId);
  if (!prod) return null;
  const id = 'rev-' + Date.now();
  const date = new Date().toISOString().slice(0, 10);
  const rating = Math.min(5, Math.max(1, parseInt(String(review.rating), 10) || 5));
  await pg.query(
    `INSERT INTO reviews (id, product_id, name, location, crop, rating, text, review_date, verified, approved, reply)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,TRUE,TRUE,'')`,
    [id, productId, review.name.trim().slice(0, 60), (review.location || '').trim().slice(0, 80), (review.crop || '').trim().slice(0, 40), rating, review.text.trim().slice(0, 600), date]
  );
  return { id, productId, name: review.name.trim(), location: review.location || '', crop: review.crop || '', rating, text: review.text.trim(), date, verified: true, approved: true, reply: '' };
}

export async function dbListAllReviews(): Promise<FarmerReview[]> {
  const pg = await getPg();
  const { rows } = await pg.query<Record<string, unknown>>(
    `SELECT r.*, p.name AS product_name FROM reviews r LEFT JOIN products p ON p.id = r.product_id ORDER BY r.created_at DESC`
  );
  return rows.map(r => ({
    id: String(r.id),
    productId: String(r.product_id),
    productName: String(r.product_name || r.product_id),
    name: String(r.name),
    location: String(r.location || ''),
    crop: String(r.crop || ''),
    rating: Number(r.rating),
    text: String(r.text),
    date: String(r.review_date),
    verified: Boolean(r.verified),
    approved: Boolean(r.approved),
    reply: String(r.reply || ''),
  }));
}

export async function dbUpdateReview(reviewId: string, patch: { approved?: boolean; reply?: string }): Promise<boolean> {
  const pg = await getPg();
  const { rows } = await pg.query<Record<string, unknown>>('SELECT * FROM reviews WHERE id = $1', [reviewId]);
  if (!rows[0]) return false;
  await pg.query(
    'UPDATE reviews SET approved = $2, reply = $3 WHERE id = $1',
    [reviewId, patch.approved !== undefined ? !!patch.approved : Boolean(rows[0].approved), patch.reply !== undefined ? patch.reply.trim().slice(0, 400) : String(rows[0].reply || '')]
  );
  return true;
}

export async function dbDeleteReview(reviewId: string): Promise<boolean> {
  const pg = await getPg();
  const res = await pg.query('DELETE FROM reviews WHERE id = $1', [reviewId]);
  return (res.rowCount || 0) > 0;
}

export async function dbGetEnquiries(): Promise<Enquiry[]> {
  const pg = await getPg();
  const { rows } = await pg.query<Record<string, unknown>>('SELECT * FROM enquiries ORDER BY created_at DESC');
  return rows.map(r => ({
    id: String(r.id),
    createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
    type: String(r.type || 'Dealer'),
    name: String(r.name),
    phone: String(r.phone),
    district: String(r.district || ''),
    product: String(r.product || ''),
    message: String(r.message || ''),
    notes: String(r.notes || ''),
    status: String(r.status || 'New'),
  }));
}

export async function dbAddEnquiry(enq: Partial<Enquiry>): Promise<Enquiry> {
  const pg = await getPg();
  const id = 'ENQ-' + Date.now().toString().slice(-6);
  await pg.query(
    `INSERT INTO enquiries (id, type, name, phone, district, product, message, notes, status)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,'New')`,
    [id, enq.type || 'Dealer', (enq.name || '').trim().slice(0, 80), (enq.phone || '').trim().slice(0, 20), (enq.district || '').trim().slice(0, 80), (enq.product || '').trim().slice(0, 120), (enq.message || '').trim().slice(0, 800), (enq.notes || '').trim().slice(0, 500)]
  );
  const all = await dbGetEnquiries();
  return all.find(x => x.id === id)!;
}

export async function dbUpdateEnquiry(id: string, patch: { status?: string; notes?: string }): Promise<boolean> {
  const pg = await getPg();
  const { rows } = await pg.query<Record<string, unknown>>('SELECT * FROM enquiries WHERE id = $1', [id]);
  if (!rows[0]) return false;
  await pg.query(
    'UPDATE enquiries SET status = $2, notes = $3 WHERE id = $1',
    [id, patch.status || String(rows[0].status), patch.notes !== undefined ? patch.notes.trim().slice(0, 500) : String(rows[0].notes || '')]
  );
  return true;
}

export async function dbGetBlogs(): Promise<BlogArticle[]> {
  const pg = await getPg();
  const { rows } = await pg.query<Record<string, unknown>>('SELECT * FROM blogs ORDER BY sort_order ASC');
  return rows.map(b => ({
    slug: String(b.slug),
    topic: String(b.topic),
    title: String(b.title),
    titleI18n: parseJson<string[]>(b.title_i18n, []),
    excerpt: String(b.excerpt || ''),
    excerptI18n: parseJson<string[]>(b.excerpt_i18n, []),
    img: String(b.img || 'bg_field.jpg'),
    date: String(b.published_date || '2026-06-01'),
    readMin: Number(b.read_min || 5),
    bodyEn: String(b.body_en || ''),
    faqEn: parseJson<[string, string][]>(b.faq_en, []),
    translations: parseJson<BlogArticle['translations']>(b.translations, {}),
  }));
}

export async function dbGetBlogBySlug(slug: string): Promise<BlogArticle | null> {
  const pg = await getPg();
  const { rows } = await pg.query<Record<string, unknown>>('SELECT * FROM blogs WHERE slug = $1', [slug]);
  const b = rows[0];
  if (!b) return null;
  return {
    slug: String(b.slug),
    topic: String(b.topic),
    title: String(b.title),
    titleI18n: parseJson<string[]>(b.title_i18n, []),
    excerpt: String(b.excerpt || ''),
    excerptI18n: parseJson<string[]>(b.excerpt_i18n, []),
    img: String(b.img || 'bg_field.jpg'),
    date: String(b.published_date || '2026-06-01'),
    readMin: Number(b.read_min || 5),
    bodyEn: String(b.body_en || ''),
    faqEn: parseJson<[string, string][]>(b.faq_en, []),
    translations: parseJson<BlogArticle['translations']>(b.translations, {}),
  };
}

export async function dbGetCustomers(orders?: Order[]): Promise<CustomerSummary[]> {
  const list = orders || (await dbGetOrders());
  const map = new Map<string, CustomerSummary>();
  for (const o of list) {
    const c = o.customer;
    const phone = String(c.phone || '').replace(/\D/g, '').slice(-10) || c.name || 'unknown';
    const cur = map.get(phone) || {
      phone, name: c.name, email: c.email, city: c.city, state: c.state,
      pincode: c.pincode, crop: c.crop, acres: c.acres, gstin: c.gstin,
      orderCount: 0, totalSpent: 0, lastOrderAt: o.createdAt, orderIds: [],
    };
    cur.orderCount += 1;
    if (o.status !== 'Cancelled' && o.status !== 'Returned') cur.totalSpent += o.pricing.grandTotal;
    cur.orderIds.push(o.id);
    if (o.createdAt > cur.lastOrderAt) {
      cur.lastOrderAt = o.createdAt;
      cur.name = c.name || cur.name;
      cur.city = c.city || cur.city;
      cur.state = c.state || cur.state;
      cur.crop = c.crop || cur.crop;
    }
    map.set(phone, cur);
  }
  return Array.from(map.values()).sort((a, b) => b.totalSpent - a.totalSpent);
}

export async function dbVerifyAdmin(username: string, password: string): Promise<boolean> {
  const pg = await getPg();
  const { rows } = await pg.query<{ password_hash: string }>('SELECT password_hash FROM admin_users WHERE username = $1', [username]);
  if (!rows[0]) return false;
  return verifyPassword(password, rows[0].password_hash);
}

export async function dbChangeAdminPassword(username: string, oldPass: string, newPass: string): Promise<{ ok: boolean; error?: string }> {
  const valid = await dbVerifyAdmin(username, oldPass);
  if (!valid) return { ok: false, error: 'Current password is incorrect.' };
  if (!newPass || newPass.length < 6) return { ok: false, error: 'New password must be at least 6 characters.' };
  const pg = await getPg();
  await pg.query('UPDATE admin_users SET password_hash = $2, updated_at = NOW() WHERE username = $1', [username, hashPassword(newPass)]);
  return { ok: true };
}

/* ==================== CUSTOMER PORTAL (POSTGRESQL) ==================== */

export async function dbCreateCustomerOtp(rawPhone: string): Promise<{ phone: string; code: string }> {
  const phone = String(rawPhone || '').replace(/\D/g, '').slice(-10);
  if (!/^[6-9]\d{9}$/.test(phone) && phone.length !== 10) {
    throw new Error('Please enter a valid 10-digit Indian mobile number.');
  }
  const pg = await getPg();
  const code = String(Math.floor(100000 + Math.random() * 900000));
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
  await pg.query(
    `INSERT INTO customer_otps (phone, code, expires_at) VALUES ($1, $2, $3::timestamptz)
     ON CONFLICT (phone) DO UPDATE SET code = EXCLUDED.code, expires_at = EXCLUDED.expires_at`,
    [phone, code, expiresAt]
  );
  return { phone, code };
}

export async function dbVerifyCustomerOtp(rawPhone: string, code: string): Promise<{ ok: boolean; phone?: string; error?: string }> {
  const phone = String(rawPhone || '').replace(/\D/g, '').slice(-10);
  if (phone.length !== 10) return { ok: false, error: 'Invalid 10-digit mobile number.' };
  const pg = await getPg();
  const { rows } = await pg.query<{ code: string; expires_at: string | Date }>(
    'SELECT code, expires_at FROM customer_otps WHERE phone = $1',
    [phone]
  );
  if (!rows[0]) return { ok: false, error: 'Please request an OTP first.' };
  const exp = new Date(rows[0].expires_at).getTime();
  if (Date.now() > exp) return { ok: false, error: 'OTP has expired. Please request a new one.' };
  if (String(code || '').trim() !== String(rows[0].code).trim()) {
    return { ok: false, error: 'Incorrect OTP. Please try again.' };
  }
  await pg.query('DELETE FROM customer_otps WHERE phone = $1', [phone]);
  await dbGetCustomerProfile(phone); // ensures customer record exists & bootstrapped from past orders
  return { ok: true, phone };
}

export async function dbGetCustomerProfile(rawPhone: string): Promise<CustomerProfile> {
  const phone = String(rawPhone || '').replace(/\D/g, '').slice(-10);
  const pg = await getPg();
  const { rows } = await pg.query<Record<string, unknown>>('SELECT * FROM customers WHERE phone = $1', [phone]);
  if (rows[0]) {
    const r = rows[0];
    return {
      phone: String(r.phone),
      name: String(r.name || ''),
      email: String(r.email || ''),
      crop: String(r.crop || ''),
      acres: String(r.acres || ''),
      gstin: String(r.gstin || ''),
      addresses: parseJson<SavedAddress[]>(r.addresses, []),
      wishlist: parseJson<string[]>(r.wishlist, []),
      createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
    };
  }

  // Auto-bootstrap profile & default address from any previous orders placed with this phone
  const pastOrders = await dbFindOrdersByQuery(phone);
  const latest = pastOrders[0]?.customer;
  const addresses: SavedAddress[] = latest
    ? [{
        id: 'addr-' + Date.now(),
        label: 'Primary Farm / Home',
        name: latest.name || '',
        phone,
        address: latest.address || '',
        city: latest.city || '',
        state: latest.state || '',
        pincode: latest.pincode || '',
        isDefault: true,
      }]
    : [];

  await pg.query(
    `INSERT INTO customers (phone, name, email, crop, acres, gstin, addresses, wishlist)
     VALUES ($1,$2,$3,$4,$5,$6,$7::jsonb,'[]'::jsonb) ON CONFLICT (phone) DO NOTHING`,
    [phone, latest?.name || '', latest?.email || '', latest?.crop || '', latest?.acres || '', latest?.gstin || '', JSON.stringify(addresses)]
  );
  return {
    phone,
    name: latest?.name || '',
    email: latest?.email || '',
    crop: latest?.crop || '',
    acres: latest?.acres || '',
    gstin: latest?.gstin || '',
    addresses,
    wishlist: [],
    createdAt: new Date().toISOString(),
  };
}

export async function dbUpdateCustomerProfile(
  rawPhone: string,
  patch: Partial<Pick<CustomerProfile, 'name' | 'email' | 'crop' | 'acres' | 'gstin' | 'addresses' | 'wishlist'>>
): Promise<CustomerProfile> {
  const cur = await dbGetCustomerProfile(rawPhone);
  const pg = await getPg();
  const next: CustomerProfile = {
    ...cur,
    name: patch.name !== undefined ? String(patch.name).trim().slice(0, 80) : cur.name,
    email: patch.email !== undefined ? String(patch.email).trim().slice(0, 100) : cur.email,
    crop: patch.crop !== undefined ? String(patch.crop).trim().slice(0, 80) : cur.crop,
    acres: patch.acres !== undefined ? String(patch.acres).trim().slice(0, 20) : cur.acres,
    gstin: patch.gstin !== undefined ? String(patch.gstin).trim().toUpperCase().slice(0, 20) : cur.gstin,
    addresses: Array.isArray(patch.addresses) ? patch.addresses.slice(0, 8) : cur.addresses,
    wishlist: Array.isArray(patch.wishlist) ? Array.from(new Set(patch.wishlist)).slice(0, 50) : cur.wishlist,
  };
  await pg.query(
    `UPDATE customers SET
       name = $2, email = $3, crop = $4, acres = $5, gstin = $6,
       addresses = $7::jsonb, wishlist = $8::jsonb, updated_at = NOW()
     WHERE phone = $1`,
    [cur.phone, next.name, next.email, next.crop, next.acres, next.gstin, JSON.stringify(next.addresses), JSON.stringify(next.wishlist)]
  );
  return next;
}

export async function dbUpsertCustomerFromOrder(customer: Order['customer']): Promise<CustomerProfile> {
  const phone = String(customer.phone || '').replace(/\D/g, '').slice(-10);
  const cur = await dbGetCustomerProfile(phone);
  const cleanAddr = String(customer.address || '').trim();
  const cleanPin = String(customer.pincode || '').trim();
  const hasSameAddr = cur.addresses.some(
    a =>
      a.address.trim().toLowerCase() === cleanAddr.toLowerCase() &&
      String(a.pincode || '').trim() === cleanPin
  );
  const nextAddresses: SavedAddress[] =
    cleanAddr && !hasSameAddr
      ? [
          ...cur.addresses,
          {
            id: 'addr-' + Date.now(),
            label: cur.addresses.length === 0 ? 'Primary Farm / Home' : `Delivery (${customer.city || cleanPin})`,
            name: customer.name || cur.name,
            phone,
            address: cleanAddr,
            city: customer.city || '',
            state: customer.state || '',
            pincode: cleanPin,
            isDefault: cur.addresses.length === 0,
          },
        ]
      : cur.addresses;

  return dbUpdateCustomerProfile(phone, {
    name: cur.name || customer.name || '',
    email: cur.email || customer.email || '',
    crop: cur.crop || customer.crop || '',
    acres: cur.acres || customer.acres || '',
    gstin: cur.gstin || customer.gstin || '',
    addresses: nextAddresses,
  });
}

export async function dbGetReturnRequests(phone?: string): Promise<ReturnRequest[]> {
  const pg = await getPg();
  const res = phone
    ? await pg.query<Record<string, unknown>>('SELECT * FROM return_requests WHERE phone = $1 ORDER BY created_at DESC', [phone])
    : await pg.query<Record<string, unknown>>('SELECT * FROM return_requests ORDER BY created_at DESC');
  return res.rows.map(r => ({
    id: String(r.id),
    orderId: String(r.order_id),
    phone: String(r.phone),
    reason: String(r.reason),
    details: String(r.details || ''),
    status: String(r.status || 'Open'),
    createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
  }));
}

export async function dbCreateReturnRequest(input: { orderId: string; phone: string; reason: string; details?: string }): Promise<ReturnRequest> {
  const pg = await getPg();
  const order = await dbGetOrderById(input.orderId);
  if (!order) throw new Error('Order not found');
  if (order.customer.phone !== input.phone) throw new Error('Order does not belong to your account');
  const id = 'RET-' + Date.now().toString().slice(-6);
  await pg.query(
    `INSERT INTO return_requests (id, order_id, phone, reason, details, status)
     VALUES ($1,$2,$3,$4,$5,'Open')`,
    [id, order.id, input.phone, input.reason.trim().slice(0, 120), (input.details || '').trim().slice(0, 600)]
  );
  return { id, orderId: order.id, phone: input.phone, reason: input.reason.trim(), details: (input.details || '').trim(), status: 'Open', createdAt: new Date().toISOString() };
}

/* ==================== GNX ONE ERP SYNC ==================== */

export async function dbUpdateOrderErpSync(
  idOrInvoice: string,
  patch: { status: Order['erpSyncStatus']; voucherNo?: string; error?: string }
): Promise<Order | null> {
  const pg = await getPg();
  const { rows } = await pg.query<{ id: string }>(
    `SELECT id FROM orders WHERE LOWER(id) = LOWER($1) OR LOWER(invoice_no) = LOWER($1) LIMIT 1`,
    [idOrInvoice]
  );
  if (!rows[0]) return null;
  const orderId = rows[0].id;
  await pg.query(
    `UPDATE orders SET
       erp_sync_status = $2,
       erp_voucher_no = COALESCE(NULLIF($3, ''), erp_voucher_no),
       erp_synced_at = CASE WHEN $2 = 'Synced' THEN NOW() ELSE erp_synced_at END,
       erp_error = $4,
       updated_at = NOW()
     WHERE id = $1`,
    [orderId, patch.status, patch.voucherNo || '', patch.error || '']
  );
  return dbGetOrderById(orderId);
}

/* ==================== NOTIFICATION TEMPLATES & LOGS ==================== */

export async function dbGetNotificationTemplates(): Promise<NotificationTemplate[]> {
  const pg = await getPg();
  const { rows } = await pg.query<Record<string, unknown>>('SELECT * FROM notification_templates');
  const orderKeys = DEFAULT_NOTIFICATION_TEMPLATES.map(x => x.eventKey);
  const mapped: NotificationTemplate[] = rows.map(r => ({
    eventKey: String(r.event_key) as NotificationEventKey,
    label: String(r.label),
    enabled: Boolean(r.enabled),
    emailSubject: String(r.email_subject || ''),
    emailBody: String(r.email_body || ''),
    whatsappText: String(r.whatsapp_text || ''),
    smsText: String(r.sms_text || ''),
    dltTemplateId: String(r.dlt_template_id || ''),
    updatedAt: r.updated_at instanceof Date ? r.updated_at.toISOString() : String(r.updated_at || ''),
  }));
  return mapped.sort((a, b) => orderKeys.indexOf(a.eventKey) - orderKeys.indexOf(b.eventKey));
}

export async function dbSaveNotificationTemplate(tpl: Partial<NotificationTemplate> & { eventKey: NotificationEventKey }): Promise<NotificationTemplate | null> {
  const pg = await getPg();
  const def = DEFAULT_NOTIFICATION_TEMPLATES.find(x => x.eventKey === tpl.eventKey);
  if (!def) return null;
  await pg.query(
    `INSERT INTO notification_templates (event_key, label, enabled, email_subject, email_body, whatsapp_text, sms_text, dlt_template_id, updated_at)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,NOW())
     ON CONFLICT (event_key) DO UPDATE SET
       enabled = EXCLUDED.enabled,
       email_subject = EXCLUDED.email_subject,
       email_body = EXCLUDED.email_body,
       whatsapp_text = EXCLUDED.whatsapp_text,
       sms_text = EXCLUDED.sms_text,
       dlt_template_id = EXCLUDED.dlt_template_id,
       updated_at = NOW()`,
    [
      tpl.eventKey,
      tpl.label || def.label,
      tpl.enabled !== undefined ? !!tpl.enabled : true,
      tpl.emailSubject !== undefined ? tpl.emailSubject : def.emailSubject,
      tpl.emailBody !== undefined ? tpl.emailBody : def.emailBody,
      tpl.whatsappText !== undefined ? tpl.whatsappText : def.whatsappText,
      tpl.smsText !== undefined ? tpl.smsText : def.smsText,
      tpl.dltTemplateId !== undefined ? tpl.dltTemplateId : def.dltTemplateId,
    ]
  );
  const all = await dbGetNotificationTemplates();
  return all.find(x => x.eventKey === tpl.eventKey) || null;
}

export async function dbLogNotification(entry: Omit<NotificationLog, 'id' | 'createdAt'>): Promise<NotificationLog> {
  const pg = await getPg();
  const id = `NTF-${Date.now().toString().slice(-6)}-${Math.floor(10 + Math.random() * 89)}`;
  await pg.query(
    `INSERT INTO notification_logs (id, event_key, channel, recipient, order_ref, subject, message, status)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
    [id, entry.eventKey, entry.channel, entry.recipient, entry.orderRef || '', entry.subject || '', entry.message, entry.status]
  );
  return { ...entry, id, createdAt: new Date().toISOString() };
}

export async function dbGetNotificationLogs(limit = 80): Promise<NotificationLog[]> {
  const pg = await getPg();
  const { rows } = await pg.query<Record<string, unknown>>(
    `SELECT * FROM notification_logs ORDER BY created_at DESC LIMIT $1`,
    [limit]
  );
  return rows.map(r => ({
    id: String(r.id),
    eventKey: String(r.event_key),
    channel: String(r.channel) as NotificationLog['channel'],
    recipient: String(r.recipient),
    orderRef: String(r.order_ref || ''),
    subject: String(r.subject || ''),
    message: String(r.message),
    status: String(r.status),
    createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
  }));
}
