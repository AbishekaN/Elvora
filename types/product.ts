export type ProductCategory = "Women" | "Men";

export type ProductCategoryFilter = ProductCategory | "All";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: ProductCategory;
  image: ProductImage;
  hoverImage: ProductImage;
  gallery?: ProductImage[];
  sizes: string[];
  unavailableSizes?: string[];
  colors: ProductColor[];
  description: string;
  stock: number;
  reference: string;
  details?: string[];
  materials?: string[];
  isNewArrival?: boolean;
}

export interface CartLine {
  productId: string;
  size: string;
  color: string;
  quantity: number;
  imageSrc?: string;
}

export type StorePanel = "cart" | "search" | "wishlist" | null;
