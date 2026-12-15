import React from 'react';
import { dbGetBlogs } from '@/lib/pg';
import { InsightsClient } from '@/components/InsightsClient';

export const dynamic = 'force-dynamic';

export default async function InsightsPage() {
  const blogs = await dbGetBlogs();
  return <InsightsClient blogs={blogs} />;
}
