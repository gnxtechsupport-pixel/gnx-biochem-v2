import React, { Suspense } from 'react';
import { dbGetProducts } from '@/lib/pg';
import { ShopClient } from '@/components/ShopClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function ShopPage() {
  const products = await dbGetProducts(false);
  return (
    <Suspense fallback={<div className="wrap" style={{ padding: 60 }}>Loading GNX catalogue…</div>}>
      <ShopClient initialProducts={products} />
    </Suspense>
  );
}
