"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import AccessibleDialog from "@/components/ui/AccessibleDialog";
import { products } from "@/data/products";
import { useShop } from "@/components/layout/ShopProvider";
import { formatPrice } from "@/lib/format-price";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const router = useRouter();
  const {
    searchQuery,
    setCategoryFilter,
    setSearchQuery,
  } = useShop();

  const results = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return products.slice(0, 4);

    return products
      .filter((product) =>
        `${product.name} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(query),
      )
      .slice(0, 5);
  }, [searchQuery]);

  function chooseResult(product: (typeof products)[number]) {
    setCategoryFilter(product.category);
    setSearchQuery("");
    onClose();
    router.push(`/products/${product.slug}`);
  }

  return (
    <AccessibleDialog
      open={open}
      label="Search the ELVORA collection"
      onClose={onClose}
      className="fixed inset-0 z-50 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto border-0 bg-transparent p-0 backdrop:bg-black/55"
      contentClassName="min-h-dvh bg-brand-ivory px-5 pb-12 pt-6 text-brand-black sm:px-10 sm:pt-10 lg:px-16"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            aria-label="ELVORA home"
            className="font-heading text-2xl uppercase tracking-[0.2em]"
            onClick={onClose}
          >
            ELVORA
          </Link>
          <button
            type="button"
            aria-label="Close search"
            className="inline-flex size-11 items-center justify-center"
            onClick={onClose}
          >
            <X aria-hidden="true" size={20} strokeWidth={1.4} />
          </button>
        </div>

        <label
          htmlFor="site-search"
          className="mt-12 block font-heading text-4xl sm:mt-16 sm:text-5xl"
        >
          What are you looking for?
        </label>
        <div className="mt-5 flex items-center gap-3 border-b border-brand-black/40 pb-3">
          <Search
            aria-hidden="true"
            className="shrink-0 text-brand-black/50"
            size={19}
            strokeWidth={1.4}
          />
          <input
            id="site-search"
            type="search"
            autoFocus
            value={searchQuery}
            placeholder="Search the collection"
            className="min-h-11 min-w-0 flex-1 bg-transparent font-sans text-base outline-none placeholder:text-brand-black/35 sm:text-lg"
            onChange={(event) => setSearchQuery(event.currentTarget.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && results[0]) {
                chooseResult(results[0]);
              }
            }}
          />
          {searchQuery ? (
            <button
              type="button"
              className="font-sans text-[9px] uppercase tracking-[0.15em] text-brand-black/55"
              onClick={() => setSearchQuery("")}
            >
              Clear
            </button>
          ) : null}
        </div>

        <div className="mt-8">
          <div className="flex items-center justify-between">
            <p className="font-sans text-[9px] uppercase tracking-[0.18em] text-brand-black/55">
              {searchQuery ? "Search results" : "A few pieces to begin"}
            </p>
            <Link
              href="#new-arrivals"
              className="inline-flex min-h-10 items-center gap-2 font-sans text-[9px] uppercase tracking-[0.14em]"
              onClick={() => {
                setCategoryFilter("All");
                onClose();
              }}
            >
              View all
              <ArrowRight aria-hidden="true" size={13} />
            </Link>
          </div>

          {results.length > 0 ? (
            <ul className="mt-4 divide-y divide-brand-black/10 border-y border-brand-black/10">
              {results.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="flex min-h-20 items-center gap-4 py-3"
                    onClick={(event) => {
                      event.preventDefault();
                      chooseResult(product);
                    }}
                  >
                    <span className="relative size-14 shrink-0 overflow-hidden bg-brand-beige">
                      <Image
                        src={product.image.src}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-sans text-xs">
                        {product.name}
                      </span>
                      <span className="mt-1 block font-sans text-[9px] uppercase tracking-[0.12em] text-brand-black/50">
                        {product.category}
                      </span>
                    </span>
                    <span className="shrink-0 font-sans text-xs tabular-nums">
                      {formatPrice(product.price)}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="ml-2 hidden text-brand-champagne sm:block"
                      size={15}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="border-y border-brand-black/10 py-8 font-sans text-sm text-brand-black/60">
              No pieces match that search. Try another name or category.
            </p>
          )}
        </div>
      </div>
    </AccessibleDialog>
  );
}
