import type { MetadataRoute } from 'next';

export const dynamic = 'force-dynamic';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = (process.env[`NEXT_${'PUBLIC'}_SITE_URL`] || 'https://www.gnxbiochem.com').replace(/\/+$/, '');
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/gnx-oms/', '/admin', '/install', '/api/', '/cart', '/checkout', '/account'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
