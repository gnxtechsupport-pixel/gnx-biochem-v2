'use client';

import React from 'react';
import Link from 'next/link';
import { CROP_GUIDES } from '@/lib/crop-guides';
import { useStore } from '@/context/StoreContext';

export default function CropsHubPage() {
  const { t, openKaka } = useStore();
  return (
    <main>
      <section className="phead">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">{t('nav_home')}</Link> / <span>{t('f_cropguides')}</span>
          </nav>
          <h1>{t('f_cropguides')}</h1>
          <p>
            Stage-wise, per-acre fertilizer schedules that combine organic manure, bio-fertilizers and water soluble
            fertilizers, from the GNX Complete Product Guide.
          </p>
        </div>
      </section>

      <article className="seo-article wrap">
        <ul className="seo-cards">
          {CROP_GUIDES.map(c => (
            <li key={c.slug}>
              <Link href={`/crops/${c.slug}`}>
                <img src={`/assets/img/${c.img}`} alt={`${c.name} field`} loading="lazy" width={400} height={260} />
                <strong>{c.name}</strong>
                <small>{c.localName}</small>
              </Link>
            </li>
          ))}
        </ul>

        <section className="seo-cta" style={{ marginTop: 40 }}>
          <h2>Growing another crop?</h2>
          <p>
            Tell GNX Kaka your crop, its stage and the problem you see — get a stage-wise product plan and dose in
            seconds.
          </p>
          <p style={{ marginTop: 14, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn clay" type="button" onClick={() => openKaka()}>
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
