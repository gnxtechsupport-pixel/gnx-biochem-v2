# GNX Biochem E-Commerce — Next.js, React, TypeScript & PostgreSQL

Complete full-stack e-commerce storefront and Admin Command Center (OMS) for **GNX Agro Biochem Pvt. Ltd.**, built with:
- **Next.js 15 (App Router)** + **React 19** + **TypeScript (Strict)**
- **PostgreSQL** (`pg` Pool for PostgreSQL Server / Supabase / Neon / AWS RDS, with automatic embedded PostgreSQL 16 via `@electric-sql/pglite` in `./data/pgdata` when `DATABASE_URL` is blank)

## Quick Start

```bash
npm install
npm run build
npm start
```

## Connecting to an External PostgreSQL Server

1. Copy `.env.example` to `.env`.
2. Create a database (e.g. `CREATE DATABASE gnx_ecom;`).
3. Set `DATABASE_URL=postgresql://postgres:password@localhost:5432/gnx_ecom` in `.env`.
4. The app automatically applies `db/schema.sql` and seeds all **48 products, 75 pack SKUs, 21 translated Insights articles, verified farmer reviews, coupons, and admin user** on first startup (or run `npm run db:seed` manually).

## Key Routes

- `/` — Home (4 languages: English, हिंदी, मराठी, ગુજરાતી + Kisan Crop Doctor Problem Finder)
- `/shop` — Catalogue with Category / Season / Crop / Problem / Price filters & multilingual search
- `/product/[id]` — SSR Product Detail Page with WhatsApp OG previews, Live Stock, Pincode Delivery Checker, Farm Acreage Calculator, Dosage Table & Verified Farmer Reviews
- `/cart` & `/checkout` — Cart & Checkout with COD + Razorpay Online, Pincode auto-fill, Coupons (`KISAN10`, `GNX100`, `FREESHIP`), Weight-based shipping & GST Breakdown (CGST/SGST vs IGST)
- `/track` — Farmer Order Tracking & Printable A4 GST Tax Invoice (with Amount in Words & Authorised Signatory)
- `/insights` & `/insights/[slug]` — 21 Translated Agricultural Insights SEO articles from PostgreSQL
- `/about`, `/contact` (PostgreSQL Dealer CRM), `/policies` (Razorpay KYC & Indian E-Commerce Rules)
- `/admin` — Complete 9-Module E-Commerce Admin Command Center (Default login: `admin` / `GNX@2026`)
