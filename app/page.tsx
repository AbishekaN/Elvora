import BrandStory from "@/components/home/BrandStory";
import CategorySection from "@/components/home/CategorySection";
import Hero from "@/components/home/Hero";
import NewArrivals from "@/components/home/NewArrivals";
import Newsletter from "@/components/home/Newsletter";

export default function Home() {
  return (
    <main>
      <Hero />
      <CategorySection />
      <NewArrivals />
      <BrandStory />
      <Newsletter />
    </main>
  );
}
