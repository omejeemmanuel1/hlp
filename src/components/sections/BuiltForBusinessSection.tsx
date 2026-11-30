"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

/**
 * BuiltForBusinessSection — "Built For Your Business"
 * Highlight cards for registering as a Service Provider or Vendor.
 * Sourced directly from Figma node 24761:33260.
 */

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface BusinessCardData {
  id: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
}

const BUSINESS_CARDS: BusinessCardData[] = [
  {
    id: "provider",
    title: "Register As a provider",
    imageSrc: "/images/business-provider.png",
    imageAlt: "Two friendly service specialists in uniform with cleaning tools smiling at work",
    href: "#register-provider",
  },
  {
    id: "vendor",
    title: "Register As a Vendor",
    imageSrc: "/images/business-vendor.png",
    imageAlt: "A local shop owner at a modern point of sale counter assisting a customer",
    href: "#register-vendor",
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
            Join Help App Africa as a vetted service provider or local vendor.
            Showcase your work, reach nearby customers, and grow your business
            on one platform.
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
              <Link
                href={card.href}
                className="group relative block aspect-square w-full overflow-hidden rounded-sm bg-secondary shadow-md transition-shadow duration-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {/* Background Image */}
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 558px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Bottom Action Bar */}
                <div className="absolute inset-x-0 bottom-0 flex h-14 items-center justify-between bg-black/80 px-4 backdrop-blur-xs transition-colors duration-300 group-hover:bg-black/85 sm:h-16 sm:px-6">
                  <span className="font-lato text-sm font-bold tracking-wide text-white sm:text-base">
                    {card.title}
                  </span>

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-white/60 text-white transition-all duration-300 group-hover:scale-105 group-hover:border-white group-hover:bg-white group-hover:text-black sm:h-9 sm:w-9">
                    <HugeiconsIcon
                      icon={ArrowUpRight01Icon}
                      size={18}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
