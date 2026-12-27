"use client";

import { useMemo } from "react";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format-price";
import type { CartLine, Product } from "@/types/product";
import { useShop } from "@/components/layout/ShopProvider";

export interface CartItem extends CartLine {
  product: Product;
}

export function useCart() {
  const { addToCart, cartLines, removeFromCart, setCartQuantity } = useShop();

  const items = useMemo(
    () =>
      cartLines.flatMap((line) => {
        const product = products.find((item) => item.id === line.productId);
        return product ? [{ ...line, product }] : [];
      }),
    [cartLines],
  );

  const itemCount = useMemo(
    () => items.reduce((count, item) => count + item.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (amount, item) => amount + item.product.price * item.quantity,
        0,
      ),
    [items],
  );

  return {
    addToCart,
    formatPrice,
    itemCount,
    items,
    removeFromCart,
    setQuantity: setCartQuantity,
    subtotal,
  };
}
