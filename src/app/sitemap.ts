import type { MetadataRoute } from 'next';
import { CATEGORY_SLUGS } from '@/data/siteData';
import { SITE_URL as BASE } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ['', '/about', '/services', '/products', '/contact'];
  // 'all' duplicates /products, so it is left out.
  const categories = Object.values(CATEGORY_SLUGS)
    .filter((slug) => slug !== 'all')
    .map((slug) => `/products/${slug}`);
  return [...pages, ...categories].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: path === '' ? 1 : path.startsWith('/products') ? 0.8 : 0.6,
  }));
}
