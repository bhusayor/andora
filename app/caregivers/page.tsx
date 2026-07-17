import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal, Parallax } from "@/components/Animate";
import { caregiverRequirements, caregiverBenefits, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers at Andora Home Care | Join Our Team in Houston",
  description:
    "Join Andora Home Care in Houston. We're hiring compassionate RNs, LVNs, CNAs, and home health aides. Competitive pay, flexible scheduling, and career growth. Apply today.",
};

export default function CaregiversPage() {
  return (
    <>
      <section className="overflow-hidden bg-white py-section">
        <div className="container grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">Careers at Andora Home Care</p>
            <h1 className="mt-4 text-4xl leading-tight text-navy md:text-[3.4rem]">
              Join our compassionate <em className="italic text-amber">team</em>.
            </h1>
            <p className="lead mt-6 max-w-prose">
              Make a meaningful difference in people&rsquo;s lives. We&rsquo;re looking for
              compassionate, dedicated home care professionals to join our team in Houston, TX and
              surrounding areas.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/contact" className="btn-primary">View Open Positions</Link>
              <a href={site.phoneHref} className="btn-outline">Call {site.phone}</a>
            </div>
          </Reveal>
          <div className="lg:col-span-6">
            <Parallax speed={0.06} className="overflow-hidden rounded-[28px] shadow-float">
              <Image
                src="/img/advanced_care.jpg"
                alt="Professional healthcare team ready to provide compassionate care"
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

      {/* Why work here */}
      <section className="bg-navy py-section text-cream">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow text-amber-bright">Why Choose a Career with Andora</p>
            <h2 className="mt-4 text-4xl text-cream md:text-5xl">
              A team that values <em className="italic text-amber-bright">you</em>.
            </h2>
            <p className="mt-5 max-w-prose text-cream/75">
              We hire caregivers who share our commitment to excellence, compassion, and
              professionalism. If you&rsquo;re dedicated to making a real impact in people&rsquo;s
              lives, we want to hear from you.
            </p>
          </Reveal>
          <Reveal stagger={0.1} className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {caregiverBenefits.map((b) => (
              <div key={b.title} className="rounded-2xl border border-cream/12 bg-white/5 p-7">
                <h3 className="text-xl text-cream">{b.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-cream/70">{b.body}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-section">
        <div className="container grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Qualified Caregivers</p>
            <h2 className="mt-4 text-4xl md:text-5xl">What we look for.</h2>
            <p className="lead mt-6 max-w-prose">
              Every member of our team is chosen through a careful screening process and supported
              by clear standards of care.
            </p>
            <Link href="/contact" className="btn-primary mt-8">Apply Today</Link>
          </Reveal>
          <Reveal stagger={0.06} className="grid gap-3 lg:col-span-7">
            {caregiverRequirements.map((r) => (
              <div key={r} className="flex items-center gap-3 rounded-xl border border-navy/8 bg-white px-5 py-4">
                <svg className="h-5 w-5 shrink-0 text-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                <span className="text-navy">{r}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Closing band */}
      <section className="pb-section">
        <div className="container">
          <Reveal className="rounded-[32px] bg-cream px-6 py-16 text-center md:px-16">
            <h2 className="mx-auto max-w-2xl text-3xl md:text-4xl">
              Take the first step toward a rewarding career in home healthcare.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-navy-70">
              Browse our current openings or send us your resume directly. We&rsquo;re always
              looking for talented, compassionate healthcare professionals to join the Andora family.
            </p>
            <Link href="/contact" className="btn-primary mt-8">View Open Positions</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
