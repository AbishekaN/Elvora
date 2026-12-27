"use client";

import { Check, Heart } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { useShop } from "@/components/layout/ShopProvider";
import type { Product } from "@/types/product";
import SizeGuide from "@/components/products/SizeGuide";

interface ProductOptionsProps {
  product: Product;
  selectedImage?: string;
}

export default function ProductOptions({ product, selectedImage }: ProductOptionsProps) {
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [validation, setValidation] = useState("");
  const [added, setAdded] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const { addToCart } = useCart();
  const wishlist = useWishlist();
  const { setActivePanel } = useShop();

  function add() {
    if (!selectedColor || !selectedSize) {
      setValidation("Please select a colour and size.");
      return;
    }
    addToCart(product.id, selectedSize, selectedColor, quantity, selectedImage);
    setValidation("");
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  const content = (
    <>
      <fieldset>
        <legend className="font-sans text-[10px] uppercase tracking-[0.15em]">
          Colour{selectedColor ? <span className="ml-2 text-brand-black/55">— {selectedColor}</span> : null}
        </legend>
        <div className="mt-3 flex gap-3">
          {product.colors.map((color) => (
            <button key={color.name} type="button" aria-label={`Select ${color.name}`} aria-pressed={selectedColor === color.name} className={`relative size-8 rounded-full border border-brand-black/20 ${selectedColor === color.name ? "ring-1 ring-brand-black ring-offset-3" : ""}`} style={{ backgroundColor: color.hex }} onClick={() => { setSelectedColor(color.name); setValidation(""); }}>
              {selectedColor === color.name ? <Check aria-hidden="true" className={`absolute inset-0 m-auto ${["White", "Ivory"].includes(color.name) ? "text-brand-black" : "text-brand-white"}`} size={15} /> : null}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-7">
        <div className="flex items-center justify-between">
          <legend className="font-sans text-[10px] uppercase tracking-[0.15em]">Size</legend>
          <button type="button" className="font-sans text-[10px] uppercase tracking-[0.12em] underline underline-offset-4" onClick={() => setGuideOpen(true)}>Size guide</button>
        </div>
        <div className="mt-3 grid grid-cols-5 gap-2">
          {product.sizes.map((size) => {
            const unavailable = product.unavailableSizes?.includes(size);
            return (
              <button key={size} type="button" disabled={unavailable} aria-pressed={selectedSize === size} className={`min-h-11 border font-sans text-xs ${selectedSize === size ? "border-brand-black bg-brand-black text-brand-white" : "border-brand-black/25"} disabled:cursor-not-allowed disabled:line-through disabled:opacity-35`} onClick={() => { setSelectedSize(size); setValidation(""); }}>{size}</button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-7 flex items-center justify-between">
        <label className="font-sans text-[10px] uppercase tracking-[0.15em]" htmlFor="product-quantity">Quantity</label>
        <div className="flex border border-brand-black/25">
          <button type="button" aria-label="Decrease quantity" className="size-11" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>−</button>
          <input id="product-quantity" className="w-11 border-x border-brand-black/25 text-center font-sans text-sm" type="number" min={1} max={product.stock} value={quantity} onChange={(event) => setQuantity(Math.min(product.stock, Math.max(1, Number(event.target.value) || 1)))} />
          <button type="button" aria-label="Increase quantity" className="size-11" onClick={() => setQuantity((value) => Math.min(product.stock, value + 1))}>+</button>
        </div>
      </div>

      {validation ? <p role="alert" className="mt-5 font-sans text-xs text-red-700">{validation}</p> : null}
      {added ? <p role="status" className="mt-4 font-sans text-xs">Added to your bag.</p> : null}
    </>
  );

  return (
    <>
      {content}
      <div className="mt-7 hidden gap-3 sm:flex">
        <button type="button" className="min-h-14 flex-1 bg-brand-black px-5 font-sans text-[10px] uppercase tracking-[0.18em] text-brand-white transition-colors hover:bg-brand-champagne hover:text-brand-black" onClick={add}>{added ? "Added" : "Add to bag"}</button>
        <button type="button" aria-label={wishlist.has(product.id) ? "Remove from wishlist" : "Add to wishlist"} aria-pressed={wishlist.has(product.id)} className="inline-flex size-14 shrink-0 items-center justify-center border border-brand-black/25" onClick={() => wishlist.toggle(product.id)}>
          <Heart aria-hidden="true" className={wishlist.has(product.id) ? "fill-brand-champagne text-brand-champagne" : ""} size={20} strokeWidth={1.4} />
        </button>
      </div>
      <button type="button" className="mt-5 hidden font-sans text-[10px] uppercase tracking-[0.12em] underline sm:block" onClick={() => setActivePanel("cart")}>View shopping bag</button>

      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-brand-black/10 bg-brand-ivory p-3 sm:hidden">
        <button type="button" aria-label={wishlist.has(product.id) ? "Remove from wishlist" : "Add to wishlist"} aria-pressed={wishlist.has(product.id)} className="inline-flex size-14 shrink-0 items-center justify-center border border-brand-black/25" onClick={() => wishlist.toggle(product.id)}>
          <Heart aria-hidden="true" className={wishlist.has(product.id) ? "fill-brand-champagne text-brand-champagne" : ""} size={20} />
        </button>
        <button type="button" className="min-h-14 flex-1 bg-brand-black font-sans text-[10px] uppercase tracking-[0.18em] text-brand-white" onClick={add}>{added ? "Added" : "Add to bag"}</button>
      </div>
      <SizeGuide open={guideOpen} onClose={() => setGuideOpen(false)} />
    </>
  );
}
