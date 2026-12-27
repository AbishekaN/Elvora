"use client";

import { Heart, Menu, Search, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import MobileMenu from "@/components/layout/MobileMenu";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { useShop } from "@/components/layout/ShopProvider";
import type { ProductCategoryFilter } from "@/types/product";

const navigation: Array<{
  label: string;
  href: string;
  category?: ProductCategoryFilter;
}> = [
  { label: "Women", href: "/#new-arrivals", category: "Women" },
  { label: "Men", href: "/#new-arrivals", category: "Men" },
  { label: "New Arrivals", href: "/#new-arrivals", category: "All" },
  { label: "Collections", href: "/#collections" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { itemCount } = useCart();
  const wishlist = useWishlist();
  const { setActivePanel, setCategoryFilter, setSearchQuery } = useShop();

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 80);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  function selectCategory(category: ProductCategoryFilter) {
    setCategoryFilter(category);
    setSearchQuery("");
  }

  const isInnerPage = pathname !== "/";
  const showSolidHeader = isScrolled || isInnerPage;
  const iconColor = showSolidHeader ? "text-brand-black" : "text-brand-white";

  return (
    <>
      <motion.header
        className={`z-40 w-full border-b transition-colors duration-500 ${
          showSolidHeader
            ? "fixed inset-x-0 top-0 border-brand-black/10 bg-brand-ivory text-brand-black"
            : "absolute inset-x-0 top-9 border-transparent bg-transparent text-brand-white"
        }`}
        initial={false}
        animate={{ y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <div className="relative mx-auto flex h-[4.25rem] max-w-[1800px] items-center justify-between px-3 sm:px-6 lg:px-8">
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className={`inline-flex size-10 items-center justify-center lg:hidden ${iconColor}`}
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu aria-hidden="true" size={20} strokeWidth={1.4} />
          </button>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-4 xl:gap-7">
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group relative py-3 font-sans text-[10px] uppercase tracking-[0.13em] after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 xl:text-[11px]"
                    onClick={() => {
                      if (item.category) selectCategory(item.category);
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href="/"
            aria-label="ELVORA home"
            className={`absolute left-1/2 -translate-x-1/2 font-heading text-[1.55rem] uppercase leading-none tracking-[0.2em] sm:text-[1.7rem] ${
              showSolidHeader ? "text-brand-black" : "text-brand-white"
            }`}
          >
            ELVORA
          </Link>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              aria-label="Search products"
              className={`inline-flex size-9 items-center justify-center ${iconColor}`}
              onClick={() => setActivePanel("search")}
            >
              <Search aria-hidden="true" size={18} strokeWidth={1.4} />
              <span className="sr-only xl:not-sr-only xl:ml-2 xl:text-[10px] xl:uppercase xl:tracking-[0.12em]">
                Search
              </span>
            </button>
            <button
              type="button"
              aria-label={`Wishlist, ${wishlist.count} items`}
              className={`relative inline-flex size-9 items-center justify-center ${iconColor}`}
              onClick={() => setActivePanel("wishlist")}
            >
              <Heart aria-hidden="true" size={18} strokeWidth={1.4} />
              <span className="sr-only xl:not-sr-only xl:ml-2 xl:text-[10px] xl:uppercase xl:tracking-[0.12em]">
                Wishlist
              </span>
              {wishlist.count > 0 ? (
                <span className="absolute right-0 top-0 flex min-w-4 items-center justify-center rounded-full bg-brand-champagne px-1 font-sans text-[9px] leading-4 text-brand-black">
                  {wishlist.count}
                </span>
              ) : null}
            </button>
            <button
              type="button"
              aria-label={`Shopping bag, ${itemCount} items`}
              className={`relative inline-flex size-9 items-center justify-center ${iconColor}`}
              onClick={() => setActivePanel("cart")}
            >
              <ShoppingBag aria-hidden="true" size={18} strokeWidth={1.4} />
              <span className="sr-only xl:not-sr-only xl:ml-2 xl:text-[10px] xl:uppercase xl:tracking-[0.12em]">
                Bag
              </span>
              {itemCount > 0 ? (
                <span className="absolute right-0 top-0 flex min-w-4 items-center justify-center rounded-full bg-brand-champagne px-1 font-sans text-[9px] leading-4 text-brand-black">
                  {itemCount}
                </span>
              ) : null}
            </button>
          </div>
        </div>
      </motion.header>
      <MobileMenu
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
