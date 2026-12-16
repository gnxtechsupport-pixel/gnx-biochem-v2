'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import type { Order } from '@/types';
import { useStore } from '@/context/StoreContext';
import { formatINR, productNameById, statusName } from '@/lib/i18n';
import { InvoiceModal } from '@/components/InvoiceModal';

const STEPS = ['Placed', 'Confirmed', 'Packed', 'Shipped', 'Delivered'];

function TrackInner() {
  const { lang, t, showToast, confirmAction, customerToken, customerProfile } = useStore();
  const sp = useSearchParams();
  const [orderId, setOrderId] = useState(sp.get('q') || sp.get('orderId') || '');
  const [phone, setPhone] = useState(sp.get('phone') || '');
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);
  const [invoiceOrder, setInvoiceOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (customerProfile?.phone && !phone) {
      setPhone(customerProfile.phone);
    }
  }, [customerProfile, phone]);

  const search = useCallback(
    async (ordQuery: string, phoneQuery: string) => {
      const cleanOrd = ordQuery.trim();
      const cleanPhone = phoneQuery.replace(/\D/g, '').slice(-10);

      if (!customerToken && (!cleanOrd || cleanPhone.length !== 10)) {
        setErr(t('track_verify_req'));
        setOrders(null);
        return;
      }

      setErr('');
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (cleanOrd) params.set('orderId', cleanOrd);
        if (cleanPhone.length === 10) params.set('phone', cleanPhone);
        const headers: Record<string, string> = {};
        if (customerToken) headers.Authorization = `Bearer ${customerToken}`;

        const r = await fetch(`/api/orders/track?${params.toString()}`, { headers });
        const d = await r.json();
        if (!r.ok) {
          setErr(d.error || t('track_verify_req'));
          setOrders(null);
        } else {
          setOrders(d.orders || []);
        }
      } catch {
        setErr('Unable to look up order right now. Please try again.');
      } finally {
        setLoading(false);
      }
    },
    [customerToken, t]
  );

  useEffect(() => {
    const initQ = sp.get('q') || sp.get('orderId') || '';
    const initPhone = sp.get('phone') || '';
    if (initQ && (initPhone.replace(/\D/g, '').length >= 10 || customerToken)) {
      search(initQ, initPhone);
    } else if (!initQ && customerToken) {
      search('', '');
    }
  }, [sp, customerToken, search]);

  const cancelOrder = async (o: Order) => {
    const isPrepaid = o.paymentMethod !== 'COD' && o.paymentStatus === 'Paid';
    const ok = await confirmAction({
      title: `${t('cancel_order')} ${o.id}?`,
      message: isPrepaid
        ? 'Are you sure you want to cancel this order? Any prepaid amount will be refunded to your original payment method within 5–7 working days.'
        : 'Are you sure you want to cancel this order? You can place a new order anytime.',
      confirmLabel: 'Yes, Cancel Order',
      cancelLabel: 'Keep Order',
      danger: true,
    });
    if (!ok) return;
    const r = await fetch(`/api/orders/${encodeURIComponent(o.id)}/cancel`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: o.customer.phone }),
    });
    const d = await r.json();
    if (!r.ok) showToast(d.error || 'Could not cancel this order. Please contact support.');
    else {
      showToast(`Order ${o.id} cancelled successfully.`);
      search(orderId, phone);
    }
  };

  return (
    <>
      <section className="phead">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">{t('nav_home')}</Link> / <span>{t('track_nav')}</span>
          </div>
          <h1>{t('track_h1')}</h1>
          <p>{t('track_sub_secure')}</p>
        </div>
      </section>
      <div className="wrap track-wrap">
        <form
          className="track-search track-search-dual"
          onSubmit={e => {
            e.preventDefault();
            search(orderId, phone);
          }}
        >
          <input
            value={orderId}
            onChange={e => setOrderId(e.target.value)}
            placeholder={t('track_ph_order')}
            aria-label={t('track_ph_order')}
            required={!customerToken}
          />
          {!customerToken && (
            <input
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={phone}
              onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder={t('track_ph_phone')}
              aria-label={t('track_ph_phone')}
              required
            />
          )}
          <button className="btn clay" type="submit">
            {t('track_btn')}
          </button>
        </form>

        {customerProfile && (
          <p className="muted" style={{ fontSize: 13.5, textAlign: 'center', margin: '-12px 0 20px' }}>
            ✓ {t('track_signed_in_note')} <b>+91 {customerProfile.phone}</b>
          </p>
        )}

        {err && (
          <div className="order-card" style={{ borderColor: '#f5c6cb', background: '#fff5f5', color: '#991b1b', textAlign: 'center', padding: 20 }}>
            {err}
          </div>
        )}

        {loading && <p className="muted" style={{ textAlign: 'center', padding: 24 }}>{t('track_loading')}</p>}

        {orders && !orders.length && !loading && (
          <div className="order-card" style={{ textAlign: 'center', padding: 34 }}>
            <h3>{t('track_none_secure')}</h3>
            <p className="muted" style={{ marginTop: 6 }}>{t('track_verify_hint')}</p>
            <p className="muted" style={{ marginTop: 8 }}>{t('need_help')}</p>
          </div>
        )}

        {orders?.map(o => {
          const curIdx = STEPS.indexOf(o.status);
          const isCancelled = o.status === 'Cancelled';
          const canCancel = ['Pending Payment', 'Placed', 'Confirmed'].includes(o.status);
          return (
            <div key={o.id} className="order-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <h2 style={{ fontSize: 22 }}>{o.id}</h2>
                  <div className="muted" style={{ fontSize: 13.5 }}>
                    {o.createdAt.slice(0, 10)} · {t('invoice_lbl')} {o.invoiceNo}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 20, fontWeight: 700 }}>{formatINR(o.pricing.grandTotal)}</div>
                  <span className={`pill ${isCancelled ? 'red' : 'green'}`}>{statusName(lang, o.status)}</span>{' '}
                  <span className="pill blue">{o.paymentMethod}</span>
                </div>
              </div>
              <div className="status-steps">
                {isCancelled ? (
                  <div className="s-step cancelled" style={{ gridColumn: '1/-1' }}>
                    ✕ {statusName(lang, o.status)}
                  </div>
                ) : (
                  STEPS.map((st, i) => (
                    <div key={st} className={`s-step${i <= curIdx ? ' done' : ''}`}>
                      {i <= curIdx ? '✓ ' : ''}
                      {statusName(lang, st)}
                    </div>
                  ))
                )}
              </div>
              {o.courier && (
                <p style={{ fontSize: 14, marginBottom: 10 }}>
                  <b>{t('courier_lbl')}:</b> {o.courier} · <b>AWB:</b> {o.awb || '—'}
                </p>
              )}
              <div style={{ borderTop: '1px solid var(--line)', paddingTop: 10 }}>
                {o.items.map((i, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', fontSize: 14.5 }}>
                    <span>
                      {productNameById(lang, i.id, i.name)} ({i.size}) × {i.qty}
                    </span>
                    <b>{formatINR(i.lineTotal)}</b>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 16, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button type="button" className="btn" onClick={() => setInvoiceOrder(o)}>
                  🧾 {t('print_inv')}
                </button>
                {canCancel && (
                  <button type="button" className="btn ghost" onClick={() => cancelOrder(o)}>
                    {t('cancel_order')}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <InvoiceModal order={invoiceOrder} onClose={() => setInvoiceOrder(null)} />
    </>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={<div className="wrap" style={{ padding: 60 }}>Loading…</div>}>
      <TrackInner />
    </Suspense>
  );
}
