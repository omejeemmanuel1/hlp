import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { AboutHeroSection } from "@/components/sections/AboutHeroSection";
import { AboutMissionSection } from "@/components/sections/AboutMissionSection";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "About Us — Help Africa",
  description:
    "Making daily life easier, one request at a time. Learn about Help App Africa's vision and mission.",
};

/**
 * About Us page — Navbar over the purple banner, AboutHeroSection, AboutMissionSection, and shared Footer.
 */
export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <AboutHeroSection />
        <AboutMissionSection />
      </main>
      <Footer />
    </>
  );
}
