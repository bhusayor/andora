"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const tags = ["State-Licensed Provider", "24/7 Care", "Experienced Team", "Background Checked"];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-anim", {
        y: 34,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.1,
        delay: 0.1,
      });
      gsap.to(imageRef.current, {
        yPercent: -6,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden bg-white pb-20 pt-14 md:pb-28 md:pt-20">
      <div className="container grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Text — left */}
        <div className="lg:col-span-6 lg:pr-6">
          <h1 className="hero-anim font-display text-[2.6rem] font-black leading-[1.08] text-navy md:text-[3.7rem] md:leading-[1.07]">
            Private Duty Home Health Care in <em>Houston</em>
          </h1>

          <p className="hero-anim mt-7 max-w-[46ch] text-[1.05rem] leading-[1.75] text-navy-70">
            At Andora, private duty care is handled with intention and attention to detail — with
            consistency, clear communication, and dependable support your family can rely on day to
            day.
          </p>

          {/* CTAs — always side by side */}
          <div className="hero-anim mt-9 flex flex-row items-stretch gap-3">
            <Link href="/contact" className="btn-primary flex-1 px-5 text-center">
              Speak to a Care Specialist
            </Link>
            <Link href="/contact" className="btn-outline flex-1 px-5 text-center">
              Schedule Free Assessment
            </Link>
          </div>

          {/* Trust tags — separated with a divider for breathing room */}
          <ul className="hero-anim mt-10 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-cream-deep pt-8">
            {tags.map((t) => (
              <li key={t} className="flex items-center gap-2.5 text-sm font-medium text-navy-70">
                <svg className="h-4 w-4 shrink-0 text-orange" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Image — right */}
        <div className="hero-anim relative lg:col-span-6">
          <div ref={imageRef} className="relative will-change-transform">
            <div className="frame">
              <Image
                src="/img/advanced_care.jpg"
                alt="An Andora nurse providing warm, attentive private duty care to an elderly client at home in Houston"
                width={1100}
                height={1150}
                priority
                quality={90}
                sizes="(max-width: 1023px) 92vw, 46vw"
                className="aspect-[4/5] h-full w-full object-cover md:aspect-[5/6]"
              />
            </div>

            {/* Floating credential card */}
            <div className="data-card absolute -bottom-6 left-4 flex items-center gap-3 md:-left-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-success/12">
                <svg className="h-5 w-5 text-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
              </span>
              <div>
                <p className="text-sm font-semibold text-navy">State-Licensed Provider</p>
                <p className="text-[0.72rem] text-warmgray">Background checked &amp; bonded</p>
              </div>
            </div>

            {/* Floating 24/7 card */}
            <div className="absolute -right-4 top-8 hidden rounded-2xl bg-navy px-5 py-4 text-white shadow-float md:block">
              <p className="font-display text-3xl font-black leading-none text-orange">24/7</p>
              <p className="mt-1.5 text-[0.72rem] uppercase tracking-wide text-white/75">Care available</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
