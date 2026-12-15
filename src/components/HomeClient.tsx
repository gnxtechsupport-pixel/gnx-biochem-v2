'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { BlogArticle, Product } from '@/types';
import { useStore } from '@/context/StoreContext';
import {
  CATS,
  catName,
  CROPS,
  cropName,
  formatINR,
  GNX_PHONE,
  langIdx,
  PROBLEMS,
  productName,
  topicName,
} from '@/lib/i18n';
import { ProductCard } from './ProductCard';

export function HomeClient({
  featured,
  showcase,
  blogs,
}: {
  featured: Product[];
  showcase: Product[];
  blogs: BlogArticle[];
}) {
  const { lang, t, openKaka } = useStore();
  const li = langIdx(lang);
  const [scIdx, setScIdx] = useState(0);
  const [scPaused, setScPaused] = useState(false);
  const touchStartX = React.useRef<number | null>(null);

  const ARCH_BGS = [
    '/assets/img/bg_field.jpg',
    '/assets/img/crop_sugarcane.jpg',
    '/assets/img/crop_grapes.jpg',
    '/assets/img/crop_pomegranate.jpg',
    '/assets/img/crop_tomato.jpg',
    '/assets/img/crop_vegetables.jpg',
  ];

  const homeCrops = useMemo(
    () =>
      CROPS.filter(c =>
        ['Sugarcane', 'Grapes', 'Pomegranate', 'Banana', 'Tomato', 'Vegetables', 'Turmeric', 'All crops'].includes(c.id)
      ),
    []
  );

  const marqueeCrops = useMemo(
    () =>
      CROPS.filter(c =>
        ['Sugarcane', 'Grapes', 'Pomegranate', 'Banana', 'Tomato', 'Vegetables', 'Turmeric'].includes(c.id)
      ),
    []
  );

  useEffect(() => {
    if (showcase.length <= 1 || scPaused) return;
    const timer = window.setInterval(() => {
      setScIdx(i => (i + 1) % showcase.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [showcase.length, scPaused]);

  const goPrev = () => setScIdx(i => (i - 1 + showcase.length) % showcase.length);
  const goNext = () => setScIdx(i => (i + 1) % showcase.length);

  const activeShowcase = showcase[scIdx] || showcase[0];
  const minPrice = (p: Product) => {
    const prices = p.packs.map(x => x.price).filter(x => x > 0);
    return prices.length ? Math.min(...prices) : 0;
  };

  // Split headline words so last 2 words get v18.4 italic orange highlight + stagger animation
  const h1Words = t('home_h1').trim().split(/\s+/);

  const marqueeItems = [
    ...marqueeCrops.map(c => ({
      key: 'c-' + c.id,
      href: `/shop?crop=${encodeURIComponent(c.id)}`,
      img: `/assets/img/${c.img}`,
      label: cropName(lang, c.id),
      isCat: false,
    })),
    ...CATS.map(c => ({
      key: 'k-' + c.id,
      href: `/shop?cat=${c.id}`,
      img: `/assets/img/${c.img}`,
      label: catName(lang, c.id),
      isCat: true,
    })),
  ];

  return (
    <main>
      {/* Hero (v18.4 Packaging Identity) */}
      <section className="hero">
        <div className="bg" style={{ backgroundImage: "url('/assets/img/bg_field.jpg')" }} />
        <div className="aurora" aria-hidden="true">
          <i /><i /><i />
        </div>
        <div className="inner">
          <div>
            <div className="eyebrow" data-hero="1">
              {t('home_eyebrow')}
            </div>
            <h1>
              {h1Words.map((w, i) => (
                <React.Fragment key={`${lang}-${i}`}>
                  <span className="w" style={{ animationDelay: `${(0.08 + i * 0.06).toFixed(2)}s` }}>
                    {w}
                  </span>
                  {i < h1Words.length - 1 ? ' ' : ''}
                </React.Fragment>
              ))}
            </h1>
            <p data-hero="3">{t('home_hero_p')}</p>
            <div className="cta" data-hero="4">
              <Link className="btn clay" href="/shop">
                <span>{t('home_shop_all')}</span> <span className="arr" />
              </Link>
              <button className="btn glass-w" type="button" onClick={() => openKaka()}>
                <img
                  src="/assets/img/kaka_avatar.png"
                  alt=""
                  style={{ width: 24, height: 24, borderRadius: '50%', marginLeft: -6 }}
                />
                <span>{t('home_ask_kaka')}</span>
              </button>
              <Link className="btn glass-w" href="/team">
                {t('read_about')}
              </Link>
            </div>
          </div>

          {activeShowcase && (
            <div
              className="showcase"
              id="showcase"
              data-hero="5"
              onMouseEnter={() => setScPaused(true)}
              onMouseLeave={() => setScPaused(false)}
              onTouchStart={e => {
                touchStartX.current = e.touches[0]?.clientX ?? null;
                setScPaused(true);
              }}
              onTouchEnd={e => {
                const endX = e.changedTouches[0]?.clientX ?? null;
                if (touchStartX.current !== null && endX !== null) {
                  const dx = endX - touchStartX.current;
                  if (dx > 40) goPrev();
                  else if (dx < -40) goNext();
                }
                touchStartX.current = null;
                setScPaused(false);
              }}
            >
              <div
                className="arch"
                aria-hidden="true"
                style={{
                  backgroundImage: `url('${ARCH_BGS[scIdx % ARCH_BGS.length]}')`,
                  transition: 'background-image 0.7s ease',
                }}
              />
              <div className="sc-card sc-slider">
                {showcase.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="sc-nav prev"
                      aria-label="Previous product"
                      onClick={goPrev}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 18l-6-6 6-6" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="sc-nav next"
                      aria-label="Next product"
                      onClick={goNext}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 18l6-6-6-6" />
                      </svg>
                    </button>
                  </>
                )}

                <div className="sc-viewport">
                  <div
                    className="sc-track"
                    style={{ transform: `translate3d(-${scIdx * 100}%, 0, 0)` }}
                  >
                    {showcase.map(p => (
                      <div key={p.id} className="sc-slide">
                        <div className="sc-stage">
                          <img src={`/assets/img/${p.img}`} alt={productName(lang, p)} className="on" />
                        </div>
                        <div className="sc-meta">
                          <div>
                            <small>{catName(lang, p.cat)}</small>
                            <b>{productName(lang, p)}</b>
                            <em>
                              {minPrice(p) > 0
                                ? `${t('from_price')} ${formatINR(minPrice(p))}`
                                : t('bulk_quote')}
                            </em>
                          </div>
                          <Link className="btn clay" href={`/product/${p.id}`}>
                            {t('sc_view')} <span className="arr" />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="sc-dots">
                  {showcase.map((p, idx) => (
                    <i
                      key={p.id}
                      className={idx === scIdx ? 'on' : ''}
                      onClick={() => setScIdx(idx)}
                      style={{ cursor: 'pointer' }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Show ${productName(lang, p)}`}
                      onKeyDown={e => {
                        if (e.key === 'Enter' || e.key === ' ') setScIdx(idx);
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Auto-scrolling Marquee */}
      <div className="marquee" id="marquee" aria-label="Shop by crop or category">
        <div className="track">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <Link key={`${item.key}-${idx}`} href={item.href}>
              <img
                src={item.img}
                alt=""
                loading="lazy"
                style={item.isCat ? { objectFit: 'contain', background: '#fff' } : undefined}
              />
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Kisan Storefront Assurance Strip */}
      <div className="kisan-strip">
        <div className="wrap">
          <span className="ks-item">
            <span className="ks-dot" /> {t('ks_free')}
          </span>
          <span className="ks-item">
            <span className="ks-dot" /> {t('ks_cod')}
          </span>
          <span className="ks-item">
            <span className="ks-dot" /> {t('ks_gst')}
          </span>
          <a className="ks-item" href={`tel:+${GNX_PHONE}`} style={{ color: 'var(--or)' }}>
            {t('ks_help')}
          </a>
        </div>
      </div>

      {/* The GNX Shelf (Categories) */}
      <section className="block s-shelf">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow">{t('home_cats_eyebrow')}</div>
              <h2>{t('home_cats_h')}</h2>
              <p>{t('home_cats_p')}</p>
            </div>
            <Link className="view" href="/shop">
              <span>{t('viewall')}</span> <span className="arr" />
            </Link>
          </div>
          <div className="cats" id="cats">
            {CATS.map(c => (
              <Link key={c.id} className="cat-tile" href={`/shop?cat=${c.id}`}>
                <div className="ic">
                  <img src={`/assets/img/${c.img}`} alt={catName(lang, c.id)} loading="lazy" />
                </div>
                <span>{catName(lang, c.id)}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="block s-feat" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow">{t('home_feat_eyebrow')}</div>
              <h2>{t('home_feat_h')}</h2>
              <p>{t('home_feat_p')}</p>
            </div>
            <Link className="view" href="/shop">
              <span>{t('viewall')}</span> <span className="arr" />
            </Link>
          </div>
          <div className="grid" id="featured">
            {featured.map(p => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Kisan Crop Doctor Problem Finder */}
      <section className="s-problems">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow">{t('prob_eyebrow')}</div>
              <h2>{t('prob_h')}</h2>
              <p>{t('prob_p')}</p>
            </div>
            <Link className="view" href="/shop">
              <span>{t('viewall')}</span> <span className="arr" />
            </Link>
          </div>
          <div className="problem-grid">
            {PROBLEMS.map(pr => (
              <Link key={pr.key} className="prob-card" href={`/shop?problem=${pr.key}`}>
                <span className="prob-tag">{pr.tag[li] || pr.tag[0]}</span>
                <h3>{pr.title[li] || pr.title[0]}</h3>
                <p>{pr.desc[li] || pr.desc[0]}</p>
                <span className="prob-go">{t('see_sol')}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal Banner */}
      <section className="block s-banner" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="banner">
            <div className="bg" style={{ backgroundImage: "url('/assets/img/bg_seedling.jpg')" }} />
            <div className="in">
              <span className="tag">{t('ban_tag')}</span>
              <h2>{t('ban_h')}</h2>
              <p>{t('ban_p')}</p>
              <Link className="btn clay" href="/shop?cat=kit">
                {t('ban_cta')} <span className="arr" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Crop */}
      <section className="block s-crops" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow">{t('home_crop_eyebrow')}</div>
              <h2>{t('home_crop_h')}</h2>
            </div>
            <Link className="view" href="/crops">
              <span>{t('f_cropguides')}</span> <span className="arr" />
            </Link>
          </div>
          <div className="crops" id="cropgrid">
            {homeCrops.map(c => (
              <Link key={c.id} className="crop-tile" href={`/shop?crop=${encodeURIComponent(c.id)}`}>
                <img src={`/assets/img/${c.img}`} alt={cropName(lang, c.id)} loading="lazy" />
                <span className="crop-nm">{cropName(lang, c.id)}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Mascot Band (v18.4) */}
      <section className="block s-mascot">
        <div className="wrap">
          <div className="mascot-band">
            <img
              className="mb-farmer"
              src="/assets/img/mascot.png"
              alt="GNX farmer mascot carrying a hoe and freshly harvested paddy"
              width={728}
              height={1210}
              loading="lazy"
            />
            <div className="mb-text">
              <div className="eyebrow">{t('mb_eyebrow')}</div>
              <h2>{t('mb_h')}</h2>
              <p>{t('mb_p')}</p>
              <div className="mb-btns">
                <button className="btn clay" type="button" onClick={() => openKaka()}>
                  <span>{t('home_ask_kaka')}</span> <span className="arr" />
                </button>
                <Link className="btn ghost" href="/crops">
                  {t('f_cropguides')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why GNX 5-Card Bento (v18.4) */}
      <section className="why" id="why">
        <div className="wrap">
          <div className="eyebrow">{t('why_eyebrow')}</div>
          <h2>{t('why_h')}</h2>
          <p className="why-sub">{t('why_sub')}</p>
          <div className="bento">
            <div className="why-card g">
              <span className="glowline" />
              <span className="num">01</span>
              <div className="wic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21v-8" />
                  <path d="M12 13c0-4 3-7 8-7 0 4-3 7-8 7zM12 15c0-3-2.5-5.5-7-5.5 0 3.2 2.5 5.5 7 5.5z" />
                  <path d="M4 21h16" />
                </svg>
              </div>
              <h3>{t('why_soil_h')}</h3>
              <p>{t('why_soil_p')}</p>
            </div>

            <div className="why-card n">
              <span className="glowline" />
              <span className="num">02</span>
              <div className="wic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" />
                  <path d="M8.5 12.5l2.5 2.5 4.5-5" />
                </svg>
              </div>
              <h3>{t('why_protect_h')}</h3>
              <p>{t('why_protect_p')}</p>
            </div>

            <div className="why-card">
              <span className="glowline" />
              <span className="num">03</span>
              <div className="wic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 20V10M10 20V6M16 20v-8M22 20H2" />
                  <path d="M4 7l6-4 6 5 5-4" />
                </svg>
              </div>
              <h3>{t('why_yield_h')}</h3>
              <p>{t('why_yield_p')}</p>
            </div>

            <div className="why-card g">
              <span className="glowline" />
              <span className="num">04</span>
              <div className="wic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="18" rx="2" />
                  <path d="M8 8h8M8 12h8M8 16h5" />
                </svg>
              </div>
              <h3>{t('why1_h')}</h3>
              <p>{t('why1_p')}</p>
            </div>

            <div className="why-card">
              <span className="glowline" />
              <span className="num">05</span>
              <div className="wic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3" />
                  <path d="M7 15h10" />
                </svg>
              </div>
              <h3>{t('why2_h')}</h3>
              <p>{t('why2_p')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Agricultural Insights */}
      <section className="block s-insights" id="insights">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow">{t('home_insights_eyebrow')}</div>
              <h2>{t('home_insights_h')}</h2>
              <p>{t('home_insights_p')}</p>
            </div>
            <Link className="view" href="/insights">
              <span>{t('viewall')}</span> <span className="arr" />
            </Link>
          </div>
          <div className="blog-grid" id="home-blogs">
            {blogs.slice(0, 6).map(b => (
              <Link key={b.slug} className="blog-card" href={`/insights/${b.slug}`}>
                <div className="ph" style={{ backgroundImage: `url('/assets/img/${b.img}')` }} />
                <div className="bd">
                  <span className="tag">{topicName(lang, b.topic)}</span>
                  <h3>{li > 0 && b.titleI18n[li - 1] ? b.titleI18n[li - 1] : b.title}</h3>
                  <p>{li > 0 && b.excerptI18n[li - 1] ? b.excerptI18n[li - 1] : b.excerpt}</p>
                  <span className="rd">{t('rd_more')}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
