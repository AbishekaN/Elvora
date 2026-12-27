"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useShop } from "@/components/layout/ShopProvider";

const collections = [
  {
    name: "Women",
    image: "/images/category-women.jpg",
    alt: "A model in a softly tailored coat in a quiet city setting",
    copy: "Ease, with intention.",
  },
  {
    name: "Men",
    image: "/images/category-men.jpg",
    alt: "A model wearing a clean-lined black modern outfit",
    copy: "Considered from every angle.",
  },
] as const;

export default function CategorySection() {
  const { setCategoryFilter, setSearchQuery } = useShop();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="collections"
      className="scroll-mt-24 bg-brand-ivory px-4 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1680px]">
        <div className="mb-8 flex items-end justify-between gap-6 sm:mb-10">
          <div>
            <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-brand-black/55">
              Find your point of view
            </p>
            <h2 className="mt-3 font-heading text-4xl leading-none sm:text-5xl">
              Collections
            </h2>
          </div>
          <p className="hidden max-w-xs font-sans text-xs leading-5 text-brand-black/60 sm:block">
            A thoughtful edit for every day, and the moments that shape it.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2 md:gap-5">
          {collections.map((collection, index) => (
            <motion.article
              key={collection.name}
              className="group relative isolate min-h-[28rem] overflow-hidden bg-brand-beige sm:min-h-[35rem] lg:min-h-[42rem]"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Image
                src={collection.image}
                alt={collection.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-black/15 transition-colors duration-500 group-hover:bg-black/25"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-brand-white sm:p-9 lg:p-12">
                <div>
                  <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-brand-white/80">
                    {collection.copy}
                  </p>
                  <h3 className="mt-2 font-heading text-5xl leading-none sm:text-6xl">
                    {collection.name}
                  </h3>
                  <Link
                    href="#new-arrivals"
                    className="group/link mt-5 inline-flex min-h-11 items-center gap-3 font-sans text-[9px] uppercase tracking-[0.17em] after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-white"
                    onClick={() => {
                      setCategoryFilter(collection.name);
                      setSearchQuery("");
                    }}
                  >
                    Shop {collection.name}
                    <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.4} />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
