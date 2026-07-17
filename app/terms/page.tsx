import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms governing use of the Andora Home Care website and services.",
};

export default function TermsPage() {
  return (
    <section className="py-section">
      <div className="container max-w-3xl">
        <span className="eyebrow">Legal</span>
        <h1 className="mt-4 text-4xl md:text-5xl">Terms of Service</h1>
        <p className="lead mt-5">
          Please review these terms, which govern your use of the Andora Home Care website.
        </p>
        <div className="mt-8 space-y-5 text-navy-70">
          <p>
            This page is a placeholder for Andora Home Care&rsquo;s full terms of service. It will
            outline the terms and conditions for using this website and for engaging our home care
            services.
          </p>
          <p>
            For questions about our services,{" "}
            <Link href="/contact" className="font-semibold text-orange hover:text-orange-dark">
              get in touch with our team
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
