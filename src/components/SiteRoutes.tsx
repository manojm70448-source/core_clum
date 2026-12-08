'use client';

/*
 * Client wrappers that connect each page view to real URL navigation.
 * The route files in src/app/(site) are server components (so they can export
 * SEO metadata) and render one of these.
 */
import React from 'react';
import { Hero } from '@/components/Hero';
import { TradeCategories } from '@/components/TradeCategories';
import { TimelineJourney } from '@/components/TimelineJourney';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { ExportExperience } from '@/components/ExportExperience';
import { ValuesSection } from '@/components/ValuesSection';
import { AboutView } from '@/components/AboutView';
import { ServicesView } from '@/components/ServicesView';
import { ProductsView } from '@/components/ProductsView';
import { ContactView } from '@/components/ContactView';
import { categorySlug } from '@/data/siteData';
import { useSiteNavigate } from '@/lib/siteNav';

export function HomeRoute() {
  const navigate = useSiteNavigate();
  return (
    <>
      {/* 1. Hero */}
      <Hero onNavigate={navigate} />

      {/* 2. Core Trade Categories Grid: each card opens its category page */}
      <TradeCategories
        onNavigate={navigate}
        onSelectCategory={(id) => navigate(id === 'all' ? 'products' : `products/${categorySlug(id)}`)}
      />

      {/* 3. End-to-End Trade Journey Timeline */}
      <TimelineJourney />

      {/* 4. Why Choose Us with Animated Truck & Road */}
      <WhyChooseUs />

      {/* 5. The Export Experience Cards */}
      <ExportExperience />

      {/* 6. Our Values - The Pillars of Our Promise */}
      <ValuesSection />
    </>
  );
}

export function AboutRoute() {
  return <AboutView onNavigate={useSiteNavigate()} />;
}

export function ServicesRoute() {
  const navigate = useSiteNavigate();
  return <ServicesView onNavigate={navigate} onOpenQuoteModal={() => navigate('contact')} />;
}

export function ProductsRoute({ categoryId }: { categoryId?: string }) {
  return <ProductsView onNavigate={useSiteNavigate()} categoryId={categoryId} />;
}

export function ContactRoute() {
  return <ContactView />;
}
