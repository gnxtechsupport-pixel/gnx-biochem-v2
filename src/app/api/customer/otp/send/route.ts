import { NextResponse } from 'next/server';
import { triggerNotification } from '@/lib/notify-dispatch';
import { dbCreateCustomerOtp } from '@/lib/pg';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { phone, code } = await dbCreateCustomerOtp(String(body.phone || ''));
    await triggerNotification({
      eventKey: 'otp_login',
      phone,
      orderRef: 'OTP-LOGIN',
      vars: { otp: code, phone },
      channels: ['SMS', 'WHATSAPP'],
    });
    const smsLive = Boolean(process.env.SMS_API_URL);
    return NextResponse.json({
      ok: true,
      phone,
      smsMode: smsLive ? 'live' : 'sandbox',
      devOtp: smsLive ? undefined : code,
      message: smsLive ? 'OTP sent to your mobile number.' : 'OTP generated (Test Mode — shown on screen).',
    });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : 'Invalid phone number' }, { status: 400 });
  }
}
