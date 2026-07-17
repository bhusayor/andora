import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Andora Home Care collects, uses, and protects your information.",
};

export default function PrivacyPage() {
  return (
    <section className="py-section">
      <div className="container max-w-3xl">
        <span className="eyebrow">Legal</span>
        <h1 className="mt-4 text-4xl md:text-5xl">Privacy Policy</h1>
        <p className="lead mt-5">
          Andora Home Care is committed to protecting the privacy of the families we serve.
        </p>
        <div className="mt-8 space-y-5 text-navy-70">
          <p>
            This page is a placeholder for Andora Home Care&rsquo;s full privacy policy. It will
            describe the information we collect, how it is used to coordinate care, how it is
            safeguarded, and the choices you have regarding your information.
          </p>
          <p>
            For any questions about your information in the meantime, please{" "}
            <Link href="/contact" className="font-semibold text-orange hover:text-orange-dark">
              contact our care team
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
