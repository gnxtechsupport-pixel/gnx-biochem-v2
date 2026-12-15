-- GNX Biochem E-Commerce — PostgreSQL Schema (Compatible with PostgreSQL 14+ / Supabase / Neon / PGlite)

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  cat TEXT NOT NULL,
  img TEXT NOT NULL DEFAULT 'novel.jpg',
  crops JSONB NOT NULL DEFAULT '[]'::jsonb,
  season JSONB NOT NULL DEFAULT '[]'::jsonb,
  badge TEXT NOT NULL DEFAULT '',
  rating NUMERIC(3,1) NOT NULL DEFAULT 4.7,
  base_reviews INTEGER NOT NULL DEFAULT 0,
  enquire BOOLEAN NOT NULL DEFAULT FALSE,
  description TEXT NOT NULL DEFAULT '',
  dose JSONB NOT NULL DEFAULT '[]'::jsonb,
  bullets JSONB NOT NULL DEFAULT '[]'::jsonb,
  hsn TEXT NOT NULL DEFAULT '31010099',
  gst_rate NUMERIC(5,2) NOT NULL DEFAULT 5,
  acre_dose JSONB NOT NULL DEFAULT '{}'::jsonb,
  form_key TEXT NOT NULL DEFAULT 'powder',
  name_i18n JSONB NOT NULL DEFAULT '[]'::jsonb,
  desc_i18n JSONB NOT NULL DEFAULT '{}'::jsonb,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 100,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS product_packs (
  sku TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  size TEXT NOT NULL,
  price NUMERIC(10,2) NOT NULL DEFAULT 0,
  mrp NUMERIC(10,2),
  weight_kg NUMERIC(8,3) NOT NULL DEFAULT 1.0,
  stock INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_packs_product ON product_packs(product_id);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  invoice_no TEXT UNIQUE NOT NULL,
  source TEXT NOT NULL DEFAULT 'Website',
  status TEXT NOT NULL DEFAULT 'Placed',
  payment_method TEXT NOT NULL DEFAULT 'ONLINE',
  payment_status TEXT NOT NULL DEFAULT 'Pending',
  coupon_code TEXT NOT NULL DEFAULT '',
  razorpay_order_id TEXT,
  razorpay_payment_id TEXT,
  courier TEXT NOT NULL DEFAULT '',
  awb TEXT NOT NULL DEFAULT '',
  admin_notes TEXT NOT NULL DEFAULT '',
  eta_days TEXT NOT NULL DEFAULT '3-5 days',
  erp_sync_status TEXT NOT NULL DEFAULT 'Ready for ERP',
  erp_voucher_no TEXT NOT NULL DEFAULT '',
  erp_synced_at TIMESTAMPTZ,
  erp_error TEXT NOT NULL DEFAULT '',
  pricing JSONB NOT NULL,
  customer JSONB NOT NULL,
  timeline JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at DESC);

CREATE TABLE IF NOT EXISTS order_items (
  id SERIAL PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL,
  sku TEXT NOT NULL DEFAULT '',
  name TEXT NOT NULL,
  cat TEXT NOT NULL DEFAULT '',
  img TEXT NOT NULL DEFAULT '',
  size TEXT NOT NULL,
  qty INTEGER NOT NULL,
  unit_price NUMERIC(10,2) NOT NULL,
  line_total NUMERIC(10,2) NOT NULL,
  weight_kg NUMERIC(8,3) NOT NULL DEFAULT 1.0,
  hsn TEXT NOT NULL DEFAULT '31010099',
  gst_rate NUMERIC(5,2) NOT NULL DEFAULT 5,
  taxable_value NUMERIC(10,2) NOT NULL,
  gst_amount NUMERIC(10,2) NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);

CREATE TABLE IF NOT EXISTS reviews (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  location TEXT NOT NULL DEFAULT '',
  crop TEXT NOT NULL DEFAULT '',
  rating INTEGER NOT NULL DEFAULT 5,
  text TEXT NOT NULL,
  review_date TEXT NOT NULL,
  verified BOOLEAN NOT NULL DEFAULT TRUE,
  approved BOOLEAN NOT NULL DEFAULT TRUE,
  reply TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_reviews_product ON reviews(product_id);

CREATE TABLE IF NOT EXISTS enquiries (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL DEFAULT 'Dealer',
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  district TEXT NOT NULL DEFAULT '',
  product TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'New',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS coupons (
  code TEXT PRIMARY KEY,
  type TEXT NOT NULL DEFAULT 'percent',
  value NUMERIC(10,2) NOT NULL DEFAULT 0,
  min_order NUMERIC(10,2) NOT NULL DEFAULT 0,
  max_discount NUMERIC(10,2) NOT NULL DEFAULT 500,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  uses INTEGER NOT NULL DEFAULT 0,
  description TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS blogs (
  slug TEXT PRIMARY KEY,
  topic TEXT NOT NULL,
  title TEXT NOT NULL,
  title_i18n JSONB NOT NULL DEFAULT '[]'::jsonb,
  excerpt TEXT NOT NULL DEFAULT '',
  excerpt_i18n JSONB NOT NULL DEFAULT '[]'::jsonb,
  img TEXT NOT NULL DEFAULT 'bg_field.jpg',
  published_date TEXT NOT NULL DEFAULT '2026-06-01',
  read_min INTEGER NOT NULL DEFAULT 5,
  body_en TEXT NOT NULL DEFAULT '',
  faq_en JSONB NOT NULL DEFAULT '[]'::jsonb,
  translations JSONB NOT NULL DEFAULT '{}'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS store_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  data JSONB NOT NULL
);

CREATE TABLE IF NOT EXISTS admin_users (
  username TEXT PRIMARY KEY,
  password_hash TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_seq (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  last_seq INTEGER NOT NULL DEFAULT 1000
);

CREATE TABLE IF NOT EXISTS invoice_seq (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  last_seq INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS customers (
  phone TEXT PRIMARY KEY,
  name TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  crop TEXT NOT NULL DEFAULT '',
  acres TEXT NOT NULL DEFAULT '',
  gstin TEXT NOT NULL DEFAULT '',
  addresses JSONB NOT NULL DEFAULT '[]'::jsonb,
  wishlist JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS customer_otps (
  phone TEXT PRIMARY KEY,
  code TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE IF NOT EXISTS return_requests (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  phone TEXT NOT NULL,
  reason TEXT NOT NULL,
  details TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Open',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_returns_phone ON return_requests(phone);

CREATE TABLE IF NOT EXISTS notification_templates (
  event_key TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  enabled BOOLEAN NOT NULL DEFAULT TRUE,
  email_subject TEXT NOT NULL DEFAULT '',
  email_body TEXT NOT NULL DEFAULT '',
  whatsapp_text TEXT NOT NULL DEFAULT '',
  sms_text TEXT NOT NULL DEFAULT '',
  dlt_template_id TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS notification_logs (
  id TEXT PRIMARY KEY,
  event_key TEXT NOT NULL,
  channel TEXT NOT NULL,
  recipient TEXT NOT NULL,
  order_ref TEXT NOT NULL DEFAULT '',
  subject TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Logged (Sandbox)',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_notif_logs_created ON notification_logs(created_at DESC);
