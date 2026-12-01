import type { MetadataRoute } from 'next';
import { FULL_ARTICLES } from '@/lib/articles';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://stream-iptv-usa.com';
  const pages = ['', '/plans', '/install', '/installation-help', '/reseller', '/blog', '/contact', '/refund-policy', '/4kmedia-tv', '/about', '/disclaimer', '/privacy-policy', '/terms-of-service'];
  const now = new Date();
  const entries: MetadataRoute.Sitemap = pages.map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: p === '' || p === '/blog' ? 'daily' : 'weekly',
    priority: p === '' ? 1 : p === '/blog' || p === '/plans' ? 0.9 : 0.8,
  }));
  for (const a of FULL_ARTICLES) {
    entries.push({
      url: `${base}/blog/${a.slug}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  }
  return entries;
}
