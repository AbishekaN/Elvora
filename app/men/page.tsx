import { Suspense } from "react";
import Catalogue from "@/components/catalogue/Catalogue";
export const metadata = { title: "Men | ELVORA", description: "Explore the ELVORA men collection." };
export default function MenPage() { return <Suspense fallback={<main className="pt-[var(--header-height)] p-12">Loading collection…</main>}><Catalogue title="Men" eyebrow="The men’s edit" category="Men" /></Suspense>; }
