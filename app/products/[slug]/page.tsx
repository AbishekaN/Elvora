import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import ProductGallery from "@/components/products/ProductGallery";
import ProductInfo from "@/components/products/ProductInfo";
import RelatedProducts from "@/components/products/RelatedProducts";

function findProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) return { title: "Product not found | ELVORA" };
  return {
    title: `${product.name} | ELVORA`,
    description: product.description,
    openGraph: { title: product.name, description: product.description, images: [product.image.src] },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();

  return (
    <main className="pt-[4.25rem]">
      <nav aria-label="Breadcrumb" className="px-5 py-5 sm:px-8 lg:px-12">
        <ol className="mx-auto flex max-w-[1680px] items-center gap-2 font-sans text-[9px] uppercase tracking-[0.13em] text-brand-black/55">
          <li><Link href="/" className="hover:text-brand-black">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href={`/#new-arrivals`} className="hover:text-brand-black">{product.category}</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="truncate text-brand-black">{product.name}</li>
        </ol>
      </nav>
      <div className="grid gap-8 px-5 pb-16 sm:px-8 lg:grid-cols-[60%_40%] lg:gap-12 lg:px-12 lg:pb-24">
        <ProductGallery product={product} />
        <div className="min-w-0 px-0 sm:px-4 lg:px-8">
          <ProductInfo product={product} />
        </div>
      </div>
      <RelatedProducts product={product} />
    </main>
  );
}
