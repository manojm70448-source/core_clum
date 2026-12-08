import type { Metadata } from 'next';
import { ServicesRoute } from '@/components/SiteRoutes';

export const metadata: Metadata = {
  title: 'Sourcing & Export Services',
  description:
    'Farm-level sourcing, quality grading, cold-chain packing, export documentation and container shipping from South India to global ports.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return <ServicesRoute />;
}
