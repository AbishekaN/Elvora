import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";

export const metadata = { title: "About ELVORA", description: "Discover ELVORA's contemporary Scandinavian design approach." };

export default function AboutPage() {
  const image = products[0].image;
  return (
    <main className="pt-[var(--header-height)]">
      <header className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24"><div className="mx-auto max-w-[1680px]"><p className="font-sans text-[9px] uppercase tracking-[0.2em] text-brand-black/55">Our approach</p><h1 className="mt-5 max-w-4xl font-heading text-6xl leading-[0.9] sm:text-8xl">Timeless Style.<br />Modern Elegance.</h1></div></header>
      <div className="relative aspect-[16/9] mx-5 overflow-hidden sm:mx-8 lg:mx-12"><Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover" /></div>
      <section className="grid gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-24"><div><h2 className="font-heading text-5xl">About ELVORA</h2></div><div className="max-w-xl space-y-5 font-sans text-sm leading-7 text-brand-black/70"><p>ELVORA explores contemporary fashion through a Scandinavian lens: restraint, proportion and purposeful everyday dressing.</p><h3 className="!mt-8 font-heading text-3xl text-brand-black">Our design philosophy</h3><p>We focus on quiet details, adaptable pieces and refined silhouettes intended to bring clarity to the wardrobe.</p><h3 className="!mt-8 font-heading text-3xl text-brand-black">Everyday approach</h3><p>The collection is approached as a considered edit for work, weekends and the moments between.</p><Link href="/collections" className="inline-flex border-b border-brand-black pb-1 text-[10px] uppercase tracking-[0.15em] text-brand-black">Explore collections</Link></div></section>
    </main>
  );
}
