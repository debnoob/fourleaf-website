import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/sites/fourleaf/SmoothScroll";
import { CloverCanvas } from "@/components/sites/fourleaf/CloverCanvas";
import { Cursor } from "@/components/sites/fourleaf/Cursor";
import { PageTransition } from "@/components/sites/fourleaf/PageTransition";
import { Header } from "@/components/sites/fourleaf/Header";
import { Footer } from "@/components/sites/fourleaf/Footer";
import { MotionEngine } from "@/components/sites/fourleaf/MotionEngine";
import { SITE } from "@/lib/fourleaf/site";

const general = localFont({
  variable: "--font-general",
  display: "swap",
  src: [
    { path: "./fonts/GeneralSans-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/GeneralSans-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/GeneralSans-Semibold.woff2", weight: "600", style: "normal" },
  ],
});

const gambetta = localFont({
  variable: "--font-gambetta",
  display: "swap",
  src: [{ path: "./fonts/Gambetta-Italic.woff2", weight: "400", style: "italic" }],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const description =
  "Digital marketing agency in Ahmedabad: Meta & Google ads, local SEO and Google Business Profile, social media and content, influencer promotions, branding and websites.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.name,
  description,
  alternates: { canonical: SITE.url },
  openGraph: {
    title: SITE.name,
    description,
    siteName: SITE.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "FourLeaf Web Solutions, your digital growth partner. Digital marketing agency in Ahmedabad.",
      },
    ],
  },
  twitter: { card: "summary_large_image", title: SITE.name, description, images: ["/og-image.jpg"] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FAFDF8",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  slogan: SITE.tagline,
  url: SITE.url,
  logo: `${SITE.url}/logo-symbol.png`,
  image: `${SITE.url}/logo-symbol.png`,
  email: SITE.email,
  telephone: "+917575067599",
  foundingDate: "2024-04-04",
  address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" },
  areaServed: "IN",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${general.variable} ${gambetta.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <div id="tone" aria-hidden="true" />
        <CloverCanvas />
        <Cursor />
        <PageTransition />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <SmoothScroll />
        <MotionEngine />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
