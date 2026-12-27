"use client";

import Image from "next/image";
import { Check, X } from "lucide-react";
import { useState } from "react";
import AccessibleDialog from "@/components/ui/AccessibleDialog";
import type { Product } from "@/types/product";

interface QuickViewProps {
  open: boolean;
  product: Product;
  onAdd: (size: string, color: string) => void;
  onClose: () => void;
}

export default function QuickView({
  open,
  product,
  onAdd,
  onClose,
}: QuickViewProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);

  return (
    <AccessibleDialog
      open={open}
      label={`Quick view: ${product.name}`}
      onClose={onClose}
      className="fixed inset-0 z-50 m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-4xl overflow-y-auto border-0 bg-brand-ivory p-0 text-brand-black shadow-none backdrop:bg-black/50 sm:max-h-[calc(100dvh-3rem)] sm:w-[calc(100%-3rem)]"
      contentClassName="relative grid min-h-full bg-brand-ivory md:grid-cols-2"
    >
      <button
        type="button"
        aria-label="Close quick view"
        className="absolute right-3 top-3 z-10 inline-flex size-11 items-center justify-center bg-brand-ivory/90 text-brand-black"
        onClick={onClose}
      >
        <X aria-hidden="true" size={20} strokeWidth={1.4} />
      </button>
      <div className="relative aspect-[4/5] bg-brand-beige md:aspect-auto md:min-h-[36rem]">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col justify-center px-6 py-8 sm:px-10 md:px-12">
        <p className="font-sans text-[10px] uppercase tracking-[0.18em] text-brand-black/55">
          {product.category} · New arrival
        </p>
        <h2 className="mt-3 font-heading text-4xl leading-tight sm:text-5xl">
          {product.name}
        </h2>
        <p className="mt-3 font-sans text-sm">{product.price.toLocaleString("sv-SE")} SEK</p>
        <p className="mt-5 font-sans text-sm leading-6 text-brand-black/65">
          {product.description}
        </p>

        <fieldset className="mt-7">
          <legend className="font-sans text-[10px] uppercase tracking-[0.16em]">
            Colour: {selectedColor}
          </legend>
          <div className="mt-3 flex gap-3">
            {product.colors.map((color) => (
              <button
                key={color.name}
                type="button"
                aria-label={`Select ${color.name}`}
                aria-pressed={selectedColor === color.name}
                className="inline-flex size-8 items-center justify-center rounded-full border border-brand-black/20 p-0.5"
                onClick={() => setSelectedColor(color.name)}
              >
                <span
                  className="inline-flex size-full items-center justify-center rounded-full"
                  style={{ backgroundColor: color.hex }}
                >
                  {selectedColor === color.name ? (
                    <Check
                      aria-hidden="true"
                      className={
                        color.hex.toLowerCase() === "#f5f3ef" ||
                        color.hex.toLowerCase() === "#e7dfd3"
                          ? "text-brand-black"
                          : "text-white"
                      }
                      size={14}
                    />
                  ) : null}
                </span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-7">
          <legend className="font-sans text-[10px] uppercase tracking-[0.16em]">
            Select size
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                aria-pressed={selectedSize === size}
                className={`min-w-11 border px-3 py-2 font-sans text-xs transition-colors ${
                  selectedSize === size
                    ? "border-brand-black bg-brand-black text-brand-white"
                    : "border-brand-black/20 hover:border-brand-black"
                }`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </fieldset>

        <p className="mt-5 font-sans text-xs text-brand-black/60">
          {product.stock <= 4
            ? `Only ${product.stock} left in this edit`
            : "Available for delivery"}
        </p>
        <button
          type="button"
          className="mt-5 min-h-12 w-full bg-brand-black px-5 font-sans text-[10px] uppercase tracking-[0.17em] text-brand-white transition-colors hover:bg-brand-black/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-black"
          onClick={() => onAdd(selectedSize, selectedColor)}
        >
          Add to bag
        </button>
      </div>
    </AccessibleDialog>
  );
}
