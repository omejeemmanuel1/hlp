"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

/**
 * BuiltForBusinessSection — "Built For Your Business"
 * Plain highlight imagery for service providers and vendors — no register
 * call-to-action or link overlay on the images.
 * Sourced directly from Figma node 24761:33260.
 */

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface BusinessCardData {
  id: string;
  imageSrc: string;
  imageAlt: string;
}

const BUSINESS_CARDS: BusinessCardData[] = [
  {
    id: "provider",
    imageSrc: "/images/business-provider.webp",
    imageAlt: "Two friendly service specialists in uniform with cleaning tools smiling at work",
  },
  {
    id: "vendor",
    imageSrc: "/images/business-vendor.webp",
    imageAlt: "A local shop owner at a modern point of sale counter assisting a customer",
  },
];

export interface BuiltForBusinessSectionProps {
  className?: string;
}

export function BuiltForBusinessSection({
  className,
}: BuiltForBusinessSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section
      id="business"
      ref={sectionRef}
      className={cn("bg-background py-10 sm:py-16 md:min-h-[100dvh] lg:py-20", className)}
      aria-label="Built For Your Business"
    >
      <Container>
        {/* Section Header */}
        <div className="flex flex-col items-center text-center">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="font-fraunces text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl capitalize"
          >
            Built For Your Business
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            className="mt-4 max-w-2xl font-lato text-sm leading-relaxed text-muted sm:text-base lg:text-lg"
          >
            Made for the way small businesses actually work, whether you sell
            items, products, or services.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 md:grid-cols-2 lg:gap-8">
          {BUSINESS_CARDS.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
              transition={{
                duration: 0.6,
                delay: 0.2 + index * 0.15,
                ease: EASE,
              }}
            >
              <div className="relative block aspect-square w-full overflow-hidden rounded-sm bg-secondary shadow-md">
                {/* Background Image */}
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 558px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
