import { ContactRoute } from '@/components/SiteRoutes';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Contact Our Export Desk',
  description:
    'Contact CORE & CULM, Pattukkottai, Tamil Nadu, for export quotes, sourcing enquiries and container bookings. Call or WhatsApp +91 89253 62787.',
  path: '/contact',
  keywords: ['contact CORE & CULM', 'export quote India', 'agri export enquiry'],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Contact', path: '/contact' }])} />
      <ContactRoute />
    </>
  );
}
