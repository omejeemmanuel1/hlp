"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Container } from "@/components/layout/Container";

/**
 * Purple App Showcase — a centered visual showcase showing the Help app
 * framed within a purple patterned card with generous padding around it,
 * scaled to fit comfortably within the viewport.
 */

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AppShowcaseSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      ref={ref}
      className="relative flex items-center justify-center py-8 sm:py-12 md:py-14"
      aria-label="Help App showcase"
    >
      <Container className="flex items-center justify-center">
        {/* Purple card container with rounded corners and overflow hidden */}
        <div className="relative flex min-h-[260px] w-full max-w-4xl items-end justify-center overflow-hidden rounded-2xl sm:aspect-[1140/672] sm:min-h-0 sm:rounded-3xl lg:rounded-[32px] isolate [transform:translateZ(0)]">
          {/* Background pattern image */}
          <Image
            src="/images/purple.png"
            alt=""
            fill
            sizes="(min-width: 1024px) 896px, 90vw"
            className="object-cover rounded-2xl sm:rounded-3xl lg:rounded-[32px]"
            priority
            aria-hidden="true"
          />

          {/* Centered phone mockup — scaled to fit proportionally */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
            className="relative z-10 w-[50%] max-w-50 translate-y-2 sm:w-[38%] sm:max-w-57.5 sm:translate-y-3 md:w-[32%] md:max-w-[250px] md:translate-y-4"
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
      </Container>
    </section>
  );
}