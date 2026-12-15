'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { formatINR, productNameById } from '@/lib/i18n';

export default function CartPage() {
  const { lang, cart, t, updateQty, removeItem } = useStore();
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      <section className="phead">
        <div className="wrap">
          <div className="crumbs"><Link href="/">{t('nav_home')}</Link> / <span>{t('cart')}</span></div>
          <h1>{t('cart_title')}</h1>
        </div>
      </section>
      <div className="wrap cartbox">
        {!cart.length ? (
          <div className="empty">
            <h2>{t('cart_empty_t')}</h2>
            <p>{t('cart_empty_p')}</p>
            <Link className="btn" href="/shop" style={{ marginTop: 16 }}>{t('browse')}</Link>
          </div>
        ) : (
          <div className="cart-grid">
            <div className="cart-list">
              {cart.map(item => {
                const nm = productNameById(lang, item.id, item.name);
                return (
                  <div key={item.key} className="cart-item">
                    <Link className="ci-img" href={`/product/${item.id}`}>
                      <img src={`/assets/img/${item.img}`} alt={nm} />
                    </Link>
                    <div className="ci-info">
                      <Link className="ci-name" href={`/product/${item.id}`}>{nm}</Link>
                      <div className="muted ci-size">{item.size} · {formatINR(item.price)} {t('each')}</div>
                      <div className="ci-stock">✓ {t('in_stock_short')}</div>
                      <div className="ci-actions">
                        <div className="qty">
                          <button type="button" onClick={() => updateQty(item.key, -1)}>−</button>
                          <span>{item.qty}</span>
                          <button type="button" onClick={() => updateQty(item.key, 1)}>+</button>
                        </div>
                        <button type="button" className="rm" onClick={() => removeItem(item.key)}>{t('remove')}</button>
                      </div>
                    </div>
                    <div className="ci-price">{formatINR(item.price * item.qty)}</div>
                  </div>
                );
              })}
            </div>

            <div className="summary">
              <h3 style={{ fontSize: 20, marginBottom: 12 }}>{t('order_summary')}</h3>
              <div className="row"><span>{t('subtotal')} ({count} {t('items_lbl')})</span><b>{formatINR(subtotal)}</b></div>
              <div className="row muted"><span>{t('delivery')}</span><span>{subtotal >= 1499 ? t('delivery_free_ret') : t('delivery_calc')}</span></div>
              <div className="row total"><span>{t('total')}</span><span>{formatINR(subtotal)}</span></div>
              <Link className="btn clay block" href="/checkout" style={{ marginTop: 16 }}>{t('proceed')} →</Link>
              <Link className="btn ghost block" href="/shop" style={{ marginTop: 10 }}>{t('continue')}</Link>
              <p className="muted" style={{ fontSize: 12.5, marginTop: 12 }}>
                {t('cart_trust_note')}
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
