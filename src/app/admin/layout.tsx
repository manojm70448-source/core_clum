import type { Metadata } from 'next';

// Private admin area: keep it out of search results.
export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
