"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";

const messages = [
  "Complimentary shipping on orders over 799 SEK",
  "Discover the new winter collection",
  "New arrivals every week",
];

export default function AnnouncementBar() {
  const [activeMessage, setActiveMessage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;

    const interval = window.setInterval(() => {
      setActiveMessage((current) => (current + 1) % messages.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isPaused, prefersReducedMotion]);

  return (
    <aside
      aria-label="Store announcements"
      className="relative z-50 flex h-9 items-center justify-center bg-brand-black px-12 text-brand-white"
    >
      <div className="overflow-hidden text-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={activeMessage}
            aria-live="polite"
            className="font-sans text-[9px] font-medium uppercase tracking-[0.16em] sm:text-[10px] sm:tracking-[0.2em]"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            {activeMessage === 1 ? (
              <Link href="/new-arrivals" className="underline underline-offset-4">
                {messages[activeMessage]}
              </Link>
            ) : (
              messages[activeMessage]
            )}
          </motion.p>
        </AnimatePresence>
      </div>
      <button
        type="button"
        aria-label={
          isPaused ? "Resume announcement rotation" : "Pause announcement rotation"
        }
        aria-pressed={isPaused}
        className="absolute right-3 inline-flex size-7 items-center justify-center text-brand-white/80 transition-colors hover:text-brand-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-white sm:right-6"
        onClick={() => setIsPaused((paused) => !paused)}
      >
        {isPaused ? <Play aria-hidden="true" size={12} /> : <Pause aria-hidden="true" size={12} />}
      </button>
    </aside>
  );
}
