import type { Metadata } from 'next';
import { CATALOG, CATEGORIES, CONTACT_INFO, categorySlug } from '@/data/siteData';

/** Public site URL. Set NEXT_PUBLIC_SITE_URL in the deployment if the domain differs. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://coreandculm.com').replace(/\/$/, '');

export const SITE_NAME = 'CORE & CULM';

const abs = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path}`);
export const OG_IMAGE = { url: `${SITE_URL}/images/brand_banner.png`, width: 1024, height: 598, alt: 'CORE & CULM Global Agro Exports' };

/** Shared per-page metadata: title, description, canonical, Open Graph and Twitter card. */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  image,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
}): Metadata {
  const images = image ? [{ url: abs(image), alt: title }] : [OG_IMAGE];
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE_NAME, images, type: 'website', locale: 'en_IN' },
    twitter: { card: 'summary_large_image', title, description, images: images.map((i) => i.url) },
  };
}

/* ------------------------------------------------------------------ */
/* JSON-LD structured data                                             */
/* ------------------------------------------------------------------ */

export function organizationJsonLd() {
  const a = CONTACT_INFO.address;
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: CONTACT_INFO.legalName,
    slogan: CONTACT_INFO.tagline,
    url: SITE_URL,
    logo: abs(CONTACT_INFO.images.logo),
    image: OG_IMAGE.url,
    description:
      'Agricultural sourcing, domestic and international supply of vegetables, fruits, rice, spices, coconut products, coco peat, bamboo salt, natural products and processed foods from South India.',
    email: CONTACT_INFO.emails[0],
    telephone: CONTACT_INFO.phones[0].raw,
    taxID: CONTACT_INFO.gst,
    founder: { '@type': 'Person', name: CONTACT_INFO.proprietor, jobTitle: CONTACT_INFO.designation },
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.city,
      addressRegion: a.state,
      addressCountry: 'IN',
    },
    areaServed: 'Worldwide',
    contactPoint: CONTACT_INFO.phones.map((p) => ({
      '@type': 'ContactPoint',
      telephone: p.raw,
      contactType: p.label === 'Export Desk' ? 'sales' : 'customer service',
      areaServed: 'Worldwide',
      availableLanguage: ['English', 'Tamil'],
    })),
    sameAs: [`https://wa.me/${CONTACT_INFO.whatsapp}`],
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

/** Product list for a category page ('all' lists every product). */
export function productListJsonLd(categoryId: string) {
  const items = categoryId === 'all' ? CATALOG : CATALOG.filter((p) => p.category === categoryId);
  const info = CATEGORIES.find((c) => c.id === categoryId);
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: info ? info.name : 'CORE & CULM Export Products',
    numberOfItems: items.length,
    itemListElement: items.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      // Plain ListItems: schema.org Product without price/offers is flagged as invalid by Google.
      name: p.name,
      description: p.description,
      url: abs(`/products/${categorySlug(p.category)}`),
    })),
  };
}
