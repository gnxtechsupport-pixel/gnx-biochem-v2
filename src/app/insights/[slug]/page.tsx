import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { dbGetBlogBySlug, dbGetBlogs } from '@/lib/pg';
import { ArticleClient } from '@/components/ArticleClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = await dbGetBlogBySlug(slug);
  if (!a) return { title: 'Article · GNX Biochem' };
  return { title: `${a.title} · GNX Biochem`, description: a.excerpt };
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [article, all] = await Promise.all([dbGetBlogBySlug(slug), dbGetBlogs()]);
  if (!article) notFound();
  const related = all.filter(x => x.slug !== article.slug).slice(0, 4);
  return <ArticleClient article={article} related={related} />;
}
