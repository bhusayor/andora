import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Reveal, Parallax } from "@/components/Animate";
import CTA from "@/components/CTA";
import { services, serviceDetails, site } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.short,
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = services.find((s) => s.slug === params.slug);
  const detail = serviceDetails[params.slug];
  if (!service || !detail) notFound();

  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden bg-white py-section">
        <div className="container grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">{service.title}</p>
            <h1 className="mt-4 text-4xl leading-tight text-navy md:text-[3.4rem]">
              {detail.headline}
            </h1>
            <p className="lead mt-6 max-w-prose">{detail.intro}</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/contact" className="btn-primary">
                Schedule Free Consultation
              </Link>
              <a href={site.phoneHref} className="btn-outline">
                Call {site.phone}
              </a>
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            <Parallax speed={0.06} className="overflow-hidden rounded-[28px] shadow-float">
              <Image
                src={service.image}
                alt={service.alt}
                width={1200}
                height={900}
                priority
                sizes="(max-width: 1023px) 92vw, 46vw"
                className="h-full w-full object-cover"
              />
            </Parallax>
          </div>
        </div>
      </section>

      {/* What we provide */}
      <section className="bg-cream py-section">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">What We Provide</p>
            <h2 className="mt-4 text-4xl md:text-5xl">Care built around one person.</h2>
          </Reveal>
          <Reveal stagger={0.1} className="mt-12 grid gap-5 md:grid-cols-2">
            {detail.provides.map((p) => (
              <div key={p.title} className="rounded-2xl bg-white p-7 shadow-card">
                <h3 className="text-xl text-navy">{p.title}</h3>
                <p className="mt-2.5 leading-relaxed text-navy-70">{p.body}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Conditions / list */}
      <section className="py-section">
        <div className="container grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">{detail.listTitle}</p>
            <h2 className="mt-4 text-4xl md:text-5xl">
              Specialized, <em className="italic text-amber">experienced</em> support.
            </h2>
            <p className="lead mt-6 max-w-prose">
              Care is customized based on clinical needs, routines, and personal preferences —
              not one-size-fits-all schedules.
            </p>
          </Reveal>
          <Reveal stagger={0.06} className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {detail.list.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-xl border border-navy/8 bg-white px-5 py-4">
                <svg className="h-5 w-5 shrink-0 text-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                <span className="text-navy">{item}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Other services */}
      <section className="bg-soft py-section">
        <div className="container">
          <Reveal className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Explore More</p>
              <h2 className="mt-3 text-3xl md:text-4xl">Other ways we help</h2>
            </div>
            <Link href="/services" className="btn-outline hidden sm:inline-flex">
              All services
            </Link>
          </Reveal>
          <Reveal stagger={0.08} className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services
              .filter((s) => s.slug !== service.slug)
              .map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group rounded-2xl border border-navy/8 bg-white p-6 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card"
                >
                  <h3 className="text-lg text-navy">{s.title}</h3>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-wider text-amber">
                    Learn more
                    <svg className="h-3 w-3 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </span>
                </Link>
              ))}
          </Reveal>
        </div>
      </section>

      <CTA />
    </>
  );
}
