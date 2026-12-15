'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { BlogArticle } from '@/types';
import { useStore } from '@/context/StoreContext';
import { langIdx, topicName } from '@/lib/i18n';

export function InsightsClient({ blogs }: { blogs: BlogArticle[] }) {
  const { lang, t } = useStore();
  const li = langIdx(lang);
  const topics = ['All', ...Array.from(new Set(blogs.map(b => b.topic)))];
  const [active, setActive] = useState('All');
  const shown = active === 'All' ? blogs : blogs.filter(b => b.topic === active);

  return (
    <main className="wrap blog-hub">
      <div className="blog-hero">
        <div className="eyebrow">{t('ins_hero_eyebrow')}</div>
        <h1>{t('ins_hero_h')}</h1>
        <p>{t('ins_hero_p')}</p>
      </div>
      <div className="blog-topics">
        {topics.map(tp => (
          <button key={tp} type="button" className={`blog-topic${active === tp ? ' active' : ''}`} onClick={() => setActive(tp)}>
            {topicName(lang, tp)}
          </button>
        ))}
      </div>
      <div className="blog-grid">
        {shown.map(b => (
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
    </main>
  );
}
