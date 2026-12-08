'use client';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';

/**
 * The site's components navigate with short page keys ('home', 'about',
 * 'products', 'products/fruits' ...). These helpers map those keys to real URLs.
 */
export const pathFor = (page: string): string => (page === 'home' || page === '' ? '/' : `/${page.replace(/^\/+/, '')}`);

export const pageFor = (pathname: string | null): string => {
  const p = (pathname ?? '/').replace(/^\/+|\/+$/g, '');
  return p === '' ? 'home' : p;
};

export function useSiteNavigate() {
  const router = useRouter();
  return useCallback((page: string) => router.push(pathFor(page)), [router]);
}
