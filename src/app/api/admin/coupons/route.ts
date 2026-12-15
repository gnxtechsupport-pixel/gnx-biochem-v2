import { NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/auth';
import { dbGetCoupons, dbSaveCoupon } from '@/lib/pg';

export async function POST(req: Request) {
  if (!verifyAdminToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  const coupon = await dbSaveCoupon(body);
  return NextResponse.json({ coupon, coupons: await dbGetCoupons() });
}
