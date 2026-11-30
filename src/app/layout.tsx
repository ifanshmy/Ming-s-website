import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { site } from "@/content/site";
import { Cursor } from "@/components/Cursor";
import { ClickSound } from "@/components/ClickSound";
import { ScrollFX } from "@/components/motion/ScrollFX";
import { langBootScript } from "@/lib/i18n";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Engineering portfolio`, template: `%s | ${site.name}` },
  description: `${site.role} at UKM. ${site.positioning}`,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, locale: "en_MY" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: site.og.ground };

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  affiliation: { "@type": "CollegeOrUniversity", name: site.school },
  url: site.url,
  email: `mailto:${site.email}`,
  sameAs: site.socials.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-lang="en" suppressHydrationWarning className={`${fraunces.variable} ${manrope.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: langBootScript }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd).replace(/</g, "\\u003c") }} />
        <SmoothScroll>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </SmoothScroll>
        <Cursor />
        <ClickSound />
        <ScrollFX />
      </body>
    </html>
  );
}
