import type { MetadataRoute } from 'next';
import { CATEGORY_SLUGS } from '@/data/siteData';

const BASE = 'https://coreandculm.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ['', '/about', '/services', '/products', '/contact'];
  const categories = Object.values(CATEGORY_SLUGS).map((slug) => `/products/${slug}`);
  return [...pages, ...categories].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: path === '' ? 1 : path.startsWith('/products') ? 0.8 : 0.6,
  }));
}
