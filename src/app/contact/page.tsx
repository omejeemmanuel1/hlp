import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { ContactHeroSection } from "@/components/sections/ContactHeroSection";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Reach out to Help Africa for enquiries, complaints, and partnerships.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    url: "/contact",
  },
};

/**
 * Contact Us page — top purple banner, Get In Touch details + message form, and shared Footer.
 */
export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <ContactHeroSection />
        <ContactFormSection />
      </main>
      <Footer />
    </>
  );
}
