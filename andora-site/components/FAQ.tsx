"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { Reveal } from "./Animate";
import { faqs } from "@/lib/site";

function Item({
  q,
  a,
  open,
  onToggle,
}: {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
}) {
  const body = useRef<HTMLDivElement>(null);
  return (
    <div
      className={`overflow-hidden rounded-2xl border bg-white transition-colors duration-300 ${
        open ? "border-orange/40 shadow-card" : "border-cream-deep"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left md:px-7"
      >
        <span className={`text-lg font-semibold transition-colors ${open ? "text-orange" : "text-navy"}`}>
          {q}
        </span>
        <span
          className={`relative grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${
            open ? "rotate-45 bg-orange text-white" : "bg-sky text-navy"
          }`}
          aria-hidden="true"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
        </span>
      </button>
      <div
        style={{ maxHeight: open ? `${body.current?.scrollHeight ?? 400}px` : "0px" }}
        className="transition-[max-height] duration-500 ease-smooth"
      >
        <div ref={body} className="px-6 pb-6 md:px-7">
          <p className="max-w-2xl leading-relaxed text-navy-70">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section className="py-section">
      <div className="container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">Frequently Asked Questions</span>
          <h2 className="mt-4 text-4xl md:text-5xl">
            Answers for your <em className="italic text-orange">family</em>.
          </h2>
          <p className="lead mx-auto mt-5">
            Get answers to the most common questions about our home healthcare services.
          </p>
        </Reveal>

        <Reveal stagger={0.08} className="mx-auto mt-12 flex max-w-3xl flex-col gap-4">
          {faqs.map((f, i) => (
            <Item
              key={f.q}
              q={f.q}
              a={f.a}
              open={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </Reveal>

        <Reveal className="mx-auto mt-10 flex max-w-3xl flex-col items-center justify-between gap-4 rounded-2xl bg-navy px-7 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-cream/85">Still have questions? Our care coordinators are here to help.</p>
          <Link href="/contact" className="btn-primary shrink-0">
            Speak to a Care Specialist
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
