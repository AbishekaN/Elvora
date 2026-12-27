import { Suspense } from "react";
import Catalogue from "@/components/catalogue/Catalogue";
export const metadata = { title: "New Arrivals | ELVORA", description: "Discover newly configured ELVORA arrivals." };
export default function NewArrivalsPage() { return <Suspense fallback={<main className="pt-[var(--header-height)] p-12">Loading collection…</main>}><Catalogue title="New Arrivals" eyebrow="Just landed" newArrivals /></Suspense>; }
