"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

/**
 * Purple App Showcase — a full-width visual hero showing the Help app
 * on a deep purple background with a decorative African pattern.
 * The phone mockup is centered and overflows the section bottom slightly.
 */

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AppShowcaseSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      ref={ref}
      className="relative mx-4 overflow-hidden rounded-2xl sm:mx-6 lg:mx-8"
      aria-label="Help App showcase"
    >
      {/* Purple background with baked-in pattern */}
      <div className="relative flex min-h-[420px] items-end justify-center sm:min-h-[500px] lg:min-h-[600px]">
        {/* Background image — the purple.png already has the decorative pattern */}
        <Image
          src="/images/purple.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          priority
          aria-hidden="true"
        />

        {/* Phone mockup — centered, overflowing bottom */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          className="relative z-10 w-[260px] translate-y-8 sm:w-[300px] sm:translate-y-12 lg:w-[340px] lg:translate-y-16"
        >
          <Image
            src="/images/iMockup - iPhone 13.png"
            alt="Help App home screen showing artisan categories, trending products, and service bookings"
            width={422}
            height={605}
            className="h-auto w-full drop-shadow-2xl"
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}
