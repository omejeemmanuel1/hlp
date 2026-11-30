import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { AppShowcaseSection } from "@/components/sections/AppShowcaseSection";
import { BuiltForSection } from "@/components/sections/BuiltForSection";
import { MarketplaceSection } from "@/components/sections/MarketplaceSection";
import { ServiceProvidersSection } from "@/components/sections/ServiceProvidersSection";
import { BuiltForBusinessSection } from "@/components/sections/BuiltForBusinessSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { Footer } from "@/components/sections/Footer";

/**
 * Landing page — sections are built top-to-bottom as Figma designs are provided.
 * Each section is a self-contained component in src/components/sections/.
 */
export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <JourneySection />
        <AppShowcaseSection />
        <BuiltForSection />
        <MarketplaceSection />
        <ServiceProvidersSection />
        <BuiltForBusinessSection />
        <FAQSection />
      </main>
      <Footer />
    </>
  );
}
