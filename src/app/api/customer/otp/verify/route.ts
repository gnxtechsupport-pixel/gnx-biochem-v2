import { NextResponse } from 'next/server';
import { signCustomerToken } from '@/lib/auth';
import { dbGetCustomerProfile, dbVerifyCustomerOtp } from '@/lib/pg';

export async function POST(req: Request) {
  const body = await req.json();
  const res = await dbVerifyCustomerOtp(String(body.phone || ''), String(body.otp || ''));
  if (!res.ok || !res.phone) {
    return NextResponse.json({ error: res.error || 'OTP verification failed' }, { status: 400 });
  }
  const profile = await dbGetCustomerProfile(res.phone);
  const token = signCustomerToken(res.phone);
  return NextResponse.json({ ok: true, token, profile });
}
