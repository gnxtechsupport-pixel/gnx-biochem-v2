import { NextResponse } from 'next/server';
import { buildCheckoutQuote, createRazorpayOrder, RazorpayGatewayError } from '@/lib/commerce';
import { pushInvoiceToGnxOneErp } from '@/lib/erp';
import { triggerOrderNotification } from '@/lib/notify-dispatch';
import { dbCreateOrder, dbGetSettings, dbUpdateOrderErpSync } from '@/lib/pg';

export async function POST(req: Request) {
  const body = await req.json();
  const cust = body.customer || {};
  const phoneDigits = String(cust.phone || '').replace(/\D/g, '').slice(-10);
  if (!cust.name || phoneDigits.length !== 10 || !cust.address || !/^[1-9]\d{5}$/.test(String(cust.pincode || '').trim())) {
    return NextResponse.json({ error: 'Please enter valid Name, 10-digit Mobile Number, Full Address, and 6-digit Pincode.' }, { status: 400 });
  }
  if (cust.gstin && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/i.test(String(cust.gstin).trim())) {
    return NextResponse.json({ error: 'Invalid GSTIN format (expected 15 characters, e.g., 27AAJCG0045R1Z7).' }, { status: 400 });
  }

  const quote = await buildCheckoutQuote({
    items: body.items,
    pincode: cust.pincode,
    state: cust.state,
    couponCode: body.couponCode,
    paymentMethod: body.paymentMethod,
  });
  if (quote.error) return NextResponse.json({ error: quote.error }, { status: 400 });
  if (quote.codWarning && body.paymentMethod === 'COD') {
    return NextResponse.json({ error: quote.codWarning }, { status: 400 });
  }

  const paymentMethod: 'COD' | 'ONLINE' = body.paymentMethod === 'COD' ? 'COD' : 'ONLINE';
  const cleanCustomer = {
    name: String(cust.name).trim(),
    phone: phoneDigits,
    email: String(cust.email || '').trim(),
    address: String(cust.address).trim(),
    city: String(cust.city || '').trim(),
    state: String(cust.state || quote.shippingMeta.state || '').trim(),
    pincode: String(cust.pincode).trim(),
    crop: String(cust.crop || '').trim(),
    acres: String(cust.acres || '').trim(),
    gstin: String(cust.gstin || '').trim().toUpperCase(),
  };

  let rzpInfo = null;
  if (paymentMethod === 'ONLINE') {
    try {
      rzpInfo = await createRazorpayOrder(quote.pricing.grandTotal, 'rcpt_' + Date.now(), {
        phone: cleanCustomer.phone,
        pincode: cleanCustomer.pincode,
        crop: cleanCustomer.crop,
      });
    } catch (ex: unknown) {
      if (ex instanceof RazorpayGatewayError) {
        return NextResponse.json(
          { error: ex.message, code: ex.statusCode === 401 ? 'PAYMENT_GATEWAY_AUTH' : 'PAYMENT_GATEWAY_ERROR' },
          { status: ex.statusCode }
        );
      }
      return NextResponse.json({ error: 'Unable to initialize Razorpay payment order.' }, { status: 500 });
    }
  }

  const order = await dbCreateOrder({
    source: 'Website',
    paymentMethod,
    couponCode: quote.couponApplied?.code || '',
    razorpayOrderId: rzpInfo?.razorpayOrderId || null,
    etaDays: quote.shippingMeta.etaDays || '3–5 days',
    items: quote.items,
    pricing: quote.pricing,
    customer: cleanCustomer,
  });

  let finalOrder = order;
  if (paymentMethod === 'COD') {
    const settings = await dbGetSettings();
    if (settings.erpAutoSync && settings.erpEndpointUrl) {
      const erpRes = await pushInvoiceToGnxOneErp(order, settings);
      finalOrder = (await dbUpdateOrderErpSync(order.id, { status: erpRes.status, voucherNo: erpRes.voucherNo, error: erpRes.error })) || order;
    }
    await triggerOrderNotification(finalOrder, 'order_confirmed');
  }

  return NextResponse.json({ order: finalOrder, payment: rzpInfo }, { status: 201 });
}
