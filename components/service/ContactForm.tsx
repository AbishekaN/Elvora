"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!data.get("name") || !data.get("email") || !data.get("subject") || !data.get("message")) {
      setError("Please complete every field.");
      return;
    }
    setError("");
    setSubmitting(true);
    setSubmitting(false);
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {(["name", "email", "subject"] as const).map((field) => (
        <label key={field} className="block font-sans text-[10px] uppercase tracking-[0.14em]">{field}<input name={field} type={field === "email" ? "email" : "text"} required className="mt-2 min-h-12 w-full border border-brand-black/25 bg-transparent px-3 font-sans text-sm normal-case tracking-normal" /></label>
      ))}
      <label className="block font-sans text-[10px] uppercase tracking-[0.14em]">Message<textarea name="message" required rows={6} className="mt-2 w-full border border-brand-black/25 bg-transparent p-3 font-sans text-sm normal-case tracking-normal" /></label>
      {error ? <p role="alert" className="font-sans text-xs text-red-700">{error}</p> : null}
      <p className="font-sans text-xs text-brand-black/60">Submission is unavailable until a secure contact destination is configured.</p>
      <button type="submit" disabled={submitting} className="min-h-12 w-full bg-brand-black px-5 font-sans text-[10px] uppercase tracking-[0.16em] text-brand-white disabled:opacity-50">Submit request</button>
    </form>
  );
}
