import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { dbGetProductById, dbGetProducts } from '@/lib/pg';
import { ProductClient } from '@/components/ProductClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = await dbGetProductById(id);
  if (!p) return { title: 'Product Not Found · GNX Biochem' };
  const buyable = p.packs.filter(x => x.price > 0);
  const minP = buyable.length ? Math.min(...buyable.map(x => x.price)) : 0;
  const title = `${p.name}${minP > 0 ? ` — ₹${minP}` : ''} | GNX Biochem`;
  return {
    title,
    description: p.desc.slice(0, 155),
    openGraph: {
      title,
      description: p.desc.slice(0, 155),
      images: [`/assets/img/${p.img}`],
      type: 'website',
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [product, all] = await Promise.all([dbGetProductById(id), dbGetProducts(false)]);
  if (!product) notFound();
  let rel = all.filter(x => x.cat === product.cat && x.id !== product.id);
  if (rel.length < 4) {
    const extra = all.filter(x => x.id !== product.id && x.cat !== product.cat);
    rel = [...rel, ...extra];
  }
  return <ProductClient product={product} related={rel.slice(0, 4)} />;
}
