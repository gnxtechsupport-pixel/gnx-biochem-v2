import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CROP_GUIDES, getCropGuide } from '@/lib/crop-guides';
import { CropGuideClient } from '@/components/CropGuideClient';

export function generateStaticParams() {
  return CROP_GUIDES.map(c => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getCropGuide(slug);
  if (!guide) return { title: 'Crop Nutrition Guide | GNX Biochem' };
  return {
    title: `${guide.name} Fertilizer Schedule Per Acre: Organic + Bio + Drip Plan | GNX`,
    description: guide.intro,
  };
}

export default async function CropGuideDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getCropGuide(slug);
  if (!guide) notFound();
  return <CropGuideClient guide={guide} />;
}
