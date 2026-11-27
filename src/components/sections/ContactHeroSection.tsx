"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * ContactHeroSection — top purple banner for the Contact Us page.
 * Clears the floating Navbar and displays the CONTACT US eyebrow,
 * main heading, and supporting subtitle over the subtle brand pattern.
 */
export function ContactHeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-footer pt-28 pb-12 text-white sm:pt-36 sm:pb-16 lg:pt-44 lg:pb-20"
      aria-labelledby="contact-hero-heading"
    >
      {/* Mirrored brand squiggle pattern matching Figma */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-10"
        aria-hidden="true"
      >
        <Image
          src="/images/contact/banner-pattern.png"
          alt=""
          width={670}
          height={672}
          className="absolute top-0 left-0 h-full w-1/2 object-cover"
          priority
        />
        <Image
          src="/images/contact/banner-pattern.png"
          alt=""
          width={670}
          height={672}
          className="absolute top-0 right-0 h-full w-1/2 rotate-180 -scale-y-100 object-cover"
          priority
        />
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="max-w-4xl"
        >
          <p className="font-lato text-sm font-bold uppercase tracking-[0.3px] text-contact-eyebrow sm:text-base lg:text-xl">
            Contact Us
          </p>
          <h1
            id="contact-hero-heading"
            className="mt-3 font-lato text-3xl font-bold capitalize leading-tight tracking-tight text-white sm:mt-4 sm:text-4xl lg:text-5xl"
          >
            Reach Out To Us
          </h1>
          <p className="mt-4 font-lato text-base font-medium leading-relaxed tracking-[0.48px] text-white/90 sm:mt-5 sm:text-xl lg:text-2xl">
            Contact us through the channels below for enquiries, complaints and
            partnerships
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
