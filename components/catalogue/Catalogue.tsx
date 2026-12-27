"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import { products } from "@/data/products";
import type { Product, ProductCategory } from "@/types/product";

interface CatalogueProps {
  title: string;
  eyebrow: string;
  category?: ProductCategory;
  newArrivals?: boolean;
  collection?: string;
}

export default function Catalogue({ title, eyebrow, category, newArrivals, collection }: CatalogueProps) {
  const router = useRouter();
  const params = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const size = params.get("size") ?? "";
  const color = params.get("color") ?? "";
  const sort = params.get("sort") ?? "featured";

  const visible = useMemo(() => {
    let result: Product[] = products.filter((product) => {
      if (category && product.category !== category) return false;
      if (newArrivals && !product.isNewArrival) return false;
      if (size && !product.sizes.includes(size)) return false;
      if (color && !product.colors.some((option) => option.name === color)) return false;
      return true;
    });
    if (sort === "price-asc") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [category, newArrivals, size, color, sort]);

  function setParam(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    router.replace(`${window.location.pathname}?${next.toString()}`, { scroll: false });
  }

  const sizes = [...new Set(products.flatMap((product) => product.sizes))];
  const colors = [...new Set(products.flatMap((product) => product.colors.map((option) => option.name)))];

  const filters = (
    <div className="space-y-7">
      <fieldset>
        <legend className="font-sans text-[9px] uppercase tracking-[0.16em]">Size</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {sizes.map((option) => (
            <button key={option} type="button" aria-pressed={size === option} className={`min-h-10 px-3 border font-sans text-xs ${size === option ? "border-brand-black bg-brand-black text-brand-white" : "border-brand-black/20"}`} onClick={() => setParam("size", size === option ? "" : option)}>{option}</button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="font-sans text-[9px] uppercase tracking-[0.16em]">Colour</legend>
        <select value={color} onChange={(event) => setParam("color", event.target.value)} className="mt-3 min-h-11 w-full border border-brand-black/20 bg-transparent px-3 font-sans text-xs">
          <option value="">All colours</option>
          {colors.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      </fieldset>
      <button type="button" className="border-b border-brand-black pb-1 font-sans text-[9px] uppercase tracking-[0.14em]" onClick={() => router.replace(window.location.pathname, { scroll: false })}>Clear filters</button>
    </div>
  );

  return (
    <main className="pt-[var(--header-height)]">
      <header className="px-5 pb-10 pt-12 sm:px-8 lg:px-12 lg:pt-16">
        <nav aria-label="Breadcrumb" className="mx-auto max-w-[1680px] font-sans text-[9px] uppercase tracking-[0.14em] text-brand-black/55">
          <Link href="/">Home</Link><span className="mx-2">/</span><span className="text-brand-black">{title}</span>
        </nav>
        <div className="mx-auto mt-8 max-w-[1680px]">
          <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-brand-black/55">{eyebrow}</p>
          <h1 className="mt-3 font-heading text-5xl sm:text-7xl">{title}</h1>
          {collection ? <p className="mt-5 max-w-xl font-sans text-sm leading-6 text-brand-black/65">{collection}</p> : null}
        </div>
      </header>
      <div className="border-y border-brand-black/10 px-5 py-3 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1680px] items-center justify-between gap-4">
          <button type="button" className="inline-flex min-h-11 items-center gap-2 font-sans text-[9px] uppercase tracking-[0.14em] lg:hidden" onClick={() => setFiltersOpen(true)}><SlidersHorizontal aria-hidden="true" size={16} /> Filters</button>
          <p className="font-sans text-[10px] text-brand-black/60">{visible.length} products</p>
          <select aria-label="Sort products" value={sort} onChange={(event) => setParam("sort", event.target.value)} className="min-h-11 bg-transparent font-sans text-[10px] uppercase tracking-[0.1em]">
            <option value="featured">Featured</option>
            <option value="price-asc">Price low to high</option>
            <option value="price-desc">Price high to low</option>
          </select>
        </div>
      </div>
      <div className="grid gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:px-12 lg:py-14">
        <aside className="hidden lg:block">{filters}</aside>
        {visible.length ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:grid-cols-3 lg:gap-x-5">
            {visible.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
          </div>
        ) : (
          <div className="border-y border-brand-black/10 py-16 text-center">
            <p className="font-heading text-3xl">No pieces found</p>
            <button type="button" className="mt-5 border-b border-brand-black pb-1 font-sans text-[9px] uppercase tracking-[0.14em]" onClick={() => router.replace(window.location.pathname)}>Clear filters</button>
          </div>
        )}
      </div>
      {filtersOpen ? (
        <div className="fixed inset-0 z-[60] bg-brand-ivory p-5 lg:hidden">
          <div className="flex items-center justify-between"><h2 className="font-heading text-4xl">Filters</h2><button type="button" aria-label="Close filters" className="inline-flex size-11 items-center justify-center" onClick={() => setFiltersOpen(false)}><X aria-hidden="true" /></button></div>
          <div className="mt-8">{filters}</div>
          <button type="button" className="mt-10 min-h-12 w-full bg-brand-black font-sans text-[10px] uppercase tracking-[0.16em] text-brand-white" onClick={() => setFiltersOpen(false)}>Show {visible.length} products</button>
        </div>
      ) : null}
    </main>
  );
}
