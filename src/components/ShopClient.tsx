'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import type { Product } from '@/types';
import { useStore } from '@/context/StoreContext';
import { CATS, catName, CROPS, cropName, formatINR, langIdx, PROBLEMS, SEASONS } from '@/lib/i18n';
import { ProductCard } from './ProductCard';

export function ShopClient({ initialProducts }: { initialProducts: Product[] }) {
  const { lang, t } = useStore();
  const li = langIdx(lang);
  const sp = useSearchParams();

  const [q, setQ] = useState(sp.get('q') || '');
  const [cats, setCats] = useState<string[]>(() => (sp.get('cat') ? [sp.get('cat')!] : []));
  const [crops, setCrops] = useState<string[]>(() => (sp.get('crop') ? [sp.get('crop')!] : []));
  const [seasons, setSeasons] = useState<string[]>(() => (sp.get('season') ? [sp.get('season')!] : []));
  const [problem, setProblem] = useState(sp.get('problem') || '');
  const [maxPrice, setMaxPrice] = useState(7500);
  const [sort, setSort] = useState<'pop' | 'low' | 'high' | 'rating'>('pop');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const spKey = sp.toString();
  useEffect(() => {
    const nextQ = sp.get('q') || '';
    const nextCat = sp.get('cat');
    const nextCrop = sp.get('crop');
    const nextSeason = sp.get('season');
    const nextProblem = sp.get('problem') || '';
    setQ(nextQ);
    setCats(nextCat ? [nextCat] : []);
    setCrops(nextCrop ? [nextCrop] : []);
    setSeasons(nextSeason ? [nextSeason] : []);
    setProblem(nextProblem);
    setMaxPrice(7500);
    setDrawerOpen(false);
    if (typeof window !== 'undefined' && (nextCat || nextCrop || nextSeason || nextProblem || nextQ)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spKey]);

  const toggle = (arr: string[], val: string, setter: (v: string[]) => void) => {
    setter(arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val]);
  };

  const minPrice = (p: Product) => {
    const prices = p.packs.map(x => x.price).filter(x => x > 0);
    return prices.length ? Math.min(...prices) : 0;
  };

  const filtered = useMemo(() => {
    const probObj = problem ? PROBLEMS.find(x => x.key === problem) : null;
    const ql = q.trim().toLowerCase();
    const list = initialProducts.filter(p => {
      if (probObj && !probObj.ids.includes(p.id)) return false;
      if (cats.length && !cats.includes(p.cat)) return false;
      if (crops.length && !p.crops.some(c => crops.includes(c))) return false;
      if (seasons.length && !p.season.some(s => seasons.includes(s))) return false;
      const mp = minPrice(p);
      if (!p.enquire && mp > 0 && mp > maxPrice) return false;
      if (ql) {
        const hay = [
          p.name, p.desc, p.cat, p.badge, p.crops.join(' '),
          (p.nameI18n || []).join(' '),
          Object.values(p.descI18n || {}).join(' '),
          ...CROPS.filter(c => p.crops.includes(c.id)).map(c => c.i18n.join(' ')),
          ...PROBLEMS.filter(pr => pr.ids.includes(p.id)).map(pr => `${pr.query} ${pr.title.join(' ')} ${pr.desc.join(' ')}`),
        ].join(' ').toLowerCase();
        if (!hay.includes(ql)) return false;
      }
      return true;
    });
    if (sort === 'low') list.sort((a, b) => (minPrice(a) || 99999) - (minPrice(b) || 99999));
    else if (sort === 'high') list.sort((a, b) => minPrice(b) - minPrice(a));
    else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [initialProducts, q, cats, crops, seasons, problem, maxPrice, sort]);

  const activeFiltersCount = cats.length + crops.length + seasons.length + (problem ? 1 : 0);
  const probObj = problem ? PROBLEMS.find(x => x.key === problem) : null;

  const clearAll = () => {
    setQ(''); setCats([]); setCrops([]); setSeasons([]); setProblem(''); setMaxPrice(7500);
  };

  return (
    <>
      <section className="phead">
        <div className="wrap">
          <div className="crumbs"><Link href="/">{t('nav_home')}</Link> / <span>{t('nav_shop')}</span></div>
          <h1>{t('ph_shop_t')}</h1>
          <p>{t('ph_shop_s')}</p>
        </div>
      </section>

      <div className={`filter-backdrop${drawerOpen ? ' show' : ''}`} onClick={() => setDrawerOpen(false)} />

      <div className="wrap shop-wrap">
        <aside className={`filters${drawerOpen ? ' mob-open' : ''}`}>
          <button type="button" className="btn clay mob-filter-close" onClick={() => setDrawerOpen(false)}>
            ✓ {t('apply_close')}
          </button>
          <div className="fbox">
            <h4>{t('f_category')}</h4>
            {CATS.map(c => (
              <label key={c.id}>
                <input type="checkbox" checked={cats.includes(c.id)} onChange={() => toggle(cats, c.id, setCats)} />
                {catName(lang, c.id)}
              </label>
            ))}
          </div>
          <div className="fbox">
            <h4>{t('f_season')}</h4>
            {SEASONS.map(s => (
              <label key={s.id}>
                <input type="checkbox" checked={seasons.includes(s.id)} onChange={() => toggle(seasons, s.id, setSeasons)} />
                {s.i18n[li] || s.i18n[0]}
              </label>
            ))}
          </div>
          <div className="fbox">
            <h4>{t('f_crop')}</h4>
            {CROPS.map(c => (
              <label key={c.id}>
                <input type="checkbox" checked={crops.includes(c.id)} onChange={() => toggle(crops, c.id, setCrops)} />
                {cropName(lang, c.id)}
              </label>
            ))}
          </div>
          <div className="fbox">
            <h4>{t('f_price')}</h4>
            <input type="range" min={130} max={7500} step={50} value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} />
            <div className="muted">{t('f_upto')} <b>{formatINR(maxPrice)}</b></div>
          </div>
          <button type="button" className="btn ghost block" onClick={clearAll}>{t('clear')}</button>
        </aside>

        <main>
          <div className="mob-filter-bar">
            <button type="button" className="mob-filter-btn" onClick={() => setDrawerOpen(true)}>
              ☰ {t('mob_filters')} {activeFiltersCount > 0 ? `(${activeFiltersCount})` : ''}
            </button>
            <Link href="/track" style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--clay)' }}>{t('track_nav')} →</Link>
          </div>

          <div className="shopsearch">
            <span className="ss-ic">🔍</span>
            <input value={q} onChange={e => setQ(e.target.value)} placeholder={t('search_ph')} />
          </div>

          {probObj && (
            <div style={{ marginBottom: 14, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <span className="chip active">{probObj.title[li] || probObj.title[0]}</span>
              <button type="button" className="chip" onClick={() => setProblem('')}>✕ {t('clear')}</button>
            </div>
          )}

          <div className="shop-head">
            <span className="count">{filtered.length} {t('products')}</span>
            <select value={sort} onChange={e => setSort(e.target.value as typeof sort)}>
              <option value="pop">{t('sort_pop')}</option>
              <option value="low">{t('sort_low')}</option>
              <option value="high">{t('sort_high')}</option>
              <option value="rating">{t('sort_rating')}</option>
            </select>
          </div>

          <div className="grid">
            {filtered.length ? (
              filtered.map(p => <ProductCard key={p.id} p={p} />)
            ) : (
              <p className="muted" style={{ padding: 40 }}>{t('nomatch')}</p>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
