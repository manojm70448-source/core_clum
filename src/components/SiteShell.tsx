'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CONTACT_INFO } from '@/data/siteData';
import { pageFor, useSiteNavigate } from '@/lib/siteNav';

/** Header, footer and floating WhatsApp button shared by every public page. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const navigate = useSiteNavigate();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col relative text-slate-900">
      <Header currentPage={pageFor(pathname)} onNavigate={navigate} />

      <main className="flex-1">{children}</main>

      <Footer onNavigate={navigate} />

      {/* Floating Action Controls */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        {/* WhatsApp Direct Connect to Prabhakaran */}
        <a
          href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(
            'Hello Prabhakaran (CORE & CULM), I would like to inquire about agricultural export commodities.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-200 flex items-center justify-center group"
          aria-label="Contact Prabhakaran on WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-2 text-xs font-bold transition-all duration-300">
            WhatsApp Desk
          </span>
        </a>
      </div>
    </div>
  );
}
