'use client';

import React from 'react';
import Link from 'next/link';
import { GNX_PARTNERS } from '@/lib/i18n';
import { useStore } from '@/context/StoreContext';

export default function TeamPage() {
  const { t } = useStore();
  return (
    <main className="team-page">
      {/* Page Head */}
      <section className="phead">
        <div className="wrap">
          <div className="eyebrow">{t('about_eyebrow')}</div>
          <h1>{t('about_h1')}</h1>
          <p>{t('about_hero_p')}</p>
        </div>
      </section>

      {/* Story + Vision */}
      <section className="ab-sec" id="story">
        <div className="wrap ab-story">
          <div>
            <div className="eyebrow">{t('ab_story_h')}</div>
            <p className="lead">{t('about_p1')}</p>
            <p className="sub">{t('about_p2')}</p>
          </div>
          <div className="vision-card">
            <div className="q">
              <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </div>
            <h3>{t('about_mission_h')}</h3>
            <p>{t('about_mission_p')}</p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team-sec" id="team">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow">{t('about_team_eyebrow')}</div>
              <h2>{t('about_team_h')}</h2>
              <p>{t('about_team_p')}</p>
            </div>
          </div>

          <div className="team-block">
            <h3>{t('team_mgmt')}</h3>
            <div className="team-grid mgmt">
              <div className="tm lead-card">
                <div className="av">BS</div>
                <div>
                  <h4>Bharat Kumar Shah</h4>
                  <div className="role">{t('tm_bs_r')}</div>
                  <p>{t('tm_bs_p')}</p>
                </div>
              </div>
              <div className="tm">
                <div className="av">JK</div>
                <h4>Jayesh Kulkarni</h4>
                <div className="role">{t('team_mgmt')}</div>
                <p>{t('tm_jk_p')}</p>
              </div>
              <div className="tm">
                <div className="av">S</div>
                <h4>Shekhar</h4>
                <div className="role">{t('team_mgmt')}</div>
                <p>{t('tm_sh_p')}</p>
              </div>
              <div className="tm">
                <div className="av">N</div>
                <h4>Nanda</h4>
                <div className="role">{t('team_mgmt')}</div>
                <p>{t('tm_na_p')}</p>
              </div>
            </div>
          </div>

          <div className="team-block">
            <h3>{t('team_heads')}</h3>
            <div className="team-grid">
              <div className="tm">
                <div className="av">PA</div>
                <h4>Prasad Anokar</h4>
                <div className="role">{t('tm_pa_r')}</div>
                <p>{t('tm_pa_p')}</p>
              </div>
              <div className="tm">
                <div className="av">ST</div>
                <h4>Sudhir Taral</h4>
                <div className="role">{t('tm_st_r')}</div>
                <p>{t('tm_st_p')}</p>
              </div>
              <div className="tm">
                <div className="av">SP</div>
                <h4>Sonali Pendharkar</h4>
                <div className="role">{t('tm_sk_r')}</div>
                <p>{t('tm_sk_p')}</p>
              </div>
              <div className="tm">
                <div className="av">AC</div>
                <h4>Arvind Chormolle</h4>
                <div className="role">{t('tm_ac_r')}</div>
                <p>{t('tm_ac_p')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="ab-sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cred-band">
            <div className="eyebrow">{t('c_cred_h')}</div>
            <h2 style={{ marginTop: 10 }}>{t('about_trust_h')}</h2>
            <p>{t('about_trust_p')}</p>
            <div className="cred-cards">
              <div className="cred">
                <div className="ci">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="3" width="16" height="18" rx="2" />
                    <path d="M8 8h8M8 12h8M8 16h5" />
                  </svg>
                </div>
                <div>
                  <small>{t('c_cr_lic')}</small>
                  <b>LCFWD2022100814</b>
                </div>
              </div>
              <div className="cred">
                <div className="ci">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="9" r="6" />
                    <path d="M9 14.5L8 22l4-2 4 2-1-7.5" />
                  </svg>
                </div>
                <div>
                  <small>{t('c_cr_iso')}</small>
                  <b>ISO 9001:2015</b>
                </div>
              </div>
              <div className="cred">
                <div className="ci">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
                    <path d="M9 8h6M9 12h6" />
                  </svg>
                </div>
                <div>
                  <small>{t('c_cr_gst')}</small>
                  <b>27AAJCG0045R1Z7</b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="ab-sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow">{t('about_buy_eyebrow')}</div>
              <h2>{t('about_buy_h2')}</h2>
              <p>{t('about_buy_p')}</p>
            </div>
          </div>
          <div className="partner-row">
            {GNX_PARTNERS.map(p => (
              <span key={p.id} className="pl" title={p.name}>
                <img src={`/assets/img/partners/${p.id}.png`} alt={p.name} loading="lazy" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="ab-sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta-card">
            <div>
              <h2>{t('about_cta_h')}</h2>
              <p>{t('about_cta_p')}</p>
            </div>
            <div className="btns">
              <Link className="btn clay" href="/shop">
                <span>{t('home_shop_all')}</span> <span className="arr" />
              </Link>
              <Link className="btn glass-w" href="/contact#dealer">
                {t('become_dealer')}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
