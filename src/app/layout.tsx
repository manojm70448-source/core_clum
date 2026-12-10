import type { Metadata, Viewport } from 'next';
import './globals.css';
import { JsonLd } from '@/components/JsonLd';
import { OG_IMAGE, SITE_NAME, SITE_URL, organizationJsonLd, websiteJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CORE & CULM™ – Agricultural Sourcing | Domestic & International Supply",
    template: '%s | CORE & CULM™',
  },
  description:
    'CORE & CULM, Pattukkottai, Tamil Nadu: agricultural sourcing and export of vegetables, fruits, rice, spices, coconut products, coco peat, bamboo salt, natural products and processed foods to domestic and international buyers.',
  applicationName: SITE_NAME,
  keywords: [
    'CORE & CULM',
    'Core and Culm',
    'agricultural exporter India',
    'agri sourcing Tamil Nadu',
    'Pattukkottai coconut exporter',
    'spices exporter South India',
    'coco peat exporter India',
    'bamboo salt supplier',
    'moringa powder exporter',
    'jaggery exporter',
    'seedless tamarind exporter',
    'dehydrated vegetables supplier',
    'private label food supply India',
  ],
  authors: [{ name: 'Prabhakaran', url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'Agriculture & Food Export',
  alternates: { canonical: '/' },
  icons: { icon: '/assets/logo_icon.png', apple: '/assets/logo_icon.png' },
  openGraph: {
    title: "CORE & CULM™ – Agricultural Sourcing | Domestic & International Supply",
    description:
      'From Nature to the World. Agricultural sourcing, processing, packing and export from Pattukkottai, Tamil Nadu.',
    url: '/',
    siteName: SITE_NAME,
    images: [OG_IMAGE],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "CORE & CULM™ – Agricultural Sourcing | Domestic & International Supply",
    description: 'Agricultural sourcing and export from Pattukkottai, Tamil Nadu, India.',
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = {
  themeColor: '#059669',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-brand-500 selection:text-white">
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        {children}
      </body>
    </html>
  );
}
