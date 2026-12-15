import React from 'react';
import crypto from 'crypto';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AdminCommandCenter from '@/components/AdminCommandCenter';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'GNX Command Center',
  robots: { index: false, follow: false, nocache: true },
};

function isValidAccessKey(input: string): boolean {
  const expected = (process.env.GNX_ADMIN_PATH_KEY || '').trim();
  if (!expected) return false;
  const a = Buffer.from(input || '', 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export default async function SecureAdminRoute({
  params,
}: {
  params: Promise<{ accessKey: string }>;
}) {
  const { accessKey } = await params;
  if (!isValidAccessKey(accessKey)) {
    notFound();
  }
  return <AdminCommandCenter />;
}
