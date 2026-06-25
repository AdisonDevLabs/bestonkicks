// lib/data/brand.ts
import { Truck, MessageCircle, Star, Sparkles, Tag, CheckCircle, ShieldCheck } from 'lucide-react';

export const brand = {
  name: "Beston Kicks",
  shortName: "Beston Kicks",
  logo: "/bestonkicks-logo.jpeg",
  tagline: "We Value Quality 💯",
  description:
    "Premium footwear at affordable prices based in Nakuru. Specializing in top-tier sneakers including Nike Air Max collections, New Balance lifestyle running series, Jordan Retros, and responsive Nike Shox designs.",
  location: "Nakuru, Kenya",
  seo: {
    title: "Beston Kicks | Premium Sneakers & Quality Footwear in Nakuru",
    description: "Shop the freshest sneakers, including Air Jordan, New Balance, and Nike Air Max. Visit us at Royal Palm Mall, Ronald Ngala Street, Nakuru, or enjoy fast delivery across Kenya.",
  },

  hero: {
    badge: "198K Followers on TikTok ⚡",
    headlineTop: "ELEVATE",
    headlineHighlight: "YOUR KICKS",
    backgroundImage: "/New Balance 2002R.png", 
    ctaPrimary: "Order on WhatsApp",
    ctaSecondary: "Shop Collection",
  },

  sections: {
    featured: {
      title: "Featured Kicks",
      subtitle: "Find your perfect pair. Browse through our premium selection of classic retro basketball sneakers, mechanical track runners, and everyday lifestyle designs."
    },
    flashDeals: {
      badge: "Live Offers",
      title: "Flash Deals",
      subtitle: "Cop customer favorites like our lifestyle runners and heritage silhouettes at unbeatable prices before stocks run out.",
      cta: "View All Deals"
    },
    newArrivals: {
      badge: "Just Dropped",
      title: "Latest Styles",
      subtitle: "Fresh pairs added weekly directly from our TikTok catalog — stay ahead of the sneaker trends.",
      cta: "View All Arrivals",
      trendingBadgePrefix: "Trending in" 
    },
    bestSellers: {
      badge: "Customer Favorites",
      title: "BEST SELLERS",
      subtitle: "Highly reviewed and loved by sneaker enthusiasts in Nakuru and across Kenya.",
      cta: "View All Favorites"
    },
    whyUs: {
      badge: "Trust & Reliability",
      titleTop: "WHY SHOP WITH",
      subtitle: "We offer curated top-tier footwear options, accurate sizing guides, and a seamless conversational checkout experience."
    },
    reviews: {
      badge: "Real Feedback from TikTok & WhatsApp",
      titleTop: "WHAT OUR",
      titleBottom: "CUSTOMERS SAY"
    },
    whatsappCta: {
      badge: "We Are Active",
      titleTop: "LOCK IN",
      titleBottom: "YOUR SIZE",
      subtitle: "Chat with us directly on WhatsApp to secure your size and confirm your in-store pickup or swift countrywide courier delivery."
    }
  },

  whatsappNumber: "254793825499",
  whatsappMessage: {
    general:
      "Hello Beston Kicks,\n\nI would like to place an order.\n\nItem Name/Screenshot:\n\nSize:\n\nDelivery/Pickup Location:\n\nPlease confirm availability. Thank you",
  },
  socialLinks: {
    instagram: "https://instagram.com/beston_kicks_", 
    facebook: "https://facebook.com/beston_kicks_",   
    tiktok: "https://www.tiktok.com/@beston_kicks_",
  },
  deliveryInfo: {
    standard: "Countrywide delivery via safe courier services (G4S / Fargo Courier / Wells Fargo)",
    Nakuru: "Convenient store pickup at Royal Palm Mall, Ronald Ngala Street, or rapid rider delivery within Nakuru CBD and environs",
  },
  trustStatements: [
    "198K TikTok Community",
    "1.7M TikTok Likes",
    "We Value Quality 💯",
    "Premium Footwear, Affordable Prices",
  ],
  features: [
    {
      title: "Premium Sneaker Selection",
      description: "Carefully selected retro classics and modern lifestyle silhouettes prioritizing high-grade materials, structural styling, and elite daily comfort."
    },
    {
      title: "In-Store & Online Flexibility",
      description: "Visit our physical shop at Royal Palm Mall along Ronald Ngala Street, or order online for swift shipping straight to your location."
    },
    {
      title: "Nakuru Footwear Core",
      description: "Skip complex, automated e-commerce checkouts—deal directly with a highly reliable, personal, and responsive local sneaker provider."
    },
    {
      title: "Instant WhatsApp Reservation",
      description: "Zero complicated navigation—just share a quick screenshot of the drip you spotted on your TikTok feed to instantly reserve your size."
    }
  ],
  whatsappTrustSignals: [
    "Replies within minutes",
    "Secure payment on confirmation",
    "Fast parcel delivery across Kenya",
    "Verified Beston Kicks Hub"
  ],
  whatsappMockChat: [
    {
      sender: "user",
      text: `Hello Beston Kicks

I'd like to order:

• Air Jordan 4 Retro
Size: 42
Colour: Grey

Delivery: Nakuru CBD

Subtotal: KSh 3,800

Please confirm availability. Thank you`,
      time: "02:14 PM"
    },
    {
      sender: "brand",
      text: `Hello! Yes, the Air Jordan 4 Retro in Size 42 is fully in stock. 

We can dispatch a swift delivery rider to the CBD immediately, or you can drop by our shop at Royal Palm Mall, 2nd floor, BF82 to pick them up! 🔥`,
      time: "02:16 PM"
    }
  ],
  salesCallout: "Elevate Your Footwear Today 🔥",
  
  featuredImages: [
    "/1000691673.png",
    "/1000691674.png",
    "/1000691675.png",
    "/1000691676.png",
    "/1000691677.png",
    "/1000691667.png",
    "/1000691669.png",
    "/1000691670.png",
    "/1000691671.png",
    "/1000691672.png"
  ]
};

export const announcementMessages = [
  { text: "We Value Quality 💯 Premium Sneakers", icon: Star },
  { text: "Order Instantly Via WhatsApp (+254793825499)", icon: MessageCircle },
  { text: "198K Followers on TikTok", icon: Sparkles },
  { text: "Fresh Drops Arriving Weekly", icon: Tag },
  { text: "Visit Store: Royal Palm Mall, Ronald Ngala Street", icon: Truck },
];

export const cartTrustFeatures = [
  { text: "Countrywide Shipping / Nakuru Rider Dispatch", icon: Truck },
  { text: "Premium Footwear Curation Grid", icon: CheckCircle },
  { text: "Secure Conversational Direct Support", icon: ShieldCheck },
  { text: "WhatsApp Live Inventory Integration", icon: MessageCircle },
];

export const footerQuickShopLinks = [
  { label: "Nike Air Max", href: "/shop?category=nike-air-max" },
  { label: "New Balance Line", href: "/shop?category=new-balance" },
  { label: "Jordan Retro", href: "/shop?category=jordan-retro" },
  { label: "Nike Shox Tech", href: "/shop?category=nike-shox" }
];

export const footerSupportLinks = [
  { label: "How to Order", href: "/how-to-order" },
  { label: "Delivery Info", href: "/delivery" },
  { label: "Size Guide", href: "/size-guide" },
  { label: "Returns & Exchanges", href: "/returns" },
  { label: "FAQ", href: "/faq" },
];