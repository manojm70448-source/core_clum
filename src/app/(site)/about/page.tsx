import type { Metadata } from 'next';
import { AboutRoute } from '@/components/SiteRoutes';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'CORE & CULM is an agricultural sourcing and export company based in Pattukkottai, Tamil Nadu, led by Proprietor & Exporter Prabhakaran.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return <AboutRoute />;
}
