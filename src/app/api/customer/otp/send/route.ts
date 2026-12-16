import { NextResponse } from 'next/server';
import { triggerNotification } from '@/lib/notify-dispatch';
import { dbCreateCustomerOtp } from '@/lib/pg';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const smsLive = Boolean((process.env.SMS_API_URL || '').trim());
    const waLive = Boolean(
      (process.env.WHATSAPP_API_URL || '').trim() ||
        ((process.env.WATI_API_ENDPOINT || '').trim() && (process.env.WATI_API_TOKEN || '').trim())
    );
    const hasLiveChannel = smsLive || waLive;

    if (!hasLiveChannel) {
      return NextResponse.json(
        {
          ok: false,
          gatewayUnavailable: true,
          error:
            'SMS / WhatsApp OTP delivery is not configured yet. For security, OTP codes are never displayed on the website. Please track your order using your Order ID and Mobile Number, or contact our Kisan Helpline.',
        },
        { status: 503 }
      );
    }

    const { phone, code } = await dbCreateCustomerOtp(String(body.phone || ''));
    const channels: ('SMS' | 'WHATSAPP')[] = [];
    if (smsLive) channels.push('SMS');
    if (waLive) channels.push('WHATSAPP');

    const logs = await triggerNotification({
      eventKey: 'otp_login',
      phone,
      orderRef: 'OTP-LOGIN',
      vars: { otp: code, phone },
      channels,
    });

    const delivered = logs.some(l => l.status.startsWith('Sent'));
    if (!delivered) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Could not deliver OTP to your mobile right now. Please try again in a moment.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      phone,
      smsMode: 'live',
      message: smsLive && waLive
        ? 'OTP sent to your mobile via SMS & WhatsApp.'
        : waLive
          ? 'OTP sent to your WhatsApp number.'
          : 'OTP sent to your mobile via SMS.',
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Invalid phone number' },
      { status: 400 }
    );
  }
}
