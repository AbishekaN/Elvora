import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "wool-coat",
    slug: "sculpted-wool-coat",
    name: "The Sculpted Wool Coat",
    price: 1890,
    category: "Women",
    image: {
      src: "/images/product-wool-coat.jpg",
      alt: "Woman wearing a softly structured winter coat",
    },
    hoverImage: {
      src: "/images/product-wool-coat-hover.jpg",
      alt: "A closer editorial view of the wool coat",
    },
    sizes: ["XS", "S", "M", "L"],
    unavailableSizes: ["XS"],
    colors: [
      { name: "Oat", hex: "#c7b9a6" },
      { name: "Midnight", hex: "#242424" },
    ],
    description:
      "A considered cold-weather layer with a softly defined shoulder and clean, enveloping lines.",
    stock: 6,
    reference: "EL-WC-001",
    isNewArrival: true,
    details: ["Relaxed tailored silhouette", "Concealed front fastening", "Front welt pockets"],
    materials: ["Outer: 80% recycled wool, 20% recycled nylon", "Lining: 100% viscose"],
  },
  {
    id: "merino-knit",
    slug: "everyday-merino-knit",
    name: "The Everyday Merino Knit",
    price: 890,
    category: "Women",
    image: {
      src: "/images/product-merino-knit.jpg",
      alt: "Woman in a refined neutral knitwear look",
    },
    hoverImage: {
      src: "/images/product-merino-knit-hover.jpg",
      alt: "Close editorial portrait in a soft winter knit",
    },
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Ivory", hex: "#e7dfd3" },
      { name: "Espresso", hex: "#544137" },
    ],
    description:
      "A fine-gauge merino layer designed for easy dressing and thoughtful layering.",
    stock: 12,
    reference: "EL-MK-002",
    isNewArrival: true,
    details: ["Fine rib trim", "Relaxed fit", "Long sleeves"],
    materials: ["100% traceable merino wool", "Hand wash or specialist clean"],
  },
  {
    id: "wide-leg-trouser",
    slug: "tailored-wide-leg-trouser",
    name: "The Tailored Wide-Leg Trouser",
    price: 1190,
    category: "Women",
    image: {
      src: "/images/product-trousers.jpg",
      alt: "Tailored, softly patterned trousers styled for an editorial",
    },
    hoverImage: {
      src: "/images/product-trousers-hover.jpg",
      alt: "A second editorial view of tailored trousers",
    },
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Charcoal", hex: "#4b4b49" },
      { name: "Sand", hex: "#c9b9a5" },
    ],
    description:
      "A fluid, high-rise trouser with a long line and just enough structure for everyday wear.",
    stock: 8,
    reference: "EL-WT-003",
    isNewArrival: true,
  },
  {
    id: "leather-tote",
    slug: "everyday-leather-tote",
    name: "The Everyday Leather Tote",
    price: 1490,
    category: "Women",
    image: {
      src: "/images/product-leather-tote.jpg",
      alt: "An understated leather accessory styled in a city setting",
    },
    hoverImage: {
      src: "/images/product-leather-tote-hover.jpg",
      alt: "A close editorial view of a minimal everyday accessory",
    },
    sizes: ["One size"],
    colors: [
      { name: "Black", hex: "#222222" },
      { name: "Cognac", hex: "#936648" },
    ],
    description:
      "A clean-lined carryall with room for the pieces that make up your everyday.",
    stock: 5,
    reference: "EL-LT-004",
    isNewArrival: true,
  },
  {
    id: "wool-blazer",
    slug: "modern-wool-blazer",
    name: "The Modern Wool Blazer",
    price: 2190,
    category: "Men",
    image: {
      src: "/images/product-wool-blazer.jpg",
      alt: "Man in a dark, structured jacket and relaxed tailored trousers",
    },
    hoverImage: {
      src: "/images/product-wool-blazer-hover.jpg",
      alt: "A second editorial view of a dark modern blazer",
    },
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Forest", hex: "#353c2d" },
      { name: "Black", hex: "#222222" },
    ],
    description:
      "A softly tailored wool layer that brings quiet structure to workdays and weekends.",
    stock: 4,
    reference: "EL-WB-005",
    isNewArrival: false,
  },
  {
    id: "cotton-shirt",
    slug: "relaxed-cotton-shirt",
    name: "The Relaxed Cotton Shirt",
    price: 790,
    category: "Men",
    image: {
      src: "/images/product-cotton-shirt.jpg",
      alt: "Man wearing a clean, relaxed cotton shirt",
    },
    hoverImage: {
      src: "/images/product-cotton-shirt-hover.jpg",
      alt: "A second editorial portrait in a relaxed shirt",
    },
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Ink", hex: "#26364b" },
      { name: "White", hex: "#f5f3ef" },
    ],
    description:
      "An easy cotton staple with a considered collar and a naturally relaxed fit.",
    stock: 15,
    reference: "EL-CS-006",
    isNewArrival: true,
  },
  {
    id: "relaxed-trouser",
    slug: "city-wool-trouser",
    name: "The City Wool Trouser",
    price: 1290,
    category: "Men",
    image: {
      src: "/images/product-relaxed-trousers.jpg",
      alt: "Man in a clean-lined navy shirt and relaxed trousers",
    },
    hoverImage: {
      src: "/images/product-relaxed-trousers-hover.jpg",
      alt: "A second editorial view of relaxed tailored trousers",
    },
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Stone", hex: "#a99d8b" },
      { name: "Navy", hex: "#303b4b" },
    ],
    description:
      "A versatile wool trouser with a relaxed leg and a precise, comfortable waist.",
    stock: 9,
    reference: "EL-RT-007",
    isNewArrival: false,
  },
  {
    id: "leather-belt",
    slug: "essential-leather-belt",
    name: "The Essential Leather Belt",
    price: 590,
    category: "Men",
    image: {
      src: "/images/product-leather-belt.jpg",
      alt: "A minimal dark leather accessory styled with modern tailoring",
    },
    hoverImage: {
      src: "/images/product-leather-belt-hover.jpg",
      alt: "An alternate editorial view of a leather accessory",
    },
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Black", hex: "#222222" },
      { name: "Brown", hex: "#78543e" },
    ],
    description:
      "A quietly finished leather essential with a simple buckle and enduring proportions.",
    stock: 18,
    reference: "EL-LB-008",
    isNewArrival: false,
  },
];
