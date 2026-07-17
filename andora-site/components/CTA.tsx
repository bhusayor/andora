import Link from "next/link";
import { site } from "@/lib/site";
import { Reveal } from "./Animate";

export default function CTA({
  title = "Let's talk about the care your family needs.",
  body = "Your loved ones deserve the best care possible. Let our experienced team provide the professional, compassionate support they need in the comfort of home.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="py-section">
      <div className="container">
        <Reveal className="relative overflow-hidden rounded-[32px] bg-navy px-6 py-14 text-white md:px-14 md:py-16">
          {/* Decorative flat rings (no gradient) */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10" aria-hidden="true" />

          <div className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Left: message */}
            <div>
              <h2 className="font-display text-4xl leading-[1.1] text-white md:text-5xl">
                {title}
              </h2>
              <p className="mt-5 max-w-md text-white/75">{body}</p>
              <p className="mt-5 font-display text-lg italic text-orange">
                Serving families across Greater Houston with excellence and compassion.
              </p>
            </div>

            {/* Right: contact card */}
            <div className="rounded-[24px] border border-white/12 bg-white/5 p-8">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/50">
                Call us anytime
              </p>
              <a
                href={site.phoneHref}
                className="mt-2 block font-display text-3xl font-bold text-white transition-colors hover:text-orange md:text-4xl"
              >
                {site.phone}
              </a>
              <div className="mt-3 space-y-1 text-sm text-white/60">
                <p>{site.hoursWeekday}</p>
                <p>{site.hoursWeekend}</p>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="btn-primary flex-1">
                  Speak to a Care Specialist
                </Link>
                <Link href="/contact" className="btn-ghost-light flex-1">
                  Schedule Free Assessment
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
