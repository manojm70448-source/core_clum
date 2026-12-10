import { ServicesRoute } from '@/components/SiteRoutes';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Sourcing & Export Services',
  description:
    'Agri sourcing, quality inspection, processing & packing, domestic supply, freight coordination and international export, plus custom sourcing, private label supply and end-to-end export support.',
  path: '/services',
  keywords: ['agri sourcing services', 'quality inspection', 'private label supply', 'custom packaging', 'freight coordination', 'end-to-end export support'],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Services', path: '/services' }])} />
      <ServicesRoute />
    </>
  );
}
