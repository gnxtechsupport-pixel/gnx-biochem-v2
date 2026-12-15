'use client';

import React from 'react';
import Link from 'next/link';
import type { CropGuide } from '@/lib/crop-guides';
import { CROP_GUIDE_FAQS } from '@/lib/crop-guides';
import { GNX_PHONE, GNX_PHONE_DISPLAY } from '@/lib/i18n';
import { useStore } from '@/context/StoreContext';

export function CropGuideClient({ guide }: { guide: CropGuide }) {
  const { t, openKaka } = useStore();
  return (
    <main>
      <section className="phead">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">{t('nav_home')}</Link> / <Link href="/crops">{t('f_cropguides')}</Link> /{' '}
            <span>{guide.name}</span>
          </nav>
          <h1>{guide.subtitle}</h1>
          <p className="local">{guide.localName}</p>
          <p>{guide.intro}</p>
        </div>
      </section>

      <article className="seo-article wrap">
        <section>
          <h2>{guide.scheduleTitle}</h2>
          <div className="seo-table">
            <table>
              <thead>
                <tr>
                  <th>Stage</th>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>How to apply</th>
                </tr>
              </thead>
              <tbody>
                {guide.schedule.map((row, idx) => (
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
            Split doses: on drip, give fertiliser in the middle half of the irrigation time. Apply bio-fertilisers and
            water soluble fertilisers on different days. Never mix calcium nitrate with phosphate or sulphate products.
            Adjust quantities to your soil test.
          </p>
        </section>

        <section>
          <h2>Products used in this plan</h2>
          <ul className="chips">
            {guide.productsUsed.map(p => (
              <li key={p.productId}>
                <Link href={`/product/${p.productId}`}>{p.label}</Link>
              </li>
            ))}
          </ul>
        </section>

        {guide.kits && guide.kits.length > 0 && (
          <section>
            <h2>Ready crop kits</h2>
            <p style={{ marginBottom: 12 }}>
              If you prefer one box per stage, these GNX kits pack the right products together:
            </p>
            <ul className="chips">
              {guide.kits.map(k => (
                <li key={k.productId}>
                  <Link href={`/product/${k.productId}`}>{k.label}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <h2>Common questions</h2>
          {CROP_GUIDE_FAQS.map(f => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p style={{ marginTop: 10 }}>{f.a}</p>
            </details>
          ))}
        </section>

        <section className="seo-cta">
          <h2>Need a plan for your exact field?</h2>
          <p>
            Tell GNX Kaka your crop, stage and problem, or call our agronomy team on{' '}
            <a href={`tel:+${GNX_PHONE}`}>{GNX_PHONE_DISPLAY}</a>.
          </p>
          <p style={{ marginTop: 14, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn clay" type="button" onClick={() => openKaka(`${guide.name} plan`)}>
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
