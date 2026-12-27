import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";

export const metadata = { title: "Collections | ELVORA", description: "Explore ELVORA collection stories." };

export default function CollectionsPage() {
  const groups = [
    { title: "Women", href: "/women", product: products.find((item) => item.category === "Women")!, text: "Quiet structure and considered everyday layers." },
    { title: "Men", href: "/men", product: products.find((item) => item.category === "Men")!, text: "Modern tailoring with relaxed Scandinavian ease." },
  ];
  return (
    <main className="pt-[var(--header-height)]">
      <header className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <nav aria-label="Breadcrumb" className="mx-auto max-w-[1680px] font-sans text-[9px] uppercase tracking-[0.14em] text-brand-black/55"><Link href="/">Home</Link><span className="mx-2">/</span><span>Collections</span></nav>
        <h1 className="mt-8 font-heading text-6xl sm:text-8xl">Collections</h1>
      </header>
      <div className="grid gap-px bg-brand-black/10 md:grid-cols-2">
        {groups.map((group) => (
          <Link key={group.title} href={group.href} className="group relative aspect-[4/5] overflow-hidden bg-brand-beige">
            <Image src={group.product.image.src} alt={group.product.image.alt} fill sizes="50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 p-8 text-brand-white"><p className="font-heading text-5xl">{group.title}</p><p className="mt-2 font-sans text-sm">{group.text}</p></div>
          </Link>
        ))}
      </div>
    </main>
  );
}
