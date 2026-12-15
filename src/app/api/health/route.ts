import { NextResponse } from 'next/server';
import { dbGetOrders, dbGetProducts, getPg } from '@/lib/pg';
import { getRazorpayConfig } from '@/lib/commerce';

export async function GET() {
  const pg = await getPg();
  const [products, orders] = await Promise.all([dbGetProducts(false), dbGetOrders()]);
  const rzp = getRazorpayConfig();
  return NextResponse.json({
    ok: true,
    app: 'GNX Biochem E-Commerce (Next.js + React + TypeScript + MySQL/PostgreSQL)',
    databaseDriver: pg.mode,
    razorpayMode: rzp.liveReady ? 'live' : 'sandbox',
    productsCount: products.length,
    ordersCount: orders.length,
    time: new Date().toISOString(),
  });
}
