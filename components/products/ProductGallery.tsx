"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import AccessibleDialog from "@/components/ui/AccessibleDialog";
import type { Product, ProductImage } from "@/types/product";

interface ProductGalleryProps {
  product: Product;
  onSelect?: (image: ProductImage) => void;
}

export default function ProductGallery({ product, onSelect }: ProductGalleryProps) {
  const images: ProductImage[] = product.gallery?.length
    ? product.gallery
    : [product.image, product.hoverImage];
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const touchStart = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  function move(direction: number) {
    setActiveIndex((current) => {
      const next = (current + direction + images.length) % images.length;
      onSelect?.(images[next]);
      return next;
    });
  }

  function select(index: number) {
    setActiveIndex(index);
    onSelect?.(images[index]);
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  }

  return (
    <div
      className="grid gap-3 lg:grid-cols-[84px_minmax(0,1fr)]"
      onKeyDown={onKeyDown}
    >
      <div className="order-2 hidden gap-3 lg:order-1 lg:flex lg:flex-col">
        {images.map((image, index) => (
          <button
            key={`${image.src}-${index}`}
            type="button"
            aria-label={`Show image ${index + 1}: ${image.alt}`}
            aria-pressed={activeIndex === index}
            className={`relative aspect-[3/4] overflow-hidden bg-brand-beige border ${activeIndex === index ? "border-brand-black" : "border-transparent"}`}
            onClick={() => select(index)}
          >
            <Image src={image.src} alt="" fill sizes="84px" className="object-cover" />
          </button>
        ))}
      </div>

      <div
        className="relative order-1 overflow-hidden bg-brand-beige lg:order-2"
        onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
        onTouchEnd={(event) => {
          if (touchStart.current === null) return;
          const end = event.changedTouches[0]?.clientX ?? touchStart.current;
          const distance = touchStart.current - end;
          if (Math.abs(distance) > 45) move(distance > 0 ? 1 : -1);
          touchStart.current = null;
        }}
      >
        <div className="relative aspect-[3/4] w-full">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={images[activeIndex].src}
              className="absolute inset-0"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Image
                src={images[activeIndex].src}
                alt={images[activeIndex].alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>
        <button type="button" aria-label="Previous image" className="absolute left-3 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center bg-brand-ivory/90 lg:hidden" onClick={() => move(-1)}>
          <ChevronLeft aria-hidden="true" size={18} />
        </button>
        <button type="button" aria-label="Next image" className="absolute right-3 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center bg-brand-ivory/90 lg:hidden" onClick={() => move(1)}>
          <ChevronRight aria-hidden="true" size={18} />
        </button>
        <button type="button" aria-label="Open full-screen image" className="absolute bottom-3 right-3 inline-flex size-11 items-center justify-center bg-brand-ivory/95" onClick={() => setZoomOpen(true)}>
          <Maximize2 aria-hidden="true" size={18} strokeWidth={1.4} />
        </button>
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5 lg:hidden">
          {images.map((image, index) => (
            <button key={image.src} type="button" aria-label={`Show image ${index + 1}`} aria-current={activeIndex === index} className={`h-1.5 rounded-full ${activeIndex === index ? "w-5 bg-brand-black" : "w-1.5 bg-brand-black/35"}`} onClick={() => select(index)} />
          ))}
        </div>
      </div>

      <AccessibleDialog open={zoomOpen} label={`${product.name} full-screen image`} onClose={() => setZoomOpen(false)} className="fixed inset-0 z-[70] m-0 h-dvh max-h-none w-full max-w-none border-0 bg-brand-black p-0 backdrop:bg-black/90" contentClassName="relative h-dvh">
        <button type="button" aria-label="Close full-screen image" className="absolute right-4 top-4 z-10 inline-flex size-11 items-center justify-center bg-brand-ivory" onClick={() => setZoomOpen(false)}>
          <X aria-hidden="true" size={20} />
        </button>
        <button type="button" aria-label="Previous image" className="absolute left-4 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center bg-brand-ivory" onClick={() => move(-1)}><ChevronLeft aria-hidden="true" /></button>
        <div className="relative h-full w-full">
          <Image src={images[activeIndex].src} alt={images[activeIndex].alt} fill sizes="100vw" className="object-contain" />
        </div>
        <button type="button" aria-label="Next image" className="absolute right-4 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center bg-brand-ivory" onClick={() => move(1)}><ChevronRight aria-hidden="true" /></button>
      </AccessibleDialog>
    </div>
  );
}
