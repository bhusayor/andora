import type { Metadata } from "next";
import { Reveal } from "@/components/Animate";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Andora Home Care | Free Consultation in Houston",
  description:
    "Contact Houston's trusted home health care providers today for a free consultation. Call (346) 202-3538 or visit 5718 Westheimer Rd, Suite 1000, Houston, TX 77057.",
};

const contactItems = [
  {
    label: "Call us",
    value: site.phone,
    href: site.phoneHref,
    note: "Available 24/7 for your convenience",
    icon: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z",
  },
  {
    label: "Visit us",
    value: site.address,
    note: "Free consultations available",
    icon: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z",
  },
  {
    label: "Hours",
    value: site.hoursWeekday,
    note: site.hoursWeekend,
    icon: "M12 6v6l4 2M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-cream py-section">
        <div className="container">
          <Reveal className="section-head text-center">
            <p className="eyebrow justify-center">Get Your Free Consultation</p>
            <h1 className="mt-4 text-5xl md:text-6xl">
              Let&rsquo;s talk about <em className="italic text-amber">care options</em>.
            </h1>
            <p className="lead mx-auto mt-5">
              We&rsquo;re here to answer your questions and help you get started with the care you
              need. Reach out today for a free consultation — we&rsquo;ll get back to you within 24 hours.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-section">
        <div className="container grid gap-12 lg:grid-cols-12">
          {/* Contact info */}
          <Reveal stagger={0.1} className="lg:col-span-5">
            <div className="flex flex-col gap-4">
              {contactItems.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className={`flex items-start gap-4 rounded-2xl border border-navy/8 bg-white p-6 shadow-card ${c.href ? "transition-all duration-300 hover:-translate-y-0.5 hover:shadow-float" : "cursor-default"}`}
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-amber-soft">
                    <svg className="h-5 w-5 text-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={c.icon} /></svg>
                  </span>
                  <div>
                    <p className="font-mono text-[0.7rem] uppercase tracking-wider text-warmgray">{c.label}</p>
                    <p className="mt-1 text-lg font-semibold text-navy">{c.value}</p>
                    <p className="mt-0.5 text-sm text-navy-70">{c.note}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-navy p-7 text-cream">
              <h3 className="text-xl">Speak to a care specialist</h3>
              <p className="mt-2 text-sm text-cream/75">
                Not sure where to start? Our care coordinators are available to discuss your needs
                and create a personalized care plan at no cost.
              </p>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-[26px] border border-navy/8 bg-white p-7 shadow-card md:p-10">
              <h2 className="text-3xl text-navy">Send us a message</h2>
              <p className="mt-2 text-navy-70">
                Tell us about your loved one&rsquo;s needs, daily routine, and preferences.
                We&rsquo;ll answer all your questions.
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
