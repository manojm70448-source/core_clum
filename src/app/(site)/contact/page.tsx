import type { Metadata } from 'next';
import { ContactRoute } from '@/components/SiteRoutes';

export const metadata: Metadata = {
  title: 'Contact Our Export Desk',
  description:
    'Contact CORE & CULM, Pattukkottai, Tamil Nadu, for export quotes, sourcing enquiries and container bookings. Call or WhatsApp +91 89253 62787.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return <ContactRoute />;
}
