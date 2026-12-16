'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useStore } from '@/context/StoreContext';
import {
  CATS,
  catName,
  CROPS,
  formatINR,
  GNX_ADDRESS,
  GNX_EMAIL,
  GNX_PARTNERS,
  GNX_PHONE,
  GNX_PHONE_DISPLAY,
  GNX_WA_DEFAULT_URL,
  LANGS,
  PROBLEMS,
  productName,
} from '@/lib/i18n';
import type { Lang, Product } from '@/types';
import { GnxKaka } from './GnxKaka';

function SearchBox({
  products,
  className,
  onNavigate,
}: {
  products: Product[];
  className?: string;
  onNavigate?: () => void;
}) {
  const { lang, t } = useStore();
  const router = useRouter();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const wrapRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const matches = useMemo(() => {
    const ql = q.trim().toLowerCase();
    if (!ql) return [];

    const scored: { p: Product; score: number }[] = [];
    for (const p of products) {
      const pNmEn = p.name.toLowerCase();
      const pNmLoc = productName(lang, p).toLowerCase();
      const allNames = [pNmEn, pNmLoc, ...(p.nameI18n || []).map(x => x.toLowerCase())];
      const catText = `${p.cat} ${catName(lang, p.cat)}`.toLowerCase();
      const cropText = [
        ...p.crops,
        ...CROPS.filter(c => p.crops.includes(c.id)).flatMap(c => c.i18n),
      ]
        .join(' ')
        .toLowerCase();
      const probText = PROBLEMS.filter(pr => pr.ids.includes(p.id))
        .map(pr => `${pr.query} ${pr.title.join(' ')} ${pr.desc.join(' ')}`)
        .join(' ')
        .toLowerCase();
      const descText = `${p.desc} ${Object.values(p.descI18n || {}).join(' ')}`.toLowerCase();

      let score = 0;
      if (allNames.some(n => n.startsWith(ql))) score = 100;
      else if (allNames.some(n => n.includes(ql))) score = 80;
      else if (catText.includes(ql)) score = 60;
      else if (cropText.includes(ql)) score = 50;
      else if (probText.includes(ql)) score = 40;
      else if (descText.includes(ql)) score = 20;

      if (score > 0) scored.push({ p, score });
    }
    scored.sort((a, b) => b.score - a.score || b.p.rating - a.p.rating);
    return scored.map(x => x.p);
  }, [products, q, lang]);

  const top = matches.slice(0, 7);

  const goToShop = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeIdx >= 0 && top[activeIdx]) {
      setOpen(false);
      router.push(`/product/${top[activeIdx].id}`);
      onNavigate?.();
      return;
    }
    setOpen(false);
    router.push(`/shop?q=${encodeURIComponent(q.trim())}`);
    onNavigate?.();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open || !top.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx(i => (i + 1) % top.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx(i => (i <= 0 ? top.length - 1 : i - 1));
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  const minPrice = (p: Product) => {
    const prices = p.packs.map(x => x.price).filter(x => x > 0);
    return prices.length ? Math.min(...prices) : 0;
  };

  return (
    <form ref={wrapRef} className={className} role="search" onSubmit={goToShop}>
      <input
        value={q}
        onChange={e => {
          setQ(e.target.value);
          setActiveIdx(-1);
          setOpen(e.target.value.trim().length > 0);
        }}
        onFocus={() => {
          if (q.trim().length > 0) setOpen(true);
        }}
        onKeyDown={onKeyDown}
        placeholder={t('search_ph')}
        aria-label={t('search_ph')}
        autoComplete="off"
      />
      <button type="submit" aria-label="Search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" />
        </svg>
      </button>

      {open && q.trim().length > 0 && (
        <div className="search-dd" role="listbox">
          {top.length > 0 ? (
            <>
              {top.map((p, idx) => {
                const mp = minPrice(p);
                return (
                  <Link
                    key={p.id}
                    href={`/product/${p.id}`}
                    className={`search-dd-item${idx === activeIdx ? ' active' : ''}`}
                    onClick={() => {
                      setOpen(false);
                      onNavigate?.();
                    }}
                  >
                    <img src={`/assets/img/${p.img}`} alt={productName(lang, p)} />
                    <div>
                      <div className="search-dd-nm">{productName(lang, p)}</div>
                      <div className="search-dd-sub">
                        {catName(lang, p.cat)} · {p.packs.map(pk => pk.size).join(', ')}
                      </div>
                    </div>
                    <div className="search-dd-pr">
                      {p.enquire || mp <= 0 ? t('enquire_short') : formatINR(mp)}
                    </div>
                  </Link>
                );
              })}
              <Link
                href={`/shop?q=${encodeURIComponent(q.trim())}`}
                className="search-dd-foot"
                onClick={() => {
                  setOpen(false);
                  onNavigate?.();
                }}
              >
                {t('search_view_all')} ({matches.length} {t('products')}) →
              </Link>
            </>
          ) : (
            <div className="search-dd-empty">
              {t('search_none')} &ldquo;{q.trim()}&rdquo;
            </div>
          )}
        </div>
      )}
    </form>
  );
}

export function SiteHeader() {
  const { lang, setLang, t, cartCount, customerProfile, customerToken, logoutCustomer } = useStore();
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [acctMenuOpen, setAcctMenuOpen] = useState(false);
  const acctMenuRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (pathname?.startsWith('/gnx-oms') || pathname?.startsWith('/install')) return;
    let alive = true;
    fetch('/api/products')
      .then(r => (r.ok ? r.json() : null))
      .then(d => {
        if (alive && d?.products) setProducts(d.products);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(h > 0 ? Math.min(100, (y / h) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
    setAcctMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (acctMenuRef.current && !acctMenuRef.current.contains(e.target as Node)) {
        setAcctMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  if (pathname?.startsWith('/gnx-oms') || pathname?.startsWith('/install')) return null;

  const isSignedIn = Boolean(customerToken || customerProfile);
  const accountLabel = customerProfile?.name?.trim()
    ? customerProfile.name.trim().split(' ')[0]
    : isSignedIn
      ? t('account_nav')
      : t('nav_login');

  const navItems = [
    { href: '/', label: t('nav_home') },
    { href: '/shop', label: t('nav_shop') },
    { href: '/crops', label: t('nav_crops') },
    { href: '/about', label: t('nav_why') },
    { href: '/insights', label: t('nav_insights') },
    { href: '/contact', label: t('nav_contact') },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname?.startsWith(href + '/');
  };

  return (
    <>
      <div className="tri-ribbon" aria-hidden="true" />
      <div className="scroll-prog" style={{ width: `${scrollPct}%` }} aria-hidden="true" />
      <div className="topbar">
        <div className="wrap">
          <a className="t-left" href={`mailto:${GNX_EMAIL}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 6 9-6" />
            </svg>
            <span>{GNX_EMAIL}</span>
          </a>
          <div className="t-right">
            <a
              className="wa-pill"
              href={GNX_WA_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('wa_chat')}
            >
              <span className="ph-ic">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.057 0c3.18.001 6.167 1.24 8.413 3.488a11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                </svg>
              </span>
              <span className="txt">WhatsApp</span>
            </a>
            <a className="call-pill" href={`tel:+${GNX_PHONE}`} aria-label={`${t('callwa')} ${GNX_PHONE_DISPLAY}`}>
              <span className="ph-ic">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" />
                </svg>
              </span>
              <span className="txt">{GNX_PHONE_DISPLAY}</span>
            </a>
            <div className="langpick">
              <span className="globe" aria-hidden="true">
                <svg className="i-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
                </svg>
              </span>
              <select
                aria-label="Choose language"
                value={lang}
                onChange={e => setLang(e.target.value as Lang)}
              >
                {LANGS.map(l => (
                  <option key={l.code} value={l.code}>
                    {l.label}
                  </option>
                ))}
              </select>
              <span className="chev" aria-hidden="true">
                <svg className="i-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>

      <header className={`site${scrolled ? ' scrolled' : ''}`}>
        <div className="wrap hdr">
          <button
            type="button"
            className="menu-toggle"
            aria-label="Menu"
            onClick={() => setMenuOpen(o => !o)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
          <Link className="logo" href="/">
            <img src="/assets/img/logo.png" alt="GNX Biochem" />
          </Link>

          <SearchBox products={products} className="search" />

          <nav className={menuOpen ? 'open' : ''}>
            {navItems.map(n => (
              <Link
                key={n.href}
                href={n.href}
                className={isActive(n.href) ? 'active' : ''}
                onClick={() => setMenuOpen(false)}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="h-icons">
            {isSignedIn ? (
              <div className="acct-wrap" ref={acctMenuRef}>
                <button
                  type="button"
                  className="acct"
                  aria-label={t('account_nav')}
                  aria-expanded={acctMenuOpen}
                  aria-haspopup="menu"
                  onClick={() => setAcctMenuOpen(o => !o)}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
                  </svg>
                  <span>{accountLabel}</span>
                  <i className="acct-dot" />
                </button>
                {acctMenuOpen && (
                  <div className="acct-dd" role="menu">
                    <div className="acct-dd-head">
                      <strong>{customerProfile?.name || t('acc_farmer')}</strong>
                      {customerProfile?.phone && <small>+91 {customerProfile.phone}</small>}
                    </div>
                    <Link href="/account" role="menuitem" onClick={() => setAcctMenuOpen(false)}>
                      {t('f_myacct')}
                    </Link>
                    <Link href="/track" role="menuitem" onClick={() => setAcctMenuOpen(false)}>
                      {t('track_nav')}
                    </Link>
                    <button
                      type="button"
                      role="menuitem"
                      className="acct-dd-logout"
                      onClick={() => {
                        setAcctMenuOpen(false);
                        logoutCustomer();
                        if (pathname === '/account') router.push('/');
                      }}
                    >
                      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                      </svg>
                      <span>{t('acc_sign_out')}</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link className="acct" href="/account" aria-label={t('account_nav')}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
                </svg>
                <span>{accountLabel}</span>
              </Link>
            )}
            <Link className="cart" href="/cart">
              <svg className="i-cart" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 4h2l2.5 12.5a2 2 0 0 0 2 1.5h7a2 2 0 0 0 2-1.5L21 8H6" />
                <circle cx="10" cy="20" r="1.3" />
                <circle cx="17" cy="20" r="1.3" />
              </svg>
              <span className="count">{cartCount}</span> {t('cart')}
            </Link>
          </div>
        </div>
      </header>

      <div className="mob-search-bar">
        <SearchBox products={products} />
      </div>
    </>
  );
}

export function SiteFooter() {
  const { lang, t } = useStore();
  const pathname = usePathname();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (pathname?.startsWith('/gnx-oms') || pathname?.startsWith('/install')) return;
    let alive = true;
    fetch('/api/products')
      .then(r => (r.ok ? r.json() : null))
      .then(d => {
        if (alive && d?.products) setProducts(d.products);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [pathname]);

  if (pathname?.startsWith('/gnx-oms') || pathname?.startsWith('/install')) return null;

  return (
    <>
      <footer className="site">
        <div className="wrap">
          <div className="fgrid">
            <div className="f-brand">
              <div className="logo">
                <img src="/assets/img/logo.png" alt="GNX Biochem" />
              </div>
              <p className="muted">{t('footer_desc')}</p>
              <div className="partners-title">{t('f_available')}</div>
              <div className="partners">
                {GNX_PARTNERS.map(p => (
                  <a
                    key={p.id}
                    className="pl"
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${t('f_available')} ${p.name}`}
                    aria-label={`${t('f_available')} ${p.name}`}
                  >
                    <img src={`/assets/img/partners/${p.id}.png`} alt={p.name} loading="lazy" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4>{t('nav_shop')}</h4>
              {CATS.map(c => (
                <Link key={c.id} href={`/shop?cat=${c.id}`}>
                  {catName(lang, c.id)}
                </Link>
              ))}
            </div>

            <div>
              <h4>{t('f_company')}</h4>
              <Link href="/team#story">{t('f_about')}</Link>
              <Link href="/about">{t('f_whygenuine')}</Link>
              <Link href="/team#team">{t('f_team')}</Link>
              <Link href="/contact#offices">{t('f_locations')}</Link>
              <Link href="/insights">{t('nav_insights')}</Link>
              <Link href="/contact#dealer">{t('become_dealer')}</Link>
              <Link href="/contact">{t('f_contact_link')}</Link>
            </div>

            <div>
              <h4>{t('f_help')}</h4>
              <Link href="/shop">{t('f_allproducts')}</Link>
              <Link href="/crops">{t('f_cropguides')}</Link>
              <Link href="/faq">{t('f_faq')}</Link>
              <Link href="/track">{t('track_nav')}</Link>
              <Link href="/policies">{t('policies')}</Link>
              <Link href="/account">{t('f_myacct')}</Link>
            </div>

            <div className="f-contact">
              <h4>{t('f_touch')}</h4>
              <p>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <span>{GNX_ADDRESS}</span>
              </p>
              <a href={`tel:+${GNX_PHONE}`}>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" />
                </svg>
                <span>{GNX_PHONE_DISPLAY}</span>
              </a>
              <a href={`mailto:${GNX_EMAIL}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
                <span>{GNX_EMAIL}</span>
              </a>
              <div className="f-badges">
                <span>FCO: LCFWD2022100814</span>
                <span>ISO 9001:2015</span>
                <span>GSTIN: 27AAJCG0045R1Z7</span>
              </div>
            </div>
          </div>
        </div>

        <div className="legal-bar">
          <div className="wrap legal">
            <span>
              © {new Date().getFullYear()} GNX Agro Biochem Pvt. Ltd. {t('f_rights')}
            </span>
            <span className="lg-links">
              <Link href="/faq">{t('f_faq')}</Link>
              <Link href="/sitemap">Sitemap</Link>
              <Link href="/policies#privacy">{t('f_privacy')}</Link>
              <Link href="/policies#terms">{t('f_terms')}</Link>
              <Link href="/policies#returns">{t('f_returns')}</Link>
              <Link href="/policies#shipping">{t('f_shipping')}</Link>
            </span>
          </div>
        </div>
      </footer>

      <GnxKaka products={products} />
    </>
  );
}
