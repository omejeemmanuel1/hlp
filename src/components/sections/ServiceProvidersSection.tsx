"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

/**
 * ServiceProvidersSection — "All your professional Service Providers in one place"
 * Features a horizontal image scroll rail without visible scrollbars,
 * textured with #DED8CB at 42% opacity and multitone grain noise matching Figma.
 */

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ServiceProvider {
  id: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
}

const PROVIDERS: ServiceProvider[] = [
  {
    id: "carpenter",
    name: "Baba Carpenter",
    role: "Carpentry & Woodwork",
    image: "/images/provider-1.jpg",
    imageAlt: "A skilled African carpenter smiling in his woodworking workshop",
  },
  {
    id: "barber",
    name: "Emeka the Barber",
    role: "Barbering & Grooming",
    image: "/images/provider-2.jpg",
    imageAlt: "A professional barber carefully trimming a client's hair with clippers",
  },
  {
    id: "makeup",
    name: "Tope's Makeup Gallery",
    role: "Beauty & Hair Styling",
    image: "/images/provider-3.jpg",
    imageAlt: "A client consulting with her stylist in a salon while getting her hair styled",
  },
  {
    id: "cleaning",
    name: "Mama Shade Cleaning",
    role: "Deep Cleaning & Maintenance",
    image: "/images/provider-4.jpg",
    imageAlt: "A professional cleaner in protective gear cleaning windows and blinds",
  },
  {
    id: "plumber",
    name: "Chinedu the Plumber",
    role: "Plumbing & Repairs",
    image: "/images/provider-5.jpg",
    imageAlt: "A certified Help plumber in purple uniform arriving at a client's door with tools",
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
    const cardWidth = 340;
    const amount = direction === "left" ? -cardWidth : cardWidth;
    el.scrollBy({ left: amount, behavior: "smooth" });
  };

  /* Drag to scroll */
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

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative overflow-hidden bg-providers py-16 sm:py-20 lg:py-24",
        className
      )}
      aria-label="Professional Service Providers"
    >
      {/* Multitone noise overlay matching Figma settings (Size 1.1, Density 46%, Opacity 39%) */}
      <div className="noise-overlay-providers absolute inset-0 pointer-events-none" aria-hidden="true" />

      <Container className="relative">
        {/* Header row: Title + Copy + Scroll Controls */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="max-w-2xl"
          >
            <h2 className="font-fraunces text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              All your professional Service Providers in one place
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
              Connect with trusted, background-checked artisans and service specialists near you.
              From carpentry and plumbing to barbering and beauty, get quality work delivered at transparent rates.
            </p>
          </motion.div>

          {/* Carousel Arrows */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={() => scrollByAmount("left")}
              disabled={!canScrollLeft}
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200",
                canScrollLeft
                  ? "border-border-strong bg-white/80 text-foreground shadow-sm hover:bg-white hover:scale-105 active:scale-95"
                  : "cursor-not-allowed border-border/60 bg-white/30 text-muted opacity-40"
              )}
              aria-label="Scroll left"
            >
              <HugeiconsIcon icon={ArrowLeft01Icon} size={20} />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount("right")}
              disabled={!canScrollRight}
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200",
                canScrollRight
                  ? "border-border-strong bg-white/80 text-foreground shadow-sm hover:bg-white hover:scale-105 active:scale-95"
                  : "cursor-not-allowed border-border/60 bg-white/30 text-muted opacity-40"
              )}
              aria-label="Scroll right"
            >
              <HugeiconsIcon icon={ArrowRight01Icon} size={20} />
            </button>
          </div>
        </div>
      </Container>

      {/* Horizontal Carousel Scroller without visible scrollbar */}
      <div className="relative mt-10 sm:mt-12 lg:mt-14">
        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          className={cn(
            "no-scrollbar flex w-full overflow-x-auto scroll-smooth",
            isDragging ? "cursor-grabbing select-none" : "cursor-grab"
          )}
          style={{
            /* Align the first card with Container's left boundary:
               mx-auto max-w-6xl with px-4 sm:px-6 lg:px-8 */
            paddingLeft: "max(1rem, calc((100vw - 72rem) / 2 + 1rem))",
            paddingRight: "max(1rem, calc((100vw - 72rem) / 2 + 1rem))",
          }}
        >
          <div className="flex gap-4 sm:gap-5 lg:gap-6 pb-2">
            {PROVIDERS.map((provider, index) => (
              <motion.div
                key={provider.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, ease: EASE, delay: index * 0.08 }}
                className="group relative aspect-[4/5] w-[260px] shrink-0 overflow-hidden rounded-[20px] bg-secondary sm:w-[300px] md:w-[330px] lg:w-[350px] shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Photo */}
                <Image
                  src={provider.image}
                  alt={provider.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 350px, (min-width: 768px) 330px, 280px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  draggable={false}
                />

                {/* Subtle vignette at the bottom for badge legibility */}
                <div
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/50 via-black/20 to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                {/* Frosted Pill Badge */}
                <div className="absolute bottom-4 left-4 z-10 flex items-center rounded-full border border-white/20 bg-black/45 px-3.5 py-1.5 backdrop-blur-md shadow-sm sm:bottom-5 sm:left-5">
                  <span className="text-xs font-medium text-white sm:text-sm tracking-wide">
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
