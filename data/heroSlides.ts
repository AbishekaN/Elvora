import type { ProductCategoryFilter } from "@/types/product";

export interface HeroSlide {
  image: string;
  imageAlt: string;
  eyebrow: string;
  heading: string;
  subtitle: string;
  buttonLabel: string;
  category: ProductCategoryFilter;
}

export const heroSlides: HeroSlide[] = [
  {
    image: "/images/hero-winter.jpg",
    imageAlt: "Model in a softly textured winter coat in warm editorial light",
    eyebrow: "The season, considered",
    heading: "The Winter Edit",
    subtitle: "Timeless silhouettes. Modern essentials.",
    buttonLabel: "Explore Collection",
    category: "All",
  },
  {
    image: "/images/hero-elegance.jpg",
    imageAlt: "Model in a long, tailored coat against a quiet city backdrop",
    eyebrow: "Made to move with you",
    heading: "Effortless Elegance",
    subtitle: "Designed for the way you live.",
    buttonLabel: "Shop Women",
    category: "Women",
  },
  {
    image: "/images/hero-essentials.jpg",
    imageAlt: "Model wearing a refined dark jacket and tailored neutral trousers",
    eyebrow: "A modern uniform",
    heading: "Modern Essentials",
    subtitle: "A refined approach to everyday style.",
    buttonLabel: "Shop Men",
    category: "Men",
  },
];
