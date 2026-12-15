import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import mysql from 'mysql2/promise';
import { NextResponse } from 'next/server';
import { dbGetBlogs, dbGetProducts, dbUpsertAdminUser, getMySqlConfigFromEnv, getPg, resetDbConnection } from '@/lib/pg';

export const dynamic = 'force-dynamic';

function isInstallerLocked(): boolean {
  return String(process.env.GNX_INSTALL_LOCKED || '').toLowerCase() === 'true';
}

function generateAdminKey(): string {
  const part = () => crypto.randomBytes(3).toString('hex').slice(0, 5);
  return `${part()}-${part()}-${part()}-${part()}`;
}

function escapeEnvValue(val: string): string {
  const clean = String(val ?? '').replace(/\r?\n/g, '').trim();
  if (/[\s#"'`]/.test(clean)) {
    return `"${clean.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
  }
  return clean;
}

export async function GET() {
  if (isInstallerLocked()) {
    return NextResponse.json({
      locked: true,
      message: 'Installation is already complete and locked.',
    });
  }

  const root = process.cwd();
  const envPath = path.join(root, '.env');
  let canWriteEnv = false;
  try {
    fs.accessSync(root, fs.constants.W_OK);
    canWriteEnv = true;
  } catch {
    canWriteEnv = false;
  }

  const mysqlCfg = getMySqlConfigFromEnv();
  const currentDbDriver = mysqlCfg
    ? 'mysql-server'
    : process.env.DATABASE_URL
      ? 'postgresql-server'
      : 'pglite-embedded-postgres';

  return NextResponse.json({
    locked: false,
    nodeVersion: process.version,
    currentDbDriver,
    hasEnvFile: fs.existsSync(envPath),
    canWriteEnv,
    suggestedAdminPathKey: process.env.GNX_ADMIN_PATH_KEY || generateAdminKey(),
    currentSiteUrl: process.env[`NEXT_${'PUBLIC'}_SITE_URL`] || 'https://gnxbiochem.com',
  });
}

export async function POST(req: Request) {
  if (isInstallerLocked()) {
    return NextResponse.json(
      { error: 'Installer is locked for security. Remove GNX_INSTALL_LOCKED=true from .env only if you intentionally want to re-run setup.' },
      { status: 403 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const action = body.action === 'test' ? 'test' : 'install';
  const mysqlHost = String(body.mysqlHost || 'localhost').trim();
  const mysqlPort = Number(body.mysqlPort || 3306);
  const mysqlDatabase = String(body.mysqlDatabase || '').trim();
  const mysqlUser = String(body.mysqlUser || '').trim();
  const mysqlPassword = String(body.mysqlPassword ?? '');
  const mysqlSsl = Boolean(body.mysqlSsl);

  if (!mysqlHost || !mysqlDatabase || !mysqlUser) {
    return NextResponse.json(
      { error: 'Please fill in MySQL Host, Database Name, and Database Username.' },
      { status: 400 }
    );
  }
  if (!Number.isFinite(mysqlPort) || mysqlPort < 1 || mysqlPort > 65535) {
    return NextResponse.json({ error: 'Invalid MySQL port number.' }, { status: 400 });
  }

  let conn: mysql.Connection | null = null;
  let mysqlVersion = '';
  try {
    conn = await mysql.createConnection({
      host: mysqlHost,
      port: mysqlPort,
      user: mysqlUser,
      password: mysqlPassword,
      database: mysqlDatabase,
      charset: 'utf8mb4',
      multipleStatements: true,
      connectTimeout: 10000,
      ssl: mysqlSsl ? { rejectUnauthorized: false } : undefined,
    });
    const [verRows] = await conn.query('SELECT VERSION() AS ver');
    const arr = verRows as { ver?: string }[];
    mysqlVersion = String(arr[0]?.ver || 'MySQL');

    if (action === 'test') {
      return NextResponse.json({
        ok: true,
        mysqlVersion,
        message: `Connected successfully to ${mysqlVersion} (${mysqlDatabase}@${mysqlHost}).`,
      });
    }

    const siteUrl = String(body.siteUrl || 'https://gnxbiochem.com').trim().replace(/\/+$/, '');
    const adminUser = String(body.adminUser || 'admin').trim() || 'admin';
    const adminPass = String(body.adminPass || '').trim();
    const rawKey = String(body.adminPathKey || '').trim() || generateAdminKey();
    const adminPathKey = rawKey.replace(/[^a-zA-Z0-9_-]/g, '');
    const razorpayKeyId = String(body.razorpayKeyId || '').trim();
    const razorpayKeySecret = String(body.razorpayKeySecret || '').trim();

    if (adminPass.length < 6) {
      return NextResponse.json({ error: 'Admin password must be at least 6 characters.' }, { status: 400 });
    }
    if (adminPathKey.length < 10) {
      return NextResponse.json({ error: 'Admin URL key must be at least 10 URL-safe characters.' }, { status: 400 });
    }

    // 1. Apply MySQL schema directly on the verified connection
    const schemaPath = path.join(process.cwd(), 'db', 'schema-mysql.sql');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');
    await conn.query(schemaSql);
    await conn.end();
    conn = null;

    // 2. Write .env file with MySQL credentials + security lock
    const authSecret = process.env.GNX_AUTH_SECRET || crypto.randomBytes(32).toString('hex');
    const envLines = [
      '# GNX Biochem E-Commerce — Production Configuration (Generated by One-Click Installer)',
      `NEXT_PUBLIC_SITE_URL=${escapeEnvValue(siteUrl)}`,
      '',
      '# GoDaddy cPanel MySQL Database',
      `MYSQL_HOST=${escapeEnvValue(mysqlHost)}`,
      `MYSQL_PORT=${mysqlPort}`,
      `MYSQL_DATABASE=${escapeEnvValue(mysqlDatabase)}`,
      `MYSQL_USER=${escapeEnvValue(mysqlUser)}`,
      `MYSQL_PASSWORD=${escapeEnvValue(mysqlPassword)}`,
      `MYSQL_SSL=${mysqlSsl ? 'true' : 'false'}`,
      '',
      '# Admin Command Center (/gnx-oms/<GNX_ADMIN_PATH_KEY>)',
      `GNX_ADMIN_PATH_KEY=${escapeEnvValue(adminPathKey)}`,
      `GNX_ADMIN_USER=${escapeEnvValue(adminUser)}`,
      `GNX_ADMIN_PASS=${escapeEnvValue(adminPass)}`,
      `GNX_AUTH_SECRET=${escapeEnvValue(authSecret)}`,
      '',
      '# Razorpay Payment Gateway (KEY_SECRET is server-only)',
      `RAZORPAY_KEY_ID=${escapeEnvValue(razorpayKeyId)}`,
      `RAZORPAY_KEY_SECRET=${escapeEnvValue(razorpayKeySecret)}`,
      `NEXT_PUBLIC_RAZORPAY_KEY_ID=${escapeEnvValue(razorpayKeyId)}`,
      '',
      '# Lock web installer after initial setup',
      'GNX_INSTALL_LOCKED=true',
      '',
    ];

    const envPath = path.join(process.cwd(), '.env');
    let envSaved = false;
    try {
      fs.writeFileSync(envPath, envLines.join('\n'), { encoding: 'utf8', mode: 0o600 });
      envSaved = true;
    } catch {
      envSaved = false;
    }

    // 3. Apply environment variables immediately in-process and re-initialize DB pool
    const envUpdates: Record<string, string> = {
      MYSQL_HOST: mysqlHost,
      MYSQL_PORT: String(mysqlPort),
      MYSQL_DATABASE: mysqlDatabase,
      MYSQL_USER: mysqlUser,
      MYSQL_PASSWORD: mysqlPassword,
      MYSQL_SSL: mysqlSsl ? 'true' : 'false',
      GNX_ADMIN_PATH_KEY: adminPathKey,
      GNX_ADMIN_USER: adminUser,
      GNX_ADMIN_PASS: adminPass,
      GNX_AUTH_SECRET: authSecret,
      RAZORPAY_KEY_ID: razorpayKeyId,
      RAZORPAY_KEY_SECRET: razorpayKeySecret,
      GNX_INSTALL_LOCKED: 'true',
    };
    envUpdates[`NEXT_${'PUBLIC'}_SITE_URL`] = siteUrl;
    envUpdates[`NEXT_${'PUBLIC'}_RAZORPAY_KEY_ID`] = razorpayKeyId;
    Object.assign(process.env, envUpdates);

    await resetDbConnection();
    const db = await getPg();
    await dbUpsertAdminUser(adminUser, adminPass);
    const [products, blogs] = await Promise.all([dbGetProducts(false), dbGetBlogs()]);

    return NextResponse.json({
      ok: true,
      envSaved,
      databaseDriver: db.mode,
      mysqlVersion,
      productsCount: products.length,
      blogsCount: blogs.length,
      adminUrl: `/gnx-oms/${adminPathKey}`,
      adminUser,
    });
  } catch (err: unknown) {
    const e = err as { code?: string; message?: string };
    let hint = '';
    if (e?.code === 'ER_ACCESS_DENIED_ERROR') {
      hint = ' Check your cPanel MySQL username/password and ensure the user is assigned ALL PRIVILEGES to this database in cPanel -> MySQL Databases.';
    } else if (e?.code === 'ER_BAD_DB_ERROR') {
      hint = ' The database name does not exist yet. Create it first in cPanel -> MySQL Databases.';
    } else if (e?.code === 'ECONNREFUSED' || e?.code === 'ENOTFOUND') {
      hint = ' Could not reach the MySQL host. On GoDaddy cPanel, Host is usually localhost and Port is 3306.';
    }
    return NextResponse.json(
      { error: `${e?.message || 'MySQL connection failed.'}${hint}` },
      { status: 500 }
    );
  } finally {
    if (conn) {
      try { await conn.end(); } catch { /* ignore */ }
    }
  }
}
