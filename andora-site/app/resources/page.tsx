import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Animate";
import CTA from "@/components/CTA";
import { resourceGuides, externalResources, faqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Home Care Resources & FAQs",
  description:
    "Learn what is home care for elderly, how to pay for home care services, signs your loved one needs home care, and more. Free guides, FAQs, and resources from Houston's trusted home care agency.",
};

export default function ResourcesPage() {
  return (
    <>
      <section className="bg-cream py-section">
        <div className="container">
          <Reveal className="section-head text-center">
            <p className="eyebrow justify-center">Resources &amp; Support</p>
            <h1 className="mt-4 text-5xl md:text-6xl">
              Guidance for your <em className="italic text-amber">caregiving journey</em>.
            </h1>
            <p className="lead mx-auto mt-5">
              Learn what home care for the elderly involves, how to pay for home care services,
              signs your loved one needs home care, and more. All resources are provided free of
              charge to help support you and your family.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Care guides */}
      <section className="py-section">
        <div className="container">
          <Reveal className="mb-10">
            <p className="eyebrow">Care Guides &amp; Articles</p>
            <h2 className="mt-3 text-3xl md:text-4xl">Understanding senior care options at home</h2>
          </Reveal>
          <Reveal stagger={0.08} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {resourceGuides.map((g) => (
              <article key={g.title} className="group flex flex-col rounded-2xl border border-navy/8 bg-white p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card">
                <h3 className="text-xl text-navy">{g.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-70">{g.body}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-wider text-amber">
                  Read guide
                  <svg className="h-3 w-3 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </span>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* External resources */}
      <section className="bg-soft py-section">
        <div className="container">
          <Reveal className="mb-10">
            <p className="eyebrow">Downloadable Resources</p>
            <h2 className="mt-3 text-3xl md:text-4xl">Trusted external support</h2>
          </Reveal>
          <Reveal stagger={0.06} className="grid gap-4 md:grid-cols-2">
            {externalResources.map((r) => (
              <div key={r.title} className="flex items-start gap-4 rounded-2xl bg-white p-6 shadow-card">
                <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-soft">
                  <svg className="h-5 w-5 text-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /></svg>
                </span>
                <div>
                  <h3 className="font-semibold text-navy">{r.title}</h3>
                  <p className="mt-1 text-sm text-navy-70">{r.note}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-section">
        <div className="container grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Frequently Asked Questions</p>
            <h2 className="mt-4 text-4xl md:text-5xl">Common questions.</h2>
            <p className="lead mt-5">
              Get answers to the most common questions about our home healthcare services.
            </p>
            <Link href="/contact" className="btn-outline mt-8">Still have questions?</Link>
          </Reveal>
          <Reveal stagger={0.1} className="lg:col-span-8">
            <div className="divide-y divide-cream-deep border-y border-cream-deep">
              {faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-navy">
                    {f.q}
                    <svg className="h-5 w-5 shrink-0 text-amber transition-transform duration-300 group-open:rotate-45" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
                  </summary>
                  <p className="mt-3 max-w-prose text-navy-70">{f.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CTA />
    </>
  );
}
