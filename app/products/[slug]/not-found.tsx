import Link from "next/link";

export default function ProductNotFound() {
  return (
    <main className="flex min-h-[70dvh] flex-col items-center justify-center px-5 text-center">
      <p className="font-sans text-[9px] uppercase tracking-[0.18em] text-brand-black/55">ELVORA</p>
      <h1 className="mt-3 font-heading text-5xl">Product not found</h1>
      <p className="mt-4 max-w-md font-sans text-sm leading-6 text-brand-black/60">This piece may no longer be in the collection.</p>
      <Link href="/" className="mt-7 border-b border-brand-black pb-1 font-sans text-[10px] uppercase tracking-[0.15em]">Return home</Link>
    </main>
  );
}
