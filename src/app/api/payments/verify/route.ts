import { NextResponse } from 'next/server';
import { signCustomerToken } from '@/lib/auth';
import { getRazorpayConfig, verifyRazorpaySignature } from '@/lib/commerce';
import { pushInvoiceToGnxOneErp } from '@/lib/erp';
import { triggerOrderNotification } from '@/lib/notify-dispatch';
import { dbGetOrderById, dbGetSettings, dbUpdateOrder, dbUpdateOrderErpSync, dbUpsertCustomerFromOrder } from '@/lib/pg';

export async function POST(req: Request) {
  let body: Record<string, string | undefined>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const orderId = String(body.orderId || '').trim();
  if (!orderId) {
    return NextResponse.json({ error: 'Missing required field: orderId.' }, { status: 400 });
  }

  const order = await dbGetOrderById(orderId);
  if (!order) return NextResponse.json({ error: 'Order not found.' }, { status: 404 });

  const cfg = getRazorpayConfig();
  const rzpOrderId = String(body.razorpay_order_id || '').trim();
  const rzpPaymentId = String(body.razorpay_payment_id || '').trim();
  const rzpSignature = String(body.razorpay_signature || '').trim();

  if (cfg.liveReady) {
    if (!rzpOrderId || !rzpPaymentId || !rzpSignature) {
      return NextResponse.json(
        { error: 'Missing required Razorpay verification fields (razorpay_order_id, razorpay_payment_id, razorpay_signature).' },
        { status: 400 }
      );
    }
    if (order.razorpayOrderId && rzpOrderId !== order.razorpayOrderId) {
      return NextResponse.json({ error: 'Razorpay order ID does not match this order.' }, { status: 400 });
    }
  }

  const valid = verifyRazorpaySignature(
    rzpOrderId || order.razorpayOrderId || '',
    rzpPaymentId || 'pay_sandbox_' + Date.now(),
    rzpSignature
  );
  if (!valid) {
    return NextResponse.json({ error: 'Payment signature verification failed.' }, { status: 400 });
  }

  const updated = await dbUpdateOrder(order.id, {
    status: 'Confirmed',
    paymentStatus: cfg.liveReady ? 'Paid (Razorpay Verified)' : 'Paid (Test Mode Verified)',
    razorpayPaymentId: rzpPaymentId || 'pay_test_' + Date.now(),
    note: 'Online payment verified securely on server',
  });
  let finalOrder = updated;
  let customerProfile = null;
  let customerToken: string | undefined;
  if (updated) {
    let confirmedOrder = updated;
    const settings = await dbGetSettings();
    if (settings.erpAutoSync && settings.erpEndpointUrl) {
      const erpRes = await pushInvoiceToGnxOneErp(updated, settings);
      confirmedOrder = (await dbUpdateOrderErpSync(updated.id, { status: erpRes.status, voucherNo: erpRes.voucherNo, error: erpRes.error })) || updated;
    }
    finalOrder = confirmedOrder;
    customerProfile = await dbUpsertCustomerFromOrder(confirmedOrder.customer);
    if (customerProfile?.phone) {
      customerToken = signCustomerToken(customerProfile.phone);
    }
    await triggerOrderNotification(confirmedOrder, 'order_confirmed');
  }
  return NextResponse.json({
    ok: true,
    verified: true,
    order: finalOrder,
    ...(customerToken && customerProfile ? { customerToken, customerProfile } : {}),
  });
}
