'use client';

import React from 'react';
import {
  Leaf,
  Flame,
  Apple,
  Package,
  Wheat,
  Droplets,
  Egg,
  Sprout,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { Card3D } from './Card3D';
import { CATALOG } from '@/data/siteData';

interface TradeCategoriesProps {
  onNavigate: (page: string) => void;
  /** When provided (Products page), cards filter the catalogue instead of navigating. */
  onSelectCategory?: (categoryId: string) => void;
}

export const TradeCategories: React.FC<TradeCategoriesProps> = ({ onNavigate, onSelectCategory }) => {
  const categories = [
    { categoryId: 'vegetables', video: '/assets/videos/vegetables-fresh.mp4', title: 'Farm Fresh Vegetables', description: 'Onions, shallots, drumsticks, tomatoes and root crops from trusted South Indian grower networks.', icon: Leaf, color: '#059669' },
    { categoryId: 'fruits', video: '/assets/videos/fruits.mp4', title: 'Premium Fresh Fruits', description: 'Calibrated Cavendish bananas, mangoes, pomegranates and seasonal fruits packed under cold-chain protocols.', icon: Apple, color: '#ea580c' },
    { categoryId: 'grains', video: '/assets/videos/grains.mp4', title: 'Rice & Grains', description: 'Ponni, Seeraga Samba, Sona Masoori and Basmati rice, plus wheat and maize for bulk trade.', icon: Wheat, color: '#ca8a04' },
    { categoryId: 'bamboo-salt', image: '/assets/bamboo-salt-crystal.jpg', title: 'Bamboo Salt', description: 'Traditionally roasted bamboo salt in crystal and fine powder forms for retail and bulk buyers.', icon: Sparkles, color: '#0284c7' },
    { categoryId: 'coconut', video: '/assets/videos/coconut.mp4', title: 'Coconut Products', description: 'Semi-husked and tender coconuts, copra, virgin and edible coconut oil from Pattukkottai.', icon: Droplets, color: '#0d9488' },
    { categoryId: 'poultry', video: '/assets/videos/poultry.mp4', title: 'Poultry Products', description: 'Graded table eggs and country eggs from Namakkal, tray-packed for domestic and export markets.', icon: Egg, color: '#e11d48' },
    { categoryId: 'cocopeat', video: '/assets/videos/cocopeat.mp4', title: 'Coco Peat', description: 'Triple-washed low-EC coco peat blocks and grow bags from Pattukkottai and Pollachi.', icon: Sprout, color: '#7c3aed' },
    { categoryId: 'spices', video: '/assets/videos/spices.mp4', title: 'Spices & Plantation Products', description: 'Guntur chillies, Malabar pepper, Erode turmeric, cardamom, spice powders, tea and coffee.', icon: Flame, color: '#d97706' },
    { categoryId: 'natural-products', video: '/assets/videos/natural-products.mp4', title: 'Natural Products', description: 'Shade-dried moringa powder and traditional chemical-free jaggery from South Indian farms.', icon: Leaf, color: '#65a30d' },
    { categoryId: 'processed-foods', video: '/assets/videos/processed-foods.mp4', title: 'Processed Foods', description: 'Seedless tamarind and dehydrated vegetables, cleaned, processed and packed to buyer specification.', icon: Package, color: '#9a3412' },
  ].map((c: { categoryId: string; title: string; description: string; icon: typeof Leaf; color: string; video?: string; image?: string }, i) => ({
    ...c,
    id: i + 1,
    path: 'products',
    count: CATALOG.filter((p) => p.category === c.categoryId).length,
  }));

  return (
    <section className="relative overflow-hidden py-20 sm:py-28 bg-slate-50/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100/80 border border-emerald-300 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            Commodity Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Our Core Trade Categories
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto mt-3 font-normal leading-relaxed">
            Explore our premium selection of agricultural products sourced from the fertile regions of South India.
          </p>
        </div>

        {/* Categories Grid - Balanced Equal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-stretch">
          {categories.map((cat) => {
            const Icon = cat.icon;

            return (
              <Card3D key={cat.id} maxTilt={8} perspective={900} className="h-full">
                <div
                  onClick={() => (onSelectCategory ? onSelectCategory(cat.categoryId) : onNavigate(cat.path))}
                  className="cursor-pointer rounded-3xl overflow-hidden bg-white border border-slate-200/90 shadow-md hover:shadow-2xl hover:border-emerald-500/50 transition-all duration-300 flex flex-col h-full group"
                >
                  {/* Media header: looping category video (or still image) */}
                  <div className="relative h-44 sm:h-48 overflow-hidden bg-slate-900">
                    {cat.video ? (
                      <video
                        src={cat.video}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : cat.image ? (
                      <img
                        src={cat.image}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : null}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-950/10 to-transparent" />
                    <div
                      className="absolute bottom-3 left-3 w-11 h-11 rounded-xl bg-white/95 flex items-center justify-center shadow-md"
                      style={{ color: cat.color }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-slate-700 text-xs font-bold shadow-sm">
                      <Package className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{cat.count} Products</span>
                    </div>
                  </div>

                  <div className="p-7 sm:p-8 pt-6 sm:pt-6 flex flex-col justify-between flex-1">
                  <div>

                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-2.5 group-hover:text-emerald-700 transition-colors">
                      {cat.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-700 group-hover:text-emerald-800 flex items-center gap-1.5">
                      <span>View Specifications</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                      FOB / CIF
                    </span>
                  </div>
                  </div>
                </div>
              </Card3D>
            );
          })}
        </div>

        {/* Global Action CTA Button */}
        <div className="flex justify-center mt-14 sm:mt-16">
          <button
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-emerald-700/20 hover:scale-105 active:scale-95 transition-all duration-300 shimmer-sweep"
            onClick={() => (onSelectCategory ? onSelectCategory('all') : onNavigate('products'))}
          >
            <span>View All Export Products</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
