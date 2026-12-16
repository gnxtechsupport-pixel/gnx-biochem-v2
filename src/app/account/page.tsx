'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { CustomerProfile, FarmerReview, Order, Product, ReturnRequest, SavedAddress } from '@/types';
import { useStore } from '@/context/StoreContext';
import { formatINR, GNX_PHONE, productNameById, statusName } from '@/lib/i18n';
import { ProductCard } from '@/components/ProductCard';
import { InvoiceModal } from '@/components/InvoiceModal';

interface AccountData {
  profile: CustomerProfile;
  orders: Order[];
  wishlistProducts: Product[];
  returns: ReturnRequest[];
  myReviews: FarmerReview[];
  stats: {
    totalOrders: number;
    activeShipments: number;
    deliveredOrders: number;
    totalSpent: number;
    savedCount: number;
  };
}

type AccTab = 'orders' | 'addresses' | 'profile' | 'wishlist' | 'support';
const STEPS = ['Placed', 'Confirmed', 'Packed', 'Shipped', 'Delivered'];

export default function CustomerAccountPage() {
  const router = useRouter();
  const { lang, t, customerToken, setCustomerSession, logoutCustomer, reorderOrderItems, showToast, confirmAction } = useStore();

  // OTP Login state
  const [phoneInput, setPhoneInput] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [otpMsg, setOtpMsg] = useState('');
  const [gatewayUnavailable, setGatewayUnavailable] = useState(false);
  const [authErr, setAuthErr] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  // Portal state
  const [data, setData] = useState<AccountData | null>(null);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<AccTab>('orders');
  const [ordFilter, setOrdFilter] = useState('ALL');
  const [invoiceOrder, setInvoiceOrder] = useState<Order | null>(null);

  // Profile form state
  const [pName, setPName] = useState('');
  const [pEmail, setPEmail] = useState('');
  const [pCrop, setPCrop] = useState('');
  const [pAcres, setPAcres] = useState('');
  const [pGstin, setPGstin] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  // Add Address form state
  const [showAddAddr, setShowAddAddr] = useState(false);
  const [aLabel, setALabel] = useState('Farm Plot');
  const [aName, setAName] = useState('');
  const [aPhone, setAPhone] = useState('');
  const [aAddr, setAAddr] = useState('');
  const [aCity, setACity] = useState('');
  const [aState, setAState] = useState('Maharashtra');
  const [aPin, setAPin] = useState('');

  // Return request modal
  const [returnOrder, setReturnOrder] = useState<Order | null>(null);
  const [retReason, setRetReason] = useState('Damaged / Leaked Bottle or Pack');
  const [retDetails, setRetDetails] = useState('');

  const loadAccount = useCallback(async (tok?: string) => {
    const tk = tok || customerToken;
    if (!tk) return;
    setLoading(true);
    try {
      const r = await fetch('/api/customer/me', { headers: { Authorization: `Bearer ${tk}` } });
      if (r.status === 401) {
        logoutCustomer();
        setData(null);
        return;
      }
      const d = (await r.json()) as AccountData;
      setData(d);
      setPName(d.profile.name || '');
      setPEmail(d.profile.email || '');
      setPCrop(d.profile.crop || '');
      setPAcres(d.profile.acres || '');
      setPGstin(d.profile.gstin || '');
      setAName(d.profile.name || '');
      setAPhone(d.profile.phone || '');
    } finally {
      setLoading(false);
    }
  }, [customerToken, logoutCustomer]);

  useEffect(() => {
    if (customerToken) loadAccount(customerToken);
    else setData(null);
  }, [customerToken, loadAccount]);

  const sendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthErr('');
    setOtpMsg('');
    setGatewayUnavailable(false);
    setAuthBusy(true);
    try {
      const r = await fetch('/api/customer/otp/send', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: phoneInput }),
      });
      const d = await r.json();
      if (!r.ok) {
        if (d.gatewayUnavailable) setGatewayUnavailable(true);
        setAuthErr(d.error || 'Could not send OTP');
        return;
      }
      setOtpSent(true);
      setOtpInput('');
      setOtpMsg(d.message || '');
    } finally {
      setAuthBusy(false);
    }
  };

  const verifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthErr('');
    setAuthBusy(true);
    try {
      const r = await fetch('/api/customer/otp/verify', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: phoneInput, otp: otpInput }),
      });
      const d = await r.json();
      if (!r.ok) { setAuthErr(d.error || 'Invalid OTP'); return; }
      setCustomerSession(d.token, d.profile);
      await loadAccount(d.token);
      showToast('Welcome to your GNX Kisan Account!');
    } finally {
      setAuthBusy(false);
    }
  };

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const r = await fetch('/api/customer/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${customerToken}` },
        body: JSON.stringify({ name: pName, email: pEmail, crop: pCrop, acres: pAcres, gstin: pGstin }),
      });
      const d = await r.json();
      if (r.ok && d.profile) {
        setCustomerSession(customerToken, d.profile);
        await loadAccount();
        showToast('✓ Profile saved!');
      }
    } finally {
      setSavingProfile(false);
    }
  };

  const saveAddresses = async (nextAddresses: SavedAddress[], msg: string) => {
    const r = await fetch('/api/customer/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${customerToken}` },
      body: JSON.stringify({ addresses: nextAddresses }),
    });
    const d = await r.json();
    if (r.ok && d.profile) {
      setCustomerSession(customerToken, d.profile);
      await loadAccount();
      showToast(msg);
    }
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data) return;
    const newAddr: SavedAddress = {
      id: 'addr-' + Date.now(),
      label: aLabel.trim() || 'Farm / Home',
      name: aName.trim(),
      phone: aPhone.replace(/\D/g, '').slice(-10) || data.profile.phone,
      address: aAddr.trim(),
      city: aCity.trim(),
      state: aState.trim(),
      pincode: aPin.replace(/\D/g, ''),
      isDefault: data.profile.addresses.length === 0,
    };
    await saveAddresses([...data.profile.addresses, newAddr], '✓ Delivery address saved!');
    setAAddr(''); setACity(''); setAPin('');
    setShowAddAddr(false);
  };

  const cancelOrder = async (o: Order) => {
    const isPrepaid = o.paymentMethod !== 'COD' && o.paymentStatus === 'Paid';
    const ok = await confirmAction({
      title: `Cancel Order ${o.id}?`,
      message: isPrepaid
        ? 'Are you sure you want to cancel this order? Any prepaid amount will be refunded to your original payment method within 5–7 working days.'
        : 'Are you sure you want to cancel this order? You can place a new order anytime.',
      confirmLabel: 'Yes, Cancel Order',
      cancelLabel: 'Keep Order',
      danger: true,
    });
    if (!ok) return;
    const r = await fetch(`/api/orders/${encodeURIComponent(o.id)}/cancel`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: o.customer.phone }),
    });
    const d = await r.json();
    if (!r.ok) showToast(d.error || 'Could not cancel this order. Please contact support.');
    else { showToast(`Order ${o.id} cancelled successfully.`); loadAccount(); }
  };

  const submitReturn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!returnOrder) return;
    const r = await fetch('/api/customer/returns', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${customerToken}` },
      body: JSON.stringify({ orderId: returnOrder.id, reason: retReason, details: retDetails }),
    });
    const d = await r.json();
    if (!r.ok) { showToast(d.error || 'Could not submit request. Please try again.'); return; }
    setReturnOrder(null);
    setRetDetails('');
    showToast(`✓ Replacement / Return request ${d.request.id} submitted`);
    loadAccount();
    setTab('support');
  };

  /* ==================== LOGIN VIEW ==================== */
  if (!customerToken) {
    return (
      <>
        <section className="phead">
          <div className="wrap">
            <div className="crumbs"><Link href="/">{t('nav_home')}</Link> / <span>{t('account_nav')}</span></div>
            <h1>{t('acc_h1')}</h1>
            <p>{t('acc_sub')}</p>
          </div>
        </section>

        <div className="wrap" style={{ padding: '44px 20px 80px', maxWidth: 500 }}>
          <div className="cust-login-card">
            <div className="eyebrow" style={{ marginBottom: 6 }}>{t('acc_otp_eyebrow')}</div>
            <h2 style={{ fontSize: 26, marginBottom: 8 }}>{t('acc_welcome')}</h2>
            <p className="muted" style={{ fontSize: 14, marginBottom: 20 }}>
              {t('acc_no_pass')}
            </p>

            {!otpSent ? (
              <form onSubmit={sendOtp}>
                <label className="cust-lbl">{t('acc_mob_lbl')}</label>
                <div className="cust-phone-row">
                  <span>+91</span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="e.g. 9876543210"
                    value={phoneInput}
                    onChange={e => setPhoneInput(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    required
                  />
                </div>
                {authErr && <p className="co-err">{authErr}</p>}
                {gatewayUnavailable && (
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
                    <Link className="btn" href="/track" style={{ flex: 1, textAlign: 'center', fontSize: 13.5, padding: '10px 14px' }}>
                      {t('track_nav')} →
                    </Link>
                    <a
                      className="btn ghost"
                      href={`https://wa.me/${GNX_PHONE}?text=${encodeURIComponent('Hi GNX Biochem, I need help with my account or order [WEB]')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ flex: 1, textAlign: 'center', fontSize: 13.5, padding: '10px 14px' }}
                    >
                      WhatsApp Helpline
                    </a>
                  </div>
                )}
                <button className="btn clay block" type="submit" disabled={authBusy} style={{ padding: 14 }}>
                  {authBusy ? t('acc_sending') : t('acc_send_otp')}
                </button>
              </form>
            ) : (
              <form onSubmit={verifyOtp}>
                <div className="freeship-bar" style={{ marginBottom: 14 }}>
                  {otpMsg || `${t('acc_otp_sent')} +91 ${phoneInput}`}
                </div>
                <label className="cust-lbl">{t('acc_enter_otp')}</label>
                <input
                  className="cust-otp-in"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="6-digit OTP"
                  value={otpInput}
                  onChange={e => setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  autoComplete="one-time-code"
                  required
                />
                {authErr && <p className="co-err">{authErr}</p>}
                <button className="btn clay block" type="submit" disabled={authBusy} style={{ padding: 14 }}>
                  {authBusy ? t('acc_verifying') : t('acc_verify')}
                </button>
                <button
                  type="button"
                  className="btn ghost block"
                  style={{ marginTop: 10 }}
                  onClick={() => { setOtpSent(false); setOtpInput(''); setOtpMsg(''); setAuthErr(''); }}
                >
                  {t('acc_change_mob')}
                </button>
              </form>
            )}

            <div className="cust-perks">
              <div>{t('acc_perk1')}</div>
              <div>{t('acc_perk2')}</div>
              <div>{t('acc_perk3')}</div>
              <div>{t('acc_perk4')}</div>
            </div>
          </div>
        </div>
      </>
    );
  }

  /* ==================== LOGGED-IN PORTAL VIEW ==================== */
  const filteredOrders = (data?.orders || []).filter(o => {
    if (ordFilter === 'ACTIVE') return !['Delivered', 'Cancelled', 'Returned'].includes(o.status);
    if (ordFilter === 'DELIVERED') return o.status === 'Delivered';
    if (ordFilter === 'CANCELLED') return o.status === 'Cancelled' || o.status === 'Returned';
    return true;
  });

  return (
    <>
      <section className="phead" style={{ padding: '32px 0' }}>
        <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
          <div>
            <div className="crumbs"><Link href="/">{t('nav_home')}</Link> / <span>{t('account_nav')}</span></div>
            <h1>{t('acc_namaste')}, {data?.profile.name || t('acc_farmer')}!</h1>
            <p>
              📱 +91 {data?.profile.phone}
              {data?.profile.crop ? ` · 🌾 ${data.profile.crop}` : ''}
              {data?.profile.acres ? ` (${data.profile.acres} ${t('acres')})` : ''}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <Link className="btn clay" href="/shop">{t('acc_shop_inputs')}</Link>
            <button
              type="button"
              className="btn ghost btn-signout"
              onClick={logoutCustomer}
              aria-label={t('acc_sign_out')}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              <span>{t('acc_sign_out')}</span>
            </button>
          </div>
        </div>
      </section>

      <div className="wrap" style={{ padding: '28px 20px 70px' }}>
        {loading && !data ? (
          <p className="muted" style={{ textAlign: 'center', padding: 48 }}>{t('track_loading')}</p>
        ) : data && (
          <>
            {/* Customer KPI Strip */}
            <div className="cust-kpis">
              <div className="cust-kpi"><span className="ck-lbl">{t('kpi_orders')}</span><b>{data.stats.totalOrders}</b></div>
              <div className="cust-kpi"><span className="ck-lbl">{t('kpi_spent')}</span><b>{formatINR(data.stats.totalSpent)}</b></div>
              <div className="cust-kpi"><span className="ck-lbl">{t('kpi_active')}</span><b style={{ color: 'var(--clay)' }}>{data.stats.activeShipments}</b></div>
              <div className="cust-kpi"><span className="ck-lbl">{t('kpi_saved')}</span><b>{data.stats.savedCount}</b></div>
            </div>

            {/* Portal Tabs */}
            <div className="adm-tabs" style={{ marginTop: 18 }}>
              <button className={`adm-tab${tab === 'orders' ? ' active' : ''}`} onClick={() => setTab('orders')}>
                📦 {t('tab_orders')} ({data.orders.length})
              </button>
              <button className={`adm-tab${tab === 'addresses' ? ' active' : ''}`} onClick={() => setTab('addresses')}>
                📍 {t('tab_addresses')} ({data.profile.addresses.length})
              </button>
              <button className={`adm-tab${tab === 'profile' ? ' active' : ''}`} onClick={() => setTab('profile')}>
                👨‍🌾 {t('tab_profile')}
              </button>
              <button className={`adm-tab${tab === 'wishlist' ? ' active' : ''}`} onClick={() => setTab('wishlist')}>
                ♥ {t('tab_wishlist')} ({data.wishlistProducts.length})
              </button>
              <button className={`adm-tab${tab === 'support' ? ' active' : ''}`} onClick={() => setTab('support')}>
                🛡 {t('tab_support')} ({data.returns.length})
              </button>
            </div>

            {/* ===== TAB 1: PURCHASE HISTORY ===== */}
            {tab === 'orders' && (
              <div>
                <div className="chiprow" style={{ marginBottom: 16 }}>
                  {[
                    ['ALL', `${t('flt_all')} (${data.orders.length})`],
                    ['ACTIVE', `${t('flt_active')} (${data.stats.activeShipments})`],
                    ['DELIVERED', `${t('flt_delivered')} (${data.stats.deliveredOrders})`],
                    ['CANCELLED', t('flt_cancelled')],
                  ].map(([k, lbl]) => (
                    <button key={k} type="button" className={`chip${ordFilter === k ? ' active' : ''}`} onClick={() => setOrdFilter(k)}>
                      {lbl}
                    </button>
                  ))}
                </div>

                {!filteredOrders.length ? (
                  <div className="order-card" style={{ textAlign: 'center', padding: 42 }}>
                    <h3 style={{ marginBottom: 8 }}>{t('track_none')}</h3>
                    <p className="muted" style={{ marginBottom: 16 }}>
                      +91 {data.profile.phone}
                    </p>
                    <Link className="btn clay" href="/shop">{t('browse')} →</Link>
                  </div>
                ) : filteredOrders.map(o => {
                  const curIdx = STEPS.indexOf(o.status);
                  const isCancelled = o.status === 'Cancelled' || o.status === 'Returned';
                  const canCancel = ['Pending Payment', 'Placed', 'Confirmed'].includes(o.status);
                  const canReturn = ['Shipped', 'Delivered'].includes(o.status);
                  return (
                    <div key={o.id} className="order-card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                        <div>
                          <h2 style={{ fontSize: 21 }}>{o.id}</h2>
                          <div className="muted" style={{ fontSize: 13 }}>
                            {o.createdAt.slice(0, 10)} · {t('invoice_lbl')} <b>{o.invoiceNo}</b> · {o.customer.city}, {o.customer.state} ({o.customer.pincode})
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: 20, fontWeight: 700 }}>{formatINR(o.pricing.grandTotal)}</div>
                          <span className={`pill ${isCancelled ? 'red' : 'green'}`}>{statusName(lang, o.status)}</span>{' '}
                          <span className="pill blue">{o.paymentMethod}</span>
                        </div>
                      </div>

                      <div className="status-steps">
                        {isCancelled
                          ? <div className="s-step cancelled" style={{ gridColumn: '1/-1' }}>✕ {statusName(lang, o.status)}</div>
                          : STEPS.map((st, i) => <div key={st} className={`s-step${i <= curIdx ? ' done' : ''}`}>{i <= curIdx ? '✓ ' : ''}{statusName(lang, st)}</div>)}
                      </div>

                      {o.courier && (
                        <p style={{ fontSize: 13.5, marginBottom: 10 }}>
                          🚚 <b>{t('courier_lbl')}:</b> {o.courier} &nbsp;|&nbsp; <b>AWB:</b> {o.awb || '—'}
                        </p>
                      )}

                      <div style={{ borderTop: '1px solid var(--line)', paddingTop: 10 }}>
                        {o.items.map((i, idx) => (
                          <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 0', gap: 10 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                              <img src={`/assets/img/${i.img}`} alt="" style={{ width: 38, height: 38, objectFit: 'contain', border: '1px solid var(--line)', borderRadius: 8, padding: 3, background: '#fff' }} />
                              <div>
                                <Link href={`/product/${i.id}`} style={{ fontWeight: 700, color: 'var(--green)' }}>{productNameById(lang, i.id, i.name)}</Link>
                                <div className="muted" style={{ fontSize: 12.5 }}>{i.size} × {i.qty} · HSN {i.hsn}</div>
                              </div>
                            </div>
                            <b>{formatINR(i.lineTotal)}</b>
                          </div>
                        ))}
                      </div>

                      <div style={{ marginTop: 16, display: 'flex', gap: 9, flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          className="btn clay"
                          style={{ padding: '9px 16px', fontSize: 13.5 }}
                          onClick={() => { reorderOrderItems(o.items); router.push('/cart'); }}
                        >
                          {t('buy_again')}
                        </button>
                        <button
                          type="button"
                          className="btn"
                          style={{ padding: '9px 16px', fontSize: 13.5 }}
                          onClick={() => setInvoiceOrder(o)}
                        >
                          🧾 {t('print_inv')}
                        </button>
                        {canCancel && (
                          <button type="button" className="btn ghost" style={{ padding: '9px 14px', fontSize: 13.5 }} onClick={() => cancelOrder(o)}>
                            {t('cancel_order')}
                          </button>
                        )}
                        {canReturn && (
                          <button type="button" className="btn ghost" style={{ padding: '9px 14px', fontSize: 13.5 }} onClick={() => setReturnOrder(o)}>
                            {t('report_return')}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* ===== TAB 2: SAVED DELIVERY ADDRESSES ===== */}
            {tab === 'addresses' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
                  <h2 style={{ fontSize: 22 }}>{t('addr_h')}</h2>
                  <button type="button" className="btn clay" onClick={() => setShowAddAddr(v => !v)}>
                    {showAddAddr ? '✕' : t('addr_add')}
                  </button>
                </div>

                {showAddAddr && (
                  <form className="order-card co-form" onSubmit={handleAddAddress} style={{ marginBottom: 20 }}>
                    <h3 style={{ marginBottom: 12 }}>{t('addr_add')}</h3>
                    <div className="co-row" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                      <input placeholder="Label (Home / Farm Plot)" value={aLabel} onChange={e => setALabel(e.target.value)} required />
                      <input placeholder={t('ph_fullname')} value={aName} onChange={e => setAName(e.target.value)} required />
                      <input placeholder={t('ph_mobile10')} maxLength={10} value={aPhone} onChange={e => setAPhone(e.target.value)} required />
                    </div>
                    <textarea rows={2} placeholder={t('ph_address')} value={aAddr} onChange={e => setAAddr(e.target.value)} required />
                    <div className="co-row">
                      <input placeholder={t('ph_pincode')} maxLength={6} value={aPin} onChange={e => setAPin(e.target.value)} required />
                      <input placeholder={t('ph_city')} value={aCity} onChange={e => setACity(e.target.value)} required />
                      <input placeholder={t('ph_state')} value={aState} onChange={e => setAState(e.target.value)} required />
                    </div>
                    <button className="btn" type="submit">{t('addr_save')}</button>
                  </form>
                )}

                <div className="addr-grid">
                  {data.profile.addresses.length ? data.profile.addresses.map(a => (
                    <div key={a.id} className="order-card" style={{ marginBottom: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                        <span className="pill green">{a.label}</span>
                        {a.isDefault && <span className="pill blue">{t('addr_default')}</span>}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: 16 }}>{a.name}</div>
                      <div className="muted" style={{ fontSize: 14, margin: '4px 0 8px' }}>
                        {a.address}<br />
                        {a.city}, {a.state} — <b>{a.pincode}</b><br />
                        +91 {a.phone}
                      </div>
                      <div style={{ display: 'flex', gap: 10 }}>
                        {!a.isDefault && (
                          <button
                            type="button"
                            className="btn ghost"
                            style={{ padding: '6px 12px', fontSize: 12.5 }}
                            onClick={() => saveAddresses(data.profile.addresses.map(x => ({ ...x, isDefault: x.id === a.id })), '✓')}
                          >
                            {t('addr_set_def')}
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn ghost"
                          style={{ padding: '6px 12px', fontSize: 12.5, color: '#b91c1c', borderColor: '#f5c6cb' }}
                          onClick={() => saveAddresses(data.profile.addresses.filter(x => x.id !== a.id), '✓')}
                        >
                          {t('remove')}
                        </button>
                      </div>
                    </div>
                  )) : (
                    <div className="order-card"><p className="muted">{t('addr_add')}</p></div>
                  )}
                </div>
              </div>
            )}

            {/* ===== TAB 3: PROFILE & FARM DETAILS ===== */}
            {tab === 'profile' && (
              <form className="order-card co-form" onSubmit={saveProfile} style={{ maxWidth: 640 }}>
                <h2 style={{ fontSize: 22, marginBottom: 6 }}>{t('prof_h')}</h2>
                <label className="cust-lbl">{t('acc_mob_lbl')}</label>
                <input value={`+91 ${data.profile.phone}`} disabled style={{ background: '#f4f5f2', color: '#606d62' }} />
                <label className="cust-lbl">{t('ph_fullname')}</label>
                <input placeholder={t('ph_fullname')} value={pName} onChange={e => setPName(e.target.value)} />
                <label className="cust-lbl">{t('ph_email_opt')}</label>
                <input type="email" placeholder={t('ph_email_opt')} value={pEmail} onChange={e => setPEmail(e.target.value)} />
                <div className="co-row" style={{ gridTemplateColumns: '1.3fr 1fr' }}>
                  <div>
                    <label className="cust-lbl">{t('ph_crop_opt')}</label>
                    <input placeholder={t('ph_crop_opt')} value={pCrop} onChange={e => setPCrop(e.target.value)} />
                  </div>
                  <div>
                    <label className="cust-lbl">{t('ph_acres_opt')}</label>
                    <input placeholder={t('ph_acres_opt')} value={pAcres} onChange={e => setPAcres(e.target.value)} />
                  </div>
                </div>
                <label className="cust-lbl">{t('ph_gstin_opt')}</label>
                <input placeholder="15-digit GSTIN" value={pGstin} onChange={e => setPGstin(e.target.value)} style={{ textTransform: 'uppercase' }} />
                <button className="btn clay" type="submit" disabled={savingProfile}>
                  {savingProfile ? t('processing') : t('prof_save')}
                </button>
              </form>
            )}

            {/* ===== TAB 4: SAVED PRODUCTS (WISHLIST) ===== */}
            {tab === 'wishlist' && (
              <div>
                {data.wishlistProducts.length ? (
                  <div className="grid">
                    {data.wishlistProducts.map(p => <ProductCard key={p.id} p={p} />)}
                  </div>
                ) : (
                  <div className="order-card" style={{ textAlign: 'center', padding: 40 }}>
                    <h3 style={{ marginBottom: 8 }}>{t('wish_empty_h')}</h3>
                    <p className="muted" style={{ marginBottom: 14 }}>{t('wish_empty_p')}</p>
                    <Link className="btn clay" href="/shop">{t('browse')} →</Link>
                  </div>
                )}
              </div>
            )}

            {/* ===== TAB 5: RETURNS, REVIEWS & KISAN HELPLINE ===== */}
            {tab === 'support' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 20 }}>
                <div>
                  <div className="order-card">
                    <h3 style={{ marginBottom: 10 }}>{t('supp_ret_h')} ({data.returns.length})</h3>
                    {data.returns.length ? data.returns.map(rt => (
                      <div key={rt.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--line)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <b>{rt.id} · {rt.orderId}</b>
                          <span className="pill amber">{rt.status}</span>
                        </div>
                        <div style={{ fontSize: 13.5, marginTop: 4 }}>{rt.reason}</div>
                        {rt.details && <div className="muted" style={{ fontSize: 13 }}>{rt.details}</div>}
                        <div className="muted" style={{ fontSize: 12 }}>{rt.createdAt.slice(0, 10)}</div>
                      </div>
                    )) : <p className="muted">—</p>}
                  </div>

                  <div className="order-card">
                    <h3 style={{ marginBottom: 10 }}>{t('supp_rev_h')} ({data.myReviews.length})</h3>
                    {data.myReviews.length ? data.myReviews.map(rv => (
                      <div key={rv.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--line)' }}>
                        <b>{productNameById(lang, rv.productId || '', rv.productName || rv.productId || '')}</b> · <span style={{ color: 'var(--gold)' }}>{'★'.repeat(rv.rating)}</span>
                        <p style={{ fontSize: 13.5, marginTop: 4 }}>{rv.text}</p>
                        {rv.reply && <p style={{ fontSize: 12.5, color: 'var(--green)', marginTop: 4 }}><b>GNX:</b> {rv.reply}</p>}
                      </div>
                    )) : <p className="muted">—</p>}
                  </div>
                </div>

                <div className="order-card" style={{ alignSelf: 'start' }}>
                  <h3 style={{ marginBottom: 8 }}>{t('supp_desk_h')}</h3>
                  <p className="muted" style={{ fontSize: 14, marginBottom: 16 }}>
                    {t('supp_desk_p')}
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <a className="btn clay block" href={`https://wa.me/${GNX_PHONE}?text=${encodeURIComponent(`Hi GNX Biochem, my registered phone is +91 ${data.profile.phone}. I need help with my order [WEB]`)}`} target="_blank" rel="noopener noreferrer">
                      💬 {t('c_wa_btn')}
                    </a>
                    <a className="btn ghost block" href={`tel:+91${GNX_PHONE.slice(2)}`}>
                      {t('call_helpline')}
                    </a>
                    <Link className="btn ghost block" href="/policies">
                      {t('policies')}
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Return / Replacement Request Modal */}
      {returnOrder && (
        <div className="inv-modal open" onClick={e => { if (e.target === e.currentTarget) setReturnOrder(null); }}>
          <div className="inv-sheet" style={{ maxWidth: 520 }}>
            <div className="inv-actions">
              <h3 style={{ fontSize: 20 }}>Request Replacement / Return — {returnOrder.id}</h3>
              <button type="button" className="btn ghost" style={{ padding: '6px 12px' }} onClick={() => setReturnOrder(null)}>✕</button>
            </div>
            <form className="co-form" onSubmit={submitReturn}>
              <label className="cust-lbl">Reason</label>
              <select
                value={retReason}
                onChange={e => setRetReason(e.target.value)}
                style={{ width: '100%', padding: '12px 14px', border: '1px solid var(--line)', borderRadius: 12, marginBottom: 12 }}
              >
                <option>Damaged / Leaked Bottle or Pack</option>
                <option>Wrong Product or Pack Size Delivered</option>
                <option>Missing Item in Parcel</option>
                <option>Quality / Expiry Concern</option>
              </select>
              <label className="cust-lbl">Details (Optional — you can also share pack photo on WhatsApp)</label>
              <textarea rows={3} placeholder="Describe the issue…" value={retDetails} onChange={e => setRetDetails(e.target.value)} />
              <button className="btn clay block" type="submit">Submit Support Request</button>
            </form>
          </div>
        </div>
      )}

      <InvoiceModal order={invoiceOrder} onClose={() => setInvoiceOrder(null)} />
    </>
  );
}
