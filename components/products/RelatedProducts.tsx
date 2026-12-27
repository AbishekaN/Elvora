import ProductCard from "@/components/products/ProductCard";
import { products } from "@/data/products";
import type { Product } from "@/types/product";

export default function RelatedProducts({ product }: { product: Product }) {
  const related = [
    ...products.filter((item) => item.id !== product.id && item.category === product.category),
    ...products.filter((item) => item.id !== product.id && item.category !== product.category),
  ].slice(0, 4);

  return (
    <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24" aria-labelledby="related-heading">
      <div className="mx-auto max-w-[1680px]">
        <h2 id="related-heading" className="font-heading text-4xl sm:text-5xl">You May Also Like</h2>
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 sm:grid-cols-4 sm:gap-x-5">
          {related.map((item, index) => <ProductCard key={item.id} product={item} index={index} />)}
        </div>
      </div>
    </section>
  );
}
