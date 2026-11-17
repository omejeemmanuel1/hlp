import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Playfair_Display,
  Fraunces,
  Metal_Mania,
} from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

/**
 * New Title (Indian Type Foundry, via Fontshare) — the condensed display face
 * used for the navbar menu. Self-hosted because the family is not on Google
 * Fonts; the variable file covers the full 200–700 weight axis, so the menu's
 * Semi Bold is a true 600 instance rather than a synthesised bold.
 */
const newTitle = localFont({
  src: "../fonts/NewTitle-Variable.woff2",
  variable: "--font-new-title",
  weight: "200 700",
  style: "normal",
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

export const metadata: Metadata = {
  title: "Help — Find The Best Artisan For Your Service Needs",
  description:
    "Save Time, Save Money. Find the best artisan for your service needs with Help.",
  openGraph: {
    title: "Help — Find The Best Artisan For Your Service Needs",
    description: "Save Time, Save Money. Download the Help app today.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} ${fraunces.variable} ${metalMania.variable} ${newTitle.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
