import { NextResponse } from 'next/server';
import { triggerNotification } from '@/lib/notify-dispatch';
import { dbAddEnquiry } from '@/lib/pg';

export async function POST(req: Request) {
  const body = await req.json();
  if (!body.name || !body.phone) {
    return NextResponse.json({ error: 'Name and phone number are required.' }, { status: 400 });
  }
  const enquiry = await dbAddEnquiry(body);
  const phone = String(enquiry.phone || '').replace(/\D/g, '').slice(-10);
  if (phone.length === 10) {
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
  }
  return NextResponse.json({ enquiry }, { status: 201 });
}
