import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/Animate";
import CTA from "@/components/CTA";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Home Care Services in Houston",
  description:
    "From skilled nursing to companion care, we offer affordable elderly care in Houston tailored to your unique needs. Explore our full range of in-home care services for seniors.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-cream py-section">
        <div className="container">
          <Reveal className="section-head text-center">
            <p className="eyebrow justify-center">Comprehensive Home Care Services</p>
            <h1 className="mt-4 text-5xl md:text-6xl">
              Types of home care <em className="italic text-amber">for seniors</em>.
            </h1>
            <p className="lead mx-auto mt-5">
              From skilled nursing to companion care, we offer affordable elderly care in Houston
              tailored to your unique needs. Explore our full range of in-home care services and
              find the right fit for your family.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-section">
        <div className="container flex flex-col gap-6">
          <Reveal stagger={0.12}>
            {services.map((s, i) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group grid items-center gap-8 overflow-hidden rounded-[26px] border border-navy/8 bg-white shadow-card transition-all duration-500 ease-smooth hover:shadow-cardHover md:grid-cols-12"
              >
                <div className={`relative aspect-[16/10] overflow-hidden md:col-span-5 md:aspect-auto md:h-full md:min-h-[280px] ${i % 2 ? "md:order-2" : ""}`}>
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(max-width: 767px) 92vw, 40vw"
                    className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
                  />
                </div>
                <div className="p-8 md:col-span-7 md:p-12">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-amber">
                    0{i + 1}
                  </p>
                  <h2 className="mt-3 text-3xl text-navy md:text-4xl">{s.title}</h2>
                  <p className="mt-4 max-w-prose text-navy-70">{s.short}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.1em] text-amber">
                    Explore this service
                    <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </span>
                </div>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <CTA />
    </>
  );
}
