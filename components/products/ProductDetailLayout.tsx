"use client";

import { useState } from "react";
import type { Product } from "@/types/product";
import ProductGallery from "@/components/products/ProductGallery";
import ProductInfo from "@/components/products/ProductInfo";

export default function ProductDetailLayout({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(product.image.src);
  return (
    <div className="grid gap-8 px-5 pb-16 sm:px-8 lg:grid-cols-[60%_40%] lg:gap-12 lg:px-12 lg:pb-24">
      <ProductGallery product={product} onSelect={(image) => setSelectedImage(image.src)} />
      <div className="min-w-0 px-0 sm:px-4 lg:px-8">
        <ProductInfo product={product} selectedImage={selectedImage} />
      </div>
    </div>
  );
}
