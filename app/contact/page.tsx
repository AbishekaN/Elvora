import ContactForm from "@/components/service/ContactForm";
export const metadata = { title: "Contact | ELVORA", description: "Contact ELVORA." };
export default function ContactPage() { return <main className="pt-[var(--header-height)] px-5 py-16 sm:px-8 lg:px-12 lg:py-24"><div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[1fr_1fr]"><div><p className="font-sans text-[9px] uppercase tracking-[0.18em] text-brand-black/55">Customer service</p><h1 className="mt-3 font-heading text-6xl">Contact</h1></div><ContactForm /></div></main>; }
