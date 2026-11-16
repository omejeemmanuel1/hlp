import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { Footer } from "@/components/sections/Footer";

/**
 * Landing page — sections are built top-to-bottom as Figma designs are provided.
 * Each section is a self-contained component in src/components/sections/.
 */
export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <JourneySection />
      </main>
      <Footer />
    </>
  );
}
