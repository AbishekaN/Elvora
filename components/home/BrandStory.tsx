import Image from "next/image";
import { ArrowRight } from "lucide-react";
import * as motion from "motion/react-client";
import Link from "next/link";

export default function BrandStory() {
  return (
    <section
      id="our-story"
      className="overflow-hidden bg-brand-beige px-4 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <motion.div
        className="mx-auto grid max-w-[1440px] items-center gap-10 md:grid-cols-[1fr_0.9fr] md:gap-16 lg:gap-24"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-brand-ivory md:aspect-[0.88/1]">
          <Image
            src="/images/product-wool-coat-hover.jpg"
            alt="A model in a considered winter look against an urban backdrop"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="max-w-xl py-2 md:py-10">
          <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-brand-black/55">
            A little about us
          </p>
          <h2 className="mt-4 font-heading text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
            Designed with
            <br />
            Intention
          </h2>
          <p className="mt-6 max-w-md font-sans text-sm leading-7 text-brand-black/70 sm:mt-8 sm:text-base">
            We believe fewer, better pieces make room for a more considered way
            to dress. ELVORA brings together thoughtful materials, quiet
            silhouettes and enduring details — made to move with you, season
            after season.
          </p>
          <Link
            href="#collections"
            className="mt-7 inline-flex min-h-11 items-center gap-4 border-b border-brand-black/60 font-sans text-[9px] uppercase tracking-[0.17em] transition-colors hover:border-brand-black sm:mt-9"
          >
            Discover our approach
            <ArrowRight aria-hidden="true" size={15} strokeWidth={1.4} />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
