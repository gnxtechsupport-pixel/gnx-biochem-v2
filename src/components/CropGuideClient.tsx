'use client';

import React from 'react';
import Link from 'next/link';
import type { CropGuide } from '@/lib/crop-guides';
import { CROP_GUIDE_FAQS, localizeCropGuide, localizeCropGuideFaq } from '@/lib/crop-guides';
import { GNX_PHONE, GNX_PHONE_DISPLAY, productNameById } from '@/lib/i18n';
import { useStore } from '@/context/StoreContext';

export function CropGuideClient({ guide }: { guide: CropGuide }) {
  const { lang, t, openKaka } = useStore();
  const loc = localizeCropGuide(guide, lang);

  return (
    <main>
      <section className="phead">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">{t('nav_home')}</Link> / <Link href="/crops">{t('f_cropguides')}</Link> /{' '}
            <span>{loc.name}</span>
          </nav>
          <h1>{loc.subtitle}</h1>
          <p className="local">{guide.localName}</p>
          <p>{loc.intro}</p>
        </div>
      </section>

      <article className="seo-article wrap">
        <section>
          <h2>{loc.scheduleTitle}</h2>
          <div className="seo-table">
            <table>
              <thead>
                <tr>
                  <th>{t('cg_stage')}</th>
                  <th>{t('cg_product')}</th>
                  <th>{t('cg_quantity')}</th>
                  <th>{t('cg_how_apply')}</th>
                </tr>
              </thead>
              <tbody>
                {loc.schedule.map((row, idx) => (
                  <tr key={idx}>
                    <td>{row.stage}</td>
                    <td>{row.productText}</td>
                    <td>{row.quantity}</td>
                    <td>{row.method}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="seo-note" style={{ marginTop: 14 }}>
            {t('cg_split_note')}
          </p>
        </section>

        <section>
          <h2>{t('cg_products_used')}</h2>
          <ul className="chips">
            {guide.productsUsed.map(p => (
              <li key={p.productId}>
                <Link href={`/product/${p.productId}`}>{productNameById(lang, p.productId, p.label)}</Link>
              </li>
            ))}
          </ul>
        </section>

        {guide.kits && guide.kits.length > 0 && (
          <section>
            <h2>{t('cg_ready_kits')}</h2>
            <p style={{ marginBottom: 12 }}>
              {t('cg_ready_kits_p')}
            </p>
            <ul className="chips">
              {guide.kits.map(k => (
                <li key={k.productId}>
                  <Link href={`/product/${k.productId}`}>{productNameById(lang, k.productId, k.label)}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <h2>{t('cg_common_q')}</h2>
          {CROP_GUIDE_FAQS.map((f, idx) => {
            const lf = localizeCropGuideFaq(f, lang);
            return (
              <details key={idx}>
                <summary>{lf.q}</summary>
                <p style={{ marginTop: 10 }}>{lf.a}</p>
              </details>
            );
          })}
        </section>

        <section className="seo-cta">
          <h2>{t('cg_need_plan_h')}</h2>
          <p>
            {t('cg_need_plan_p')}{' '}
            <a href={`tel:+${GNX_PHONE}`}>{GNX_PHONE_DISPLAY}</a>.
          </p>
          <p style={{ marginTop: 14, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn clay" type="button" onClick={() => openKaka(`${loc.name} plan`)}>
              {t('home_ask_kaka')} <span className="arr" />
            </button>
            <Link className="btn ghost" href="/shop">
              {t('home_shop_all')}
            </Link>
          </p>
        </section>
      </article>
    </main>
  );
}
