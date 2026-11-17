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
      className="flex min-h-[70vh] items-center justify-center py-8 sm:py-12 md:py-16"
      aria-label="Help App showcase"
    >
      <Container className="flex items-center justify-center">
        {/* Purple card container with rounded corners and overflow hidden */}
        <div className="relative flex min-h-[300px] w-full max-w-[880px] items-end justify-center overflow-hidden rounded-2xl sm:aspect-[1140/672] sm:min-h-0 sm:rounded-3xl lg:rounded-[32px]">
          {/* Background pattern image */}
          <Image
            src="/images/purple.png"
            alt=""
            fill
            sizes="(min-width: 1024px) 880px, 90vw"
            className="object-cover"
            priority
            aria-hidden="true"
          />

          {/* Centered phone mockup — scaled to fit proportionally */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
            className="relative z-10 w-[55%] max-w-[190px] translate-y-2 sm:w-[40%] sm:max-w-[230px] sm:translate-y-3 md:w-[34%] md:max-w-[260px] md:translate-y-4"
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

