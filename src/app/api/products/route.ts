import { NextResponse } from 'next/server';
import { dbGetCoupons, dbGetProducts, dbGetSettings } from '@/lib/pg';

export async function GET() {
  const [products, coupons, settings] = await Promise.all([
    dbGetProducts(false),
    dbGetCoupons(),
    dbGetSettings(),
  ]);
  return NextResponse.json({
    products,
    coupons: coupons.filter(c => c.active).map(c => ({ code: c.code, desc: c.desc, minOrder: c.minOrder })),
    settings,
  });
}
