"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "@/lib/site";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export default function HorizontalServices() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    // Horizontal pin only on large screens + when motion is allowed
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current!;
      const getDistance = () => el.scrollWidth - window.innerWidth + 80;
      gsap.to(el, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => "+=" + getDistance(),
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={section}
      className="relative overflow-hidden bg-ink py-20 text-white lg:h-screen lg:py-0"
      aria-label="Our services"
    >
      <div
        ref={track}
        className="flex flex-col gap-6 px-5 lg:h-screen lg:flex-row lg:items-center lg:gap-8 lg:px-0 lg:pl-[max(2.5rem,calc((100vw-1200px)/2))]"
      >
        {/* Intro panel */}
        <div className="shrink-0 lg:w-[38vw] lg:pr-8">
          <span className="eyebrow text-orange">Comprehensive Home Care</span>
          <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-white md:text-6xl">
            The full spectrum of care, <em className="text-orange">tailored</em> to your family.
          </h2>
          <p className="mt-6 max-w-md text-white/70">
            From skilled nursing to companion care, we provide the full spectrum of in-home
            healthcare services tailored to your family&rsquo;s needs.
          </p>
          <p className="mt-8 hidden items-center gap-3 text-sm uppercase tracking-[0.16em] text-white/50 lg:flex">
            Drag / scroll to explore
            <svg className="h-4 w-8" viewBox="0 0 40 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M0 8h36M30 2l6 6-6 6" /></svg>
          </p>
        </div>

        {/* Service panels — mobile: image + text card / desktop: immersive overlay */}
        {services.map((s, i) => (
          <Link
            key={s.slug}
            href={`/services/${s.slug}`}
            className="group relative flex shrink-0 flex-col overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.06] lg:h-[68vh] lg:w-[46vw] lg:border-0"
          >
            <div className="relative h-56 shrink-0 overflow-hidden sm:h-72 lg:h-full">
              <Image
                src={s.image}
                alt={s.alt}
                fill
                sizes="(max-width:1023px) 92vw, 46vw"
                className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
              />
              {/* flat overlay only on desktop (text sits over image there) */}
              <div className="absolute inset-0 hidden bg-ink/45 lg:block" />
            </div>
            <div className="relative flex flex-1 flex-col p-6 sm:p-7 lg:absolute lg:inset-x-0 lg:bottom-0 lg:flex-none lg:p-10">
              <span className="font-display text-sm font-bold text-orange">0{i + 1}</span>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-white md:text-4xl">
                {s.title}
              </h3>
              <p className="mt-2.5 max-w-md text-[0.95rem] leading-relaxed text-white/75 md:text-base">
                {s.short}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-orange">
                Explore
                <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            </div>
          </Link>
        ))}

        {/* Tail CTA panel */}
        <div className="flex shrink-0 flex-col justify-center rounded-[24px] border border-white/15 p-8 lg:h-[68vh] lg:w-[32vw]">
          <h3 className="font-display text-3xl font-bold text-white">
            Not sure which service fits?
          </h3>
          <p className="mt-4 text-white/70">
            Our care coordinators will build a personalized care plan at no cost.
          </p>
          <Link href="/contact" className="btn-primary mt-7 self-start">
            Get Your Free Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
