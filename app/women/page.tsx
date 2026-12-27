import { Suspense } from "react";
import Catalogue from "@/components/catalogue/Catalogue";

export const metadata = { title: "Women | ELVORA", description: "Explore the ELVORA women collection." };
export default function WomenPage() {
  return <Suspense fallback={<main className="pt-[var(--header-height)] p-12">Loading collection…</main>}><Catalogue title="Women" eyebrow="The women’s edit" category="Women" /></Suspense>;
}
