"use client";

import { ArrowRight } from "lucide-react";
import { useState, type FormEvent } from "react";

export default function Newsletter() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get("email");
    const consent = formData.get("consent");
    if (typeof email !== "string" || !email.trim() || !consent) {
      setStatus("Enter an email address and provide consent.");
      return;
    }
    setLoading(true);
    setStatus("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, consent: true }),
      });
      const result = (await response.json()) as { message?: string };
      setStatus(result.message || (response.ok ? "Subscription submitted." : "Unable to submit."));
    } catch {
      setStatus("Unable to submit. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="newsletter"
      className="scroll-mt-24 bg-brand-ivory px-4 py-16 sm:px-8 sm:py-20 lg:px-12"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-brand-black/55">
          A considered note, now and then
        </p>
        <h2 className="mt-3 font-heading text-4xl sm:text-5xl">
          Stay in the know
        </h2>
        <p className="mx-auto mt-3 max-w-md font-sans text-xs leading-6 text-brand-black/60 sm:text-sm">
          New arrivals, thoughtful stories and a little inspiration for the
          season ahead.
        </p>
        <form
          id="newsletter-form"
          className="mx-auto mt-7 flex max-w-lg flex-col gap-3 sm:flex-row sm:gap-0"
          onSubmit={handleSubmit}
        >
          <label className="sr-only" htmlFor="newsletter-email">
            Email address
          </label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Your email address"
            required
            className="min-h-12 min-w-0 flex-1 border border-brand-black/25 bg-transparent px-4 font-sans text-xs placeholder:text-brand-black/45 focus:border-brand-black focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-12 items-center justify-center gap-3 bg-brand-black px-6 font-sans text-[9px] uppercase tracking-[0.16em] text-brand-white transition-colors hover:bg-brand-black/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-black"
          >
            {loading ? "Submitting…" : "Sign up"}
            <ArrowRight aria-hidden="true" size={15} strokeWidth={1.4} />
          </button>
        </form>
        <label className="mt-4 inline-flex items-center gap-2 font-sans text-[10px] text-brand-black/60">
          <input name="consent" type="checkbox" required form="newsletter-form" />
          I consent to ELVORA contact me about news and collections.
        </label>
        <p aria-live="polite" className="mt-3 min-h-5 font-sans text-xs text-brand-black/65">
          {status}
        </p>
      </div>
    </section>
  );
}
