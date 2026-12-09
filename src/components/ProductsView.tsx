'use client';

import React, { useMemo, useState } from 'react';
import {
  Leaf,
  Flame,
  Apple,
  Package,
  MapPin,
  Search,
  ShoppingCart,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
  FileText,
  X,
  LayoutGrid,
  Wheat,
  Coffee,
  Carrot,
  Sprout,
  Droplets,
  Egg,
  Sparkles,
} from 'lucide-react';
import { TradeCategories } from './TradeCategories';
import { TimelineJourney } from './TimelineJourney';
import { ProductDetailModal } from './ProductDetailModal';
import { QuoteModal } from './QuoteModal';
import {
  CATALOG,
  CATALOG_GROUPS,
  CATEGORIES,
  CONTACT_INFO,
  PRODUCTS,
  CatalogItem,
  ProductItem,
  categorySlug,
} from '@/data/siteData';

interface ProductsViewProps {
  onNavigate: (page: string) => void;
  /** Set for a separate category page (`products/<id>`); 'all' lists every product. */
  categoryId?: string;
}

/* Visual identity per category (matches TradeCategories colours) */
const CATEGORY_META: Record<string, { label: string; icon: React.ElementType; color: string }> = {
  vegetables: { label: 'Farm Fresh Vegetables', icon: Leaf, color: '#059669' },
  fruits: { label: 'Premium Fresh Fruits', icon: Apple, color: '#ea580c' },
  grains: { label: 'Rice & Grains', icon: Wheat, color: '#ca8a04' },
  'bamboo-salt': { label: 'Bamboo Salt', icon: Sparkles, color: '#0284c7' },
  coconut: { label: 'Coconut Products', icon: Droplets, color: '#0d9488' },
  poultry: { label: 'Poultry Products', icon: Egg, color: '#e11d48' },
  cocopeat: { label: 'Coco Peat', icon: Sprout, color: '#7c3aed' },
  spices: { label: 'Spices & Plantation', icon: Flame, color: '#d97706' },
  'natural-products': { label: 'Natural Products', icon: Leaf, color: '#65a30d' },
  'processed-foods': { label: 'Processed Foods', icon: Package, color: '#9a3412' },
};

/* Category page hero: [white word(s), green word(s)] + description */
const HERO_TITLES: Record<string, [string, string]> = {
  all: ['Our', 'Products'],
  vegetables: ['Farm Fresh', 'Vegetables'],
  fruits: ['Premium Fresh', 'Fruits'],
  grains: ['Rice &', 'Grains'],
  spices: ['Spices &', 'Plantation'],
  coconut: ['Coconut', 'Products'],
  poultry: ['Poultry', 'Products'],
  cocopeat: ['Coco', 'Peat'],
  'bamboo-salt': ['Bamboo', 'Salt'],
  'natural-products': ['Natural', 'Products'],
  'processed-foods': ['Processed', 'Foods'],
};

const HERO_COPY: Record<string, string> = {
  all: 'Our complete export range \u2014 vegetables, fruits, rice, spices, coconut products, poultry, coco peat, bamboo salt, natural products and processed foods \u2014 sourced across India and graded to export standards.',
  vegetables: 'CORE & CULM sources farm-fresh vegetables and root crops directly from trusted farmers across Tamil Nadu and South India, with grading, cold-chain handling and export-ready packing.',
  fruits: 'We select premium fresh fruits from verified orchards and farms. Our grading, cold-chain packing and quality checks keep every shipment fresh for markets in India and abroad.',
  grains: 'Ponni, Seeraga Samba, Sona Masoori and Basmati rice, plus milling wheat and maize \u2014 cleaned, graded and packed to buyer specification.',
  spices: 'We source premium whole spices, spice powders and plantation crops from India\u2019s finest growing regions. Every lot is cleaned, tested and packed to meet international buyer standards.',
  coconut: 'Coconuts, copra and coconut oil from the coconut heartland of Pattukkottai \u2014 sourced directly from grove farmers and packed for domestic and export markets.',
  poultry: 'Clean, graded table eggs and country eggs from Namakkal\u2019s poultry belt, tray-packed and shipped with temperature control.',
  cocopeat: 'Triple-washed, low-EC coco peat blocks and grow bags from the coconut belts of Pattukkottai and Pollachi for horticulture buyers worldwide.',
  'bamboo-salt': 'Traditionally roasted bamboo salt, available in crystal and fine powder forms with roasting options of up to 9 times. Available in retail, wellness, bulk and private-label packaging to meet diverse buyer requirements.',
  'natural-products': 'Natural farm products like shade-dried moringa powder and traditional chemical-free jaggery, sourced directly from South Indian farmers and packed for domestic and export buyers.',
  'processed-foods': 'Seedless tamarind and dehydrated vegetables, cleaned, processed and packed to buyer specification for food processors, distributors and retail markets.',
};

/* Icon for the image-less product tile, per sub-section */
const GROUP_ICONS: Record<string, React.ElementType> = {
  'Bulk Vegetables': Leaf,
  'Roots & Tubers': Carrot,
  'Fresh Fruits': Apple,
  Rice: Wheat,
  Grains: Wheat,
  'Whole Spices': Flame,
  'Spice Powders': Flame,
  'Tea & Coffee': Coffee,
  'Coconut Products': Sprout,
  'Coconut Oil': Droplets,
  Eggs: Egg,
  'Coco Peat': Sprout,
  'Bamboo Salt': Sparkles,
  'Natural Products': Leaf,
  'Processed Foods': Package,
};

const SOURCING_REGIONS = new Set(
  CATALOG.flatMap((p) => p.source.split(',').map((s) => s.replace(/\(.*\)/, '').trim()))
).size;

/* ------------------------------------------------------------------ */
/* Product card                                                        */
/* ------------------------------------------------------------------ */
const ProductCard: React.FC<{
  item: CatalogItem;
  onEnquire: (name: string) => void;
  onViewSpecs: (detailId: string) => void;
}> = ({ item, onEnquire, onViewSpecs }) => {
  const meta = CATEGORY_META[item.category];
  const Icon = GROUP_ICONS[item.group] ?? meta.icon;
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = item.image && !imgFailed;

  return (
    <div className="group flex flex-col h-full rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-emerald-400/60 transition-all duration-300 overflow-hidden">
      {/* Visual */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        {showImage ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center gap-3"
            style={{
              background: `radial-gradient(circle at 30% 20%, ${meta.color}22 0%, transparent 60%), linear-gradient(135deg, ${meta.color}14, ${meta.color}30)`,
            }}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center bg-white/80 shadow-sm group-hover:scale-110 transition-transform duration-300"
              style={{ color: meta.color, border: `1px solid ${meta.color}35` }}
            >
              <Icon className="w-8 h-8" />
            </div>
            <span className="text-sm font-extrabold tracking-tight px-4 text-center" style={{ color: meta.color }}>
              {item.name}
            </span>
          </div>
        )}
        <span
          className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/95 shadow-sm"
          style={{ color: meta.color }}
        >
          {item.group}
        </span>
        {item.detailId && (
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-600 text-white shadow-sm">
            Spec Sheet
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <h3 className="text-lg font-black text-slate-900 group-hover:text-emerald-700 transition-colors">
          {item.name}
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">{item.description}</p>

        <div className="mt-4 flex items-start gap-1.5 text-xs font-semibold text-slate-700">
          <MapPin className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>{item.source}</span>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex gap-2">
          <button
            onClick={() => onEnquire(item.name)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-700/15 active:scale-95 transition-all"
          >
            Enquire Now
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          {item.detailId && (
            <button
              onClick={() => onViewSpecs(item.detailId!)}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-xl text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
              aria-label={`View specifications for ${item.name}`}
            >
              <FileText className="w-3.5 h-3.5" />
              Specs
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Products page                                                       */
/* ------------------------------------------------------------------ */
export const ProductsView: React.FC<ProductsViewProps> = ({ onNavigate, categoryId }) => {
  const isCategoryPage = categoryId !== undefined;
  const activeCategory = categoryId && (categoryId === 'all' || CATEGORY_META[categoryId]) ? categoryId : 'all';
  const activeInfo = CATEGORIES.find((c) => c.id === activeCategory);
  const [query, setQuery] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [detailProduct, setDetailProduct] = useState<ProductItem | null>(null);
  const [quoteProduct, setQuoteProduct] = useState<string | null>(null);
  /* Each category opens as its own page */
  const openCategory = (id: string) => {
    setPickerOpen(false);
    setQuery('');
    onNavigate(`products/${categorySlug(id)}`);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATALOG.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (!q) return true;
      return [p.name, p.description, p.source, p.group].some((f) => f.toLowerCase().includes(q));
    });
  }, [activeCategory, query]);

  // Group filtered items by category -> group, preserving catalogue order
  const sections = useMemo(() => {
    const map = new Map<string, { category: string; group: string; items: CatalogItem[] }>();
    filtered.forEach((p) => {
      const key = `${p.category}::${p.group}`;
      if (!map.has(key)) map.set(key, { category: p.category, group: p.group, items: [] });
      map.get(key)!.items.push(p);
    });
    // Order sections by the category order in CATEGORIES (catalogue order within each)
    const rank = (id: string) => CATEGORIES.findIndex((c) => c.id === id);
    return Array.from(map.values()).sort((x, y) => rank(x.category) - rank(y.category));
  }, [filtered]);

  const countFor = (id: string) => (id === 'all' ? CATALOG.length : CATALOG.filter((p) => p.category === id).length);

  const openSpecs = (detailId: string) => {
    const product = PRODUCTS.find((p) => p.id === detailId);
    if (product) setDetailProduct(product);
  };

  return (
    <div className="bg-white">
      {isCategoryPage ? (
        /* ---------------- Category page hero (full-screen, centred) ---------------- */
        <div className="relative overflow-hidden bg-slate-950 text-white category-hero flex items-center justify-center">
          <img
            src={(activeInfo?.bannerImage ?? '/assets/ready-to-ship-bg.jpg').replace('w=800', 'w=1920')}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover scale-105 animate-[heroZoom_18s_ease-out_forwards]"
          />
          <div className="absolute inset-0 bg-slate-950/55" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(2,6,23,0.25)_0%,_rgba(2,6,23,0.75)_100%)]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 text-center">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/10 border border-white/25 text-white/90 text-[11px] font-bold uppercase tracking-wider backdrop-blur mb-5">
              {countFor(activeCategory)} Export Products
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.05] drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
              {HERO_TITLES[activeCategory][0]}{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-green-400 to-teal-300 bg-clip-text text-transparent">
                {HERO_TITLES[activeCategory][1]}
              </span>
            </h1>
            <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-100/90 leading-relaxed font-medium max-w-3xl mx-auto drop-shadow">
              {HERO_COPY[activeCategory]}
            </p>
            <button
              onClick={() => onNavigate('products')}
              className="mt-10 inline-flex items-center gap-2 px-7 py-3 rounded-full border border-white/50 hover:border-white bg-white/5 hover:bg-white/15 text-white text-sm font-bold backdrop-blur transition-all hover:scale-105 active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Products
            </button>
          </div>
        </div>
      ) : (
      /* ---------------- Catalogue Hero ---------------- */
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <img
          src="/assets/ready-to-ship-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute " />
        <div className="absolute" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 sm:pt-40 sm:pb-24">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-4">
            Product Catalogue
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight max-w-3xl">
            Our Export Products
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 bg-clip-text text-transparent block mt-1">
              Sourced to Your Exact Requirement
            </span>
          </h1>
          <p className="mt-5 text-sm sm:text-base md:text-lg text-slate-200/90 leading-relaxed max-w-2xl">
            From Pattukkottai coconuts and Cauvery Delta rice to Guntur chillies and Malabar pepper, we grade, pack and
            ship every product to export standards.
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <button
              onClick={() => setPickerOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-xl shadow-emerald-950/50 shimmer-sweep hover:scale-105 active:scale-95 transition-all duration-300 w-full sm:w-auto"
            >
              <ShoppingCart className="w-4 h-4" />
              Start Your Order
            </button>
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(
                'Hello CORE & CULM, I would like to know about your export product range and current availability.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm backdrop-blur transition-all duration-300 w-full sm:w-auto"
            >
              <MessageCircle className="w-4 h-4" />
              Ask on WhatsApp
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-6 max-w-xl">
            {[
              { value: `${CATALOG.length}+`, label: 'Export Products' },
              { value: `${CATEGORIES.length}`, label: 'Trade Categories' },
              { value: `${SOURCING_REGIONS}+`, label: 'Sourcing Regions' },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl bg-white/5 border border-white/10 px-3 py-3 sm:px-5 sm:py-4">
                <div className="text-xl sm:text-3xl font-black text-white">{s.value}</div>
                <div className="text-[10px] sm:text-xs font-semibold text-slate-300 uppercase tracking-wider mt-0.5">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      )}

      {/* ---------------- Existing category cards: each opens its own page ---------------- */}
      {!isCategoryPage && <TradeCategories onNavigate={onNavigate} onSelectCategory={openCategory} />}

      {/* ---------------- Category page: product catalogue ---------------- */}
      {isCategoryPage && (
      <section className="bg-white pb-20 sm:pb-28">
        {/* Sticky filter bar */}
        <div className="relative md:sticky md:top-20 z-30 bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col lg:flex-row lg:items-center gap-3">
            <div className="flex gap-2 overflow-x-auto xl:flex-wrap xl:overflow-visible no-scrollbar -mx-1 px-1 pb-0.5 flex-1 min-w-0">
              {[{ id: 'all', label: 'All Products', icon: LayoutGrid, color: '#0f172a' }, ...Object.entries(CATEGORY_META).map(([id, m]) => ({ id, ...m }))].map(
                (c) => {
                  const Icon = c.icon;
                  const active = activeCategory === c.id;
                  return (
                    <button
                      key={c.id}
                      onClick={() => openCategory(c.id)}
                      className={`flex-shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                        active
                          ? 'bg-emerald-600 border-emerald-600 text-white shadow-md shadow-emerald-700/20'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400 hover:text-emerald-700'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" style={active ? undefined : { color: c.color }} />
                      {c.label}
                      <span
                        className={`ml-0.5 px-1.5 rounded-full text-[10px] ${
                          active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {countFor(c.id)}
                      </span>
                    </button>
                  );
                }
              )}
            </div>

            <div className="relative lg:w-64 flex-shrink-0">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                role="searchbox"
                aria-label="Search products"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products or regions…"
                className="w-full pl-10 pr-9 py-2.5 rounded-full border border-slate-300 bg-white text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-slate-400 hover:text-slate-700"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
          {sections.length === 0 ? (
            <div className="text-center py-20 rounded-3xl border border-dashed border-slate-300 bg-slate-50">
              <p className="text-lg font-black text-slate-900">No products match &ldquo;{query}&rdquo;</p>
              <p className="mt-2 text-sm text-slate-600">
                We source to requirement. Tell us what you need and we&apos;ll find it.
              </p>
              <button
                onClick={() => setQuoteProduct(query ? `Custom sourcing: ${query}` : 'Custom Coconut / Agro Sourcing Contract')}
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-all"
              >
                Request Custom Sourcing
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="space-y-16 sm:space-y-20">
              {sections.map((sec) => {
                const meta = CATEGORY_META[sec.category];
                return (
                  <div key={`${sec.category}-${sec.group}`}>
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-7">
                      <div>
                        {meta.label !== sec.group && (
                          <span
                            className="text-[11px] font-bold uppercase tracking-wider"
                            style={{ color: meta.color }}
                          >
                            {meta.label}
                          </span>
                        )}
                        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-0.5">
                          {sec.group}
                        </h2>
                        {CATALOG_GROUPS[sec.group] && (
                          <p className="text-sm text-slate-600 mt-1">{CATALOG_GROUPS[sec.group]}</p>
                        )}
                      </div>
                      <span className="text-xs font-semibold text-slate-400">
                        {sec.items.length} {sec.items.length === 1 ? 'product' : 'products'}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
                      {sec.items.map((item) => (
                        <ProductCard
                          key={item.id}
                          item={item}
                          onEnquire={setQuoteProduct}
                          onViewSpecs={openSpecs}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Custom sourcing CTA */}
          <div className="mt-20 rounded-3xl bg-gradient-to-br from-emerald-700 via-emerald-800 to-slate-900 p-8 sm:p-12 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-6 shadow-2xl shadow-emerald-900/20">
            <div className="max-w-2xl">
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight">Can&apos;t find what you need?</h3>
              <p className="mt-2 text-sm sm:text-base text-emerald-50/90 leading-relaxed">
                We source across India to your exact grade, packing and volume. Share your specification and destination
                port, and our export desk will respond with availability and FOB / CIF pricing.
              </p>
            </div>
            <button
              onClick={() => setQuoteProduct('Custom Coconut / Agro Sourcing Contract')}
              className="flex-shrink-0 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-emerald-800 hover:bg-emerald-50 font-extrabold text-sm shadow-xl hover:scale-105 active:scale-95 transition-all"
            >
              Request Custom Sourcing
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      )}

      <TimelineJourney />

      {/* ---------------- Start Your Order: category picker ---------------- */}
      {pickerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
          onClick={() => setPickerOpen(false)}
        >
          <div
            className="w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-5 flex items-center justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900">Select Product Category</h3>
                <p className="text-xs text-slate-500 mt-0.5">Choose a category to browse products and enquire.</p>
              </div>
              <button
                onClick={() => setPickerOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CATEGORIES.map((c) => {
                const meta = CATEGORY_META[c.id];
                const Icon = meta.icon;
                return (
                  <button
                    key={c.id}
                    onClick={() => openCategory(c.id)}
                    className="group text-left rounded-2xl overflow-hidden border border-slate-200 hover:border-emerald-400 hover:shadow-lg transition-all bg-slate-50"
                  >
                    <div className="relative h-28 overflow-hidden">
                      <img
                        src={c.bannerImage}
                        alt={c.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                      <div
                        className="absolute bottom-2.5 left-2.5 w-9 h-9 rounded-xl bg-white/95 flex items-center justify-center"
                        style={{ color: meta.color }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-black text-slate-900 group-hover:text-emerald-700 transition-colors">
                          {c.name}
                        </h4>
                        <span className="text-[10px] font-bold text-slate-500 bg-white border border-slate-200 rounded-full px-2 py-0.5 flex-shrink-0">
                          {countFor(c.id)}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2">{c.shortDesc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ---------------- Spec sheet + quote ---------------- */}
      {detailProduct && (
        <div className="fixed inset-0 z-50" onClick={() => setDetailProduct(null)}>
          <ProductDetailModal
            product={detailProduct}
            onClose={() => setDetailProduct(null)}
            onSelectForQuote={(name) => setQuoteProduct(name)}
          />
        </div>
      )}

      <QuoteModal
        key={quoteProduct ?? 'closed'}
        isOpen={quoteProduct !== null}
        onClose={() => setQuoteProduct(null)}
        initialProduct={quoteProduct ?? undefined}
      />
    </div>
  );
};
