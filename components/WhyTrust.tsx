"use client";

import Link from "next/link";
import Image from "next/image";
import { Reveal } from "./Animate";
import { values } from "@/lib/site";

const panelImages = [
  "/img/home-nursing.jpg",
  "/img/home-personal.jpg",
  "/img/home-chronic.jpg",
  "/img/home-companion.jpg",
  "/img/advanced_care.jpg",
  "/img/home-post-surgical.jpg",
];

export default function WhyTrust() {
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="bg-cream py-section">
      <div className="container">
        {/* Header */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow justify-center">Why Families Trust Andora</span>
          <h2 className="mt-4 text-4xl leading-[1.12] md:text-5xl">
            Building lasting relationships through{" "}
            <em className="italic text-orange">transparency, reliability, and integrity.</em>
          </h2>
          <p className="lead mx-auto mt-5">
            Every member of our team is chosen through a careful screening process and supported by
            clear standards of care.
          </p>
        </Reveal>

        {/* Stacking-card deck */}
        <div className="relative mt-16 pb-[10vh]">
          {values.map((v, i) => (
            <div
              key={v.title}
              className="sticky mb-5"
              style={{ top: `calc(90px + ${i} * 60px)` }}
            >
              <article className="overflow-hidden rounded-[26px] border border-cream-deep bg-white shadow-cardHover">
                {/* Top bar — this is what "peeks" when stacked */}
                <div className="flex items-center gap-4 border-b border-cream-deep px-7 py-5 md:px-9">
                  <span className="font-display text-3xl font-black leading-none text-orange">
                    {pad(i + 1)}
                  </span>
                  <h3 className="font-display text-xl text-navy md:text-2xl">{v.title}</h3>
                </div>

                {/* Body */}
                <div className="grid md:grid-cols-2">
                  <div className="flex flex-col justify-center p-7 md:p-10">
                    <p className="max-w-md text-[1.05rem] leading-relaxed text-navy-70">{v.body}</p>
                    <Link
                      href="/contact"
                      className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold text-orange transition-colors hover:text-orange-dark"
                    >
                      Speak to a care specialist
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </Link>
                  </div>
                  <div className="group relative h-52 overflow-hidden md:h-auto md:min-h-[300px]">
                    <Image
                      src={panelImages[i]}
                      alt={v.title}
                      fill
                      sizes="(max-width: 767px) 92vw, 46vw"
                      className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
                    />
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-4 text-center">
          <p className="font-display text-2xl text-navy">
            A care team your family can rely on — day and night.
          </p>
          <Link href="/contact" className="btn-primary">
            Speak to a Care Specialist
          </Link>
        </div>
      </div>
    </section>
  );
}
