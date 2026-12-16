'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { FarmerReview, PincodeInfo, Product } from '@/types';
import { useStore } from '@/context/StoreContext';
import { AMAZON_ASINS, catName, cropName, formName, formatINR, GNX_PHONE, GNX_PHONE_DISPLAY, gnxWaProductUrl, productBullets, productDesc, productName, productUsage, translateDoseCell, translateDoseRow } from '@/lib/i18n';
import { ProductCard } from './ProductCard';

function calcRecommended(p: Product, acres: number) {
  const d = p.acreDose || { qtyPerAcre: 1, unit: 'kg', label: '1 pack / acre' };
  const buyable = p.packs.map((pk, idx) => ({ pk, idx })).filter(x => x.pk.price > 0);
  if (!buyable.length) return null;
  const toBase = (v: number, u: string) => {
    const lu = u.toLowerCase();
    if (lu === 'kg') return { v: v * 1000, dim: 'mass' };
    if (lu === 'g') return { v, dim: 'mass' };
    if (lu === 'l') return { v: v * 1000, dim: 'vol' };
    if (lu === 'ml') return { v, dim: 'vol' };
    return { v, dim: 'kit' };
  };
  const need = toBase(d.qtyPerAcre * acres, d.unit);
  let chosen = buyable[buyable.length - 1];
  if (chosen.pk.size.includes('25 kg') && buyable.length > 1 && need.v < 15000) chosen = buyable[0];
  const m = chosen.pk.size.toLowerCase().match(/([\d.]+)\s*(kg|g|ml|l|kit)/);
  const pkB = m ? toBase(parseFloat(m[1]), m[2]) : { v: 1, dim: 'kit' };
  const count = pkB.dim === need.dim ? Math.max(1, Math.ceil(need.v / Math.max(1, pkB.v))) : Math.max(1, Math.ceil(acres));
  return { packIdx: chosen.idx, pack: chosen.pk, count, doseText: d.label, totalCost: count * chosen.pk.price };
}

export function ProductClient({ product, related }: { product: Product; related: Product[] }) {
  const { lang, t, addToCart } = useStore();
  const router = useRouter();
  const firstBuyable = Math.max(0, product.packs.findIndex(x => x.price > 0));
  const [packIdx, setPackIdx] = useState(firstBuyable);
  const [qty, setQty] = useState(1);
  const [pin, setPin] = useState('');
  const [pinRes, setPinRes] = useState<PincodeInfo | null>(null);
  const [acres, setAcres] = useState(1);
  const [reviews, setReviews] = useState<FarmerReview[]>(product.verifiedReviews || []);
  const [revName, setRevName] = useState('');
  const [revLoc, setRevLoc] = useState('');
  const [revCrop, setRevCrop] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');
  const [revMsg, setRevMsg] = useState('');

  const pk = product.packs[packIdx] || product.packs[0];
  const isEnq = product.enquire || !pk || pk.price <= 0;
  const rec = useMemo(() => calcRecommended(product, acres), [product, acres]);
  const rounded = Math.round(product.rating);

  const checkPin = async () => {
    const r = await fetch(`/api/pincode/${encodeURIComponent(pin.trim())}`);
    setPinRes(await r.json());
  };

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setRevMsg('');
    const r = await fetch(`/api/products/${encodeURIComponent(product.id)}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: revName, location: revLoc, crop: revCrop, rating: revRating, text: revText }),
    });
    const d = await r.json();
    if (!r.ok) { setRevMsg(d.error || 'Could not save review'); return; }
    setReviews(prev => [d.review, ...prev]);
    setRevName(''); setRevLoc(''); setRevCrop(''); setRevText('');
    setRevMsg(t('rev_saved'));
  };

  const localizedBullets = productBullets(lang, product);
  const localizedUsage = productUsage(lang, product);

  return (
    <div className="wrap">
      <div className="pdp">
        <div className="pdp-top">
          <div className="gallery">
            <img src={`/assets/img/${product.img}`} alt={productName(lang, product)} />
          </div>
          <div className="buybox">
            <div className="crumbs" style={{ color: 'var(--mut)' }}>
              <Link href="/shop">{t('nav_shop')}</Link> / <Link href={`/shop?cat=${product.cat}`}>{catName(lang, product.cat)}</Link>
            </div>
            <div className="cat">{catName(lang, product.cat)}</div>
            <h1>{productName(lang, product)}</h1>
            <div className="stars">
              {'★'.repeat(rounded)}<span>{'★'.repeat(5 - rounded)}</span>{' '}
              <span>({product.reviews} {t('reviews')})</span>
            </div>

            <div className={`stock-pill ${isEnq ? 'low' : (pk.stock === 0 ? 'out' : (pk.stock <= 15 ? 'low' : 'ok'))}`}>
              {isEnq
                ? t('pdp_bulk_pill')
                : pk.stock === 0
                  ? t('out_of_stock')
                  : pk.stock <= 15
                    ? `${t('pdp_hurry_pre')} ${pk.stock} ${t('pdp_hurry_post')}`
                    : `${t('pdp_in_stock_pre')} (${pk.stock} ${t('pdp_in_stock_post')})`}
            </div>

            <div className="price">
              {isEnq ? t('bulk_quote') : (
                <>
                  {formatINR(pk.price)}
                  {pk.mrp && pk.mrp > pk.price && <span className="pdp-mrp">{formatINR(pk.mrp)}</span>}
                </>
              )}
            </div>
            <div className="pdp-tax-note">
              {isEnq
                ? t('pdp_tax_bulk')
                : `${t('pdp_incl_gst')} ${product.gstRate}% GST (HSN ${product.hsn}) · ${t('pdp_tax_incl')}`}
            </div>

            <div className="packs">
              {product.packs.map((x, i) => (
                <div key={x.sku} className={`pack${i === packIdx ? ' active' : ''}`} onClick={() => setPackIdx(i)}>
                  {x.size}
                  <small>{x.price > 0 ? formatINR(x.price) : t('enquire_short')}</small>
                </div>
              ))}
            </div>

            {!isEnq && (
              <div className="qtyrow">
                <div className="qty">
                  <button type="button" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                  <span>{qty}</span>
                  <button type="button" onClick={() => setQty(q => q + 1)}>+</button>
                </div>
              </div>
            )}

            <div className="buys">
              {isEnq ? (
                <button type="button" className="btn clay block" style={{ gridColumn: '1/-1' }} onClick={() => addToCart(product, 1, packIdx)}>
                  {t('bulk_quote')} (WhatsApp)
                </button>
              ) : pk.stock === 0 ? (
                <button type="button" className="btn block" disabled style={{ opacity: 0.5, gridColumn: '1/-1' }}>{t('out_of_stock')}</button>
              ) : (
                <>
                  <button type="button" className="btn block" onClick={() => addToCart(product, qty, packIdx)}>{t('add')}</button>
                  <button type="button" className="btn clay block" onClick={() => { if (addToCart(product, qty, packIdx, true)) router.push('/checkout'); }}>{t('buynow')}</button>
                </>
              )}
            </div>

            {/* Pincode Checker */}
            <div className="pin-box">
              <label htmlFor="pdp-pin">{t('pin_lbl')}</label>
              <div className="pin-row">
                <input id="pdp-pin" maxLength={6} inputMode="numeric" placeholder={t('pin_ph')} value={pin} onChange={e => setPin(e.target.value)} />
                <button type="button" className="btn" onClick={checkPin}>{t('pin_check')}</button>
              </div>
              {pinRes && (
                <div className={`pin-res${pinRes.valid ? '' : ' err'}`}>
                  {pinRes.valid
                    ? <>✓ {t('pin_avail')} <b>{pinRes.state} ({pinRes.pincode})</b> {t('pin_in')} <b>{pinRes.etaDays}</b> · {pinRes.codAvailable ? <b>{t('pin_cod_yes')}</b> : t('pin_prepaid')} · {t('ks_free')}</>
                    : pinRes.message}
                </div>
              )}
            </div>

            {/* Farm Acreage Calculator */}
            {rec && (
              <div className="acre-calc">
                <h4>{t('acre_h')}</h4>
                <div className="ac-sub">{t('acre_sub')}</div>
                <div className="acre-pills">
                  {[1, 2, 5, 10].map(a => (
                    <button key={a} type="button" className={`acre-pill${acres === a ? ' active' : ''}`} onClick={() => setAcres(a)}>
                      {a} {t('acres')}
                    </button>
                  ))}
                  <input type="number" min={0.5} max={200} step={0.5} value={acres} onChange={e => setAcres(Math.max(0.5, Number(e.target.value) || 1))} className="acre-input" />
                </div>
                <div className="acre-out">
                  <div>
                    <b>{acres} {t('acres')}:</b> {translateDoseCell(lang, rec.doseText)}<br />
                    <span>{t('acre_rec')} <b>{rec.count} × {rec.pack.size}</b> ({formatINR(rec.totalCost)})</span>
                  </div>
                  <button type="button" className="btn clay" style={{ padding: '8px 14px', fontSize: 13 }} onClick={() => addToCart(product, rec.count, rec.packIdx)}>
                    {t('acre_add')}
                  </button>
                </div>
              </div>
            )}

            <div className="market" style={{ marginTop: 14 }}>
              <a
                href={
                  AMAZON_ASINS[product.id]
                    ? `https://www.amazon.in/dp/${AMAZON_ASINS[product.id]}`
                    : `https://www.amazon.in/s?k=${encodeURIComponent('GNX Biochem ' + product.name)}`
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('buy_on_amazon')} <span className="arr ext" />
              </a>
              <a
                href={`https://www.flipkart.com/search?q=${encodeURIComponent('GNX Biochem ' + product.name)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('buy_on_flipkart')} <span className="arr ext" />
              </a>
            </div>

            <div className="pdp-helpline">
              <a href={`tel:+${GNX_PHONE}`}>{t('call_to_order')} {GNX_PHONE_DISPLAY}</a>
              <a href={gnxWaProductUrl(product.name)} target="_blank" rel="noopener noreferrer">{t('wa_chat')}</a>
            </div>
          </div>
        </div>

        {/* Details + Dosage Table */}
        <div className="pdp-details">
          <div className="detail-main">
            <p className="desc">{productDesc(lang, product)}</p>
            <h3 className="bl-h">{t('benefits_h')}</h3>
            <ul className="bullets">
              {localizedBullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
            <div style={{ marginTop: 18, padding: '12px 15px', background: 'var(--cream)', borderRadius: 10, border: '1px solid var(--line)', fontSize: 14.5 }}>
              <b>{t('usage_h')}:</b> {localizedUsage}
            </div>
            {product.dose.length > 0 && (
              <div className="detail-dose" style={{ marginTop: 24 }}>
                <h3 className="bl-h">{t('dosage_h')}</h3>
                <table className="dose">
                  <thead><tr><th>{t('th_crop')}</th><th>{t('th_rate')}</th><th>{t('th_apply')}</th></tr></thead>
                  <tbody>
                    {product.dose.map((r, i) => {
                      const tr = translateDoseRow(lang, r);
                      return (
                        <tr key={i}><td><b>{tr[0]}</b></td><td>{tr[1]}</td><td>{tr[2]}</td></tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
          <div className="detail-side">
            <div className="detail-card">
              <h3>{t('details_h')}</h3>
              <table className="dtable">
                <tbody>
                  <tr><td>{t('f_category')}</td><td>{catName(lang, product.cat)}</td></tr>
                  <tr><td>{t('d_form')}</td><td>{formName(lang, product.id, product.formKey)}</td></tr>
                  <tr><td>{t('d_pack')}</td><td>{product.packs.map(x => x.size).join(', ')}</td></tr>
                  <tr><td>{t('d_crops')}</td><td>{product.crops.filter(c => c !== 'All crops').slice(0, 4).map(c => cropName(lang, c)).join(', ') || cropName(lang, 'All crops')}</td></tr>
                  <tr><td>HSN / GST</td><td>{product.hsn} ({product.gstRate}% GST)</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Verified Farmer Reviews */}
        <section className="reviews-sec">
          <h2 style={{ fontSize: 26 }}>{t('farmer_revs')} ({reviews.length})</h2>
          <div className="reviews-grid">
            <div>
              {reviews.length ? reviews.map(r => (
                <div key={r.id} className="rev-card">
                  <div className="rev-head">
                    <div><b>{r.name}</b> {r.location && <span className="muted">· {r.location}</span>}</div>
                    <span className="rev-badge">{t('verified_farmer')}</span>
                  </div>
                  <div className="stars" style={{ margin: '5px 0' }}>
                    {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)} {r.crop && <span className="muted">· {t('f_crop')}: {r.crop}</span>}
                  </div>
                  <p style={{ fontSize: 14.5, color: '#36432f' }}>{r.text}</p>
                  {r.reply && (
                    <div style={{ marginTop: 8, padding: '8px 11px', background: 'var(--cream)', borderLeft: '3px solid var(--green)', borderRadius: 6, fontSize: 13 }}>
                      <b>GNX Biochem:</b> {r.reply}
                    </div>
                  )}
                  <div className="rev-meta">{r.date}</div>
                </div>
              )) : <p className="muted">{t('no_reviews_yet')}</p>}
            </div>

            <form className="rev-form" onSubmit={submitReview}>
              <h3>{t('rev_form_h')}</h3>
              <input placeholder={t('rev_ph_name')} value={revName} onChange={e => setRevName(e.target.value)} required />
              <input placeholder={t('rev_ph_loc')} value={revLoc} onChange={e => setRevLoc(e.target.value)} />
              <input placeholder={t('rev_ph_crop')} value={revCrop} onChange={e => setRevCrop(e.target.value)} />
              <select value={revRating} onChange={e => setRevRating(Number(e.target.value))}>
                <option value={5}>★★★★★ (5/5)</option>
                <option value={4}>★★★★☆ (4/5)</option>
                <option value={3}>★★★☆☆ (3/5)</option>
                <option value={2}>★★☆☆☆ (2/5)</option>
                <option value={1}>★☆☆☆☆ (1/5)</option>
              </select>
              <textarea rows={3} placeholder={t('rev_ph_text')} value={revText} onChange={e => setRevText(e.target.value)} required />
              <button className="btn block" type="submit">{t('rev_submit')}</button>
              {revMsg && <p className="muted" style={{ fontSize: 13, marginTop: 8 }}>{revMsg}</p>}
            </form>
          </div>
        </section>
      </div>

      {/* Related Products */}
      <section className="block" style={{ paddingTop: 20 }}>
        <div className="sec-head"><h2 style={{ fontSize: 26 }}>{t('related_prods')}</h2></div>
        <div className="grid">
          {related.map(r => <ProductCard key={r.id} p={r} />)}
        </div>
      </section>
    </div>
  );
}
