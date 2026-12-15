import { NextResponse } from 'next/server';
import { verifyRazorpayWebhookSignature } from '@/lib/commerce';
import { dbGetOrders, dbUpdateOrder } from '@/lib/pg';

export async function POST(req: Request) {
  const rawBody = await req.text();
  const signature = req.headers.get('x-razorpay-signature') || '';
  if (!verifyRazorpayWebhookSignature(rawBody, signature)) {
    return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 400 });
  }

  let body: { event?: string; payload?: { payment?: { entity?: { id?: string; order_id?: string } } } };
  try {
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const payEntity = body?.payload?.payment?.entity;
  if (body.event === 'payment.captured' && payEntity?.order_id) {
    const orders = await dbGetOrders();
    const found = orders.find(o => o.razorpayOrderId === payEntity.order_id);
    if (found && found.status === 'Pending Payment') {
      await dbUpdateOrder(found.id, {
        status: 'Confirmed',
        paymentStatus: 'Paid (Webhook Confirmed)',
        razorpayPaymentId: payEntity.id,
        note: 'Payment confirmed via Razorpay webhook',
      });
    }
  }
  return NextResponse.json({ received: true });
}
