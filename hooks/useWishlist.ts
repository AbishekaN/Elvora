"use client";

import { useMemo } from "react";
import { products } from "@/data/products";
import { useShop } from "@/components/layout/ShopProvider";

export function useWishlist() {
  const { toggleWishlist, wishlistIds } = useShop();

  const items = useMemo(
    () =>
      wishlistIds.flatMap((id) => {
        const product = products.find((item) => item.id === id);
        return product ? [product] : [];
      }),
    [wishlistIds],
  );

  return {
    count: items.length,
    has: (productId: string) => wishlistIds.includes(productId),
    items,
    toggle: toggleWishlist,
  };
}
