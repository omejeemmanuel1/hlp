import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Playfair_Display,
  Fraunces,
  Metal_Mania,
  Lato,
} from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/SmoothScroll";

/**
 * Lato — the navbar menu face from the design (Semi Bold). Lato ships 400 and
 * 700 only, so 700 is its true Semi Bold-weight counterpart.
 */
const lato = Lato({
  variable: "--font-lato",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal"],
  display: "swap",
});

const metalMania = Metal_Mania({
  variable: "--font-metal-mania",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.helpappafrica.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Help App Africa — Find Trusted Artisans & Everyday Essentials",
    template: "%s | Help App Africa",
  },
  description:
    "Save time and money with Help App Africa. Book vetted artisans, home service providers, local vendors, and everyday essentials in one app.",
  keywords: [
    "Help App Africa",
    "artisans in Nigeria",
    "home services Africa",
    "verified service providers",
    "plumber Lagos",
    "cleaning services",
    "local marketplace Africa",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Help App Africa — Find Trusted Artisans & Everyday Essentials",
    description:
      "Save time and money with Help App Africa. Book vetted artisans, home services, and local vendors in one app.",
    url: "/",
    siteName: "Help App Africa",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "/videos/background-poster.jpg",
        width: 1200,
        height: 630,
        alt: "Help App Africa — Trusted Artisans and Service Providers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Help App Africa — Find Trusted Artisans & Everyday Essentials",
    description:
      "Book vetted artisans, home service providers, and local vendors in one app.",
    images: ["/videos/background-poster.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Help App Africa",
  url: SITE_URL,
  logo: `${SITE_URL}/help-logo.svg`,
  contactPoint: {
    "@type": "ContactPoint",
    email: "Support@Helpappafrica.com",
    telephone: "+234-911-307-6575",
    contactType: "customer support",
    areaServed: "NG",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "27 Montgomery Road, Yaba",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  sameAs: ["https://www.linkedin.com/company/helpapp-africa/"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} ${fraunces.variable} ${metalMania.variable} ${lato.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-foreground focus:shadow-lg"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_SCHEMA),
          }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
