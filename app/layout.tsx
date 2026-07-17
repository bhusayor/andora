import type { Metadata } from "next";
import { Inter, Merriweather } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-merri",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.andorahealth.com"),
  title: {
    default: "Andora Home Care | Private Duty Nursing in Houston, TX",
    template: "%s | Andora Home Care",
  },
  description: site.metaDescription,
  openGraph: {
    title: "Andora Home Care | Private Duty Nursing in Houston, TX",
    description:
      "Licensed private duty nursing and 24-hour home care in Houston. Professional, compassionate caregivers available 24/7.",
    type: "website",
    url: "https://www.andorahealth.com/",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${merriweather.variable}`}
    >
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-cream"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
