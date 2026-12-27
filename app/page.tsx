import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { ShopProvider } from "@/components/layout/ShopProvider";
import BrandStory from "@/components/home/BrandStory";
import CategorySection from "@/components/home/CategorySection";
import Hero from "@/components/home/Hero";
import NewArrivals from "@/components/home/NewArrivals";
import Newsletter from "@/components/home/Newsletter";
import ShopPanels from "@/components/ui/ShopPanels";

export default function Home() {
  return (
    <ShopProvider>
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <CategorySection />
        <NewArrivals />
        <BrandStory />
        <Newsletter />
      </main>
      <Footer />
      <ShopPanels />
    </ShopProvider>
  );
}
