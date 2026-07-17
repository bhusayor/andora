import Link from "next/link";
import Image from "next/image";
import { site, services, serviceAreas } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-navy text-cream">
      <div className="container py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <Image
              src="/img/logo-black.png"
              alt="Andora Home Care"
              width={160}
              height={48}
              className="h-10 w-auto brightness-0 invert"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/70">
              Providing compassionate, professional home healthcare services to families across
              Greater Houston.
            </p>

            {/* Socials */}
            <div className="mt-6 flex items-center gap-3">
              {[
                {
                  label: "Facebook",
                  href: "https://www.facebook.com/",
                  path: "M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H8v3h3v7h3v-7h2.5l.5-3h-3V9c0-.6.4-1 1-1z",
                },
                {
                  label: "LinkedIn",
                  href: "https://www.linkedin.com/",
                  path: "M6.94 7A1.94 1.94 0 1 1 3.06 7a1.94 1.94 0 0 1 3.88 0zM3.5 9h3v11h-3V9zm5 0h2.9v1.5h.04c.4-.76 1.4-1.56 2.86-1.56 3.06 0 3.63 2 3.63 4.63V20h-3v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.58V20h-3V9z",
                },
                {
                  label: "X (Twitter)",
                  href: "https://twitter.com/",
                  path: "M17.5 3h3l-6.6 7.5L21.7 21h-5.9l-4.2-5.4L6.7 21H3.6l7-8-6.9-10h6l3.8 5 4-5zm-1 16h1.6L8 4.6H6.3L16.5 19z",
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 text-cream/80 transition-all duration-300 hover:border-orange hover:bg-orange hover:text-white"
                >
                  <svg className="h-4.5 w-4.5" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-amber-bright">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="footer-link">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-amber-bright">
              Company
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link href="/about" className="footer-link">About</Link></li>
              <li><Link href="/caregivers" className="footer-link">Caregivers</Link></li>
              <li><Link href="/resources" className="footer-link">Resources</Link></li>
              <li><Link href="/contact" className="footer-link">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-amber-bright">
              Get in Touch
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-cream/75">
              <li>
                <a href={site.phoneHref} className="footer-link font-medium text-cream">
                  {site.phone}
                </a>
              </li>
              <li>{site.address}</li>
              <li>{site.hoursWeekday}</li>
              <li>{site.hoursWeekend}</li>
            </ul>
          </div>
        </div>

        {/* Service areas */}
        <div className="mt-14 border-t border-cream/12 pt-8">
          <p className="text-xs font-mono uppercase tracking-wider text-cream/50">
            Proudly serving
          </p>
          <p className="mt-2 text-sm text-cream/75">
            {serviceAreas.join("  ·  ")} and surrounding communities
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-cream/12 pt-6 text-xs text-cream/50 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span>© {new Date().getFullYear()} Andora Home Care. All rights reserved.</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              State-Licensed Provider
            </span>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="transition-colors hover:text-orange">Privacy Policy</Link>
            <Link href="/terms" className="transition-colors hover:text-orange">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
