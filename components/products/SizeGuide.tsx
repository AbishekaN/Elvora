"use client";

import { useState } from "react";
import { X } from "lucide-react";
import AccessibleDialog from "@/components/ui/AccessibleDialog";

interface SizeGuideProps {
  open: boolean;
  onClose: () => void;
}

const rows = [
  { size: "XS", chest: "82", waist: "64" },
  { size: "S", chest: "88", waist: "70" },
  { size: "M", chest: "94", waist: "76" },
  { size: "L", chest: "100", waist: "82" },
  { size: "XL", chest: "106", waist: "88" },
];

export default function SizeGuide({ open, onClose }: SizeGuideProps) {
  const [unit, setUnit] = useState<"cm" | "in">("cm");
  const convert = (value: string) => unit === "cm" ? value : (Number(value) / 2.54).toFixed(1);

  return (
    <AccessibleDialog open={open} label="Size guide" onClose={onClose} placement="bottom" className="fixed inset-0 z-[70] m-0 h-dvh max-h-none w-full max-w-none border-0 bg-transparent p-0 backdrop:bg-black/55" contentClassName="absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto bg-brand-ivory px-5 pb-8 pt-5 text-brand-black sm:left-1/2 sm:w-[38rem] sm:-translate-x-1/2 sm:px-8">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-sans text-[9px] uppercase tracking-[0.18em] text-brand-black/55">Garment measurements</p>
          <h2 className="mt-1 font-heading text-4xl">Size guide</h2>
        </div>
        <button type="button" aria-label="Close size guide" className="inline-flex size-11 items-center justify-center" onClick={onClose}><X aria-hidden="true" size={20} /></button>
      </div>
      <p className="mt-4 font-sans text-xs leading-5 text-brand-black/60">Sample demo measurements, not a guarantee of fit.</p>
      <div className="mt-5 flex gap-2" aria-label="Measurement unit">
        {(["cm", "in"] as const).map((option) => (
          <button key={option} type="button" aria-pressed={unit === option} className={`min-h-10 px-4 border font-sans text-xs ${unit === option ? "border-brand-black bg-brand-black text-brand-white" : "border-brand-black/25"}`} onClick={() => setUnit(option)}>{option === "cm" ? "Centimetres" : "Inches"}</button>
        ))}
      </div>
      <table className="mt-6 w-full border-collapse text-left font-sans text-sm">
        <thead><tr className="border-b border-brand-black/20"><th className="py-3 font-normal">Size</th><th>Chest ({unit})</th><th>Waist ({unit})</th></tr></thead>
        <tbody>{rows.map((row) => <tr key={row.size} className="border-b border-brand-black/10"><th className="py-4 font-medium">{row.size}</th><td>{convert(row.chest)}</td><td>{convert(row.waist)}</td></tr>)}</tbody>
      </table>
    </AccessibleDialog>
  );
}
