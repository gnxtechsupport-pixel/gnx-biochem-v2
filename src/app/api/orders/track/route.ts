import { NextResponse } from 'next/server';
import { verifyCustomerToken } from '@/lib/auth';
import { dbFindOrdersByQuery } from '@/lib/pg';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const rawOrderRef = (searchParams.get('orderId') || searchParams.get('q') || '').trim();
  const rawPhone = (searchParams.get('phone') || '').replace(/\D/g, '').slice(-10);

  // Case 1: Authenticated customer session — ONLY return orders owned by this customer's phone
  const sess = verifyCustomerToken(req.headers.get('authorization'));
  if (sess) {
    const myOrders = await dbFindOrdersByQuery(sess.phone);
    if (!rawOrderRef) {
      return NextResponse.json({ orders: myOrders, verifiedBy: 'session' });
    }
    const cleanRef = rawOrderRef.toLowerCase();
    const matched = myOrders.filter(
      o =>
        o.id.toLowerCase() === cleanRef ||
        o.invoiceNo.toLowerCase() === cleanRef ||
        (cleanRef.replace(/\D/g, '').slice(-10) === sess.phone && cleanRef.replace(/\D/g, '').length >= 10)
    );
    return NextResponse.json({ orders: matched, verifiedBy: 'session' });
  }

  // Case 2: Guest tracking — MUST provide BOTH Order ID / Invoice No AND matching 10-digit Mobile Number
  if (!rawOrderRef || rawPhone.length !== 10) {
    return NextResponse.json(
      {
        orders: [],
        requiresVerification: true,
        error: 'Please enter both your Order ID (or Invoice No) and your registered 10-digit mobile number to track your order.',
      },
      { status: 400 }
    );
  }

  const cleanRef = rawOrderRef.toLowerCase();
  const candidates = await dbFindOrdersByQuery(rawOrderRef);
  const matched = candidates.filter(o => {
    const orderPhone = String(o.customer.phone || '').replace(/\D/g, '').slice(-10);
    const idMatch = o.id.toLowerCase() === cleanRef || o.invoiceNo.toLowerCase() === cleanRef;
    return idMatch && orderPhone === rawPhone;
  });

  return NextResponse.json({ orders: matched, verifiedBy: 'order_and_phone' });
}
