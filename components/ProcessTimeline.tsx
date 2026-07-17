"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { steps } from "@/lib/site";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export default function ProcessTimeline() {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (line.current) line.current.style.height = "100%";
      return;
    }

    const ctx = gsap.context(() => {
      // Scroll-linked progress line
      gsap.fromTo(
        line.current,
        { height: "0%" },
        {
          height: "100%",
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 60%", end: "bottom 75%", scrub: true },
        }
      );
      // Each step fades/slides in
      gsap.utils.toArray<HTMLElement>(".tl-step").forEach((step) => {
        gsap.from(step, {
          opacity: 0,
          y: 30,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: step, start: "top 82%" },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative mt-14 pl-2">
      {/* Rail */}
      <div className="absolute left-[22px] top-2 bottom-2 w-0.5 bg-cream-deep md:left-1/2 md:-translate-x-1/2">
        <div ref={line} className="w-full bg-amber" style={{ height: "0%" }} />
      </div>

      <div className="flex flex-col gap-10 md:gap-16">
        {steps.map((step, i) => (
          <div
            key={step.n}
            className={`tl-step relative flex items-start gap-6 md:w-1/2 ${
              i % 2 ? "md:ml-auto md:flex-row md:pl-12" : "md:flex-row-reverse md:pr-12 md:text-right"
            }`}
          >
            {/* Node — sits on the centre rail on desktop */}
            <span
              className={`relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-amber font-display text-sm font-bold text-white shadow-float md:absolute md:top-0 md:-translate-x-1/2 ${
                i % 2 ? "md:left-0" : "md:left-full"
              }`}
            >
              {step.n}
            </span>
            <div className="rounded-2xl border border-cream-deep bg-white p-6 shadow-card">
              <h3 className="text-xl text-navy">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-navy-70">{step.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
