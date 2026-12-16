import { dbGetBlogs, dbGetProducts } from '@/lib/pg';
import { CROP_GUIDES } from '@/lib/crop-guides';

export const dynamic = 'force-dynamic';

function getSiteUrl(): string {
  return (process.env[`NEXT_${'PUBLIC'}_SITE_URL`] || 'https://www.gnxbiochem.com').replace(/\/+$/, '');
}

interface SitemapEntry {
  url: string;
  lastModified: string;
  changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: string;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const SITE_URL = getSiteUrl();
  const now = new Date().toISOString();
  const [products, blogs] = await Promise.all([dbGetProducts(false), dbGetBlogs()]);

  const entries: SitemapEntry[] = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'daily', priority: '1.0' },
    { url: `${SITE_URL}/shop`, lastModified: now, changeFrequency: 'daily', priority: '0.9' },
    { url: `${SITE_URL}/crops`, lastModified: now, changeFrequency: 'weekly', priority: '0.9' },
    { url: `${SITE_URL}/insights`, lastModified: now, changeFrequency: 'weekly', priority: '0.85' },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: 'monthly', priority: '0.75' },
    { url: `${SITE_URL}/team`, lastModified: now, changeFrequency: 'monthly', priority: '0.75' },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: 'monthly', priority: '0.75' },
    { url: `${SITE_URL}/faq`, lastModified: now, changeFrequency: 'monthly', priority: '0.7' },
    { url: `${SITE_URL}/policies`, lastModified: now, changeFrequency: 'monthly', priority: '0.5' },
    { url: `${SITE_URL}/privacy`, lastModified: now, changeFrequency: 'monthly', priority: '0.5' },
    { url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: 'monthly', priority: '0.5' },
    { url: `${SITE_URL}/shipping`, lastModified: now, changeFrequency: 'monthly', priority: '0.5' },
    { url: `${SITE_URL}/returns`, lastModified: now, changeFrequency: 'monthly', priority: '0.5' },
    { url: `${SITE_URL}/track`, lastModified: now, changeFrequency: 'monthly', priority: '0.5' },
  ];

  for (const p of products) {
    if (p.active === false) continue;
    entries.push({
      url: `${SITE_URL}/product/${encodeURIComponent(p.id)}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: '0.85',
    });
  }

  for (const c of CROP_GUIDES) {
    entries.push({
      url: `${SITE_URL}/crops/${encodeURIComponent(c.slug)}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: '0.85',
    });
  }

  for (const b of blogs) {
    entries.push({
      url: `${SITE_URL}/insights/${encodeURIComponent(b.slug)}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: '0.8',
    });
  }

  const urlsXml = entries
    .map(
      e => `  <url>
    <loc>${escapeXml(e.url)}</loc>
    <lastmod>${e.lastModified}</lastmod>
    <changefreq>${e.changeFrequency}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/css" href="/sitemap.css"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=300',
    },
  });
}
