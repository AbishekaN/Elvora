"use client";

import { ArrowRight, X } from "lucide-react";
import Link from "next/link";
import AccessibleDialog from "@/components/ui/AccessibleDialog";
import { useShop } from "@/components/layout/ShopProvider";
import type { ProductCategoryFilter } from "@/types/product";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const links: Array<{
  label: string;
  href: string;
  category?: ProductCategoryFilter;
}> = [
  { label: "Women", href: "#new-arrivals", category: "Women" },
  { label: "Men", href: "#new-arrivals", category: "Men" },
  { label: "New Arrivals", href: "#new-arrivals", category: "All" },
  { label: "Collections", href: "#collections" },
];

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const { setCategoryFilter, setSearchQuery } = useShop();

  return (
    <AccessibleDialog
      open={open}
      label="Mobile navigation"
      onClose={onClose}
      placement="right"
      className="fixed inset-y-0 right-0 left-auto z-50 m-0 h-dvh max-h-none w-[min(100vw,28rem)] max-w-full border-0 bg-transparent p-0 backdrop:bg-black/40"
      contentClassName="min-h-full bg-brand-ivory px-6 pb-10 pt-6 text-brand-black"
    >
      <div className="mb-14 flex items-center justify-between">
        <span className="font-heading text-2xl uppercase tracking-[0.18em]">
          ELVORA
        </span>
        <button
          type="button"
          aria-label="Close menu"
          className="inline-flex size-11 items-center justify-center"
          onClick={onClose}
        >
          <X aria-hidden="true" size={21} strokeWidth={1.4} />
        </button>
      </div>
      <nav aria-label="Mobile">
        <ul className="divide-y divide-brand-black/10 border-y border-brand-black/10">
          {links.map((link, index) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="flex min-h-16 items-center justify-between font-heading text-3xl tracking-wide"
                onClick={() => {
                  if (link.category) {
                    setCategoryFilter(link.category);
                    setSearchQuery("");
                  }
                  onClose();
                }}
              >
                {link.label}
                <ArrowRight
                  aria-hidden="true"
                  className="text-brand-champagne"
                  size={18}
                  strokeWidth={1.4}
                  style={{ transitionDelay: `${index * 35}ms` }}
                />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <p className="mt-8 max-w-xs font-sans text-sm leading-6 text-brand-black/65">
        Considered pieces for a more intentional everyday wardrobe.
      </p>
      <Link
        href="#newsletter"
        className="mt-8 inline-flex min-h-11 items-center border-b border-brand-black/60 font-sans text-xs uppercase tracking-[0.15em]"
        onClick={onClose}
      >
        Join our newsletter
      </Link>
    </AccessibleDialog>
  );
}
