import type { Metadata } from "next";
import Image from "next/image";
import { Reveal, Parallax } from "@/components/Animate";
import CTA from "@/components/CTA";
import { coreValues, values } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Andora | RN-Led Private Duty Home Care in Houston",
  description:
    "Houston's trusted RN-led private duty home health care provider. Founded by a registered nurse to bridge hospital-level expertise with compassionate in-home support.",
};

export default function AboutPage() {
  return (
    <>
      <section className="overflow-hidden bg-white py-section">
        <div className="container grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">About Andora</p>
            <h1 className="mt-4 text-4xl leading-tight text-navy md:text-[3.4rem]">
              Founded by a nurse. Built for <em className="italic text-amber">families</em>.
            </h1>
            <p className="lead mt-6 max-w-prose">
              Houston&rsquo;s trusted RN-led private duty home health care provider. Founded by a
              registered nurse to bridge hospital-level expertise with compassionate in-home
              support — providing affordable elderly care and elder care services across Houston.
            </p>
            <p className="mt-4 max-w-prose text-navy-70">
              At Andora, private duty care is handled with intention and attention to detail. Our
              approach prioritizes consistency, clear communication, and dependable support that
              families can rely on day to day.
            </p>
          </Reveal>
          <div className="lg:col-span-6">
            <Parallax speed={0.06} className="overflow-hidden rounded-[28px] shadow-float">
              <Image
                src="/img/home-personal.jpg"
                alt="Andora Home Care professionals providing compassionate care"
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

      {/* Core values */}
      <section className="bg-cream py-section">
        <div className="container">
          <Reveal className="section-head text-center">
            <p className="eyebrow justify-center">Our Core Values</p>
            <h2 className="mt-4 text-4xl md:text-5xl">What guides everything we do.</h2>
            <p className="lead mx-auto mt-5">
              These core values guide everything we do, from the care we provide to the
              relationships we build.
            </p>
          </Reveal>
          <Reveal stagger={0.1} className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((v) => (
              <div key={v.title} className="rounded-2xl bg-white p-7 shadow-card">
                <h3 className="text-2xl text-navy">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-70">{v.body}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Why families trust */}
      <section className="py-section">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">Why Families Trust Andora</p>
            <h2 className="mt-4 text-4xl md:text-5xl">
              A standard of care you can <em className="italic text-amber">feel</em>.
            </h2>
          </Reveal>
          <Reveal stagger={0.08} className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-navy/8 bg-white p-7">
                <h3 className="text-xl text-navy">{v.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-navy-70">{v.body}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <CTA
        title="Care built around your family."
        body="Providing compassionate, professional home healthcare services to families across Greater Houston. Reach out today for a free consultation."
      />
    </>
  );
}
