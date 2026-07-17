import Link from "next/link";
import Image from "next/image";
import { Reveal, Parallax } from "@/components/Animate";
import Hero from "@/components/Hero";
import HorizontalServices from "@/components/HorizontalServices";
import ProcessTimeline from "@/components/ProcessTimeline";
import AutoVideo from "@/components/AutoVideo";
import CTA from "@/components/CTA";
import WhyTrust from "@/components/WhyTrust";
import FAQ from "@/components/FAQ";
import { site, serviceAreas } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* ============ IMAGE HERO ============ */}
      <Hero />

      {/* ============ FOUNDER'S NOTE (editorial split) ============ */}
      <section className="py-section">
        <div className="container grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Portrait with badge */}
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div className="frame">
                <Image
                  src="/img/home-personal.jpg"
                  alt="An Andora registered nurse caring for a client at home"
                  width={900}
                  height={1040}
                  sizes="(max-width: 1023px) 92vw, 40vw"
                  className="aspect-[4/5] h-full w-full object-cover"
                />
              </div>
              <div className="data-card absolute -bottom-5 -right-3 md:-right-6">
                <p className="font-display text-2xl font-bold text-navy">RN-Founded</p>
                <p className="mt-1 text-[0.72rem] text-warmgray">Registered-nurse leadership</p>
              </div>
            </div>
          </Reveal>

          {/* Statement */}
          <Reveal className="lg:col-span-7">
            <span className="eyebrow">Founded by a nurse</span>
            <blockquote className="relative mt-6">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-1 -top-10 font-display text-[8rem] leading-none text-amber/15 md:-top-16 md:text-[11rem]"
              >
                &ldquo;
              </span>
              <p className="relative font-display text-2xl font-bold leading-[1.4] text-navy md:text-[2.1rem] md:leading-[1.38]">
                Andora was founded by a registered nurse to bridge hospital-level expertise with
                compassionate in-home support — so the people you love can heal, and simply live,
                right where they belong.
              </p>
            </blockquote>

            <div className="mt-8 flex items-center gap-4 border-t border-cream-deep pt-6">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-navy text-sm font-semibold text-white">
                A
              </span>
              <div>
                <p className="font-semibold text-navy">The Andora Care Team</p>
                <p className="text-sm text-warmgray">Private Duty Nursing · Houston, TX</p>
              </div>
              <Link href="/about" className="btn-outline ml-auto hidden sm:inline-flex">
                Our approach
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ HORIZONTAL-PINNED SERVICES ============ */}
      <HorizontalServices />

      {/* ============ PARALLAX VIDEO BREAK ============ */}
      <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-ink text-white">
        <AutoVideo
          src="/video/story-garden.mp4"
          poster="/img/web-garden.jpg"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/70" aria-hidden="true" />
        <div className="container relative z-10 py-24">
          <Parallax speed={0.12}>
            <span className="eyebrow text-amber-bright">Why recovery at home works</span>
            <p className="mt-6 max-w-4xl font-display text-3xl font-bold leading-[1.28] text-white md:text-5xl md:leading-[1.25]">
              Patients who recover at home with skilled nursing support have lower readmission
              rates, fewer complications, and faster recovery times.
            </p>
            <p className="mt-6 max-w-xl text-white/70">
              Our home health care providers bring hospital-level expertise directly to your
              bedside — where healing happens best.
            </p>
          </Parallax>
        </div>
      </section>

      {/* ============ WHY FAMILIES TRUST ANDORA (scroll-spy) ============ */}
      <WhyTrust />

      {/* ============ PROCESS TIMELINE (scroll progress) ============ */}
      <section className="py-section">
        <div className="container">
          <Reveal className="section-head text-center">
            <span className="eyebrow justify-center">Getting Started Is Easy</span>
            <h2 className="mt-4 text-4xl md:text-5xl">From your first call to ongoing care.</h2>
            <p className="lead mx-auto mt-5">
              Every care plan is customized to your loved one&rsquo;s needs, routines, and
              preferences. Here&rsquo;s how we get started.
            </p>
          </Reveal>
          <ProcessTimeline />
        </div>
      </section>

      {/* ============ SERVICE AREAS + MAP ============ */}
      <section className="bg-ink py-section text-white">
        <div className="container grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <span className="eyebrow text-amber-bright">Serving Houston &amp; Surrounding Communities</span>
            <h2 className="mt-4 text-4xl text-white md:text-5xl">
              Care that comes to your <em className="italic text-orange">doorstep</em>.
            </h2>
            <p className="mt-6 max-w-prose text-white/70">
              We provide comprehensive home care services throughout the Houston metropolitan
              area. No matter where you live, our dedicated caregivers are ready to bring
              professional, compassionate care to your doorstep.
            </p>

            <p className="mt-8 text-sm font-medium uppercase tracking-[0.14em] text-white/50">
              Our coverage includes, but is not limited to:
            </p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {serviceAreas.map((area) => (
                <li key={area} className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white">
                  <svg className="h-4 w-4 shrink-0 text-amber-bright" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                  {area}
                </li>
              ))}
            </ul>

            <p className="mt-6 text-sm text-white/50">
              Don&rsquo;t see your area listed? Call us at {site.phone} to confirm service
              availability in your neighborhood.
            </p>
          </Reveal>

          {/* Google Map */}
          <Reveal className="lg:col-span-6">
            <div className="overflow-hidden rounded-[24px] border border-white/12 shadow-float">
              <iframe
                title="Andora Home Care service area — Houston, TX"
                src="https://www.google.com/maps?q=5718%20Westheimer%20Rd%2C%20Suite%201000%2C%20Houston%2C%20TX%2077057&z=11&output=embed"
                width="100%"
                height="440"
                style={{ border: 0, display: "block" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <FAQ />

      <CTA />
    </>
  );
}
