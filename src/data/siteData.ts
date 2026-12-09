export interface ProductItem {
  id: string;
  name: string;
  category: string;
  tagline: string;
  origin: string;
  specs: {
    grade?: string;
    size?: string;
    moisture?: string;
    purity?: string;
    packaging: string;
    minOrder: string;
    shelfLife?: string;
    temperature?: string;
  };
  description: string;
  image: string;
  features: string[];
}

export interface CategoryInfo {
  id: string;
  name: string;
  shortDesc: string;
  bannerImage: string;
  iconName: string;
  itemCount: number;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'vegetables',
    name: 'Farm Fresh Vegetables',
    shortDesc: 'Farm-fresh onions, shallots, drumsticks, tomatoes & root crops harvested daily across Tamil Nadu and South India.',
    bannerImage: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    iconName: 'Carrot',
    itemCount: 0,
  },
  {
    id: 'fruits',
    name: 'Premium Fresh Fruits',
    shortDesc: 'Cold-chain protected Cavendish bananas, Alphonso/Banganapalli mangoes, pomegranates & seasonal fruits.',
    bannerImage: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=800&q=80',
    iconName: 'Apple',
    itemCount: 0,
  },
  {
    id: 'grains',
    name: 'Rice & Grains',
    shortDesc: 'Ponni, Seeraga Samba, Sona Masoori & Basmati rice plus milling wheat and maize from India’s grain belts.',
    bannerImage: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
    iconName: 'Wheat',
    itemCount: 0,
  },
  {
    id: 'bamboo-salt',
    name: 'Bamboo Salt',
    shortDesc: 'Traditionally roasted bamboo salt in crystal and fine powder forms, packed for retail and bulk buyers.',
    bannerImage: '/assets/bamboo-salt-crystal.jpg',
    iconName: 'Sparkles',
    itemCount: 0,
  },
  {
    id: 'coconut',
    name: 'Coconut Products',
    shortDesc: 'Semi-husked & tender coconuts, copra and cold-pressed coconut oil from the coconut heartland of Pattukkottai.',
    bannerImage: 'https://images.unsplash.com/photo-1581375321224-79da6fd32f6e?auto=format&fit=crop&w=800&q=80',
    iconName: 'Sprout',
    itemCount: 0,
  },
  {
    id: 'poultry',
    name: 'Poultry Products',
    shortDesc: 'Clean, graded table eggs and poultry products from Namakkal, India’s egg capital.',
    bannerImage: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=800&q=80',
    iconName: 'Egg',
    itemCount: 0,
  },
  {
    id: 'cocopeat',
    name: 'Coco Peat',
    shortDesc: 'Triple-washed low-EC coco peat blocks and grow bags from Pattukkottai & Pollachi for global horticulture.',
    bannerImage: '/assets/cocopeat.jpg',
    iconName: 'Sprout',
    itemCount: 0,
  },
  {
    id: 'spices',
    name: 'Spices & Plantation Products',
    shortDesc: 'Guntur chillies, Malabar pepper, Erode turmeric, cardamom, spice powders, tea & coffee direct from origin.',
    bannerImage: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
    iconName: 'Flame',
    itemCount: 0,
  },
  {
    id: 'natural-products',
    name: 'Natural Products',
    shortDesc: 'Shade-dried moringa leaf powder and traditional chemical-free jaggery from South Indian farms.',
    bannerImage: '/assets/natural-products.jpg',
    iconName: 'Leaf',
    itemCount: 0,
  },
  {
    id: 'processed-foods',
    name: 'Processed Foods',
    shortDesc: 'Seedless tamarind and dehydrated vegetables, cleaned, processed and packed to buyer specification.',
    bannerImage: '/assets/processed-foods.jpg',
    iconName: 'Package',
    itemCount: 0,
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'coconuts',
    name: 'Semi-Husked Fresh Matured Coconuts',
    category: 'coconut',
    tagline: 'High water volume and thick sweet copra from Pattukkottai & Pollachi groves',
    origin: 'Pattukkottai & Thanjavur Belt, Tamil Nadu',
    specs: {
      grade: 'Export AAA Grade Fully Matured',
      size: 'Weight: 550g - 650g & 650g+ per nut',
      packaging: '25 Nuts per PP mesh bag (Approx 13-14 kg/bag)',
      minOrder: '1 x 40ft HC Container (2050 Bags / 51,250 Nuts)',
      shelfLife: '60 - 75 days in ventilated/reefer containers',
      temperature: '+12°C to +14°C',
    },
    description: 'Pattukkottai in the Cauvery Delta is celebrated as the coconut heartland of South India. Sourced directly from local grove farmers, dehusked, antifungal-treated, dried, and packed in ventilated mesh bags for sea container dispatch.',
    image: 'https://images.unsplash.com/photo-1581375321224-79da6fd32f6e?auto=format&fit=crop&w=800&q=80',
    features: ['High Kernel Thickness', 'Naturally Sweet Water', 'Zero Fungus Treatment', 'V.O.C. Tuticorin & Chennai Port Stacking'],
  },
  {
    id: 'shallots',
    name: 'South Indian Shallots (Small Onions)',
    category: 'vegetables',
    tagline: 'Authentic pungent red shallots with rich culinary aroma',
    origin: 'Dharapuram, Dindigul & Perambalur, Tamil Nadu',
    specs: {
      grade: 'Export Grade A (Uniform Shape & Skin)',
      size: '20mm - 30mm & 25mm - 35mm diameter',
      moisture: 'Cured & dry skinned',
      packaging: '5kg, 10kg, 20kg Red Leno Mesh Bags / Jute Bags',
      minOrder: '1 x 20ft / 40ft Reefer Container (14 - 28 MT)',
      shelfLife: '60 - 90 days under controlled ventilation',
      temperature: '+2°C to +4°C in transit',
    },
    description: 'Prized across Southeast Asia, the GCC, and Sri Lanka for intense pungency and medicinal properties. Mechanically cleaned, graded, and cured to eliminate moisture before containerization.',
    image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=800&q=80',
    features: ['Machine Graded & Calibrated', 'Phytosanitary Certified', 'Zero Sprouting Guarantee', 'Reefer Container Stacking'],
  },
  {
    id: 'guntur-chilli',
    name: 'Guntur S4 & Teja Hot Red Chilies',
    category: 'spices',
    tagline: 'High pungent hot red dry chilies with deep crimson color',
    origin: 'Guntur & Prakasam, Andhra Pradesh',
    specs: {
      grade: 'Grade 1 / Premium Stemless or With Stem',
      moisture: 'Below 10%',
      purity: '99.5% Free from extraneous matter',
      packaging: '10kg, 25kg, 50kg Jute Bags or PP bags with inner liner',
      minOrder: '1 x 20ft FCL (6.5 - 7 MT) / 40ft HC (14 MT)',
      shelfLife: '12 Months in cool, dry warehouse',
    },
    description: 'Sourced from Asia’s premier spice market in Guntur. S4/334, Teja (S17), and Byadgi varieties tested for SHU heat units and ASTA color values to satisfy international food safety standards.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
    features: ['High Capsaicin (60k - 90k SHU)', 'Aflatoxin Tested (< 5-10 ppb)', 'Sun Dried & Moisture Regulated', 'Spices Board Certified'],
  },
  {
    id: 'drumsticks',
    name: 'Fresh Moringa Drumsticks',
    category: 'vegetables',
    tagline: 'Crisp, slender tender green pods rich in nutrients',
    origin: 'Theni, Dindigul & Karur, Tamil Nadu',
    specs: {
      grade: 'Export AAA Grade',
      size: 'Length 45cm to 65cm, Diameter 15-20mm',
      packaging: '4kg & 5kg Corrugated 5-Ply Export Boxes',
      minOrder: '500 kg (Air Freight) / 1 x 20ft Reefer (Sea)',
      shelfLife: '15 - 20 days under cold chain',
      temperature: '+7°C to +10°C, 85-90% RH',
    },
    description: 'Harvested fresh daily at sunrise, sorted, pre-cooled, and packed in ventilated export cartons to maintain crisp tenderness during air dispatch to the Middle East, Europe, and Singapore.',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    features: ['Daily Farm Harvest', 'Hydro-Cooled & Sanitized', 'Air Freight Ready in 24h', 'Uniform Tender Thickness'],
  },
  {
    id: 'black-pepper',
    name: 'Malabar Black Pepper (TGSEB)',
    category: 'spices',
    tagline: 'Tellicherry Garbled Extra Bold black peppercorns',
    origin: 'Idukki & Wayanad, Kerala / Coorg, Karnataka',
    specs: {
      grade: 'TGSEB / TGL / 500-550-600 g/l density',
      size: '4.25mm - 4.75mm diameter bold berries',
      moisture: 'Max 11.5%',
      purity: '99.5% Minimum',
      packaging: '25kg & 50kg Multi-wall Kraft Paper or Jute Bags',
      minOrder: '1 x 20ft FCL (15 MT)',
      shelfLife: '24 Months in cool dry storage',
    },
    description: 'The ancient "Black Gold" of South India. Sourced from rain-washed Western Ghats hillsides. Sun-dried, graded by berry size, spiral-cleaned to remove light berries and dust, delivering unmatched piperine aroma.',
    image: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80',
    features: ['High Piperine (6-7%)', 'High Volatile Oil (> 2%)', 'Certified Machine Garbled', 'Origin Geo-Tagged Traceability'],
  },
  {
    id: 'turmeric',
    name: 'Salem & Erode Polished Turmeric Fingers',
    category: 'spices',
    tagline: 'High curcumin golden yellow dried turmeric fingers',
    origin: 'Erode & Salem, Tamil Nadu',
    specs: {
      grade: 'Double Polished Nizam / Salem Bold Fingers',
      moisture: 'Max 10%',
      purity: 'Curcumin content: 3.5% to 5.2%',
      packaging: '25kg, 50kg Jute bags with inner poly lining',
      minOrder: '1 x 20ft FCL (18 MT)',
      shelfLife: '24 Months',
    },
    description: 'Erode and Salem produce turmeric with the highest natural curcumin levels. Cleaned, boiled, sun-cured, and double polished for export to spice extractors, pharma, and global food importers.',
    image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80',
    features: ['3.5% - 5.0% Guaranteed Curcumin', 'Zero Added Color / Lead Free', 'Double Polished Shiny Finish', 'Agmark & Spices Board Certified'],
  },
  {
    id: 'cardamom',
    name: 'Alleppey Green Cardamom (8mm Bold)',
    category: 'spices',
    tagline: 'Queen of Spices with intense floral cineole notes',
    origin: 'Bodinaickanur & Idukki, Cardamom Hills',
    specs: {
      grade: 'AGEB (Alleppey Green Extra Bold) 8mm+',
      moisture: 'Max 10%',
      packaging: 'Aroma-sealed 5kg aluminum foil bags inside master carton',
      minOrder: '500 kg (Air) / 5 MT (Sea)',
      shelfLife: '18 Months vacuum sealed',
    },
    description: 'Harvested by hand from the misty slopes of the Western Ghats. Cured in specialized smokehouses to retain vibrant emerald hue and volatile oils.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
    features: ['Uniform 8mm+ Extra Bold Pods', 'Lush Natural Green', 'Vacuum Sealed in Nitrogen', 'Rich in Cineole and Terpinyl'],
  },
  {
    id: 'coir-pith',
    name: 'Low-EC Washed Coco Peat Blocks (5kg)',
    category: 'cocopeat',
    tagline: 'Premium horticultural growing medium from Pattukkottai & Pollachi',
    origin: 'Pattukkottai & Pollachi, Tamil Nadu',
    specs: {
      grade: 'Low EC (< 0.5 mS/cm washed with fresh water)',
      size: '30 x 30 x 12 cm (5kg block, expands to 75 Liters)',
      moisture: 'Below 15%',
      packaging: 'Palletized & stretch wrapped (220 blocks/pallet)',
      minOrder: '1 x 40ft HC Container (24 - 26 MT / 5200 Blocks)',
      shelfLife: 'Indefinite',
    },
    description: 'Produced from natural coconut husks in the coconut belts of Pattukkottai and Pollachi. Sun-dried on clean concrete floors, triple-washed with sweet water to lower EC, and compressed 5:1 for export.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    features: ['Triple Washed Low EC (<0.5)', 'High Expansion Ratio (>15L/kg)', 'Zero Weed Seeds / Pathogens', 'Palletized Container Loading'],
  },
  {
    id: 'bananas',
    name: 'Cavendish G9 Green Export Bananas',
    category: 'fruits',
    tagline: 'Pesticide-tested, ethylene-regulated dessert bananas',
    origin: 'Tiruchirappalli & Theni, Tamil Nadu',
    specs: {
      grade: 'Class 1 Export Grade (Calibration: 39 - 46 mm)',
      size: 'Finger Length: Minimum 18 - 22 cm',
      packaging: '13.5 kg / 18.14 kg Telescopic Cartons with foam dividers',
      minOrder: '1 x 40ft Reefer (1540 boxes / 20 MT)',
      shelfLife: '30 - 45 days green life in reefer transit',
      temperature: '+13.5°C constant temperature',
    },
    description: 'Grown along the fertile Cauvery basin, our Cavendish G9 bananas are de-handed, washed in food-safe alum bath, foam-padded, vacuum packed, and shipped under cold-chain to Gulf and European ports.',
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=800&q=80',
    features: ['GlobalGAP Compliant', 'Anti-Bruise Packaged', '35+ Days Green Life', 'Ethylene Absorber Sachets'],
  },
  {
    id: 'tamarind',
    name: 'Seedless Pressed Tamarind Slabs',
    category: 'processed-foods',
    tagline: 'Tangy culinary tamarind blocks & pure paste',
    origin: 'Dharmapuri & Krishnagiri, Tamil Nadu',
    specs: {
      grade: 'Seedless Export Grade (Fiber Free)',
      moisture: '15% - 18%',
      packaging: '200g, 500g, 1kg retail packs & 10kg bulk blocks',
      minOrder: '5 MT / 1 x 20ft FCL',
      shelfLife: '18 Months',
    },
    description: 'Matured sour tamarind naturally dehusked, deseeded, defibered, and hydraulic-pressed into dense slabs. No added chemicals, ready for international food processors.',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80',
    features: ['100% Deseeded & Cleaned', 'Natural Preservative Free', 'Vacuum Sealed Bricks', 'Rich Organic Tartaric Acid'],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Farm-Level Direct Sourcing',
    subtitle: 'From Pattukkottai, Pollachi & Guntur',
    description: 'We partner directly with coconut groves, vegetable clusters, and spice growers across Tamil Nadu and Andhra Pradesh. We monitor cultivation schedules, optimal harvesting, and zero-chemical handling.',
    icon: 'Trees',
    tags: ['Grove Partnerships', 'Harvest Monitoring', 'Origin Traceability'],
    highlight: '500+ Partner Farms',
  },
  {
    step: '02',
    title: 'Multi-Point Grading & QC',
    subtitle: 'Rigorous Lab Testing & Calibration',
    description: 'Harvested commodities pass through mechanized sorting, dry-brushing, moisture auditing, and APEDA/FSSAI laboratory testing. Any unit deviating from export grade is filtered out immediately.',
    icon: 'CheckCircle2',
    tags: ['Size Calibration', 'Aflatoxin & Pesticide Labs', 'Zero Rot Protocol'],
    highlight: '99.8% Approval Rate',
  },
  {
    step: '03',
    title: 'Cold-Chain & Custom Packaging',
    subtitle: 'Reefer Stacking & Modified Atmosphere',
    description: 'Perishables enter automated pre-cooling units within hours of picking. Packaging is tailored to international standards—ventilated leno bags, corrugated telescopic cartons, and palletized vacuum packs.',
    icon: 'Snowflake',
    tags: ['+2°C to +14°C Controlled', 'Ethylene Regulated', 'Palletized Shrink Wrap'],
    highlight: '100% Cold-Chain Continuity',
  },
  {
    step: '04',
    title: 'Global Freight & Customs',
    subtitle: 'Maritime Corridors to 50+ Countries',
    description: 'Complete statutory documentation handled: Phytosanitary Certificates, Certificates of Origin, Bill of Lading, and customs clearings dispatched out of Tuticorin, Chennai, and Cochin container terminals.',
    icon: 'Ship',
    tags: ['APEDA / FSSAI Documentation', 'FOB / CIF / CFR Terms', 'Port-to-Port Tracking'],
    highlight: '50+ Global Destinations',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Direct Farm-to-Freight Traceability',
    description: 'Every shipment is geo-tagged to its farm cluster origin in Pattukkottai and regional belts, guaranteeing freshness, zero adulteration, and transparent agricultural practices.',
    icon: 'Compass',
  },
  {
    title: 'Strategic Maritime Gateways',
    description: 'Proximity to Tuticorin (V.O.C.), Chennai, and Cochin container terminals guarantees rapid container loading and the shortest sailing times to the GCC, SEA, and Europe.',
    icon: 'Anchor',
  },
  {
    title: 'Complete Export Documentation',
    description: 'End-to-end management of Phytosanitary inspections, Certificate of Origin, GST export compliance, customs handling, and ocean bill of lading.',
    icon: 'FileCheck',
  },
  {
    title: 'Advanced Cold-Chain Infrastructure',
    description: 'Pre-cooling facilities, reefer transport, and atmosphere-controlled containerization protect produce crispness across voyages up to 35 days.',
    icon: 'ThermometerSnowflake',
  },
  {
    title: 'Flexible Global Incoterms & Volume',
    description: 'Support for FOB, CIF, CFR, and CNF trade agreements with flexible order sizes—from trial pallet orders to multiple 40ft High Cube container contracts.',
    icon: 'Scale',
  },
  {
    title: 'Dedicated Export Desk',
    description: 'Direct communication channels with Proprietor & Exporter Prabhakaran and trade officers for real-time shipment updates and custom specifications.',
    icon: 'Headphones',
  },
];

export const COMPANY_STATS = [
  { value: '50+', label: 'Global Destinations', detail: 'Serving importers in GCC, Europe, SEA & North America' },
  { value: '15,000+ MT', label: 'Annual Sourcing Capacity', detail: 'Bulk agricultural produce & commodities moved annually' },
  { value: '500+', label: 'Partner Farmers', detail: 'Contracted growers across Pattukkottai, Pollachi & Guntur' },
  { value: '99.8%', label: 'On-Time Vessel Dispatch', detail: 'Precision logistics with zero port detention record' },
];

export const TRADE_CORRIDORS = [
  {
    region: 'Middle East & GCC',
    countries: ['United Arab Emirates (Jebel Ali)', 'Saudi Arabia (Jeddah / Dammam)', 'Oman (Sohar)', 'Qatar (Hamad Port)', 'Kuwait'],
    transitDays: '4 - 7 Days by Sea / 6 Hours Air',
    leadCommodities: 'Coconuts, Shallots, Drumsticks, Guntur Chilies',
  },
  {
    region: 'Southeast Asia',
    countries: ['Singapore (Jurong / PSA)', 'Malaysia (Port Klang)', 'Indonesia', 'Sri Lanka (Colombo)'],
    transitDays: '5 - 8 Days by Sea',
    leadCommodities: 'Coconuts, Shallots, Black Pepper, Turmeric, Tamarind',
  },
  {
    region: 'Europe & UK',
    countries: ['United Kingdom (Felixstowe / London Gateway)', 'Germany (Hamburg)', 'Netherlands (Rotterdam)', 'France'],
    transitDays: '18 - 24 Days by Sea / 12 Hours Air',
    leadCommodities: 'Alleppey Cardamom, Black Pepper, Coco Peat, Mangoes',
  },
  {
    region: 'North America',
    countries: ['United States (New York / Los Angeles / Houston)', 'Canada (Montreal / Vancouver)'],
    transitDays: '28 - 35 Days by Sea',
    leadCommodities: 'Spices, Dehydrated Foods, Coco Peat Growing Medium',
  },
];

export const CERTIFICATIONS = [
  { name: 'GOVT RECOGNIZED', desc: 'Ministry of Commerce & Industry Certified Export House' },
  { name: 'APEDA', desc: 'Agricultural & Processed Food Products Export Development Authority' },
  { name: 'Spices Board India', desc: 'Ministry of Commerce & Industry, Govt of India' },
  { name: 'FSSAI Export Certified', desc: 'Food Safety and Standards Authority of India' },
  { name: 'Phytosanitary', desc: 'Plant Quarantine & Sanitary Inspection Clearance' },
  { name: 'IEC Registered', desc: 'Directorate General of Foreign Trade (DGFT)' },
];

export const CONTACT_INFO = {
  name: 'CORE & CULM',
  legalName: 'Core & Culm Global Exports',
  tagline: "Nature's Strength. Global Reach.",
  subTagline: "From Nature to the World",
  proprietor: 'Prabhakaran',
  designation: 'Proprietor & Exporter',
  gst: '33EBBPG3505C1ZH',
  address: {
    street: '100/19, Kandiyan Street',
    city: 'Pattukkottai',
    district: 'Thanjavur District',
    state: 'Tamil Nadu',
    country: 'India',
    fullText: '100/19, Kandiyan Street, Pattukkottai, Tamil Nadu, India.',
  },
  phones: [
    { label: 'Primary Contact', number: '+91 89253 62787', raw: '+918925362787' },
    { label: 'Export Desk', number: '+91 78711 08232', raw: '+917871108232' },
  ],
  emails: ['Coreandculm@gmail.com'],
  whatsapp: '918925362787',
  operatingPorts: ['Tuticorin Port (V.O. Chidambaranar)', 'Chennai Port', 'Cochin Port (Vallarpadam)', 'Tiruchirappalli / Chennai Air Cargo'],
  images: {
    businessCard: '/assets/business_card.png',
    ownerPhoto: '/assets/owner-prabhakaran.jpg',
    brandBanner: '/assets/brand_banner.png',
    logoEmblem: '/assets/logo_emblem.png',
    logoIcon: '/assets/logo_icon.png',
    logo: '/assets/logo.png',
  },
  pillars: [
    { title: 'NATURAL GOODNESS', desc: 'Directly sourced unadulterated produce' },
    { title: 'PREMIUM QUALITY', desc: 'Strict lab grading & calibration' },
    { title: 'GLOBAL EXPORTS', desc: 'Shipping to 50+ world container ports' },
    { title: 'DELIVERING WORLDWIDE', desc: 'Unbroken cold-chain & documentation' },
  ]
};

/* ------------------------------------------------------------------ */
/* Full product catalogue (Products page)                              */
/* `detailId` links a card to a full spec sheet in PRODUCTS above.     */
/* ------------------------------------------------------------------ */

export interface CatalogItem {
  id: string;
  name: string;
  category: string; // CATEGORIES id
  group: string; // sub-section title within the category
  description: string;
  source: string;
  image?: string;
  detailId?: string;
}

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=75`;

export const CATALOG_GROUPS: Record<string, string> = {
  'Bulk Vegetables': 'Daily-harvested vegetables graded and packed for container dispatch',
  'Roots & Tubers': 'Long-keeping roots with strong aroma and storage life',
  'Fresh Fruits': 'Cold-chain protected fruits for domestic and global trade',
  'Rice': 'Staple and aromatic rice from the Cauvery Delta and India’s rice belts',
  'Grains': 'Milling and feed grains from India’s heartland',
  'Whole Spices': 'Whole spices from India’s finest growing belts',
  'Spice Powders': 'Cleaned, ground and packed spice powders and blends',
  'Tea & Coffee': 'Plantation crops from the Western Ghats and the Nilgiris',
  'Coconut Products': 'From the coconut heartland of Pattukkottai & Pollachi',
  'Coconut Oil': 'Cold-pressed and traditional coconut oils',
  'Eggs': 'Graded, tray-packed eggs from Namakkal’s poultry belt',
  'Coco Peat': 'Washed coco peat products from Pattukkottai & Pollachi',
  'Bamboo Salt': 'Traditionally roasted bamboo salt',
  'Natural Products': 'Natural, minimally processed farm products with no added chemicals',
  'Processed Foods': 'Cleaned, processed and shelf-stable food products for bulk and retail buyers',
};

export const CATALOG: CatalogItem[] = [
  // ---------------- Farm Fresh Vegetables ----------------
  { id: 'onions', name: 'Big Onions', category: 'vegetables', group: 'Bulk Vegetables', description: 'Firm, dry-skinned red onions with long shelf life, size-graded 45mm+ for GCC and SEA markets.', source: 'Nashik, Lasalgaon (MH)', image: u('photo-1508747703725-719777637510') },
  { id: 'shallots', name: 'Shallots (Small Onions)', category: 'vegetables', group: 'Bulk Vegetables', description: 'Pungent South Indian shallots, machine-graded and cured before reefer loading.', source: 'Dharapuram, Perambalur (TN)', image: u('photo-1620574387735-3624d75b2dbc'), detailId: 'shallots' },
  { id: 'potatoes', name: 'Potatoes', category: 'vegetables', group: 'Bulk Vegetables', description: 'Uniform-size table potatoes, ideal for frying, baking and food processing.', source: 'Agra (UP), Indore (MP)', image: u('photo-1518977676601-b53f82aba655') },
  { id: 'drumsticks', name: 'Moringa Drumsticks', category: 'vegetables', group: 'Bulk Vegetables', description: 'Tender, slender pods harvested at sunrise and pre-cooled for air dispatch.', source: 'Theni, Dindigul (TN)', detailId: 'drumsticks' },
  { id: 'tomatoes', name: 'Tomatoes', category: 'vegetables', group: 'Bulk Vegetables', description: 'Firm red tomatoes picked at breaker stage for culinary use and processing.', source: 'Krishnagiri (TN), Kolar (KA)', image: u('photo-1546094096-0df4bcaaa337') },
  { id: 'yam', name: 'Elephant Foot Yam', category: 'vegetables', group: 'Roots & Tubers', description: 'Dense, nutrient-rich corms with excellent keeping quality for long sea voyages.', source: 'Salem, Villupuram (TN)' },
  { id: 'ginger', name: 'Fresh Ginger', category: 'vegetables', group: 'Roots & Tubers', description: 'Aromatic, high-oil ginger rhizomes washed and air-dried before packing.', source: 'Wayanad (KL), Karnataka' },
  { id: 'garlic', name: 'Garlic', category: 'vegetables', group: 'Roots & Tubers', description: 'Well-cured garlic bulbs with intense flavour, graded by bulb diameter.', source: 'Mandsaur (MP), Rajasthan', image: u('photo-1540148426945-6cf22a6b2383') },

  // ---------------- Premium Fresh Fruits ----------------
  { id: 'bananas', name: 'Cavendish Bananas', category: 'fruits', group: 'Fresh Fruits', description: 'G9 Class 1 export bananas, foam-padded and shipped at +13.5°C.', source: 'Trichy, Theni (TN)', image: u('photo-1603833665858-e61d17a86224'), detailId: 'bananas' },
  { id: 'mango', name: 'Mangoes', category: 'fruits', group: 'Fresh Fruits', description: 'Banganapalli, Alphonso and Imam Pasand mangoes, hot-water treated.', source: 'Krishnagiri, Salem (TN), AP', image: u('photo-1553279768-865429fa0078') },
  { id: 'pomegranate', name: 'Pomegranate', category: 'fruits', group: 'Fresh Fruits', description: 'Bhagwa variety with deep red arils, calibrated by weight.', source: 'Solapur, Nashik (MH)', image: u('photo-1541344999736-83eca272f6fc') },
  { id: 'grapes', name: 'Grapes', category: 'fruits', group: 'Fresh Fruits', description: 'Thompson Seedless and black grapes, pre-cooled and packed in punnets.', source: 'Nashik (MH)', image: u('photo-1537640538966-79f369143f8f') },
  { id: 'guava', name: 'Guava', category: 'fruits', group: 'Fresh Fruits', description: 'Sweet, aromatic guavas with firm flesh, foam-netted for transit.', source: 'Dindigul (TN), Uttar Pradesh', image: u('photo-1536511132770-e5058c7e8c46') },
  { id: 'papaya', name: 'Papaya', category: 'fruits', group: 'Fresh Fruits', description: 'Red Lady papayas harvested at colour break for longer shelf life.', source: 'Andhra Pradesh, Tamil Nadu', image: u('photo-1526318472351-c75fcf070305') },
  { id: 'pineapple', name: 'Pineapple', category: 'fruits', group: 'Fresh Fruits', description: 'Sweet Queen and Kew pineapples with uniform crowns.', source: 'Kerala, Assam', image: u('photo-1550258987-190a2d41a8ba') },
  { id: 'orange', name: 'Oranges', category: 'fruits', group: 'Fresh Fruits', description: 'Juicy Nagpur mandarins with bright peel colour.', source: 'Nagpur (MH)', image: u('photo-1547514701-42782101795e') },

  // ---------------- Rice & Grains ----------------
  { id: 'ponni-rice', name: 'Ponni Rice', category: 'grains', group: 'Rice', description: 'Soft, light Cauvery Delta rice — the everyday staple of Tamil households worldwide.', source: 'Thanjavur, Pattukkottai (TN)', image: u('photo-1586201375761-83865001e31c') },
  { id: 'seeraga-samba', name: 'Seeraga Samba Rice', category: 'grains', group: 'Rice', description: 'Small-grain aromatic rice prized for biryani and specialty cuisine.', source: 'Thanjavur, Tiruvarur (TN)' },
  { id: 'sona-masoori', name: 'Sona Masoori Rice', category: 'grains', group: 'Rice', description: 'Lightweight, aromatic medium-grain rice for retail and restaurants.', source: 'Andhra Pradesh, Karnataka' },
  { id: 'basmati', name: 'Basmati Rice', category: 'grains', group: 'Rice', description: 'Extra-long-grain 1121 and 1509 basmati with signature aroma.', source: 'Haryana, Punjab' },
  { id: 'ir64', name: 'IR64 Parboiled Rice', category: 'grains', group: 'Rice', description: 'Economical long-grain parboiled rice for bulk trade and food programmes.', source: 'Andhra Pradesh, Tamil Nadu' },
  { id: 'wheat', name: 'Wheat', category: 'grains', group: 'Grains', description: 'Milling-quality wheat for flour production and food processing.', source: 'Punjab, Madhya Pradesh', image: u('photo-1574323347407-f5e1ad6d020b') },
  { id: 'maize', name: 'Maize / Corn', category: 'grains', group: 'Grains', description: 'Moisture-controlled yellow maize for food, feed and starch industries.', source: 'Karnataka, Andhra Pradesh' },

  // ---------------- Spices & Plantation Products ----------------
  { id: 'red-chilli', name: 'Guntur Red Chilli', category: 'spices', group: 'Whole Spices', description: 'S4, Teja and Byadgi varieties, tested for heat units, colour value and aflatoxin.', source: 'Guntur (AP), Warangal (TG)', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=600&q=75', detailId: 'guntur-chilli' },
  { id: 'green-chilli', name: 'Green Chilli', category: 'spices', group: 'Whole Spices', description: 'Crisp fresh green chillies with moderate heat, packed in ventilated cartons.', source: 'Guntur (AP), Salem (TN)' },
  { id: 'black-pepper', name: 'Black Pepper', category: 'spices', group: 'Whole Spices', description: 'Malabar TGSEB bold peppercorns with high piperine and volatile oil.', source: 'Idukki, Wayanad (KL), Coorg (KA)', image: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=600&q=75', detailId: 'black-pepper' },
  { id: 'turmeric', name: 'Turmeric Fingers', category: 'spices', group: 'Whole Spices', description: 'Double-polished Erode and Salem fingers with 3.5%–5% curcumin.', source: 'Erode, Salem (TN)', detailId: 'turmeric' },
  { id: 'cardamom', name: 'Green Cardamom', category: 'spices', group: 'Whole Spices', description: 'Alleppey Green Extra Bold 8mm+ pods, aroma-sealed in foil packs.', source: 'Idukki (KL), Bodinayakanur (TN)', detailId: 'cardamom' },
  { id: 'coriander', name: 'Coriander Seeds', category: 'spices', group: 'Whole Spices', description: 'Machine-cleaned Eagle and Badami grade seeds with rich earthy aroma.', source: 'Rajasthan, Gujarat' },
  { id: 'cumin', name: 'Cumin Seeds', category: 'spices', group: 'Whole Spices', description: 'Singapore and Europe quality cumin, 99% purity, sortex-cleaned.', source: 'Unjha (GJ), Rajasthan' },
  { id: 'cloves', name: 'Cloves', category: 'spices', group: 'Whole Spices', description: 'Hand-picked, sun-dried cloves with high eugenol content.', source: 'Kerala, Kanyakumari (TN)' },
  { id: 'chilli-powder', name: 'Red Chilli Powder', category: 'spices', group: 'Spice Powders', description: 'Finely ground Guntur chilli powder, graded by heat and colour value, steam-sterilised.', source: 'Guntur (AP)', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=600&q=75' },
  { id: 'turmeric-powder', name: 'Turmeric Powder', category: 'spices', group: 'Spice Powders', description: 'High-curcumin Erode turmeric milled to a fine, bright-yellow powder with no added colour.', source: 'Erode, Salem (TN)' },
  { id: 'coriander-powder', name: 'Coriander Powder', category: 'spices', group: 'Spice Powders', description: 'Freshly ground coriander seed powder with rich earthy aroma, packed in moisture-proof liners.', source: 'Rajasthan, Gujarat' },
  { id: 'pepper-powder', name: 'Black Pepper Powder', category: 'spices', group: 'Spice Powders', description: 'Malabar black pepper ground to retail and industrial mesh sizes.', source: 'Idukki, Wayanad (KL)' },
  { id: 'spice-powders', name: 'Masala Blends', category: 'spices', group: 'Spice Powders', description: 'Sambar, rasam, garam masala and custom spice blends, private label available.', source: 'Erode (TN), Kochi (KL)', image: u('photo-1615485500704-8e990f9900f7') },
  { id: 'coffee', name: 'Coffee Beans', category: 'spices', group: 'Tea & Coffee', description: 'Arabica and Robusta green beans from shade-grown high-altitude estates.', source: 'Chikmagalur, Coorg (KA)', image: u('photo-1509042239860-f550ce710b93') },
  { id: 'tea', name: 'Tea', category: 'spices', group: 'Tea & Coffee', description: 'CTC and orthodox leaf tea with bright liquor and refreshing aroma.', source: 'Nilgiris (TN), Munnar (KL)', image: u('photo-1564890369478-c89ca6d9cde9') },

  // ---------------- Coconut Products ----------------
  { id: 'coconuts', name: 'Semi-Husked Coconuts', category: 'coconut', group: 'Coconut Products', description: 'Fully matured nuts with high water volume and thick copra, packed 25 per mesh bag.', source: 'Pattukkottai, Thanjavur (TN)', image: u('photo-1581375321224-79da6fd32f6e'), detailId: 'coconuts' },
  { id: 'tender-coconut', name: 'Tender Coconut', category: 'coconut', group: 'Coconut Products', description: 'Green tender nuts, trimmed and wrapped, for beverage and retail markets.', source: 'Pattukkottai, Pollachi (TN)' },
  { id: 'copra', name: 'Copra (Dried Coconut)', category: 'coconut', group: 'Coconut Products', description: 'Sun-dried milling and edible copra with low moisture and high oil content.', source: 'Pattukkottai, Kangeyam (TN)' },
  { id: 'coconut-oil', name: 'Virgin Coconut Oil', category: 'coconut', group: 'Coconut Oil', description: 'Cold-pressed, unrefined oil from fresh coconut milk, in bottles or bulk drums.', source: 'Pattukkottai, Kangeyam (TN)' },
  { id: 'coconut-oil-edible', name: 'Edible Coconut Oil', category: 'coconut', group: 'Coconut Oil', description: 'Traditional wood-pressed (chekku) and expeller-pressed coconut oil from sun-dried copra.', source: 'Pattukkottai, Kangeyam (TN)', image: u('photo-1474979266404-7eaacbcd87c5') },

  // ---------------- Poultry Products ----------------
  { id: 'eggs', name: 'Table Eggs', category: 'poultry', group: 'Eggs', description: 'Clean, unbroken brown and white shell eggs with firm whites, tray-packed for export.', source: 'Namakkal (TN)', image: u('photo-1582722872445-44dc5f7e3c8f') },
  { id: 'country-eggs', name: 'Country Chicken Eggs', category: 'poultry', group: 'Eggs', description: 'Free-range country (nattu kozhi) eggs, hand-graded and tray-packed.', source: 'Namakkal, Pattukkottai (TN)' },

  // ---------------- Coco Peat ----------------
  { id: 'coco-peat', name: 'Coco Peat Blocks', category: 'cocopeat', group: 'Coco Peat', description: 'Triple-washed low-EC 5kg blocks, palletised for 40ft HC loading.', source: 'Pattukkottai, Pollachi (TN)', detailId: 'coir-pith' },
  { id: 'grow-bags', name: 'Coco Grow Bags', category: 'cocopeat', group: 'Coco Peat', description: 'Ready-to-plant UV-stabilised grow bags for greenhouse hydroponics.', source: 'Pattukkottai, Pollachi (TN)' },

  // ---------------- Natural Products ----------------
  { id: 'moringa-powder', name: 'Moringa Powder', category: 'natural-products', group: 'Natural Products', description: 'Shade-dried, finely milled moringa leaf powder rich in nutrients.', source: 'Theni, Madurai (TN)' },
  { id: 'jaggery', name: 'Jaggery', category: 'natural-products', group: 'Natural Products', description: 'Traditional chemical-free sugarcane jaggery in blocks and powder form.', source: 'Erode, Pugalur (TN)' },

  // ---------------- Processed Foods ----------------
  { id: 'tamarind', name: 'Seedless Tamarind', category: 'processed-foods', group: 'Processed Foods', description: 'Deseeded, defibred tamarind pressed into vacuum-sealed slabs.', source: 'Dharmapuri, Krishnagiri (TN)', detailId: 'tamarind' },
  { id: 'dehydrated-vegetables', name: 'Dehydrated Vegetables', category: 'processed-foods', group: 'Processed Foods', description: 'Dehydrated onion, garlic, drumstick and other vegetables in flakes and powder form, with long shelf life.', source: 'Tamil Nadu, Gujarat' },

  // ---------------- Bamboo Salt ----------------
  { id: 'bamboo-salt-crystal', name: 'Bamboo Salt (Crystal)', category: 'bamboo-salt', group: 'Bamboo Salt', description: 'Traditionally roasted inside bamboo. Rich in naturally occurring minerals with a distinctive flavour.', source: 'Tamil Nadu', image: '/assets/bamboo-salt-crystal.jpg' },
  { id: 'bamboo-salt-powder', name: 'Bamboo Salt (Fine Powder)', category: 'bamboo-salt', group: 'Bamboo Salt', description: 'Finely ground for easy use and smooth texture. Retains its natural mineral composition and unique taste.', source: 'Tamil Nadu', image: '/assets/bamboo-salt-powder.jpg' },
];

/* URL slugs for category pages: /products/<slug> */
export const CATEGORY_SLUGS: Record<string, string> = {
  vegetables: 'vegetables',
  fruits: 'fruits',
  grains: 'rice-grains',
  spices: 'spices',
  coconut: 'coconut-products',
  poultry: 'poultry',
  cocopeat: 'coco-peat',
  'bamboo-salt': 'bamboo-salt',
  'natural-products': 'natural-products',
  'processed-foods': 'processed-foods',
  all: 'all',
};

export const categorySlug = (id: string) => CATEGORY_SLUGS[id] ?? id;

export const categoryIdFromSlug = (slug: string): string | undefined =>
  Object.keys(CATEGORY_SLUGS).find((id) => CATEGORY_SLUGS[id] === slug);
