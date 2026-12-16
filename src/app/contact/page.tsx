'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { GNX_EMAIL, GNX_LOCATIONS, GNX_PHONE, GNX_PHONE_DISPLAY, GNX_WA_DEFAULT_URL } from '@/lib/i18n';
import { useStore } from '@/context/StoreContext';

const LOC_TYPE_KEY: Record<string, string> = {
  hq: 'loc_hq',
  mf: 'loc_mf',
  br: 'loc_br',
  wh: 'loc_wh',
};

const POS: Record<string, [number, number]> = {
  'Taloja, Navi Mumbai': [140, 224],
  'Fursungi, Pune': [285, 292],
  'Jejuri, Pune': [330, 338],
  Satara: [270, 378],
  Akola: [790, 110],
};

function MaharashtraNetwork() {
  const dots = useMemo(() => {
    const arr: [number, number][] = [];
    for (let x = 16; x < 900; x += 24) {
      for (let y = 16; y < 420; y += 24) {
        arr.push([x, y]);
      }
    }
    return arr;
  }, []);

  const mapped = GNX_LOCATIONS.filter(l => POS[l.city]);
  const hq = POS['Taloja, Navi Mumbai'];

  return (
    <svg viewBox="0 0 900 420" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <linearGradient id="gl" x1="0" x2="1">
          <stop offset="0" stopColor="#FFB766" />
          <stop offset="1" stopColor="#7FE28C" />
        </linearGradient>
      </defs>
      {dots.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.1" fill="rgba(255,255,255,.12)" />
      ))}
      {mapped
        .filter(l => l.type !== 'hq')
        .map((l, i) => {
          const [x, y] = POS[l.city];
          const mx = (hq[0] + x) / 2;
          const my = Math.min(hq[1], y) - 60 - i * 10;
          return (
            <path
              key={l.city}
              d={`M${hq[0]} ${hq[1]} Q${mx} ${my} ${x} ${y}`}
              fill="none"
              stroke="url(#gl)"
              strokeWidth="1.6"
              className="net-dash"
              style={{ animationDelay: `${i * -0.4}s` }}
            />
          );
        })}
      {mapped.map((l, i) => {
        const [x, y] = POS[l.city];
        const c = l.type === 'hq' ? '#FF9933' : l.type === 'mf' ? '#FFFFFF' : '#7FE28C';
        const r = l.type === 'hq' ? 7 : 5;
        let lx = x + 13;
        let ly = y + 4;
        let anchor: 'start' | 'end' | 'middle' = 'start';
        if (l.city === 'Akola') {
          lx = x - 13;
          anchor = 'end';
        }
        if (l.city === 'Taloja, Navi Mumbai') {
          lx = x;
          ly = y + 26;
          anchor = 'middle';
        }
        return (
          <g key={l.city}>
            <circle cx={x} cy={y} r={r} fill={c} className="net-pulse" style={{ animationDelay: `${i * 0.35}s` }} opacity=".6" />
            <circle cx={x} cy={y} r={r} fill={c} stroke="#fff" strokeWidth="2" />
            <text x={lx} y={ly} fill="#fff" fontSize="12.5" fontWeight="700" textAnchor={anchor} fontFamily="Plus Jakarta Sans,system-ui">
              {l.city}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function ContactPage() {
  const { t } = useStore();

  // Message form state
  const [mName, setMName] = useState('');
  const [mPhone, setMPhone] = useState('');
  const [mEmail, setMEmail] = useState('');
  const [mTopic, setMTopic] = useState('Product or dose advice');
  const [mMessage, setMMessage] = useState('');
  const [mBusy, setMBusy] = useState(false);
  const [mErr, setMErr] = useState('');
  const [mSavedRef, setMSavedRef] = useState('');

  // Dealer form state
  const [dName, setDName] = useState('');
  const [dPhone, setDPhone] = useState('');
  const [dDistrict, setDDistrict] = useState('');
  const [dMessage, setDMessage] = useState('');
  const [dBusy, setDBusy] = useState(false);
  const [dErr, setDErr] = useState('');
  const [dSavedRef, setDSavedRef] = useState('');

  const cleanMobile10 = (raw: string) => raw.replace(/\D/g, '').slice(0, 10);

  const submitMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    setMErr('');
    setMSavedRef('');
    const cleanPhone = cleanMobile10(mPhone);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setMErr('Please enter a valid 10-digit Indian mobile number (starting with 6–9).');
      return;
    }
    setMBusy(true);
    try {
      const r = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: mTopic || 'General',
          name: mName.trim(),
          phone: cleanPhone,
          district: mEmail ? `Email: ${mEmail}` : 'Website Message',
          message: `[${mTopic}] ${mMessage}`,
        }),
      });
      const d = await r.json();
      if (!r.ok) {
        setMErr(d.error || 'Could not submit your message. Please check your details.');
        return;
      }
      setMSavedRef(d.enquiry?.id || 'SAVED');
      setMName('');
      setMPhone('');
      setMEmail('');
      setMMessage('');
    } finally {
      setMBusy(false);
    }
  };

  const submitDealer = async (e: React.FormEvent) => {
    e.preventDefault();
    setDErr('');
    setDSavedRef('');
    const cleanPhone = cleanMobile10(dPhone);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setDErr('Please enter a valid 10-digit Indian mobile number (starting with 6–9).');
      return;
    }
    setDBusy(true);
    try {
      const r = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'Dealer',
          name: dName.trim(),
          district: dDistrict.trim(),
          phone: cleanPhone,
          message: dMessage,
        }),
      });
      const d = await r.json();
      if (!r.ok) {
        setDErr(d.error || 'Could not submit dealer enquiry. Please check your details.');
        return;
      }
      setDSavedRef(d.enquiry?.id || 'SAVED');
      setDName('');
      setDDistrict('');
      setDPhone('');
      setDMessage('');
    } finally {
      setDBusy(false);
    }
  };

  return (
    <main>
      <section className="phead" style={{ paddingBottom: 110 }}>
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">{t('nav_home')}</Link> / <span>{t('nav_contact')}</span>
          </div>
          <h1>{t('f_touch')}</h1>
          <p>{t('ph_contact_s')}</p>
        </div>
      </section>

      <div className="wrap">
        {/* 3 Floating Contact Cards */}
        <div className="contact-cards">
          <a className="ccard" href={`tel:+${GNX_PHONE}`}>
            <div className="ci">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" />
              </svg>
            </div>
            <div>
              <small>{t('c_call')}</small>
              <span>{GNX_PHONE_DISPLAY}</span>
            </div>
          </a>

          <a className="ccard" href={GNX_WA_DEFAULT_URL} target="_blank" rel="noopener noreferrer">
            <div className="ci">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.057 0c3.18.001 6.167 1.24 8.413 3.488a11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
              </svg>
            </div>
            <div>
              <small>WhatsApp</small>
              <span>{GNX_PHONE_DISPLAY}</span>
            </div>
          </a>

          <a className="ccard" href={`mailto:${GNX_EMAIL}`}>
            <div className="ci">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
            </div>
            <div>
              <small>{t('c_l_email')}</small>
              <span>{GNX_EMAIL}</span>
            </div>
          </a>
        </div>

        {/* Dual Equal-Height CRM Forms */}
        <div className="contact-grid">
          <div className="form-card">
            <div className="fc-head">
              <div className="fc-ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12a8 8 0 0 1-11.8 7L3 21l2-6.2A8 8 0 1 1 21 12z" />
                </svg>
              </div>
              <h2>{t('c_msg_h')}</h2>
            </div>
            <p className="fc-sub">{t('c_msg_p')}</p>
            <form name="contact_form" onSubmit={submitMessage}>
              <div className="form-row">
                <input
                  placeholder={t('c_ph_name')}
                  value={mName}
                  onChange={e => setMName(e.target.value)}
                  autoComplete="name"
                  required
                />
                <input
                  type="tel"
                  inputMode="numeric"
                  minLength={10}
                  maxLength={10}
                  pattern="[6-9][0-9]{9}"
                  title="Enter a valid 10-digit Indian mobile number"
                  placeholder={t('c_ph_phone')}
                  value={mPhone}
                  onChange={e => {
                    setMErr('');
                    setMPhone(cleanMobile10(e.target.value));
                  }}
                  autoComplete="tel"
                  required
                />
              </div>
              <div className="form-row">
                <input
                  type="email"
                  placeholder={t('c_ph_email')}
                  value={mEmail}
                  onChange={e => setMEmail(e.target.value)}
                  autoComplete="email"
                />
                <select value={mTopic} onChange={e => setMTopic(e.target.value)} aria-label="Topic">
                  <option value={t('c_t_product')}>{t('c_t_product')}</option>
                  <option value={t('c_t_order')}>{t('c_t_order')}</option>
                  <option value={t('c_t_bulk')}>{t('c_t_bulk')}</option>
                  <option value={t('c_t_other')}>{t('c_t_other')}</option>
                </select>
              </div>
              <textarea
                className="grow"
                rows={5}
                placeholder={t('c_ph_msg2')}
                value={mMessage}
                onChange={e => setMMessage(e.target.value)}
                required
              />
              <button className="btn clay block" type="submit" disabled={mBusy}>
                <span>{mBusy ? t('c_submitting') : t('c_send2')}</span> <span className="arr" />
              </button>
              {mErr && <p className="co-err" style={{ marginTop: 10 }}>{mErr}</p>}
              {mSavedRef && (
                <div className="form-ok" style={{ display: 'block' }}>
                  {t('c_saved')} ({mSavedRef})
                </div>
              )}
            </form>
          </div>

          <div className="form-card" id="dealer">
            <div className="fc-head">
              <div className="fc-ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l1.5-5h15L21 9" />
                  <path d="M4 9v11h16V9" />
                  <path d="M9 20v-6h6v6" />
                  <path d="M3 9h18" />
                </svg>
              </div>
              <h2>{t('c_dealer_h')}</h2>
            </div>
            <p className="fc-sub">{t('c_dealer_p')}</p>
            <form name="dealer_form" onSubmit={submitDealer}>
              <div className="form-row">
                <input
                  placeholder={t('c_ph_name')}
                  value={dName}
                  onChange={e => setDName(e.target.value)}
                  autoComplete="name"
                  required
                />
                <input
                  type="tel"
                  inputMode="numeric"
                  minLength={10}
                  maxLength={10}
                  pattern="[6-9][0-9]{9}"
                  title="Enter a valid 10-digit Indian mobile number"
                  placeholder={t('c_ph_phone')}
                  value={dPhone}
                  onChange={e => {
                    setDErr('');
                    setDPhone(cleanMobile10(e.target.value));
                  }}
                  autoComplete="tel"
                  required
                />
              </div>
              <input
                placeholder={t('c_ph_district')}
                value={dDistrict}
                onChange={e => setDDistrict(e.target.value)}
                required
              />
              <textarea
                className="grow"
                rows={5}
                placeholder={t('c_ph_msg')}
                value={dMessage}
                onChange={e => setDMessage(e.target.value)}
              />
              <button className="btn block" type="submit" disabled={dBusy}>
                <span>{dBusy ? t('c_submitting') : t('c_send')}</span> <span className="arr" />
              </button>
              {dErr && <p className="co-err" style={{ marginTop: 10 }}>{dErr}</p>}
              {dSavedRef && (
                <div className="form-ok" style={{ display: 'block' }}>
                  {t('c_saved')} ({dSavedRef})
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Offices, Factory & Branches with Maharashtra Network Map */}
        <section style={{ padding: '84px 0 0' }} id="offices">
          <div className="sec-head">
            <div>
              <div className="eyebrow">{t('c_offices_h')}</div>
              <h2>{t('loc_h')}</h2>
              <p>{t('loc_p')}</p>
            </div>
          </div>

          <div className="presence">
            <div className="net-card">
              <div className="net-title">
                <small>{t('loc_eyebrow')}</small>
                <b>{t('net_title')}</b>
              </div>
              <MaharashtraNetwork />
            </div>

            <div className="loc-list">
              {GNX_LOCATIONS.map(l => {
                const q = encodeURIComponent(`${l.name}, ${l.addr}`);
                return (
                  <div key={l.city} className={`loc ${l.type}${l.type === 'hq' ? ' wide' : ''}`}>
                    <span className="lt">
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
                        <circle cx="12" cy="10" r="2.5" />
                      </svg>
                      {t(LOC_TYPE_KEY[l.type])} · {l.city}
                    </span>
                    <b>{l.name}</b>
                    <p>{l.addr}</p>
                    <a
                      className="dir"
                      href={`https://www.google.com/maps/search/?api=1&query=${q}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t('loc_dir')} <span className="arr" />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Company Credentials (2x2 Grid) + Embedded Map */}
        <section style={{ padding: '56px 0 40px' }}>
          <div className="eyebrow" style={{ marginBottom: 16 }}>
            {t('c_cred_h')}
          </div>
          <div className="cred-cards four">
            <div className="cred">
              <div className="ci">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6" />
                </svg>
              </div>
              <div>
                <small>{t('c_cr_name')}</small>
                <b>GNX Agro Biochem Pvt. Ltd.</b>
              </div>
            </div>
            <div className="cred">
              <div className="ci">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="18" rx="2" />
                  <path d="M8 8h8M8 12h8M8 16h5" />
                </svg>
              </div>
              <div>
                <small>{t('c_cr_lic')}</small>
                <b>LCFWD2022100814 (FCO, 1985)</b>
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
                <b>ISO 9001:2015 certified</b>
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
                <b>GSTIN 27AAJCG0045R1Z7</b>
              </div>
            </div>
          </div>

          <div className="map-card">
            <iframe
              title="GNX Biochem office map"
              src="https://maps.google.com/maps?q=Kohinoor%20Industrial%20Complex%2C%20Opp.%20Hindalco%2C%20Taloja%20MIDC%20Road%2C%20Taloja%2C%20Navi%20Mumbai%20410208&z=15&output=embed"
              width="100%"
              height="340"
              style={{ border: 0, display: 'block' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
