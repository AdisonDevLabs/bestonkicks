// lib/data/categories.ts

export interface Category {
  name: string;
  slug: string;
  label?: string;
  image: string;
  span?: string;
}

export const categories: Category[] = [
  {
    name: "NIKE AIR MAX",
    slug: "nike-air-max",
    label: "Classic Air Cushioning",
    image: "/Nike Air Max 97 1.png",
    span: "md:col-span-2",
  },
  {
    name: "NEW BALANCE",
    slug: "new-balance",
    label: "Retro & Lifestyle Running",
    image: "/New Balance 2002R.png",
    span: "md:col-span-1",
  },
  {
    name: "JORDAN RETRO",
    slug: "jordan-retro",
    label: "Streetwear Heritage",
    image: "/Air Jordan 4 Retro.png",
    span: "md:col-span-1",
  },
  {
    name: "NIKE SHOX TECH",
    slug: "nike-shox",
    label: "Mechanical Responsiveness",
    image: "/Nike Shox TL.png",
    span: "md:col-span-2",
  }
];

export const heroCategories = categories.slice(0, 5);

export const discoveryChips = [
  { id: 'trending', label: '🔥 Trending', context: 'Trending Styles' },
  { id: 'best-sellers', label: '💯 Best Sellers', context: 'Best Sellers' },
  { id: 'just-dropped', label: '🆕 Just Dropped', context: 'New Arrivals' },
  { id: 'nike-air-max', label: '👟 Air Max Line', context: 'Air Max 97, 270 & Tailwind' },
  { id: 'new-balance', label: '👟 New Balance', context: 'NB 9060 & 2002R Series' },
  { id: 'jordan-retro', label: '🏀 Jordan Retro', context: 'Air Jordan 4 Collections' },
  { id: 'nike-shox', label: '⚡ Nike Shox', context: 'Shox TL Pillars & Customs' },
];

export const filterCategories = ['All', 'Nike', 'New Balance', 'Jordan'];

export const searchSuggestions = [
  'Air Jordan 4', 
  'New Balance 9060', 
  'Air Max 97', 
  'Nike Shox TL', 
  'New Balance 2002R', 
  'Air Max 270', 
  'Air Max Tailwind'
];

export const navSearchSuggestions = ['Nike', 'New Balance', 'Jordan', 'Air Max', 'Shox'];

export const navLinksData = [
  { label: "Shop All", href: "/shop", baseTextClass: "text-white", hoverTextClass: "hover:text-[#C6FF00]", underlineClass: "bg-[#C6FF00]", isLive: false },
  { label: "New Drops", href: "/shop?category=new-arrivals", baseTextClass: "text-gray-400", hoverTextClass: "hover:text-white", underlineClass: "bg-white", isLive: false },
  { label: "Trending", href: "/shop?category=trending", baseTextClass: "text-gray-400", hoverTextClass: "hover:text-white", underlineClass: "bg-white", isLive: false },
  { label: "Offers", href: "/shop?category=offers", baseTextClass: "text-gray-400", hoverTextClass: "hover:text-[#FF0000]", underlineClass: "bg-[#FF0000]", isLive: true },
];

// Reflects the strict 3200 to 4000 target range setup in products.ts
export const priceRanges = ['Under 3500', '3500 - 3800', 'Over 3800'];

// Updated to target sneaker size runs mapped across the products array
export const filterSizes = ['37', '38', '39', '40', '41', '42', '43', '44'];