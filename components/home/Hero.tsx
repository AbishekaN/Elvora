"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { heroSlides } from "@/data/heroSlides";
import { useShop } from "@/components/layout/ShopProvider";

const AUTOPLAY_MS = 7000;

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [manuallyPaused, setManuallyPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const progressControls = useAnimationControls();
  const prefersReducedMotion = useReducedMotion();
  const { setCategoryFilter, setSearchQuery } = useShop();
  const slide = heroSlides[activeSlide];
  const isPaused = manuallyPaused || isInteracting || Boolean(prefersReducedMotion);

  useEffect(() => {
    progressControls.stop();
    if (isPaused) return;

    progressControls.set({ scaleX: 0 });
    void progressControls.start({
      scaleX: 1,
      transition: { duration: AUTOPLAY_MS / 1000, ease: "linear" },
    });

    const timeout = window.setTimeout(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, AUTOPLAY_MS);

    return () => window.clearTimeout(timeout);
  }, [activeSlide, isPaused, progressControls]);

  function moveSlide(direction: -1 | 1) {
    setActiveSlide(
      (current) =>
        (current + direction + heroSlides.length) % heroSlides.length,
    );
  }

  function goToCollection() {
    setCategoryFilter(slide.category);
    setSearchQuery("");
  }

  function handleTouchStart(event: React.TouchEvent<HTMLElement>) {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
    setIsInteracting(true);
  }

  function handleTouchEnd(event: React.TouchEvent<HTMLElement>) {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX;

    if (startX !== null && endX !== undefined && Math.abs(endX - startX) > 48) {
      moveSlide(endX < startX ? 1 : -1);
    }

    touchStartX.current = null;
    setIsInteracting(false);
  }

  return (
    <section
      aria-label="Featured collections"
      className="relative isolate h-[82svh] min-h-[37rem] overflow-hidden bg-brand-black text-brand-white sm:h-[86svh] lg:h-[90svh] lg:min-h-[42rem]"
      onPointerEnter={() => setIsInteracting(true)}
      onPointerLeave={() => setIsInteracting(false)}
      onFocusCapture={() => setIsInteracting(true)}
      onBlurCapture={(event) => {
        const nextTarget = event.relatedTarget;
        if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
          setIsInteracting(false);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.image}
          className="absolute inset-0"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.9, ease: "easeInOut" }}
        >
          <motion.div
            className="absolute inset-0"
            initial={prefersReducedMotion ? false : { scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              priority={activeSlide === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      <div aria-hidden="true" className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />

      <div className="absolute inset-x-0 bottom-28 z-10 mx-auto w-full max-w-[1800px] px-6 sm:bottom-32 sm:px-10 lg:bottom-36 lg:px-16">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={slide.heading}
            className="max-w-3xl"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: "easeOut" }}
          >
            <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-brand-white/80 sm:text-[10px]">
              {slide.eyebrow}
            </p>
            <h1 className="mt-4 max-w-2xl font-heading text-[clamp(3.25rem,8vw,7.5rem)] leading-[0.88] tracking-[-0.025em]">
              {slide.heading}
            </h1>
            <p className="mt-5 max-w-md font-sans text-xs leading-6 text-brand-white/85 sm:text-sm sm:leading-7">
              {slide.subtitle}
            </p>
            <Link
              href="#new-arrivals"
              className="mt-7 inline-flex min-h-12 items-center justify-between gap-8 border border-brand-white/70 px-5 font-sans text-[9px] uppercase tracking-[0.17em] transition-colors hover:bg-brand-white hover:text-brand-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-white sm:mt-9 sm:text-[10px]"
              onClick={goToCollection}
            >
              {slide.buttonLabel}
              <ArrowRight aria-hidden="true" size={15} strokeWidth={1.4} />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-6 left-6 z-10 flex items-center gap-2 sm:bottom-8 sm:left-10 lg:left-16">
        {heroSlides.map((item, index) => (
          <button
            key={item.heading}
            type="button"
            aria-label={`Show slide ${index + 1}: ${item.heading}`}
            aria-current={activeSlide === index ? "true" : undefined}
            className="flex h-8 w-10 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-white sm:w-14"
            onClick={() => setActiveSlide(index)}
          >
            <span className="relative block h-px w-full overflow-hidden bg-brand-white/45">
              {activeSlide === index ? (
                <motion.span
                  className="absolute inset-0 origin-left bg-brand-white"
                  initial={{ scaleX: 0 }}
                  animate={progressControls}
                />
              ) : null}
            </span>
          </button>
        ))}
        <span className="ml-2 font-sans text-[9px] tabular-nums tracking-[0.12em] text-brand-white/85">
          0{activeSlide + 1} <span className="mx-1 text-brand-white/50">/</span> 0
          {heroSlides.length}
        </span>
      </div>

      <div className="absolute bottom-6 right-6 z-10 flex items-center gap-1 sm:bottom-8 sm:right-10">
        <button
          type="button"
          aria-label="Previous slide"
          className="inline-flex size-10 items-center justify-center text-brand-white transition-colors hover:text-brand-champagne focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-white"
          onClick={() => moveSlide(-1)}
        >
          <ArrowLeft aria-hidden="true" size={18} strokeWidth={1.3} />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          className="inline-flex size-10 items-center justify-center text-brand-white transition-colors hover:text-brand-champagne focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-white"
          onClick={() => moveSlide(1)}
        >
          <ArrowRight aria-hidden="true" size={18} strokeWidth={1.3} />
        </button>
        <button
          type="button"
          aria-label={isPaused ? "Resume hero slideshow" : "Pause hero slideshow"}
          aria-pressed={manuallyPaused}
          className="inline-flex size-10 items-center justify-center text-brand-white transition-colors hover:text-brand-champagne focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-white"
          onClick={() => setManuallyPaused((paused) => !paused)}
        >
          {manuallyPaused ? (
            <Play aria-hidden="true" size={16} strokeWidth={1.3} />
          ) : (
            <Pause aria-hidden="true" size={16} strokeWidth={1.3} />
          )}
        </button>
      </div>

      <Link
        href="#collections"
        aria-label="Scroll to collections"
        className="absolute right-1/2 top-[82%] z-10 hidden translate-x-1/2 items-center gap-2 font-sans text-[9px] uppercase tracking-[0.18em] text-brand-white/80 lg:flex"
      >
        Discover
        <ArrowDown aria-hidden="true" size={13} strokeWidth={1.3} />
      </Link>
    </section>
  );
}
