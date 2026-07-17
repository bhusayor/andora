"use client";

import { useState, type FormEvent } from "react";
import { services } from "@/lib/site";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    // No backend wired yet — simulate a successful submission.
    // Replace with a real POST to your form handler / API route.
    try {
      await new Promise((r) => setTimeout(r, 700));
      setStatus("sent");
      (e.target as HTMLFormElement).reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-success/30 bg-success/8 p-8 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-success/15">
          <svg className="h-7 w-7 text-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
        </div>
        <h3 className="mt-5 text-2xl text-navy">Message sent successfully!</h3>
        <p className="mt-2 text-navy-70">We&rsquo;ll get back to you within 24 hours.</p>
        <button onClick={() => setStatus("idle")} className="btn-outline mt-6">
          Send another message
        </button>
      </div>
    );
  }

  const field =
    "w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-navy placeholder:text-warmgray/70 transition-colors focus:border-amber";

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-navy">Full name</span>
          <input required name="name" type="text" placeholder="Jane Doe" className={field} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-navy">Phone</span>
          <input required name="phone" type="tel" placeholder="(346) 000-0000" className={field} />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-navy">Email</span>
        <input required name="email" type="email" placeholder="you@example.com" className={field} />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-navy">Service interested in</span>
        <select name="service" className={field} defaultValue="">
          <option value="" disabled>Select a service…</option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>{s.title}</option>
          ))}
          <option value="Not sure yet">Not sure yet</option>
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-navy">How can we help?</span>
        <textarea required name="message" rows={4} placeholder="Tell us about your care needs..." className={field} />
      </label>

      {status === "error" && (
        <p className="text-sm text-amber">Something went wrong. Please try again or call us directly.</p>
      )}

      <button type="submit" disabled={status === "sending"} className="btn-primary justify-center disabled:opacity-70">
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>
      <p className="text-xs text-warmgray">
        By submitting this form, you agree to our privacy policy and consent to be contacted.
      </p>
    </form>
  );
}
