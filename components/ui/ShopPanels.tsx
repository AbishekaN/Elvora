"use client";

import CartDrawer from "@/components/ui/CartDrawer";
import SearchOverlay from "@/components/ui/SearchOverlay";
import WishlistDrawer from "@/components/ui/WishlistDrawer";
import { useShop } from "@/components/layout/ShopProvider";

export default function ShopPanels() {
  const { activePanel, setActivePanel } = useShop();
  const closePanel = () => setActivePanel(null);

  return (
    <>
      <CartDrawer open={activePanel === "cart"} onClose={closePanel} />
      <SearchOverlay open={activePanel === "search"} onClose={closePanel} />
      <WishlistDrawer open={activePanel === "wishlist"} onClose={closePanel} />
    </>
  );
}
