"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "motion/react";
import { products } from "@/data/products";
import type {
  CartLine,
  ProductCategoryFilter,
  StorePanel,
} from "@/types/product";

const CART_STORAGE_KEY = "elvora:bag:v1";
const WISHLIST_STORAGE_KEY = "elvora:wishlist:v1";
const productById = new Map(products.map((product) => [product.id, product]));

interface ShopContextValue {
  activePanel: StorePanel;
  cartLines: CartLine[];
  categoryFilter: ProductCategoryFilter;
  isHydrated: boolean;
  searchQuery: string;
  wishlistIds: string[];
  addToCart: (
    productId: string,
    size: string,
    color: string,
    quantity?: number,
    imageSrc?: string,
  ) => void;
  removeFromCart: (line: CartLine) => void;
  setActivePanel: (panel: StorePanel) => void;
  setCartQuantity: (line: CartLine, quantity: number) => void;
  setCategoryFilter: (filter: ProductCategoryFilter) => void;
  setSearchQuery: (query: string) => void;
  toggleWishlist: (productId: string) => void;
}

const ShopContext = createContext<ShopContextValue | null>(null);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isCartLine(value: unknown): value is CartLine {
  return (
    isRecord(value) &&
    typeof value.productId === "string" &&
    typeof value.size === "string" &&
    typeof value.color === "string" &&
    (value.imageSrc === undefined || typeof value.imageSrc === "string") &&
    Number.isInteger(value.quantity) &&
    Number(value.quantity) > 0
  );
}

function isWishlist(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((id) => typeof id === "string");
}

function readStorage<T>(
  key: string,
  isValid: (value: unknown) => value is T,
): T | null {
  try {
    const storedValue = window.localStorage.getItem(key);
    if (!storedValue) return null;

    const parsedValue: unknown = JSON.parse(storedValue);
    if (!isValid(parsedValue)) {
      console.error(`Stored ELVORA data for "${key}" has an invalid format.`);
      return null;
    }

    return parsedValue;
  } catch (error) {
    console.error(`Unable to read ELVORA data for "${key}".`, error);
    return null;
  }
}

function writeStorage(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Unable to save ELVORA data for "${key}".`, error);
  }
}

function isAvailableCartLine(line: CartLine): boolean {
  const product = productById.get(line.productId);
  return Boolean(
    product &&
      product.sizes.includes(line.size) &&
      product.colors.some((color) => color.name === line.color),
  );
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [activePanel, setActivePanel] = useState<StorePanel>(null);
  const [cartLines, setCartLines] = useState<CartLine[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [categoryFilter, setCategoryFilter] =
    useState<ProductCategoryFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const savedCart = readStorage(CART_STORAGE_KEY, (value): value is CartLine[] => {
      return Array.isArray(value) && value.every(isCartLine);
    });
    const savedWishlist = readStorage(WISHLIST_STORAGE_KEY, isWishlist);

    // Restore browser-only storage after hydration to avoid server/client markup mismatches.
    /* eslint-disable react-hooks/set-state-in-effect */
    setCartLines(savedCart?.filter(isAvailableCartLine) ?? []);
    setWishlistIds(
      savedWishlist?.filter((id) => productById.has(id)) ?? [],
    );
    setIsHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    writeStorage(CART_STORAGE_KEY, cartLines);
  }, [cartLines, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    writeStorage(WISHLIST_STORAGE_KEY, wishlistIds);
  }, [isHydrated, wishlistIds]);

  const addToCart = useCallback(
    (
      productId: string,
      size: string,
      color: string,
      quantity = 1,
      imageSrc?: string,
    ) => {
      const product = productById.get(productId);
      if (
        !product ||
        !product.sizes.includes(size) ||
        !product.colors.some((option) => option.name === color)
      ) {
        return;
      }

      setCartLines((currentLines) => {
        const existingLine = currentLines.find(
          (line) =>
            line.productId === productId &&
            line.size === size &&
            line.color === color,
        );

        if (existingLine) {
          return currentLines.map((line) =>
            line === existingLine
              ? {
                  ...line,
              imageSrc: imageSrc ?? line.imageSrc,
                  quantity: Math.min(
                    line.quantity + Math.max(1, quantity),
                    product.stock,
                  ),
                }
              : line,
          );
        }

        return [
          ...currentLines,
          {
            productId,
            size,
            color,
            quantity: Math.min(Math.max(1, quantity), product.stock),
            imageSrc,
          },
        ];
      });
    },
    [],
  );

  const removeFromCart = useCallback((lineToRemove: CartLine) => {
    setCartLines((currentLines) =>
      currentLines.filter(
        (line) =>
          !(
            line.productId === lineToRemove.productId &&
            line.size === lineToRemove.size &&
            line.color === lineToRemove.color
          ),
      ),
    );
  }, []);

  const setCartQuantity = useCallback((targetLine: CartLine, quantity: number) => {
    const product = productById.get(targetLine.productId);
    if (!product) return;

    if (quantity <= 0) {
      setCartLines((currentLines) =>
        currentLines.filter(
          (line) =>
            !(
              line.productId === targetLine.productId &&
              line.size === targetLine.size &&
              line.color === targetLine.color
            ),
        ),
      );
      return;
    }

    const nextQuantity = Math.min(quantity, product.stock);
    setCartLines((currentLines) =>
      currentLines.map((line) =>
        line.productId === targetLine.productId &&
        line.size === targetLine.size &&
        line.color === targetLine.color
          ? { ...line, quantity: nextQuantity }
          : line,
      ),
    );
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    if (!productById.has(productId)) return;

    setWishlistIds((currentIds) =>
      currentIds.includes(productId)
        ? currentIds.filter((id) => id !== productId)
        : [...currentIds, productId],
    );
  }, []);

  const value = useMemo<ShopContextValue>(
    () => ({
      activePanel,
      cartLines,
      categoryFilter,
      isHydrated,
      searchQuery,
      wishlistIds,
      addToCart,
      removeFromCart,
      setActivePanel,
      setCartQuantity,
      setCategoryFilter,
      setSearchQuery,
      toggleWishlist,
    }),
    [
      activePanel,
      addToCart,
      cartLines,
      categoryFilter,
      isHydrated,
      removeFromCart,
      searchQuery,
      setCartQuantity,
      toggleWishlist,
      wishlistIds,
    ],
  );

  return (
    <MotionConfig reducedMotion="user">
      <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
    </MotionConfig>
  );
}

export function useShop(): ShopContextValue {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error("useShop must be used within a ShopProvider.");
  }
  return context;
}
