"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/format-price";
import ProductOptions from "@/components/products/ProductOptions";
import ProductAccordion from "@/components/products/ProductAccordion";

export default function ProductInfo({ product, selectedImage }: { product: Product; selectedImage?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="pb-24 lg:sticky lg:top-24 lg:self-start lg:pb-10">
      <p className="font-sans text-[9px] uppercase tracking-[0.18em] text-brand-black/55">{product.category}</p>
      <h1 className="mt-3 font-heading text-4xl leading-[0.95] sm:text-5xl">{product.name}</h1>
      <p className="mt-5 font-sans text-sm tabular-nums">{formatPrice(product.price)}</p>
      <p className="mt-6 font-sans text-sm leading-6 text-brand-black/70">{product.description}</p>
      <p className={`mt-5 font-sans text-[10px] uppercase tracking-[0.14em] ${product.stock <= 4 ? "text-red-700" : "text-brand-black/60"}`}>{product.stock <= 4 ? `Only ${product.stock} left` : `${product.stock} in stock`}</p>
      <div className="mt-8">
        <ProductOptions product={product} selectedImage={selectedImage} />
      </div>
      <p className="mt-5 font-sans text-[9px] uppercase tracking-[0.13em] text-brand-black/45">Reference {product.reference}</p>
      <ProductAccordion product={product} />
    </motion.div>
  );
}
