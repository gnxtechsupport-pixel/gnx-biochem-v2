'use client';

import React from 'react';
import Link from 'next/link';
import type { BlogArticle } from '@/types';
import { useStore } from '@/context/StoreContext';
import { langIdx, topicName } from '@/lib/i18n';

export function ArticleClient({ article, related }: { article: BlogArticle; related: BlogArticle[] }) {
  const { lang, t } = useStore();
  const li = langIdx(lang);
  const tl = lang !== 'en' ? article.translations?.[lang] : null;
  const title = tl?.t || (li > 0 && article.titleI18n?.[li - 1]) || article.title;
  const bodyHtml = tl?.b || article.bodyEn;
  const faqs = tl?.f || article.faqEn || [];

  return (
    <main className="wrap">
      <article className="article">
        <div className="crumbs">
          <Link href="/">{t('nav_home')}</Link> / <Link href="/insights">{t('nav_insights')}</Link> / <span>{topicName(lang, article.topic)}</span>
        </div>
        <span className="atag">{topicName(lang, article.topic)}</span>
        <h1>{title}</h1>
        <div className="meta">{article.date} · {article.readMin} {t('minread')} · GNX Biochem</div>
        <img className="hero-img" src={`/assets/img/${article.img}`} alt={title} />
        <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />
        <div className="cta-box">
          <h3>{t('art_cta_h')}</h3>
          <p>{t('art_cta_p')}</p>
          <Link className="btn clay" href="/shop">{t('art_cta_btn')}</Link>
        </div>
        {faqs.length > 0 && (
          <div className="faq">
            <h2>{t('faq_h')}</h2>
            {faqs.map(([q, a], idx) => (
              <div key={idx} className="qa"><h3>{q}</h3><p>{a}</p></div>
            ))}
          </div>
        )}
        <div className="related">
          <h2>{t('related_h')}</h2>
          <div className="rel-list">
            {related.map(r => (
              <Link key={r.slug} href={`/insights/${r.slug}`}>
                {li > 0 && r.titleI18n?.[li - 1] ? r.titleI18n[li - 1] : r.title}
              </Link>
            ))}
          </div>
        </div>
      </article>
    </main>
  );
}
