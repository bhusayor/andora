# Andora Home Care — Website

A complete rebuild of andorahealth.com. Next.js 14 (App Router) · Tailwind CSS · GSAP + ScrollTrigger.
All copy is the site's real content; all photos and the logo are Andora's own brand assets.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (static export of all routes)
npm start        # serve the production build
```

## Structure

```
app/
  layout.tsx            Root layout — fonts, Header, Footer, metadata
  page.tsx              Home
  services/page.tsx     Services overview
  services/[slug]/      Skilled Nursing, Personal Care, 24/7, Post-Hospital, Respite
  about/  caregivers/  resources/  contact/
components/
  Header.tsx            Sticky nav with Services dropdown + mobile menu
  Footer.tsx  CTA.tsx  ContactForm.tsx
  Animate.tsx          GSAP <Reveal> (scroll entrance) + <Parallax>
lib/site.ts            Single source of truth for all copy/data
public/img/            Andora's real photos + logo (optimized)
```

## Design system

- **Colors:** Navy `#0D2B2B`, Cream `#F5EDE0`, Amber `#C97D2E` (+ soft white, warm gray, success green) — in `tailwind.config.ts`.
- **Type:** Instrument Serif (display), Inter (body), IBM Plex Mono (utility) via `next/font`.
- **Grid/breakpoints:** 12-col; mobile <768, tablet 768–1023, desktop 1024+.
- **Motion:** page-load sequence, staggered scroll reveals, parallax (0.5/0.3 coefficients). Parallax auto-disables on mobile and under `prefers-reduced-motion`.
- **White background**, no marquee, no gradients — per spec.

## Before going live — TODO

1. **Wire the contact form.** `components/ContactForm.tsx` currently simulates success. Point it at an API route, Formspree, or your CRM.
2. **Confirm contact details** in `lib/site.ts` (email is a placeholder: `info@andorahealth.com`).
3. Add real analytics + a sitemap/robots if replacing the live site.
