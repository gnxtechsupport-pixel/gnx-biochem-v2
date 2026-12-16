'use client';

import React from 'react';
import Link from 'next/link';
import { CROP_GUIDES, localizeCropGuide } from '@/lib/crop-guides';
import { useStore } from '@/context/StoreContext';

export default function CropsHubPage() {
  const { lang, t, openKaka } = useStore();
  return (
    <main>
      <section className="phead">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">{t('nav_home')}</Link> / <span>{t('f_cropguides')}</span>
          </nav>
          <h1>{t('f_cropguides')}</h1>
          <p>{t('cg_hub_p')}</p>
        </div>
      </section>

      <article className="seo-article wrap">
        <ul className="seo-cards">
          {CROP_GUIDES.map(c => {
            const loc = localizeCropGuide(c, lang);
            return (
              <li key={c.slug}>
                <Link href={`/crops/${c.slug}`}>
                  <img src={`/assets/img/${c.img}`} alt={loc.name} loading="lazy" width={400} height={260} />
                  <strong>{loc.name}</strong>
                  <small>{c.localName}</small>
                </Link>
              </li>
            );
          })}
        </ul>

        <section className="seo-cta" style={{ marginTop: 40 }}>
          <h2>{t('cg_other_h')}</h2>
          <p>{t('cg_other_p')}</p>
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
