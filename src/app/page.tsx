import React from 'react';
import { dbGetBlogs, dbGetProducts } from '@/lib/pg';
import { HomeClient } from '@/components/HomeClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function HomePage() {
  const [products, blogs] = await Promise.all([dbGetProducts(false), dbGetBlogs()]);
  const featIds = ['novel', 'mycognx', 'gold', 'kit_fruit_booster', 'ws_191919', 'kit_cane_rep', 'mic_boron', 'bf_consortia'];
  const showcaseIds = ['novel', 'mycognx', 'gold', 'kit_fruit_booster', 'ws_005234', 'bf_consortia'];
  const featured = featIds
    .map(id => products.find(p => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const showcase = showcaseIds
    .map(id => products.find(p => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  return <HomeClient featured={featured} showcase={showcase.length ? showcase : featured.slice(0, 6)} blogs={blogs} />;
}
