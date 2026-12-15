'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';

export default function AboutPage() {
  const { t } = useStore();
  return (
    <main className="wp wp-page">
      <section className="wp-sec">
        <div className="wrap">
          <div className="wp-head">
            <div className="eyebrow">{t('why_eyebrow')}</div>
            <h1>{t('why_h')}</h1>
            <p>{t('why_sub')}</p>
          </div>

          <div className="wp-grid">
            <div className="wp-card" style={{ '--d': '0ms' } as React.CSSProperties}>
              <span className="wp-n">01</span>
              <div className="wp-ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21v-8" />
                  <path d="M12 13c0-4 3-7 8-7 0 4-3 7-8 7zM12 15c0-3-2.5-5.5-7-5.5 0 3.2 2.5 5.5 7 5.5z" />
                  <path d="M4 21h16" />
                </svg>
              </div>
              <h3>{t('why_soil_h')}</h3>
              <p>{t('why_soil_p')}</p>
            </div>

            <div className="wp-card" style={{ '--d': '70ms' } as React.CSSProperties}>
              <span className="wp-n">02</span>
              <div className="wp-ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" />
                  <path d="M8.5 12.5l2.5 2.5 4.5-5" />
                </svg>
              </div>
              <h3>{t('why_protect_h')}</h3>
              <p>{t('why_protect_p')}</p>
            </div>

            <div className="wp-card" style={{ '--d': '140ms' } as React.CSSProperties}>
              <span className="wp-n">03</span>
              <div className="wp-ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 20V10M10 20V6M16 20v-8M22 20H2" />
                </svg>
              </div>
              <h3>{t('why_yield_h')}</h3>
              <p>{t('why_yield_p')}</p>
            </div>

            <div className="wp-card" style={{ '--d': '210ms' } as React.CSSProperties}>
              <span className="wp-n">04</span>
              <div className="wp-ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="18" rx="2" />
                  <path d="M8 8h8M8 12h8M8 16h5" />
                </svg>
              </div>
              <h3>{t('why1_h')}</h3>
              <p>{t('why1_p')}</p>
            </div>

            <div className="wp-card" style={{ '--d': '280ms' } as React.CSSProperties}>
              <span className="wp-n">05</span>
              <div className="wp-ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3" />
                  <path d="M7 15h10" />
                </svg>
              </div>
              <h3>{t('why2_h')}</h3>
              <p>{t('why2_p')}</p>
            </div>
          </div>

          <div className="wp-foot">
            <div className="wp-facts">
              <span>
                <b>2020</b>
                <small>{t('stat_founded')}</small>
              </span>
              <span>
                <b>FCO 1985</b>
                <small>{t('stat_lic')}</small>
              </span>
              <span>
                <b>ISO 9001:2015</b>
                <small>{t('stat_iso')}</small>
              </span>
              <span>
                <b>RCF</b>
                <small>{t('stat_rcf')}</small>
              </span>
            </div>
            <div className="wp-btns">
              <Link className="btn clay" href="/shop">
                <span>{t('home_shop_all')}</span> <span className="arr" />
              </Link>
              <Link className="btn ghost" href="/team">
                {t('wp_team_btn')}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
