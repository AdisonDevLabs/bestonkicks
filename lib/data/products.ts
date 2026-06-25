// lib/data/products.ts

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  rating: number;
  reviews: number;
  sizes: string[];
  colors: string[];
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isFlashDeal?: boolean;
  description: string;
}

export const products: Product[] = [
  {
    id: "p1",
    name: "Air Jordan 4 Retro",
    price: 3800,
    originalPrice: 4800,
    image: "/Air Jordan 4 Retro.png",
    images: [
      "/Air Jordan 4 Retro.png"
    ],
    category: "Sneakers",
    rating: 4.9,
    reviews: 42,
    sizes: ["40", "41", "42", "43", "44"],
    colors: ["Grey"],
    isNewArrival: true,
    isBestSeller: true,
    isFlashDeal: false,
    description: "The iconic Air Jordan 4 Retro featuring premium nubuck upper construction, classic quarter-mesh paneling, and dependable visible Air-Sole cushioning for maximum heritage appeal."
  },
  {
    id: "p2",
    name: "New Balance 2002R",
    price: 3600,
    originalPrice: 4500,
    image: "/New Balance 2002R.png",
    images: [
      "/New Balance 2002R.png"
    ],
    category: "Sneakers",
    rating: 4.7,
    reviews: 18,
    sizes: ["40", "41", "42", "43", "44"],
    colors: ["White", "Silver"],
    isNewArrival: false,
    isBestSeller: true,
    isFlashDeal: false,
    description: "A premium lifestyle silhouette inspired by 2000s running tech, engineered with a clean mesh/synthetic upper and an ABZORB shock-absorbing midsole for elite daily comfort."
  },
  {
    id: "p3",
    name: "Nike Shox TL",
    price: 4000,
    originalPrice: 5200,
    image: "/Nike Shox TL.png",
    images: [
      "/Nike Shox TL.png",
      "/Nike Air Max-Shox.png"
    ],
    category: "Sneakers",
    rating: 4.9,
    reviews: 35,
    sizes: ["40", "41", "42", "43", "44"],
    colors: ["Black", "Red"],
    isNewArrival: true,
    isBestSeller: false,
    isFlashDeal: false,
    description: "Mechanical responsive cushioning at its peak. This model revives the legendary 2003 design utilizing full-length structural column pillars, molded synthetic overlays, and striking street-inspired branding hits."
  },
  {
    id: "p4",
    name: "Nike Air Max 97",
    price: 3500,
    originalPrice: 4400,
    image: "/Nike Air Max 97 1.png",
    images: [
      "/Nike Air Max 97 1.png",
      "/Nike Air Max 97.png"
    ],
    category: "Sneakers",
    rating: 4.8,
    reviews: 29,
    sizes: ["40", "41", "42", "43", "44"],
    colors: ["Grey", "White", "Blue", "Red"],
    isNewArrival: false,
    isBestSeller: false,
    isFlashDeal: true,
    description: "Featuring the timeless fluid water-ripple line aesthetic and a revolutionary full-length visible Nike Air capsule unit that guarantees unparalleled impact attenuation."
  },
  {
    id: "p5",
    name: "New Balance 9060",
    price: 3700,
    originalPrice: 4650,
    image: "/New Balance 9060-crimson-red.png",
    images: [
      "/New Balance 9060-crimson-red.png",
      "/New Balance 9060.png"
    ],
    category: "Sneakers",
    rating: 4.8,
    reviews: 51,
    sizes: ["37", "38", "39", "40", "41", "42", "43"],
    colors: ["Pink", "Red", "White"],
    isNewArrival: true,
    isBestSeller: true,
    isFlashDeal: false,
    description: "A futuristic expression of classic lifestyle running design, combining experimental elements from the legacy 99X series with an exaggerated chunky, dual-density midsole architecture."
  },
  {
    id: "p6",
    name: "Nike Air Max Tailwind",
    price: 3400,
    originalPrice: 4200,
    image: "/Nike Air Max.png",
    images: [
      "/Nike Air Max.png"
    ],
    category: "Sneakers",
    rating: 4.6,
    reviews: 14,
    sizes: ["40", "41", "42", "43", "44"],
    colors: ["White", "Black"],
    isNewArrival: false,
    isBestSeller: false,
    isFlashDeal: false,
    description: "Engineered with breathable track-mesh uppers, geometric contrast overlays, and retro script branding details alongside multi-window heel air pods."
  },
  {
    id: "p7",
    name: "Nike Air Max 270",
    price: 3200,
    originalPrice: 4000,
    image: "/Nike Air Max 270.png",
    images: [
      "/Nike Air Max 270.png"
    ],
    category: "Sneakers",
    rating: 4.5,
    reviews: 21,
    sizes: ["40", "41", "42", "43", "44"],
    colors: ["Purple"],
    isNewArrival: false,
    isBestSeller: false,
    isFlashDeal: true,
    description: "Built for active lifestyle wear, providing a dramatic heel profile engineered with an oversized, gradient-tinted heel Air capsule paired with a snug, bootie-constructed stretch upper."
  }
];

export const getBestSellers = () => products.filter((p) => p.isBestSeller);
export const getNewArrivals = () => products.filter((p) => p.isNewArrival);
export const getFlashDeals = () => products.filter((p) => p.isFlashDeal);
export const getProductById = (id: string) => products.find((p) => p.id === id);

export const colorMap: Record<string, string> = {
  'Black': '#000000',
  'White': '#ffffff',
  'Creme White': '#fdfaf2',
  'Red': '#ff0000',
  'Pink': '#ff1493',
  'Purple': '#800080',
  'Blue': '#0000ff',
  'Navy Blue': '#000080',
  'Navy': '#000080',
  'Orange': '#ff4500',
  'Gold': '#ffd700',
  'Silver': '#c0c0c0',
  'Burgundy': '#800020',
  'Grey': '#808080',
  'Cream': '#fffdd0',
  'Tan': '#d2b48c',
  'Forest Green': '#228B22',
  'Dark Green': '#013220',
  'Olive Green': '#556b2f',
  'Beige': '#f5f5dc',
  'Light Blue': '#add8e6',
  'Khaki': '#c3b091',
  'Brown': '#a52a2a'
};

export const sizeGuideData = [
  // Kids Sizes
  {eu: 21, uk: 4.5, us: 5.5, cm: 13.0},
  {eu: 25, uk: 7.5, us: 8.5, cm: 15.5},
  {eu: 26, uk: 8.5, us: 9.5, cm: 16.0},
  {eu: 30, uk: 11.5, us: 12.5, cm: 18.5},
  {eu: 32, uk: 13, us: 1, cm: 20.0},
  {eu: 36, uk: 3.5, us: 4.5, cm: 22.5},
  // Adult Sizes
  {eu: 37, uk: 4, us: 5, cm: 23.0},
  {eu: 38, uk: 5, us: 6, cm: 24.0},
  {eu: 39, uk: 5.5, us: 6.5, cm: 24.5},
  {eu: 40, uk: 6, us: 7, cm: 25.0},
  {eu: 41, uk: 7, us: 8, cm: 26.0},
  {eu: 42, uk: 8, us: 9, cm: 27.0},
  {eu: 43, uk: 9, us: 10, cm: 28.0},
  {eu: 44, uk: 10, us: 11, cm: 29.0}
];