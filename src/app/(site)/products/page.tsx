import type { Metadata } from 'next';
import { ProductsRoute } from '@/components/SiteRoutes';

export const metadata: Metadata = {
  title: 'Export Products',
  description:
    'Export product range from South India: coconuts, shallots, drumsticks, Guntur chillies, black pepper, turmeric, cardamom, Ponni rice, bananas, tamarind and coco peat.',
  alternates: { canonical: '/products' },
};

export default function ProductsPage() {
  return <ProductsRoute />;
}
