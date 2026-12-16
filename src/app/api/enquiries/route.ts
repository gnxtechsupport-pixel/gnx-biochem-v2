import { NextResponse } from 'next/server';
import { triggerNotification } from '@/lib/notify-dispatch';
import { dbAddEnquiry } from '@/lib/pg';

function normalizeIndianMobile(raw: unknown): string {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}

export async function POST(req: Request) {
  const body = await req.json();
  const name = String(body.name || '').trim();
  const phone = normalizeIndianMobile(body.phone);

  if (!name) {
    return NextResponse.json({ error: 'Please enter your full name.' }, { status: 400 });
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    return NextResponse.json(
      { error: 'Please enter a valid 10-digit Indian mobile number (starting with 6–9).' },
      { status: 400 }
    );
  }

  const enquiry = await dbAddEnquiry({ ...body, name, phone });
  await triggerNotification({
    eventKey: 'dealer_enquiry',
    phone,
    orderRef: enquiry.id,
    vars: {
      customer_name: enquiry.name,
      enquiry_id: enquiry.id,
      district: enquiry.district || 'Your Area',
      phone,
      message: enquiry.message || 'Dealership enquiry',
    },
    channels: ['WHATSAPP', 'SMS'],
  });
  return NextResponse.json({ enquiry }, { status: 201 });
}
