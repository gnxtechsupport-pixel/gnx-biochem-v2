import type { Metadata } from 'next';
import Link from 'next/link';
import { dbGetBlogs, dbGetProducts } from '@/lib/pg';
import { CROP_GUIDES } from '@/lib/crop-guides';
import { CATS } from '@/lib/i18n';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Sitemap — GNX Biochem',
  description:
    'Browse the complete directory of GNX Biochem pages, agricultural bio-fertilizer products, crop nutrition schedules, and agronomy insights.',
};

const CORE_PAGES = [
  { href: '/', title: 'Home', desc: 'GNX Biochem storefront & featured crop nutrition' },
  { href: '/shop', title: 'Shop All Products', desc: 'Filter bio-fertilizers, WSF, kits & organics' },
  { href: '/crops', title: 'Crop Nutrition Guides', desc: 'Stage-wise per-acre fertilizer schedules' },
  { href: '/insights', title: 'Agronomy Insights', desc: 'Field guides, soil health & farmer articles' },
  { href: '/about', title: 'Why GNX Biochem', desc: 'FCO licensing, ISO 9001 quality & lab standards' },
  { href: '/team', title: 'About GNX & Leadership', desc: 'Our story, mission & Maharashtra footprint' },
  { href: '/contact', title: 'Contact & Dealer Network', desc: 'Taloja HQ, regional offices & dealership enquiry' },
  { href: '/faq', title: 'Frequently Asked Questions', desc: 'Orders, shipping, usage & bio-fertilizer FAQs' },
  { href: '/track', title: 'Track Your Order', desc: 'Live shipment & order status lookup' },
  { href: '/policies', title: 'Store Policies', desc: 'Privacy, terms, shipping, returns & refund policy' },
];

export default async function HtmlSitemapPage() {
  const [products, blogs] = await Promise.all([dbGetProducts(false), dbGetBlogs()]);
  const activeProducts = products.filter(p => p.active !== false);

  const groupedProducts = CATS.map(cat => ({
    id: cat.id,
    name: cat.i18n[0],
    items: activeProducts.filter(p => p.cat === cat.id),
  })).filter(g => g.items.length > 0);

  const knownCatIds = new Set(CATS.map(c => c.id));
  const otherProducts = activeProducts.filter(p => !knownCatIds.has(p.cat));

  const totalUrls = CORE_PAGES.length + 1 + activeProducts.length + CROP_GUIDES.length + blogs.length;

  return (
    <main className="sitemap-page">
      <section className="phead">
        <div className="wrap">
          <div className="eyebrow">Directory &amp; Navigation</div>
          <h1>GNX Biochem Sitemap</h1>
          <p className="lead">
            Explore all {totalUrls} pages across our storefront, crop nutrition schedules, products, and agronomy library.
          </p>
          <div className="sm-actions">
            <a href="/sitemap.xml" className="btn btn-saffron" target="_blank" rel="noopener noreferrer">
              View XML Sitemap
            </a>
            <Link href="/shop" className="btn btn-outline-light">
              Browse All Products
            </Link>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="sm-grid">
            <div className="sm-card">
              <div className="sm-head">
                <h2>Main Pages</h2>
                <span className="sm-count">{CORE_PAGES.length}</span>
              </div>
              <ul className="sm-list">
                {CORE_PAGES.map(page => (
                  <li key={page.href}>
                    <Link href={page.href}>{page.title}</Link>
                    <span>{page.desc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm-card">
              <div className="sm-head">
                <h2>Crop Nutrition Guides</h2>
                <span className="sm-count">{CROP_GUIDES.length}</span>
              </div>
              <ul className="sm-list">
                {CROP_GUIDES.map(crop => (
                  <li key={crop.slug}>
                    <Link href={`/crops/${crop.slug}`}>
                      {crop.name} ({crop.localName})
                    </Link>
                    <span>{crop.subtitle}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm-card sm-span-2">
              <div className="sm-head">
                <h2>Products by Category</h2>
                <span className="sm-count">{activeProducts.length}</span>
              </div>
              <div className="sm-cat-grid">
                {groupedProducts.map(group => (
                  <div key={group.id} className="sm-cat-col">
                    <h3>
                      <Link href={`/shop?cat=${group.id}`}>{group.name}</Link>
                      <em>{group.items.length}</em>
                    </h3>
                    <ul className="sm-compact">
                      {group.items.map(prod => (
                        <li key={prod.id}>
                          <Link href={`/product/${encodeURIComponent(prod.id)}`}>{prod.name}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                {otherProducts.length > 0 && (
                  <div className="sm-cat-col">
                    <h3>
                      <Link href="/shop">Other Products</Link>
                      <em>{otherProducts.length}</em>
                    </h3>
                    <ul className="sm-compact">
                      {otherProducts.map(prod => (
                        <li key={prod.id}>
                          <Link href={`/product/${encodeURIComponent(prod.id)}`}>{prod.name}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="sm-card sm-span-2">
              <div className="sm-head">
                <h2>Agronomy Insights &amp; Articles</h2>
                <span className="sm-count">{blogs.length}</span>
              </div>
              <ul className="sm-blog-grid">
                {blogs.map(article => (
                  <li key={article.slug}>
                    <Link href={`/insights/${encodeURIComponent(article.slug)}`}>{article.title}</Link>
                    <span>
                      {article.topic} · {article.readMin} min read
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
