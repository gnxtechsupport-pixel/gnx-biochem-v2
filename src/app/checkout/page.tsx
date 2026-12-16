'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import type { CheckoutQuote, Order } from '@/types';
import { useStore } from '@/context/StoreContext';
import { formatINR, GNX_PHONE, productNameById } from '@/lib/i18n';
import { InvoiceModal } from '@/components/InvoiceModal';

interface RazorpayInstance {
  open(): void;
  on(
    event: 'payment.failed',
    cb: (resp: { error?: { description?: string; reason?: string; code?: string } }) => void
  ): void;
}

declare global {
  interface Window {
    Razorpay?: new (opts: Record<string, unknown>) => RazorpayInstance;
  }
}

export default function CheckoutPage() {
  const { lang, cart, t, clearCart, customerToken, customerProfile, setCustomerSession } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [crop, setCrop] = useState('');
  const [acres, setAcres] = useState('');
  const [gstin, setGstin] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'ONLINE' | 'COD'>('ONLINE');
  const [codOtpSent, setCodOtpSent] = useState(false);
  const [codOtpInput, setCodOtpInput] = useState('');
  const [codOtpMsg, setCodOtpMsg] = useState('');
  const [codOtpBusy, setCodOtpBusy] = useState(false);
  const [couponInput, setCouponInput] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [quote, setQuote] = useState<CheckoutQuote | null>(null);
  const [err, setErr] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [showInvoice, setShowInvoice] = useState(false);

  useEffect(() => {
    if (customerProfile) {
      if (customerProfile.name) setName(customerProfile.name);
      if (customerProfile.phone) setPhone(customerProfile.phone);
      if (customerProfile.email) setEmail(customerProfile.email);
      if (customerProfile.crop) setCrop(customerProfile.crop);
      if (customerProfile.acres) setAcres(customerProfile.acres);
      if (customerProfile.gstin) setGstin(customerProfile.gstin);
      const defAddr = customerProfile.addresses.find(a => a.isDefault) || customerProfile.addresses[0];
      if (defAddr) {
        setAddress(defAddr.address);
        setCity(defAddr.city);
        setState(defAddr.state);
        setPincode(defAddr.pincode);
      }
      return;
    }
    try {
      const u = JSON.parse(localStorage.getItem('gnxUser') || '{}');
      if (u.name) setName(u.name);
      if (u.phone) setPhone(u.phone);
      if (u.email) setEmail(u.email);
      if (u.address) setAddress(u.address);
      if (u.pincode) setPincode(u.pincode);
      if (u.city) setCity(u.city);
      if (u.state) setState(u.state);
      if (u.crop) setCrop(u.crop);
      if (u.acres) setAcres(u.acres);
      if (u.gstin) setGstin(u.gstin);
    } catch { /* ignore */ }
  }, [customerProfile]);

  const refreshQuote = useCallback(async () => {
    if (!cart.length) return;
    const r = await fetch('/api/checkout/quote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: cart.map(i => ({ id: i.id, size: i.size, qty: i.qty })),
        pincode, state, couponCode, paymentMethod,
      }),
    });
    const d = await r.json();
    if (!r.ok) { setErr(d.error || 'Could not calculate total'); return; }
    setErr('');
    setQuote(d);
    if (d.shippingMeta?.valid && !state) setState(d.shippingMeta.state || '');
  }, [cart, pincode, state, couponCode, paymentMethod]);

  useEffect(() => {
    refreshQuote();
  }, [refreshQuote]);

  const cleanCheckoutPhone = phone.replace(/\D/g, '').slice(-10);
  const isCodPhoneVerified = Boolean(customerToken && customerProfile?.phone && customerProfile.phone === cleanCheckoutPhone);

  const sendCodOtp = async (mobile10: string) => {
    setCodOtpBusy(true);
    setErr('');
    setCodOtpMsg('');
    try {
      const r = await fetch('/api/customer/otp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: mobile10 }),
      });
      const d = await r.json();
      if (!r.ok) {
        setErr(d.error || 'Could not send OTP to your mobile number.');
        return false;
      }
      setCodOtpSent(true);
      setCodOtpInput('');
      setCodOtpMsg(d.message || `6-digit OTP sent to +91 ${mobile10}`);
      return true;
    } finally {
      setCodOtpBusy(false);
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '').slice(-10);
    const cleanPin = pincode.replace(/\D/g, '');
    if (!name.trim() || !/^[6-9]\d{9}$/.test(cleanPhone) || !address.trim() || !/^[1-9]\d{5}$/.test(cleanPin)) {
      setErr('Please enter Name, valid 10-digit Indian Mobile Number (starting with 6–9), Full Address, and 6-digit Pincode.');
      return;
    }

    // Require mobile OTP verification for guest COD orders to prevent fake COD orders
    if (paymentMethod === 'COD' && !isCodPhoneVerified) {
      if (!codOtpSent) {
        await sendCodOtp(cleanPhone);
        return;
      }
      if (!/^\d{6}$/.test(codOtpInput.trim())) {
        setErr('Please enter the 6-digit OTP sent to your mobile number to confirm your COD order.');
        return;
      }
    }

    const customer = { name: name.trim(), phone: cleanPhone, email: email.trim(), address: address.trim(), city: city.trim(), state: state.trim(), pincode: cleanPin, crop: crop.trim(), acres: acres.trim(), gstin: gstin.trim().toUpperCase() };
    try { localStorage.setItem('gnxUser', JSON.stringify(customer)); } catch { /* ignore */ }

    setSubmitting(true);
    setErr('');
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (customerToken) headers.Authorization = `Bearer ${customerToken}`;
      const r = await fetch('/api/orders', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          customer,
          items: cart.map(i => ({ id: i.id, size: i.size, qty: i.qty })),
          couponCode,
          paymentMethod,
          ...(paymentMethod === 'COD' && !isCodPhoneVerified ? { codOtp: codOtpInput.trim() } : {}),
        }),
      });
      const data = await r.json();
      if (!r.ok) {
        if (data.requiresCodOtp && !codOtpSent) {
          await sendCodOtp(cleanPhone);
          setSubmitting(false);
          return;
        }
        throw new Error(data.error || 'Order creation failed');
      }

      if (paymentMethod === 'COD') {
        if (data.customerToken && data.customerProfile) {
          setCustomerSession(data.customerToken, data.customerProfile);
        }
        clearCart();
        setPlacedOrder(data.order);
        setSubmitting(false);
      } else if (data.payment?.mode === 'razorpay') {
        if (!window.Razorpay) {
          setErr('Payment gateway is still loading or blocked by your browser. Please refresh the page and try again.');
          setSubmitting(false);
          return;
        }
        const keyId = data.payment.keyId || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || '';
        if (!keyId) {
          setErr('Razorpay checkout key is not configured.');
          setSubmitting(false);
          return;
        }
        const rzp = new window.Razorpay({
          key: keyId,
          amount: data.payment.amountPaise,
          currency: data.payment.currency || 'INR',
          order_id: data.payment.razorpayOrderId,
          name: 'GNX Biochem',
          description: `Order ${data.order.id}`,
          prefill: { name: customer.name, email: customer.email, contact: customer.phone },
          theme: { color: '#138808' },
          handler: async (rzpResp: Record<string, string>) => {
            try {
              const vr = await fetch('/api/payments/verify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  orderId: data.order.id,
                  razorpay_order_id: rzpResp.razorpay_order_id,
                  razorpay_payment_id: rzpResp.razorpay_payment_id,
                  razorpay_signature: rzpResp.razorpay_signature,
                }),
              });
              const vd = await vr.json();
              if (vr.ok && vd.ok) {
                if (vd.customerToken && vd.customerProfile) {
                  setCustomerSession(vd.customerToken, vd.customerProfile);
                }
                clearCart();
                setPlacedOrder(vd.order);
              } else {
                setErr(vd.error || 'Payment verification failed. Please contact support with your payment reference.');
              }
            } catch {
              setErr('Unable to verify payment due to a network error. Please contact support before retrying.');
            } finally {
              setSubmitting(false);
            }
          },
          modal: {
            ondismiss: () => {
              setSubmitting(false);
              setErr('Payment was cancelled. Your cart items are still saved — click Place Order to try again.');
            },
          },
        });
        rzp.on('payment.failed', failResp => {
          setSubmitting(false);
          const msg = failResp?.error?.description || failResp?.error?.reason || 'Payment failed. Please try again or choose another payment method.';
          setErr(msg);
        });
        rzp.open();
      } else if (data.payment?.mode === 'sandbox') {
        const vr = await fetch('/api/payments/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId: data.order.id, razorpay_order_id: data.payment?.razorpayOrderId }),
        });
        const vd = await vr.json();
        if (vr.ok) {
          if (vd.customerToken && vd.customerProfile) {
            setCustomerSession(vd.customerToken, vd.customerProfile);
          }
          clearCart();
          setPlacedOrder(vd.order || data.order);
        } else {
          setErr(vd.error || 'Sandbox payment verification failed.');
        }
        setSubmitting(false);
      } else {
        setErr('Unable to initialize online payment. Please try again.');
        setSubmitting(false);
      }
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Checkout failed');
      setSubmitting(false);
    }
  };

  if (placedOrder) {
    const lines = placedOrder.items.map(i => `• ${i.name} (${i.size}) x ${i.qty} — ${formatINR(i.lineTotal)}`).join('\n');
    const waMsg = `Hi GNX Biochem, I placed Order ${placedOrder.id} (${placedOrder.paymentMethod}).\n\n${lines}\n\nTotal: ${formatINR(placedOrder.pricing.grandTotal)}`;
    return (
      <>
        <div className="wrap checkoutbox">
          <div className="thanks">
            <div className="tick">✓</div>
            <h2>{t('order_placed')}</h2>
            <p className="muted" style={{ maxWidth: 500, margin: '8px auto 4px' }}>
              {t('order_saved_eta')} <b>{placedOrder.etaDays}</b>
            </p>
            <div className="order-card" style={{ textAlign: 'left', marginTop: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                <div><b>Order ID:</b> {placedOrder.id}<br /><small className="muted">{t('invoice_lbl')}: {placedOrder.invoiceNo}</small></div>
                <div style={{ textAlign: 'right' }}><b>{formatINR(placedOrder.pricing.grandTotal)}</b><br /><span className="pill green">{placedOrder.paymentStatus}</span></div>
              </div>
            </div>
            <div style={{ marginTop: 14, padding: '10px 14px', borderRadius: 12, background: '#edf8ea', border: '1px solid rgba(19,136,8,.2)', fontSize: 13.5, color: '#0b5a2a' }}>
              ✓ Your GNX Kisan Account (<b>+91 {placedOrder.customer.phone}</b>) is ready — view orders &amp; GST invoices anytime in{' '}
              <Link href="/account" style={{ fontWeight: 700, textDecoration: 'underline', color: '#0b5a2a' }}>{t('f_myacct')}</Link>.
            </div>
            <div style={{ marginTop: 20, display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button type="button" className="btn" onClick={() => setShowInvoice(true)}>🧾 {t('print_inv')}</button>
              <Link className="btn clay" href={`/track?q=${encodeURIComponent(placedOrder.id)}&phone=${encodeURIComponent(placedOrder.customer.phone)}`}>{t('track_this')}</Link>
              <Link className="btn ghost" href="/account">{t('f_myacct')}</Link>
              <a className="btn ghost" href={`https://wa.me/${GNX_PHONE}?text=${encodeURIComponent(waMsg)}`} target="_blank" rel="noopener noreferrer">{t('send_wa')}</a>
            </div>
          </div>
        </div>
        <InvoiceModal order={showInvoice ? placedOrder : null} onClose={() => setShowInvoice(false)} />
      </>
    );
  }

  return (
    <>
      <section className="phead">
        <div className="wrap">
          <div className="crumbs"><Link href="/">{t('nav_home')}</Link> / <Link href="/cart">{t('cart')}</Link> / <span>{t('checkout_title')}</span></div>
          <h1>{t('checkout_title')}</h1>
        </div>
      </section>
      <div className="wrap checkoutbox">
        {!cart.length ? (
          <div className="empty">
            <h2>{t('cart_empty_t')}</h2>
            <Link className="btn" href="/shop" style={{ marginTop: 16 }}>{t('browse')}</Link>
          </div>
        ) : (
          <div className="checkout-grid">
            <div className="co-form">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
                <h2 style={{ fontSize: 24 }}>{t('delivery_details')}</h2>
                {!customerProfile && (
                  <Link href="/account" style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--clay)' }}>
                    {t('have_account_otp')}
                  </Link>
                )}
              </div>
              {customerProfile && customerProfile.addresses.length > 0 && (
                <div style={{ marginBottom: 14 }}>
                  <div className="muted" style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>{t('saved_addr_tap')}</div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {customerProfile.addresses.map(a => (
                      <button
                        key={a.id}
                        type="button"
                        className={`chip${address === a.address && pincode === a.pincode ? ' active' : ''}`}
                        onClick={() => {
                          setName(a.name || customerProfile.name);
                          setPhone(a.phone || customerProfile.phone);
                          setAddress(a.address);
                          setCity(a.city);
                          setState(a.state);
                          setPincode(a.pincode);
                        }}
                      >
                        📍 {a.label} ({a.city} - {a.pincode})
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <form name="checkout_form" onSubmit={handlePlaceOrder}>
                <input placeholder={t('ph_fullname')} value={name} onChange={e => setName(e.target.value)} required />
                <div className="co-row" style={{ gridTemplateColumns: '1fr 1fr' }}>
                  <input
                    type="tel"
                    inputMode="numeric"
                    minLength={10}
                    maxLength={10}
                    pattern="[6-9][0-9]{9}"
                    placeholder={t('ph_mobile10')}
                    value={phone}
                    onChange={e => {
                      const next = e.target.value.replace(/\D/g, '').slice(0, 10);
                      setPhone(next);
                      if (codOtpSent) {
                        setCodOtpSent(false);
                        setCodOtpInput('');
                        setCodOtpMsg('');
                      }
                    }}
                    required
                  />
                  <input type="email" placeholder={t('ph_email_opt')} value={email} onChange={e => setEmail(e.target.value)} />
                </div>
                <textarea rows={3} placeholder={t('ph_address')} value={address} onChange={e => setAddress(e.target.value)} required />
                <div className="co-row">
                  <input maxLength={6} inputMode="numeric" placeholder={t('ph_pincode')} value={pincode} onChange={e => setPincode(e.target.value)} required />
                  <input placeholder={t('ph_city')} value={city} onChange={e => setCity(e.target.value)} required />
                  <input placeholder={t('ph_state')} value={state} onChange={e => setState(e.target.value)} required />
                </div>
                <div className="co-row" style={{ gridTemplateColumns: '1.3fr 1fr' }}>
                  <input placeholder={t('ph_crop_opt')} value={crop} onChange={e => setCrop(e.target.value)} />
                  <input placeholder={t('ph_acres_opt')} value={acres} onChange={e => setAcres(e.target.value)} />
                </div>
                <input placeholder={t('ph_gstin_opt')} value={gstin} onChange={e => setGstin(e.target.value)} style={{ textTransform: 'uppercase' }} />

                <h3 style={{ fontSize: 18, margin: '14px 0 4px' }}>{t('choose_pay')}</h3>
                <div className="pay-modes">
                  <label className={`pay-opt${paymentMethod === 'ONLINE' ? ' active' : ''}`}>
                    <input
                      type="radio"
                      checked={paymentMethod === 'ONLINE'}
                      onChange={() => {
                        setPaymentMethod('ONLINE');
                        setCodOtpSent(false);
                        setCodOtpInput('');
                        setErr('');
                      }}
                    />
                    <div><strong>{t('pay_online')}</strong><small>{t('pay_online_sub')}</small></div>
                  </label>
                  <label className={`pay-opt${paymentMethod === 'COD' ? ' active' : ''}`}>
                    <input
                      type="radio"
                      checked={paymentMethod === 'COD'}
                      onChange={() => {
                        setPaymentMethod('COD');
                        setErr('');
                      }}
                    />
                    <div><strong>{t('pay_cod')}</strong><small>{t('pay_cod_sub')}</small></div>
                  </label>
                </div>

                {paymentMethod === 'COD' && (
                  <div style={{ margin: '12px 0', padding: '12px 14px', borderRadius: 12, background: isCodPhoneVerified ? '#edf8ea' : '#fff7ed', border: `1px solid ${isCodPhoneVerified ? 'rgba(19,136,8,.25)' : 'rgba(232,112,15,.3)'}`, fontSize: 13.5 }}>
                    {isCodPhoneVerified ? (
                      <div style={{ color: '#0b5a2a', fontWeight: 600 }}>
                        ✓ Mobile <b>+91 {cleanCheckoutPhone}</b> is verified — ready for instant Cash on Delivery checkout.
                      </div>
                    ) : !codOtpSent ? (
                      <div style={{ color: '#9a3412' }}>
                        🔒 <b>Mobile OTP Verification Required for COD:</b> To prevent fake orders, we verify your mobile number via 6-digit OTP and automatically create your GNX Kisan Account.
                      </div>
                    ) : (
                      <div>
                        <div style={{ color: '#0b5a2a', fontWeight: 600, marginBottom: 8 }}>
                          ✓ {codOtpMsg || `6-digit OTP sent to +91 ${cleanCheckoutPhone}`}
                        </div>
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                          <input
                            inputMode="numeric"
                            maxLength={6}
                            autoComplete="one-time-code"
                            placeholder="Enter 6-digit OTP"
                            value={codOtpInput}
                            onChange={e => setCodOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                            style={{ flex: 1, minWidth: 160, letterSpacing: '0.18em', fontWeight: 700, textAlign: 'center', marginBottom: 0 }}
                            required
                          />
                          <button
                            type="button"
                            className="btn ghost"
                            style={{ padding: '10px 14px', fontSize: 12.5 }}
                            disabled={codOtpBusy}
                            onClick={() => sendCodOtp(cleanCheckoutPhone)}
                          >
                            {codOtpBusy ? 'Sending…' : 'Resend OTP'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {err && <p className="co-err">{err}</p>}
                <button className="btn clay block" type="submit" disabled={submitting || codOtpBusy} style={{ marginTop: 6, fontSize: 16, padding: 15 }}>
                  {submitting || codOtpBusy
                    ? t('processing')
                    : paymentMethod === 'COD'
                      ? isCodPhoneVerified
                        ? `${t('place_cod')} · ${quote ? formatINR(quote.pricing.grandTotal) : ''}`
                        : codOtpSent
                          ? `Verify OTP & Confirm COD · ${quote ? formatINR(quote.pricing.grandTotal) : ''}`
                          : `Verify Mobile via OTP & Place COD · ${quote ? formatINR(quote.pricing.grandTotal) : ''}`
                      : `${t('pay_securely')} · ${quote ? formatINR(quote.pricing.grandTotal) : ''}`}
                </button>
              </form>
            </div>

            <div className="co-summary">
              <div className="summary">
                <h3 style={{ fontSize: 20, marginBottom: 12 }}>{t('order_summary')}</h3>
                {quote && (
                  <div className="freeship-bar" style={quote.pricing.freeShippingUnlocked ? undefined : { background: '#fff7e6', borderColor: '#f2d184', color: '#7a4f01' }}>
                    {quote.pricing.freeShippingUnlocked
                      ? t('free_ship_unlocked')
                      : `${t('free_ship_add_pre')} ${formatINR(quote.pricing.freeShippingRemaining)} ${t('free_ship_add_post')}`}
                  </div>
                )}
                {(quote?.items || []).map(i => (
                  <div key={`${i.id}-${i.size}`} className="co-line">
                    <img src={`/assets/img/${i.img}`} alt="" />
                    <div><b>{productNameById(lang, i.id, i.name)}</b><div className="muted">{i.size} × {i.qty} · HSN {i.hsn}</div></div>
                    <span>{formatINR(i.lineTotal)}</span>
                  </div>
                ))}

                <div className="coupon-box">
                  <input placeholder={t('coupon_ph')} value={couponInput} onChange={e => setCouponInput(e.target.value)} />
                  <button type="button" className="btn" style={{ padding: '8px 14px', fontSize: 13 }} onClick={() => setCouponCode(couponInput.trim().toUpperCase())}>{t('apply_btn')}</button>
                </div>
                <div className="coupon-chips">
                  {['KISAN10', 'GNX100', 'FREESHIP'].map(cc => (
                    <button key={cc} type="button" className="coupon-chip" onClick={() => { setCouponInput(cc); setCouponCode(cc); }}>{cc}</button>
                  ))}
                </div>
                {quote?.couponError && <div className="coupon-msg err">{quote.couponError}</div>}
                {quote?.couponApplied && <div className="coupon-msg ok">✓ {quote.couponApplied.code} {t('applied_lbl')}</div>}

                {quote && (
                  <>
                    <div className="row"><span>{t('subtotal')}</span><b>{formatINR(quote.pricing.subtotal)}</b></div>
                    {quote.pricing.discount > 0 && <div className="row" style={{ color: '#1b6b33' }}><span>{t('discount_lbl')}</span><b>− {formatINR(quote.pricing.discount)}</b></div>}
                    <div className="row"><span>{t('delivery')} ({quote.pricing.totalWeightKg} kg)</span><b>{quote.pricing.shipping === 0 ? t('free_lbl') : formatINR(quote.pricing.shipping)}</b></div>
                    {quote.pricing.codFee > 0 && <div className="row"><span>{t('cod_fee')}</span><b>{formatINR(quote.pricing.codFee)}</b></div>}
                    <div className="row total"><span>{t('total')}</span><span>{formatINR(quote.pricing.grandTotal)}</span></div>
                    <div className="gst-box">
                      <div className="row"><span>{t('taxable_val')}</span><span>{formatINR(quote.pricing.taxableValue)}</span></div>
                      {quote.pricing.igst > 0
                        ? <div className="row"><span>IGST</span><span>{formatINR(quote.pricing.igst)}</span></div>
                        : <div className="row"><span>CGST + SGST</span><span>{formatINR(quote.pricing.cgst)} + {formatINR(quote.pricing.sgst)}</span></div>}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
