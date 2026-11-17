"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";

/**
 * ServiceProvidersSection — "All your professional Service Providers in one place"
 * Features a horizontal image scroll rail without visible scrollbars,
 * textured with #DED8CB at 42% opacity and multitone grain noise matching Figma.
 */

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Warm palette placeholder colours that complement the section's greige background
const PLACEHOLDER_COLORS = [
  "c8b89a/5c4a32", // warm tan → dark brown text
  "b5a898/4a3828", // muted greige → deep brown text
  "a89880/3d2e1f", // deeper greige → dark text
  "c4b4a0/5a4030", // sand → warm brown text
  "bfaa94/4e3a28", // parchment → brown text
];

interface ServiceProvider {
  id: string;
  name: string;
  /** placehold.co colour pair "bg/text" */
  placeholderColor: string;
}

const PROVIDERS: ServiceProvider[] = [
  {
    id: "carpenter",
    name: "Baba Carpenter",
    placeholderColor: PLACEHOLDER_COLORS[0],
  },
  {
    id: "barber",
    name: "Emeka the Barber",
    placeholderColor: PLACEHOLDER_COLORS[1],
  },
  {
    id: "makeup",
    name: "Tope's Makeup Gallery",
    placeholderColor: PLACEHOLDER_COLORS[2],
  },
  {
    id: "cleaning",
    name: "Mama Shade Cleaning",
    placeholderColor: PLACEHOLDER_COLORS[3],
  },
  {
    id: "plumber",
    name: "Chinedu the Plumber",
    placeholderColor: PLACEHOLDER_COLORS[4],
  },
];

export interface ServiceProvidersSectionProps {
  className?: string;
}

export function ServiceProvidersSection({ className }: ServiceProvidersSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);

  const updateScrollButtons = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const atStart = el.scrollLeft <= 5;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 10;
    setCanScrollLeft(!atStart);
    setCanScrollRight(!atEnd);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollButtons();
    el.addEventListener("scroll", updateScrollButtons, { passive: true });
    window.addEventListener("resize", updateScrollButtons);
    return () => {
      el.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [updateScrollButtons]);

  const scrollByAmount = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    // Scroll one card width + gap
    const cardWidth = 350 + 24;
    const amount = direction === "left" ? -cardWidth : cardWidth;
    el.scrollBy({ left: amount, behavior: "smooth" });
  };

  /* Drag-to-scroll */
  const handleMouseDown = (e: React.MouseEvent) => {
    const el = scrollRef.current;
    if (!el) return;
    setIsDragging(true);
    setStartX(e.pageX - el.offsetLeft);
    setScrollLeftState(el.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const el = scrollRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startX) * 1.5;
    el.scrollLeft = scrollLeftState - walk;
  };

  const handleMouseUpOrLeave = () => setIsDragging(false);

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative overflow-hidden py-16 sm:py-20 lg:py-24",
        className
      )}
      style={{ backgroundColor: "#ded8cb6b" }}
      aria-label="Professional Service Providers"
    >
      {/* Multitone noise overlay matching Figma settings (Size 1.1, Density 46%, Opacity 39%) */}
      <div className="noise-overlay-providers absolute inset-0 pointer-events-none" aria-hidden="true" />

      {/* ── Header ─────────────────────────────────────────────── */}
      {/*
        Header uses the same horizontal padding as the scroll rail so the
        heading left edge aligns pixel-perfectly with the first card's left edge.
        Container = mx-auto max-w-6xl px-4 sm:px-6 lg:px-8
        → paddingLeft = max(lg-padding, (100vw - max-w) / 2 + lg-padding)
      */}
      <div
        className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        style={{
          paddingLeft: "max(2rem, calc((100vw - 72rem) / 2 + 2rem))",
          paddingRight: "max(2rem, calc((100vw - 72rem) / 2 + 2rem))",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="max-w-2xl"
        >
          <h2 className="font-fraunces text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            All your professional Service Providers in one place
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            Lorem ipsum dolor sit amet consectetur. Vitae arcu quis mauris sapien leo placerat
            pellentesque. Pellentesque malesuada id euismod vel sem duis morbi quam.
          </p>
        </motion.div>

        {/* Arrow controls — desktop only */}
        <div className="hidden items-center gap-3 md:flex shrink-0">
          <button
            type="button"
            onClick={() => scrollByAmount("left")}
            disabled={!canScrollLeft}
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200",
              canScrollLeft
                ? "border-border bg-white/80 text-foreground shadow-sm hover:bg-white hover:scale-105 active:scale-95"
                : "cursor-not-allowed border-border/40 bg-white/20 text-muted opacity-40"
            )}
            aria-label="Scroll providers left"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} size={18} />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount("right")}
            disabled={!canScrollRight}
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200",
              canScrollRight
                ? "border-border bg-white/80 text-foreground shadow-sm hover:bg-white hover:scale-105 active:scale-95"
                : "cursor-not-allowed border-border/40 bg-white/20 text-muted opacity-40"
            )}
            aria-label="Scroll providers right"
          >
            <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
          </button>
        </div>
      </div>

      {/* ── Scroll Rail ─────────────────────────────────────────── */}
      {/*
        First card left edge = same left boundary as the header above.
        Container = mx-auto max-w-6xl (72rem) px-4 sm:px-6 lg:px-8 (2rem)
        → paddingLeft = max(2rem, (100vw - 72rem) / 2 + 2rem)
        Cards bleed off the right edge naturally to hint at more content.
      */}
      <div className="relative mt-10 sm:mt-12">
        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          className={cn(
            "no-scrollbar flex w-full overflow-x-auto",
            isDragging ? "cursor-grabbing select-none" : "cursor-grab"
          )}
          style={{
            paddingLeft: "max(2rem, calc((100vw - 72rem) / 2 + 2rem))",
            paddingRight: "max(2rem, calc((100vw - 72rem) / 2 + 2rem))",
          }}
        >
          <div className="flex gap-3.5 sm:gap-5 pb-2">
            {PROVIDERS.map((provider, index) => (
              <motion.div
                key={provider.id}
                initial={{ opacity: 0, y: 32 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
                transition={{ duration: 0.55, ease: EASE, delay: index * 0.09 }}
                className={cn(
                  "group relative shrink-0 overflow-hidden rounded-2xl shadow-sm",
                  "w-[220px] sm:w-[280px] md:w-[310px] lg:w-[345px]",
                  "aspect-[4/5]"
                )}
              >
                {/* Placeholder image */}
                <Image
                  src={`https://placehold.co/345x431/${provider.placeholderColor}?text=`}
                  alt={provider.name}
                  fill
                  sizes="(min-width: 1024px) 345px, (min-width: 768px) 310px, (min-width: 640px) 280px, 220px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  draggable={false}
                  unoptimized
                />

                {/* Bottom vignette for badge legibility */}
                <div
                  className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/55 via-black/20 to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                {/* Frosted pill badge */}
                <div className="absolute bottom-4 left-4 z-10 flex items-center rounded-full border border-white/25 bg-black/50 px-4 py-1.5 backdrop-blur-md shadow-sm sm:bottom-5 sm:left-5">
                  <span className="text-[11px] font-medium text-white sm:text-xs tracking-wide whitespace-nowrap">
                    {provider.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
