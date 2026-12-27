"use client";

import { motion } from "motion/react";
import { useMemo } from "react";
import ProductCard from "@/components/products/ProductCard";
import { useShop } from "@/components/layout/ShopProvider";
import { products } from "@/data/products";
import type { ProductCategoryFilter } from "@/types/product";

const filters: ProductCategoryFilter[] = ["All", "Women", "Men"];

export default function NewArrivals() {
  const { categoryFilter, searchQuery, setCategoryFilter, setSearchQuery } =
    useShop();

  const visibleProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        categoryFilter === "All" || product.category === categoryFilter;
      const matchesSearch =
        !normalizedQuery ||
        `${product.name} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    });
  }, [categoryFilter, searchQuery]);

  return (
    <section
      id="new-arrivals"
      className="scroll-mt-24 bg-brand-ivory px-4 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1680px]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-brand-black/55">
              Just landed
            </p>
            <h2 className="mt-3 font-heading text-4xl leading-none sm:text-5xl">
              New Arrivals
            </h2>
            {searchQuery ? (
              <p className="mt-3 font-sans text-xs text-brand-black/55">
                Showing results for “{searchQuery}”
              </p>
            ) : null}
          </div>
          <div
            aria-label="Filter new arrivals by collection"
            className="flex flex-wrap items-center gap-5 border-b border-brand-black/15"
          >
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                aria-pressed={categoryFilter === filter}
                className={`min-h-10 border-b pb-2 font-sans text-[9px] uppercase tracking-[0.16em] transition-colors ${
                  categoryFilter === filter
                    ? "border-brand-black text-brand-black"
                    : "border-transparent text-brand-black/55 hover:text-brand-black"
                }`}
                onClick={() => {
                  setCategoryFilter(filter);
                  setSearchQuery("");
                }}
              >
                {filter === "All" ? "All pieces" : filter}
              </button>
            ))}
          </div>
        </div>

        {visibleProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:mt-10 sm:gap-x-5 sm:gap-y-12 md:grid-cols-3 lg:mt-12 lg:grid-cols-4 lg:gap-x-6">
            {visibleProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <motion.div
            className="mt-12 border-y border-brand-black/10 py-14 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="font-heading text-3xl">No pieces found</p>
            <p className="mt-2 font-sans text-sm text-brand-black/60">
              Try a different search or explore the full edit.
            </p>
            <button
              type="button"
              className="mt-5 border-b border-brand-black pb-1 font-sans text-[9px] uppercase tracking-[0.16em]"
              onClick={() => {
                setCategoryFilter("All");
                setSearchQuery("");
              }}
            >
              Clear filters
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
