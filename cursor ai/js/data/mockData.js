const heroBanners = [
  {
    id: "hero-1",
    title: "Unbox the Future of Shopping",
    subtitle:
      "Discover curated tech, fashion, wellness, and lifestyle drops engineered for premium taste.",
    ctaPrimary: "Shop New Arrivals",
    ctaSecondary: "Explore Premium",
    image:
      "https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=1400&q=80",
    stats: [
      { label: "Brands", value: "320+" },
      { label: "Daily Orders", value: "45K" },
      { label: "Avg. Rating", value: "4.9/5" },
    ],
  },
];

const categories = [
  { id: "smart-tech", name: "Smart Tech", items: 542, icon: "ri-cpu-line" },
  { id: "fashion", name: "Designer Fashion", items: 812, icon: "ri-t-shirt-air-line" },
  { id: "home", name: "Home & Living", items: 365, icon: "ri-home-8-line" },
  { id: "beauty", name: "Beauty & Wellness", items: 280, icon: "ri-magic-line" },
  { id: "fitness", name: "Fitness & Outdoors", items: 199, icon: "ri-run-line" },
  { id: "luxury", name: "Luxury Collectibles", items: 76, icon: "ri-vip-crown-2-line" },
];

const featuredBrands = [
  {
    id: "elevate",
    name: "Elevate Labs",
    logo: "https://dummyimage.com/120x40/ffffff/000000&text=Elevate",
    tagline: "AI-first wearables",
  },
  {
    id: "astra",
    name: "Astra Living",
    logo: "https://dummyimage.com/120x40/ffffff/000000&text=Astra",
    tagline: "Minimal interiors",
  },
  {
    id: "aurora",
    name: "Aurora Skin",
    logo: "https://dummyimage.com/120x40/ffffff/000000&text=Aurora",
    tagline: "Clinical skincare",
  },
  {
    id: "velox",
    name: "Velox Mobility",
    logo: "https://dummyimage.com/120x40/ffffff/000000&text=Velox",
    tagline: "EV lifestyle",
  },
];

const loyaltyPerks = [
  { label: "Priority shipping", value: "FastPass 24H" },
  { label: "Cashback", value: "5% on all orders" },
  { label: "VIP Lounge", value: "Brand drops monthly" },
];

const products = [
  {
    id: "prd-1",
    name: "Elevate Halo XR Smartwatch",
    price: 399,
    rating: 4.9,
    reviews: 1280,
    badge: "Trending",
    category: "smart-tech",
    brand: "Elevate Labs",
    specs: ["Titanium build", "7-day battery", "Dual display"],
    description:
      "Flagship wellness companion with AI-assisted coaching, premium materials, and adaptive performance insights.",
    images: [
      "https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "prd-2",
    name: "Astra Cloud Sofa",
    price: 1299,
    rating: 4.8,
    reviews: 560,
    badge: "New Arrival",
    category: "home",
    brand: "Astra Living",
    specs: ["Performance linen", "Modular", "Smart fabric"],
    description:
      "Statement modular seating crafted for premium living rooms with stain-guard microfibers and ergonomic design.",
    images: [
      "https://images.unsplash.com/photo-1484639726803-ff19b8ebc0a3?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "prd-3",
    name: "Aurora Clinical Serum Set",
    price: 249,
    rating: 4.7,
    reviews: 890,
    badge: "Bestseller",
    category: "beauty",
    brand: "Aurora Skin",
    specs: ["Derm-tested", "Vitamin Fusion", "Glass skin"],
    description:
      "High-potency trio that resets texture while boosting hydration using biotech marine actives.",
    images: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "prd-4",
    name: "Velox One E-Bike",
    price: 2299,
    rating: 4.9,
    reviews: 230,
    badge: "Editor’s Pick",
    category: "fitness",
    brand: "Velox Mobility",
    specs: ["Carbon frame", "120km range", "Fast charge"],
    description:
      "Urban-ready e-bike with aerospace engineering, integrated lights, and predictive ride intelligence.",
    images: [
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "prd-5",
    name: "Lumen Studio Speaker",
    price: 599,
    rating: 4.6,
    reviews: 412,
    badge: "Popular",
    category: "smart-tech",
    brand: "Lumen Audio",
    specs: ["360° sound", "Spatial audio", "Voice AI"],
    description:
      "Immersive studio-grade audio with adaptive tuning, glass-acrylic body, and tactile controls.",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    ],
  },
];

const coupons = [
  { code: "NOVA15", title: "15% OFF Lifestyle", expiry: "Ends Nov 30" },
  { code: "LUXE25", title: "25% OFF Premium Tech", expiry: "Weekend only" },
];

const orders = [
  {
    id: "ORD-98345",
    product: "Elevate Halo XR Smartwatch",
    eta: "Arrives in 2 days",
    steps: ["Order placed", "Packed", "In transit", "Out for delivery"],
    statusIndex: 2,
  },
];

const adminStats = {
  revenue: "$4.2M",
  inventoryHealth: "96%",
  orders: "18.4K",
  offers: 36,
  coupons: coupons.length,
  users: "420K",
};

export {
  heroBanners,
  categories,
  featuredBrands,
  loyaltyPerks,
  products,
  coupons,
  orders,
  adminStats,
};

