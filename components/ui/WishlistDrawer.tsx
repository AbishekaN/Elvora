"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, X } from "lucide-react";
import AccessibleDialog from "@/components/ui/AccessibleDialog";
import { useWishlist } from "@/hooks/useWishlist";
import { useShop } from "@/components/layout/ShopProvider";
import { formatPrice } from "@/lib/format-price";

interface WishlistDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function WishlistDrawer({
  open,
  onClose,
}: WishlistDrawerProps) {
  const wishlist = useWishlist();
  const { setCategoryFilter, setSearchQuery } = useShop();

  return (
    <AccessibleDialog
      open={open}
      label="Wishlist"
      onClose={onClose}
      placement="right"
      className="fixed inset-y-0 right-0 left-auto z-50 m-0 h-dvh max-h-none w-[min(100vw,30rem)] max-w-full border-0 bg-transparent p-0 backdrop:bg-black/40"
      contentClassName="flex h-dvh flex-col bg-brand-ivory px-5 pb-5 pt-4 text-brand-black sm:px-7"
    >
      <div className="flex items-center justify-between border-b border-brand-black/15 pb-4">
        <div>
          <p className="font-sans text-[9px] uppercase tracking-[0.18em] text-brand-black/55">
            Saved for later
          </p>
          <h2 className="mt-1 font-heading text-3xl">
            Wishlist ({wishlist.count})
          </h2>
        </div>
        <button
          type="button"
          aria-label="Close wishlist"
          className="inline-flex size-11 items-center justify-center"
          onClick={onClose}
        >
          <X aria-hidden="true" size={20} strokeWidth={1.4} />
        </button>
      </div>

      {wishlist.items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <Heart aria-hidden="true" className="text-brand-champagne" size={26} />
          <p className="mt-5 font-heading text-3xl">Keep what you love close.</p>
          <p className="mt-3 max-w-xs font-sans text-sm leading-6 text-brand-black/60">
            Save your favourite pieces here and return to them whenever you like.
          </p>
          <Link
            href="#new-arrivals"
            className="mt-6 inline-flex min-h-11 items-center border-b border-brand-black font-sans text-[9px] uppercase tracking-[0.16em]"
            onClick={onClose}
          >
            Explore new arrivals
          </Link>
        </div>
      ) : (
        <ul className="flex-1 divide-y divide-brand-black/10 overflow-y-auto">
          {wishlist.items.map((product) => (
            <li key={product.id} className="flex gap-4 py-5">
              <div className="relative h-28 w-20 shrink-0 overflow-hidden bg-brand-beige">
                <Image
                  src={product.image.src}
                  alt={product.image.alt}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <p className="font-sans text-xs">{product.name}</p>
                <p className="mt-1 font-sans text-xs tabular-nums">
                  {formatPrice(product.price)}
                </p>
                <div className="mt-auto flex items-center justify-between gap-3">
                  <Link
                    href="#new-arrivals"
                    className="font-sans text-[9px] uppercase tracking-[0.12em] underline underline-offset-4"
                    onClick={() => {
                      setCategoryFilter(product.category);
                      setSearchQuery("");
                      onClose();
                    }}
                  >
                    View collection
                  </Link>
                  <button
                    type="button"
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="inline-flex size-8 items-center justify-center"
                    onClick={() => wishlist.toggle(product.id)}
                  >
                    <X aria-hidden="true" size={15} strokeWidth={1.4} />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </AccessibleDialog>
  );
}
