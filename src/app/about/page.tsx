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
 * About Us page — light Navbar, AboutHeroSection, AboutMissionSection, and shared Footer.
 */
export default function AboutPage() {
  return (
    <>
      <Navbar variant="light" />
      <main id="main-content" className="flex-1">
        <AboutHeroSection />
        <AboutMissionSection />
      </main>
      <Footer />
    </>
  );
}
