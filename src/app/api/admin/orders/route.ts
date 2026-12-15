import { NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/auth';
import { buildCheckoutQuote } from '@/lib/commerce';
import { pushInvoiceToGnxOneErp } from '@/lib/erp';
import { dbCreateOrder, dbGetSettings, dbUpdateOrderErpSync } from '@/lib/pg';

export async function POST(req: Request) {
  if (!verifyAdminToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  const cust = body.customer || {};
  const phoneDigits = String(cust.phone || '').replace(/\D/g, '').slice(-10);
  if (!cust.name || phoneDigits.length !== 10 || !cust.address || !/^[1-9]\d{5}$/.test(String(cust.pincode || '').trim())) {
    return NextResponse.json({ error: 'Valid Name, 10-digit Phone, Address, and 6-digit Pincode are required.' }, { status: 400 });
  }
  const quote = await buildCheckoutQuote({
    items: body.items,
    pincode: cust.pincode,
    state: cust.state,
    couponCode: body.couponCode,
    paymentMethod: body.paymentMethod,
  });
  if (quote.error) return NextResponse.json({ error: quote.error }, { status: 400 });

  const order = await dbCreateOrder({
    source: 'Admin',
    paymentMethod: body.paymentMethod === 'COD' ? 'COD' : 'ONLINE',
    couponCode: quote.couponApplied?.code || '',
    razorpayOrderId: null,
    adminNotes: body.adminNotes || 'Created via Phone / WhatsApp Desk',
    etaDays: quote.shippingMeta.etaDays || '3–5 days',
    items: quote.items,
    pricing: quote.pricing,
    customer: {
      name: String(cust.name).trim(), phone: phoneDigits, email: String(cust.email || '').trim(),
      address: String(cust.address).trim(), city: String(cust.city || '').trim(),
      state: String(cust.state || quote.shippingMeta.state || '').trim(),
      pincode: String(cust.pincode).trim(), crop: String(cust.crop || '').trim(),
      acres: String(cust.acres || '').trim(), gstin: String(cust.gstin || '').trim().toUpperCase(),
    },
  });
  let finalOrder = order;
  const settings = await dbGetSettings();
  if (settings.erpAutoSync && settings.erpEndpointUrl) {
    const erpRes = await pushInvoiceToGnxOneErp(order, settings);
    finalOrder = (await dbUpdateOrderErpSync(order.id, { status: erpRes.status, voucherNo: erpRes.voucherNo, error: erpRes.error })) || order;
  }
  return NextResponse.json({ order: finalOrder }, { status: 201 });
}
