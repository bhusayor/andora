"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { nav, site } from "@/lib/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false); // desktop dropdown
  const [mobileServices, setMobileServices] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Lock scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 pt-3 md:pt-4" data-seq-group>
      <div
        className={`container flex items-center justify-between gap-6 rounded-[20px] border transition-all duration-300 ${
          scrolled
            ? "border-navy/8 bg-white/90 py-2.5 shadow-float backdrop-blur-md"
            : "border-transparent bg-white/70 py-3 backdrop-blur-sm"
        }`}
        style={{ paddingLeft: "1.25rem", paddingRight: "1.25rem" }}
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 [--seq:0] anim-seq"
          aria-label="Andora Home Care — home"
        >
          <Image
            src="/img/logo-black.png"
            alt="Andora Home Care"
            width={148}
            height={44}
            priority
            className="h-9 w-auto md:h-10"
          />
        </Link>

        {/* Desktop nav (centered) */}
        <nav className="hidden lg:flex flex-1 items-center justify-center gap-8 [--seq:1] anim-seq" aria-label="Primary">
          {nav.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <Link
                  href={item.href}
                  className={`nav-link inline-flex items-center gap-1.5 ${
                    isActive(item.href) ? "text-orange after:scale-x-100" : ""
                  }`}
                  aria-haspopup="true"
                  aria-expanded={servicesOpen}
                >
                  {item.label}
                  <svg
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${
                      servicesOpen ? "rotate-180" : ""
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </Link>

                {/* Dropdown */}
                <div
                  className={`absolute left-1/2 top-full -translate-x-1/2 pt-4 transition-all duration-200 ${
                    servicesOpen
                      ? "visible opacity-100 translate-y-0"
                      : "invisible opacity-0 -translate-y-1"
                  }`}
                >
                  <ul className="w-72 rounded-2xl border border-navy/8 bg-white p-2 shadow-float">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="block rounded-xl px-4 py-2.5 text-sm font-medium text-navy-70 transition-colors hover:bg-cream hover:text-navy"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={`nav-link ${
                  isActive(item.href) ? "text-orange after:scale-x-100" : ""
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* CTA cluster (right) */}
        <div className="flex shrink-0 items-center gap-4 [--seq:2] anim-seq">
          <a href={site.phoneHref} className="btn-primary hidden gap-2 sm:inline-flex">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            Call Now
          </a>

          {/* Hamburger */}
          <button
            className="lg:hidden p-2 -mr-2"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className="relative block h-5 w-6">
              <span className={`absolute left-0 h-0.5 w-6 bg-navy transition-all duration-300 ${mobileOpen ? "top-2.5 rotate-45" : "top-0.5"}`} />
              <span className={`absolute left-0 top-2.5 h-0.5 w-6 bg-navy transition-all duration-300 ${mobileOpen ? "opacity-0" : "opacity-100"}`} />
              <span className={`absolute left-0 h-0.5 w-6 bg-navy transition-all duration-300 ${mobileOpen ? "top-2.5 -rotate-45" : "top-[18px]"}`} />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-0 z-40 bg-white transition-transform duration-400 ease-smooth ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="container flex flex-col gap-1 pt-24 pb-6" aria-label="Mobile">
          {nav.map((item) =>
            item.children ? (
              <div key={item.label} className="border-b border-cream-deep">
                <button
                  className="flex w-full items-center justify-between py-4 text-lg font-medium text-navy"
                  onClick={() => setMobileServices((v) => !v)}
                  aria-expanded={mobileServices}
                >
                  {item.label}
                  <svg className={`h-4 w-4 transition-transform ${mobileServices ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${mobileServices ? "max-h-96 pb-3" : "max-h-0"}`}>
                  {item.children.map((child) => (
                    <Link key={child.href} href={child.href} className="block py-2.5 pl-4 text-navy-70">
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="border-b border-cream-deep py-4 text-lg font-medium text-navy"
              >
                {item.label}
              </Link>
            )
          )}
          <a href={site.phoneHref} className="btn-primary mt-5 justify-center gap-2">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
            Call Now
          </a>
          <Link href="/contact" className="mt-3 text-center text-sm font-medium text-navy-70">
            or speak to a care specialist
          </Link>
        </nav>
      </div>
    </header>
  );
}
