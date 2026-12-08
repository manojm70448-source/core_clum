import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductsRoute } from '@/components/SiteRoutes';
import { CATEGORIES, CATEGORY_SLUGS, categoryIdFromSlug } from '@/data/siteData';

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
  const title = info ? `${info.name} Exporter` : 'All Export Products';
  const description = info
    ? `${info.shortDesc} Sourced and exported by CORE & CULM, Pattukkottai, Tamil Nadu.`
    : 'The complete CORE & CULM export range: vegetables, fruits, rice & grains, spices, coconut products, poultry, coco peat and bamboo salt.';
  return {
    title,
    description,
    alternates: { canonical: `/products/${params.category}` },
    openGraph: { title, description, images: info ? [{ url: info.bannerImage }] : undefined },
  };
}

export default function CategoryPage({ params }: Props) {
  const id = categoryIdFromSlug(params.category);
  if (!id) notFound();
  return <ProductsRoute categoryId={id} />;
}
