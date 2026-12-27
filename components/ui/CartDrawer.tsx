"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import AccessibleDialog from "@/components/ui/AccessibleDialog";
import { useCart } from "@/hooks/useCart";
import { useShop } from "@/components/layout/ShopProvider";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { formatPrice, items, itemCount, removeFromCart, setQuantity, subtotal } =
    useCart();
  const { setCategoryFilter } = useShop();

  return (
    <AccessibleDialog
      open={open}
      label="Shopping bag"
      onClose={onClose}
      placement="right"
      className="fixed inset-y-0 right-0 left-auto z-50 m-0 h-dvh max-h-none w-[min(100vw,30rem)] max-w-full border-0 bg-transparent p-0 backdrop:bg-black/40"
      contentClassName="flex h-dvh flex-col bg-brand-ivory px-5 pb-5 pt-4 text-brand-black sm:px-7"
    >
      <div className="flex items-center justify-between border-b border-brand-black/15 pb-4">
        <div>
          <p className="font-sans text-[9px] uppercase tracking-[0.18em] text-brand-black/55">
            ELVORA
          </p>
          <h2 className="mt-1 font-heading text-3xl">Your bag ({itemCount})</h2>
        </div>
        <button
          type="button"
          aria-label="Close shopping bag"
          className="inline-flex size-11 items-center justify-center"
          onClick={onClose}
        >
          <X aria-hidden="true" size={20} strokeWidth={1.4} />
        </button>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <p className="font-heading text-3xl">Your bag is taking a pause.</p>
          <p className="mt-3 max-w-xs font-sans text-sm leading-6 text-brand-black/60">
            Find a considered piece to make it feel more like yours.
          </p>
          <Link
            href="#new-arrivals"
            className="mt-6 inline-flex min-h-11 items-center border-b border-brand-black font-sans text-[9px] uppercase tracking-[0.16em]"
            onClick={() => {
              setCategoryFilter("All");
              onClose();
            }}
          >
            Explore new arrivals
          </Link>
        </div>
      ) : (
        <>
          <ul className="flex-1 divide-y divide-brand-black/10 overflow-y-auto">
            {items.map((item) => (
              <li
                key={`${item.productId}-${item.size}-${item.color}`}
                className="flex gap-4 py-5"
              >
                <div className="relative h-28 w-20 shrink-0 overflow-hidden bg-brand-beige">
                  <Image
                    src={item.imageSrc ?? item.product.image.src}
                    alt={item.product.image.alt}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-sans text-xs leading-5">
                        {item.product.name}
                      </p>
                      <p className="mt-1 font-sans text-[10px] text-brand-black/60">
                        {item.color} · Size {item.size}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${item.product.name} from bag`}
                      className="inline-flex size-8 shrink-0 items-center justify-center text-brand-black/60 hover:text-brand-black"
                      onClick={() => removeFromCart(item)}
                    >
                      <X aria-hidden="true" size={15} strokeWidth={1.4} />
                    </button>
                  </div>
                  <div className="mt-auto flex items-end justify-between gap-3">
                    <div className="inline-flex h-8 items-center border border-brand-black/20">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.product.name}`}
                        className="inline-flex size-8 items-center justify-center disabled:opacity-35"
                        disabled={item.quantity <= 1}
                        onClick={() => setQuantity(item, item.quantity - 1)}
                      >
                        <Minus aria-hidden="true" size={13} />
                      </button>
                      <span
                        aria-label={`Quantity ${item.quantity}`}
                        className="min-w-6 text-center font-sans text-[10px] tabular-nums"
                      >
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.product.name}`}
                        className="inline-flex size-8 items-center justify-center disabled:opacity-35"
                        disabled={item.quantity >= item.product.stock}
                        onClick={() => setQuantity(item, item.quantity + 1)}
                      >
                        <Plus aria-hidden="true" size={13} />
                      </button>
                    </div>
                    <span className="font-sans text-xs tabular-nums">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="border-t border-brand-black/15 pt-5">
            <div className="flex items-center justify-between font-sans text-sm">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatPrice(subtotal)}</span>
            </div>
            <p className="mt-2 font-sans text-[10px] leading-5 text-brand-black/55">
              Complimentary shipping on orders over 799 SEK. Taxes included.
            </p>
            <button
              type="button"
              disabled
              className="mt-5 min-h-12 w-full cursor-not-allowed bg-brand-black/50 px-5 font-sans text-[9px] uppercase tracking-[0.16em] text-brand-white"
            >
              Checkout unavailable — payment provider not configured
            </button>
            <button
              type="button"
              className="mt-3 min-h-10 w-full font-sans text-[9px] uppercase tracking-[0.16em] underline underline-offset-4"
              onClick={onClose}
            >
              Continue shopping
            </button>
          </div>
        </>
      )}
    </AccessibleDialog>
  );
}
