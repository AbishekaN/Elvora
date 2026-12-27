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
  name: string;
  price: number;
  category: ProductCategory;
  image: ProductImage;
  hoverImage: ProductImage;
  sizes: string[];
  colors: ProductColor[];
  description: string;
  stock: number;
}

export interface CartLine {
  productId: string;
  size: string;
  color: string;
  quantity: number;
}

export type StorePanel = "cart" | "search" | "wishlist" | null;
