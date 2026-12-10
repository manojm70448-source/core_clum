import { ProductsRoute } from '@/components/SiteRoutes';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, pageMetadata, productListJsonLd } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Export Products',
  description:
    'Export products from South India: vegetables, fruits, rice & grains, spices, coconut products, poultry, coco peat, bamboo salt, natural products (moringa powder, jaggery) and processed foods (seedless tamarind, dehydrated vegetables).',
  path: '/products',
  keywords: ['agricultural products exporter', 'South India export products', 'spices', 'coconut products', 'coco peat', 'bamboo salt', 'moringa powder', 'jaggery', 'seedless tamarind', 'dehydrated vegetables'],
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd([{ name: 'Products', path: '/products' }]), productListJsonLd('all')]} />
      <ProductsRoute />
    </>
  );
}
