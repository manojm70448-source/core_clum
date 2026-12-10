import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductsRoute } from '@/components/SiteRoutes';
import { JsonLd } from '@/components/JsonLd';
import { CATALOG, CATEGORIES, CATEGORY_SLUGS, categoryIdFromSlug } from '@/data/siteData';
import { breadcrumbJsonLd, pageMetadata, productListJsonLd } from '@/lib/seo';

interface Props {
  params: { category: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(CATEGORY_SLUGS).map((category) => ({ category }));
}

export function generateMetadata({ params }: Props): Metadata {
  const id = categoryIdFromSlug(params.category);
  const info = CATEGORIES.find((c) => c.id === id);

  // /products/all shows the same list as /products, so point search engines there.
  if (!info) {
    return pageMetadata({
      title: 'All Export Products',
      description:
        'The complete CORE & CULM export range: vegetables, fruits, rice & grains, spices, coconut products, poultry, coco peat, bamboo salt, natural products and processed foods.',
      path: '/products',
    });
  }

  const productNames = CATALOG.filter((p) => p.category === info.id).map((p) => p.name);
  return pageMetadata({
    title: `${info.name} Exporter & Supplier`,
    description: `${info.shortDesc} Sourced and supplied by CORE & CULM, Pattukkottai, Tamil Nadu, for domestic and international buyers.`,
    path: `/products/${params.category}`,
    keywords: [
      `${info.name} exporter India`,
      `${info.name} supplier Tamil Nadu`,
      ...productNames.map((n) => `${n} exporter`),
    ],
    image: info.bannerImage,
  });
}

export default function CategoryPage({ params }: Props) {
  const id = categoryIdFromSlug(params.category);
  if (!id) notFound();
  const info = CATEGORIES.find((c) => c.id === id);
  const crumbs = [{ name: 'Products', path: '/products' }];
  if (info) crumbs.push({ name: info.name, path: `/products/${params.category}` });
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(crumbs), productListJsonLd(id)]} />
      <ProductsRoute categoryId={id} />
    </>
  );
}
