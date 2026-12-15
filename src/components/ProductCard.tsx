'use client';

import React from 'react';
import Link from 'next/link';
import type { Product } from '@/types';
import { useStore } from '@/context/StoreContext';
import { badgeName, catName, formName, formatINR, productName } from '@/lib/i18n';

export function ProductCard({ p }: { p: Product }) {
  const { lang, t, addToCart, wishlist, toggleWishlist } = useStore();
  const buyablePacks = p.packs.filter(x => x.price > 0);
  const firstBuyIdx = p.packs.findIndex(x => x.price > 0);
  const isEnq = p.enquire || firstBuyIdx < 0;
  const minPack = buyablePacks.length
    ? buyablePacks.reduce((best, cur) => (cur.price < best.price ? cur : best), buyablePacks[0])
    : null;
  const minPrice = minPack ? minPack.price : 0;
  const minMrp = minPack?.mrp && minPack.mrp > minPrice ? minPack.mrp : null;
  const formLbl = formName(lang, p.id, p.formKey);
  const rounded = Math.round(p.rating);
  const saved = wishlist.includes(p.id);

  return (
    <article className="card">
      <button
        type="button"
        className="fav"
        aria-label={saved ? t('saved_product') : t('save_product')}
        title={saved ? t('saved_product') : t('save_product')}
        onClick={() => toggleWishlist(p.id)}
        style={{
          cursor: 'pointer',
          color: saved ? '#c0392b' : 'var(--mut)',
          borderColor: saved ? '#f5c6cb' : undefined,
          background: saved ? '#fff5f5' : undefined,
        }}
      >
        {saved ? '♥' : '♡'}
      </button>
      <Link className="thumb" href={`/product/${p.id}`}>
        {p.badge && (
          <span className={`badge${p.badge.toLowerCase() === 'patented' ? ' patented' : ''}`}>
            {badgeName(lang, p.badge)}
          </span>
        )}
        <img src={`/assets/img/${p.img}`} alt={productName(lang, p)} loading="lazy" />
      </Link>
      <div className="body">
        <div className="cat">
          {catName(lang, p.cat)} {formLbl ? <>· <span className="cform">{formLbl}</span></> : null}
        </div>
        <Link className="nm" href={`/product/${p.id}`}>
          {productName(lang, p)}
        </Link>
        <div className="stars">
          {'★'.repeat(rounded)}
          <span>{'★'.repeat(5 - rounded)}</span>{' '}
          <span style={{ color: 'var(--mut)' }}>({p.reviews})</span>
        </div>
        <div className="price">
          {isEnq ? (
            <span className="now">{t('enquire_short')}…</span>
          ) : (
            <>
              <span className="now">{formatINR(minPrice)}</span>
              {minMrp && <s className="mrp">{formatINR(minMrp)}</s>}
              {buyablePacks.length > 1 && <span className="from">{t('onwards')}</span>}
            </>
          )}
        </div>
        <button
          type="button"
          className="btn block add"
          onClick={() => addToCart(p, 1, firstBuyIdx >= 0 ? firstBuyIdx : 0)}
        >
          {isEnq ? t('enquire') : t('add')}
        </button>
      </div>
    </article>
  );
}
