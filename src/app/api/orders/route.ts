import { NextResponse } from 'next/server';
import { signCustomerToken, verifyCustomerToken } from '@/lib/auth';
import { buildCheckoutQuote, createRazorpayOrder, RazorpayGatewayError } from '@/lib/commerce';
import { pushInvoiceToGnxOneErp } from '@/lib/erp';
import { triggerOrderNotification } from '@/lib/notify-dispatch';
import {
  dbCreateOrder,
  dbGetSettings,
  dbUpdateOrderErpSync,
  dbUpsertCustomerFromOrder,
  dbVerifyCustomerOtp,
} from '@/lib/pg';

export async function POST(req: Request) {
  const body = await req.json();
  const cust = body.customer || {};
  const rawDigits = String(cust.phone || '').replace(/\D/g, '');
  const phoneDigits =
    rawDigits.length === 12 && rawDigits.startsWith('91')
      ? rawDigits.slice(2)
      : rawDigits.length === 11 && rawDigits.startsWith('0')
        ? rawDigits.slice(1)
        : rawDigits;

  if (
    !String(cust.name || '').trim() ||
    !/^[6-9]\d{9}$/.test(phoneDigits) ||
    !String(cust.address || '').trim() ||
    !/^[1-9]\d{5}$/.test(String(cust.pincode || '').trim())
  ) {
    return NextResponse.json(
      { error: 'Please enter valid Name, 10-digit Indian Mobile Number, Full Address, and 6-digit Pincode.' },
      { status: 400 }
    );
  }
  if (cust.gstin && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/i.test(String(cust.gstin).trim())) {
    return NextResponse.json(
      { error: 'Invalid GSTIN format (expected 15 characters, e.g., 27AAJCG0045R1Z7).' },
      { status: 400 }
    );
  }

  const paymentMethod: 'COD' | 'ONLINE' = body.paymentMethod === 'COD' ? 'COD' : 'ONLINE';

  // Verify mobile ownership for COD orders to prevent fake/fraudulent COD orders
  const sess = verifyCustomerToken(req.headers.get('authorization'));
  let isPhoneVerified = Boolean(sess && sess.phone === phoneDigits);

  if (paymentMethod === 'COD' && !isPhoneVerified) {
    const codOtp = String(body.codOtp || '').trim();
    if (!/^\d{6}$/.test(codOtp)) {
      return NextResponse.json(
        {
          error: 'Mobile OTP verification is required to place a Cash on Delivery (COD) order.',
          requiresCodOtp: true,
        },
        { status: 403 }
      );
    }
    const otpCheck = await dbVerifyCustomerOtp(phoneDigits, codOtp);
    if (!otpCheck.ok) {
      return NextResponse.json(
        { error: otpCheck.error || 'Invalid or expired OTP. Please verify your mobile number.' },
        { status: 400 }
      );
    }
    isPhoneVerified = true;
  }

  const quote = await buildCheckoutQuote({
    items: body.items,
    pincode: cust.pincode,
    state: cust.state,
    couponCode: body.couponCode,
    paymentMethod,
  });
  if (quote.error) return NextResponse.json({ error: quote.error }, { status: 400 });
  if (quote.codWarning && paymentMethod === 'COD') {
    return NextResponse.json({ error: quote.codWarning }, { status: 400 });
  }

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

  // Automatically create/update the customer's GNX Kisan Account from order details
  const customerProfile = await dbUpsertCustomerFromOrder(cleanCustomer);
  const customerToken = isPhoneVerified ? signCustomerToken(phoneDigits) : undefined;

  let finalOrder = order;
  if (paymentMethod === 'COD') {
    const settings = await dbGetSettings();
    if (settings.erpAutoSync && settings.erpEndpointUrl) {
      const erpRes = await pushInvoiceToGnxOneErp(order, settings);
      finalOrder =
        (await dbUpdateOrderErpSync(order.id, { status: erpRes.status, voucherNo: erpRes.voucherNo, error: erpRes.error })) ||
        order;
    }
    await triggerOrderNotification(finalOrder, 'order_confirmed');
  }

  return NextResponse.json(
    {
      order: finalOrder,
      payment: rzpInfo,
      accountCreated: true,
      ...(customerToken ? { customerToken, customerProfile } : {}),
    },
    { status: 201 }
  );
}
