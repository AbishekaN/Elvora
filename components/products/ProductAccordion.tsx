"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Product } from "@/types/product";

export default function ProductAccordion({ product }: { product: Product }) {
  const [open, setOpen] = useState<string | null>("Product details");
  const sections = [
    { title: "Product details", body: product.details?.length ? product.details.map((item) => <p key={item}>{item}</p>) : <p>Considered proportions and refined finishing.</p> },
    { title: "Materials and care", body: product.materials?.length ? product.materials.map((item) => <p key={item}>{item}</p>) : <p>Composition and care information will be confirmed with the garment label. Demo policy.</p> },
    { title: "Delivery and returns", body: <><p>Demo policy: Standard delivery 2–4 working days.</p><p className="mt-2">Returns accepted within 30 days in original condition.</p></> },
    { title: "Size and fit", body: <p>Demo fit information: designed for a regular fit. Consult the size guide for garment measurements.</p> },
  ];

  return (
    <div className="mt-8 border-t border-brand-black/15">
      {sections.map((section) => {
        const expanded = open === section.title;
        const id = `accordion-${section.title.replaceAll(" ", "-").toLowerCase()}`;
        return (
          <div key={section.title} className="border-b border-brand-black/15">
            <button type="button" id={`${id}-button`} aria-expanded={expanded} aria-controls={id} className="flex min-h-14 w-full items-center justify-between text-left font-sans text-[10px] uppercase tracking-[0.14em]" onClick={() => setOpen(expanded ? null : section.title)}>
              {section.title}
              <ChevronDown aria-hidden="true" className={`transition-transform ${expanded ? "rotate-180" : ""}`} size={16} />
            </button>
            <AnimatePresence initial={false}>
              {expanded ? (
                <motion.div id={id} role="region" aria-labelledby={`${id}-button`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                  <div className="pb-5 font-sans text-xs leading-6 text-brand-black/65">{section.body}</div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
