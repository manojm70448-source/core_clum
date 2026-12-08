'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { pathFor } from '@/lib/siteNav';
import { Menu, X } from 'lucide-react';
import { CONTACT_INFO } from '@/data/siteData';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const navItems = [
  { name: 'Home', path: 'home' },
  { name: 'About', path: 'about' },
  { name: 'Services', path: 'services' },
  { name: 'Products', path: 'products' },
  { name: 'Contact Us', path: 'contact' },
];

/* Floating rounded card header: logo left, plain links right, green pill for the active page. */
export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) =>
    currentPage === path || currentPage.startsWith(`${path}/`);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-[1.25rem] bg-white/90 hover:bg-white border border-black/5 shadow-[0_10px_40px_rgba(0,0,0,0.08)] hover:shadow-[0_15px_50px_rgba(0,0,0,0.12)] transition-all duration-[400ms] ease-[cubic-bezier(.4,0,.2,1)] px-4 sm:px-8 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div
              className="flex items-center cursor-pointer transition-transform duration-300 hover:scale-[1.03] flex-shrink-0"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('home');
              }}
            >
              <img
                src={CONTACT_INFO.images.logoIcon}
                alt="CORE & CULM Logo"
                className="w-auto h-9 sm:h-10 object-contain block"
              />
              <div className="flex flex-col ml-2.5">
                <span className="font-black text-base sm:text-lg tracking-tight text-slate-900 leading-none">
                  CORE &amp; CULM
                </span>
                <span className="text-[9px] sm:text-[10px] tracking-widest uppercase font-bold text-amber-600 mt-1">
                  Global Agro Exports
                </span>
              </div>
            </div>

            {/* Desktop navigation */}
            <nav className="hidden md:flex items-center gap-1.5">
              {navItems.map((item) => {
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    href={pathFor(item.path)}
                    aria-current={active ? 'page' : undefined}
                    className={`relative inline-block rounded-xl border-[1.5px] px-[1.1rem] py-[0.55rem] text-sm tracking-[0.01em] transition-all duration-300 ease-[cubic-bezier(.4,0,.2,1)] ${
                      active
                        ? 'font-bold text-green-600 bg-green-600/[0.12] border-green-600/20 shadow-[0_4px_15px_rgba(22,163,74,0.1)] hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[0_0_28px_rgba(22,163,74,0.5),0_8px_24px_rgba(22,163,74,0.25),inset_0_0_16px_rgba(22,163,74,0.12)]'
                        : "font-medium text-[#333] border-transparent hover:text-green-600 hover:bg-green-600/[0.08] hover:border-green-600/15 hover:-translate-y-px after:content-[''] after:absolute after:bottom-0.5 after:left-1/2 after:-translate-x-1/2 after:h-0.5 after:w-6 after:rounded-sm after:bg-gradient-to-r after:from-green-500 after:to-green-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:shadow-[0_0_8px_rgba(74,222,128,0.7)]"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-[0.625rem] bg-[#f8f9fa] hover:bg-white border border-[#e9ecef] text-[#333] transition-all duration-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile navigation (inside the same card) */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-3 pt-3 border-t border-black/5 flex flex-col gap-1.5 animate-fadeIn">
              {navItems.map((item) => {
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    href={pathFor(item.path)}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`rounded-xl border-[1.5px] px-4 py-3 text-sm transition-all duration-300 ${
                      active
                        ? 'font-bold text-green-600 bg-green-600/[0.12] border-green-600/20'
                        : 'font-medium text-[#333] border-transparent hover:text-green-600 hover:bg-green-600/[0.08]'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          )}
        </div>
      </div>
    </header>
  );
};
