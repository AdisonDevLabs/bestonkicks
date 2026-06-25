// lib/data/testimonials.ts

export interface Testimonial {
  id: string | number;
  name: string;
  location?: string;
  rating: number;
  text: string;
  product?: string;
  profile: string;
  date?: string;
  purchased?: boolean;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Kevin M. – Section 58",
    location: "Section 58",
    rating: 5,
    text: "These Air Jordan 4 Retros are absolute fire! The nubuck quality is top-tier and the classic silhouette looks incredible in hand. The sizing is exact and I get nonstop compliments whenever I wear them around town. Definitely copping another colorway soon.",
    product: "Air Jordan 4 Retro",
    profile: "https://picsum.photos/seed/kevin/150/150",
  },
  {
    id: 2,
    name: "Brian K. – Naka",
    location: "Naka",
    rating: 5,
    text: "The New Balance 9060 sneakers are incredibly comfortable for daily wear. The chunky retro design looks amazing in person and the dual-density midsole cushioning provides perfect support. Delivery was fast and seamless.",
    product: "New Balance 9060",
    profile: "https://picsum.photos/seed/brian/150/150",
  },
  {
    id: 3,
    name: "Victor W. – Rongai",
    location: "Rongai",
    rating: 5,
    text: "The Nike Air Max 97 sneakers are amazing! The full-length visible air unit provides solid cushioning and they are extremely comfortable for long walks. Everyone at the base keeps asking where I got this drip. Absolute value for money.",
    product: "Nike Air Max 97",
    profile: "https://picsum.photos/seed/victor/150/150",
  },
];

export const productReviews: Testimonial[] = [
  {
    id: 1,
    name: "Stacy N.",
    location: "Kiamunyi",
    rating: 5,
    date: "3 days ago",
    text: "The Nike Shox TL looks exactly like the videos on social media. The structural pillar columns look super premium and the mesh upper fits flawlessly. Slid out on the weekend looking way too clean 💯.",
    purchased: true,
    profile: "https://picsum.photos/seed/stacy/150/150",
  },
  {
    id: 2,
    name: "Dennis O.",
    location: "Milimani",
    rating: 5,
    date: "1 week ago",
    text: "These New Balance 2002R sneakers are brilliant. The premium mesh construction and metallic silver overlays are spot on. The sizing guide helped me get the perfect fit without any hassle.",
    purchased: true,
    profile: "https://picsum.photos/seed/dennis/150/150",
  },
];

export const reviewAvatars = [
  "https://picsum.photos/seed/user1/100/100",
  "https://picsum.photos/seed/user2/100/100",
  "https://picsum.photos/seed/user3/100/100"
];

export const reviewStats = {
  averageRating: "4.9/5 Average Rating",
  totalCustomers: "1,500+ Happy Customers"
};