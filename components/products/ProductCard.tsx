"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { useShop } from "@/components/layout/ShopProvider";
import type { Product } from "@/types/product";
import QuickView from "@/components/products/QuickView";

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const wishlist = useWishlist();
  const { addToCart } = useCart();
  const { setActivePanel } = useShop();
  const prefersReducedMotion = useReducedMotion();
  const isWishlisted = wishlist.has(product.id);

  function addSelectedVariant(size: string, color: string) {
    addToCart(product.id, size, color);
    setQuickViewOpen(false);
    setActivePanel("cart");
  }

  return (
    <motion.article
      className="group min-w-0"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.2) }}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-brand-beige">
        <Link
          href={`/products/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="absolute inset-0 z-0"
        >
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 24vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] group-focus-within:scale-[1.035]"
        />
        <Image
          src={product.hoverImage.src}
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 24vw"
          className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100"
        />
        </Link>
        <button
          type="button"
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={isWishlisted}
          className="absolute right-2 top-2 z-10 inline-flex size-10 items-center justify-center bg-brand-ivory/90 text-brand-black transition-colors hover:bg-brand-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-black sm:right-3 sm:top-3"
          onClick={() => wishlist.toggle(product.id)}
        >
          <Heart
            aria-hidden="true"
            className={`transition-colors ${
              isWishlisted ? "fill-brand-champagne text-brand-champagne" : ""
            }`}
            size={18}
            strokeWidth={1.4}
          />
        </button>
        {product.stock <= 4 ? (
          <span className="absolute left-2 top-2 z-10 bg-brand-ivory/90 px-2 py-1 font-sans text-[9px] uppercase tracking-[0.1em] sm:left-3 sm:top-3">
            Few left
          </span>
        ) : null}
        <button
          type="button"
          className="absolute inset-x-0 bottom-0 z-10 flex min-h-11 translate-y-full items-center justify-center gap-2 bg-brand-ivory/95 font-sans text-[10px] uppercase tracking-[0.16em] text-brand-black transition-transform duration-300 group-hover:translate-y-0 group-focus-within:translate-y-0 max-sm:translate-y-0"
          onClick={() => setQuickViewOpen(true)}
        >
          <Plus aria-hidden="true" size={14} strokeWidth={1.4} />
          Quick view
        </button>
      </div>
      <div className="flex items-start justify-between gap-3 pt-3">
        <div className="min-w-0">
          <p className="font-sans text-[9px] uppercase tracking-[0.13em] text-brand-black/55">
            {product.category}
          </p>
          <Link href={`/products/${product.slug}`} className="mt-1 block font-sans text-xs leading-5 hover:underline sm:text-sm">
            <h3>{product.name}</h3>
          </Link>
          <div className="mt-2 flex items-center gap-1.5" aria-label="Available colours">
            {product.colors.map((color) => (
              <span
                key={color.name}
                title={color.name}
                aria-label={color.name}
                className="size-3 rounded-full border border-brand-black/15"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>
        <p className="shrink-0 pt-4 font-sans text-xs tabular-nums">
          {product.price.toLocaleString("sv-SE")} SEK
        </p>
      </div>
      <QuickView
        open={quickViewOpen}
        product={product}
        onAdd={addSelectedVariant}
        onClose={() => setQuickViewOpen(false)}
      />
    </motion.article>
  );
}
