"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * AboutHeroSection — light-canvas header with ABOUT US eyebrow, display headline,
 * supporting subtitle, and full-bleed family photograph.
 */
export function AboutHeroSection() {
  return (
    <section
      className="bg-background pt-24 sm:pt-32 lg:pt-36"
      aria-labelledby="about-hero-heading"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="max-w-4xl"
        >
          <p className="font-lato text-xs font-bold uppercase tracking-[0.3px] text-contact-eyebrow sm:text-base lg:text-lg">
            About Us
          </p>
          <h1
            id="about-hero-heading"
            className="mt-2 font-lato text-2xl font-bold capitalize leading-tight tracking-tight text-text-secondary sm:mt-4 sm:text-4xl lg:text-5xl"
          >
            Making Daily Life Easier, One Request At A Time.
          </h1>
          <p className="mt-3 font-lato text-sm font-medium leading-relaxed tracking-[0.3px] text-text-secondary sm:mt-4 sm:text-lg lg:text-xl">
            Help App Africa brings trusted services, quality products, and daily
            essentials to your family, so you spend less time searching and more
            time looking good and stress-free.
          </p>
        </motion.div>
      </Container>

      <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden sm:mt-12 sm:aspect-[1440/824]">
        <Image
          src="/images/about/family-hero.png"
          alt="A smiling Nigerian family sitting together on a sofa"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
      </div>
    </section>
  );
}
