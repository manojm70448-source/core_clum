import { AboutRoute } from '@/components/SiteRoutes';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'About Us',
  description:
    'CORE & CULM is an agricultural sourcing and export company in Pattukkottai, Tamil Nadu, led by Proprietor & Exporter Prabhakaran, supplying domestic and international buyers.',
  path: '/about',
  keywords: ['about CORE & CULM', 'Prabhakaran exporter', 'Pattukkottai agricultural exporter'],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'About', path: '/about' }])} />
      <AboutRoute />
    </>
  );
}
