"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Image01Icon,
} from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

/**
 * Marketplace section — "Everything Your Home Needs".
 *
 * The strip below the tabs holds every category back to back in one horizontal
 * scroller. The tab bar simply reports which category the strip is currently
 * scrolled into, and clicking a tab glides the strip to that category — so
 * scrolling and clicking always agree on the purple indicator.
 */

interface MarketplaceItem {
  title: string;
  image?: string;
}

interface Category {
  id: string;
  /** Full label, used from the tablet breakpoint up. */
  label: string;
  /** Shorter label for the two-column mobile tab grid. */
  shortLabel: string;
  items: MarketplaceItem[];
}

const CATEGORIES: Category[] = [
  {
    id: "beauty",
    label: "Beauty & Personal Care",
    shortLabel: "Beauty & Personal Care",
    items: [
      { title: "Skincare set", image: "/images/beauty-products/beauty_1.webp" },
      { title: "Signature fragrance", image: "/images/beauty-products/beauty_2.webp" },
      { title: "Salon hair styling", image: "/images/beauty-products/beauty_3.webp" },
      { title: "Makeup kit", image: "/images/beauty-products/beauty_4.webp" },
      { title: "Nail care", image: "/images/beauty-products/beauty_5.webp" },
      { title: "Spa treatment", image: "/images/beauty-products/beauty_6.webp" },
    ],
  },
  {
    id: "cleaning",
    label: "Cleaning & Housekeeping",
    shortLabel: "Cleaning & Housekeeping",
    items: [
      { title: "Deep home clean", image: "/images/cleaning/cleaning_1.webp" },
      { title: "Laundry care", image: "/images/cleaning/cleaning_2.webp" },
      { title: "Kitchen sanitising", image: "/images/cleaning/cleaning_3.webp" },
      { title: "Carpet wash", image: "/images/cleaning/cleaning_4.webp" },
      { title: "Window cleaning", image: "/images/cleaning/cleaning_5.webp" },
      { title: "Move-out clean", image: "/images/cleaning/cleaning_6.webp" },
    ],
  },
  {
    id: "installations",
    label: "Installations & Repairs",
    shortLabel: "Installations & Repairs",
    items: [
      { title: "Air-conditioner fitting", image: "/images/installation/repair_1.webp" },
      { title: "Electrical repair", image: "/images/installation/repair_2.webp" },
      { title: "Plumbing fix", image: "/images/installation/repair_3.webp" },
      { title: "Carpentry work", image: "/images/installation/repair_4.webp" },
      { title: "TV mounting", image: "/images/installation/repair_5.webp" },
      { title: "Interior painting", image: "/images/installation/repair_6.webp" },
    ],
  },
  {
    id: "events",
    label: "Event & Interior decoration",
    shortLabel: "Events & Decorations",
    items: [
      { title: "Event styling", image: "/images/events/event_1.webp" },
      { title: "Interior decor", image: "/images/events/event_2.webp" },
      { title: "Table settings", image: "/images/events/event_3.webp" },
      { title: "Floral design", image: "/images/events/event_4.webp" },
      { title: "Lighting setup", image: "/images/events/event_5.webp" },
      { title: "Catering setup", image: "/images/events/event_6.webp" },
    ],
  },
];

/** Placeholder tile surfaces, cycled so the strip reads as varied imagery. */
const TILE_TONES = [
  "bg-surface",
  "bg-secondary",
  "bg-tile-greige",
  "bg-accent-subtle",
];

/**
 * The mobile frame stacks the tabs 2×2 with "Events" above "Installations",
 * while the desktop frame runs them in one row with Installations third.
 */
const TAB_ORDER: Record<string, string> = {
  events: "order-3 sm:order-4",
  installations: "order-4 sm:order-3",
};

/** Viewport x where the strip's content begins once it's scrolled to 0. */
function gutterLeft(scroller: HTMLDivElement) {
  const padding = Number.parseFloat(getComputedStyle(scroller).paddingLeft) || 0;
  return scroller.getBoundingClientRect().left + padding;
}

/** Furthest the strip can travel — the last category may never reach the gutter. */
function maxScroll(scroller: HTMLDivElement) {
  return Math.max(0, scroller.scrollWidth - scroller.clientWidth);
}

function scrollBehaviour(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

export function MarketplaceSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollerRef = useRef<HTMLDivElement>(null);
  const groupRefs = useRef<(HTMLDivElement | null)[]>([]);

  /**
   * Set while a tab click is gliding the strip. It pins the indicator to the
   * clicked category so it doesn't flicker through the ones it passes on the
   * way, and clears on `scrollend` — with a timeout as a safety net for
   * engines that don't emit it.
   */
  const glide = useRef<{ startedAt: number } | null>(null);

  const syncActiveCategory = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const pending = glide.current;
    if (pending) {
      if (Date.now() - pending.startedAt <= 2000) return;
      glide.current = null;
    }

    // The active category is the last one whose leading edge has passed the
    // gutter — i.e. the one currently sitting under the left edge of the strip.
    const gutter = gutterLeft(scroller);
    let nextIndex = 0;
    groupRefs.current.forEach((group, index) => {
      if (group && group.getBoundingClientRect().left - gutter <= 4) {
        nextIndex = index;
      }
    });

    // Ran out of content before the last category could reach the gutter, so
    // the tail of the strip belongs to the last category.
    if (scroller.scrollLeft >= maxScroll(scroller) - 4) {
      nextIndex = Math.max(nextIndex, groupRefs.current.length - 1);
    }

    setActiveIndex(nextIndex);
  }, []);

  /**
   * Browsers already coalesce scroll events to one per frame, so measure
   * straight from the handler. Deferring to rAF only risked losing the final
   * measurement of a glide — the one that decides where the indicator lands.
   */
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const settle = () => {
      glide.current = null;
      syncActiveCategory();
    };

    scroller.addEventListener("scroll", syncActiveCategory, { passive: true });
    scroller.addEventListener("scrollend", settle);
    return () => {
      scroller.removeEventListener("scroll", syncActiveCategory);
      scroller.removeEventListener("scrollend", settle);
    };
  }, [syncActiveCategory]);

  const goToCategory = useCallback((index: number) => {
    const scroller = scrollerRef.current;
    const group = groupRefs.current[index];
    if (!scroller || !group) return;

    const left = Math.min(
      Math.max(0, scroller.scrollLeft + group.getBoundingClientRect().left - gutterLeft(scroller)),
      maxScroll(scroller)
    );

    setActiveIndex(index);

    // Already there — nothing to glide to, so don't hold the lock.
    if (Math.abs(scroller.scrollLeft - left) <= 4) {
      glide.current = null;
      return;
    }

    glide.current = { startedAt: Date.now() };
    scroller.scrollTo({ left, behavior: scrollBehaviour() });
  }, []);

  /** Mobile pagers — step the strip by exactly one card. */
  const stepByCard = useCallback((direction: -1 | 1) => {
    const scroller = scrollerRef.current;
    const group = groupRefs.current[activeIndex];
    if (!scroller) return;

    const card = group?.firstElementChild as HTMLElement | null;
    const gap = group
      ? Number.parseFloat(getComputedStyle(group).columnGap) || 16
      : 16;
    const distance = card ? card.offsetWidth + gap : scroller.clientWidth * 0.6;

    scroller.scrollBy({ left: direction * distance, behavior: scrollBehaviour() });
  }, [activeIndex]);

  return (
    <section
      id="marketplace"
      aria-labelledby="marketplace-heading"
      className="bg-background py-10 sm:py-16 md:min-h-[100dvh] lg:py-24"
    >
      <Container>
        <header className="max-w-2xl">
          <h2
            id="marketplace-heading"
            className="font-fraunces text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl"
          >
            Everything Your{" "}
            {/* Mobile stacks "Home" onto the second line; desktop keeps it
                beside "Your" and breaks before "Needs" — as drawn. */}
            <br className="md:hidden" />
            <span className="italic text-brand-purple">Home</span>
            <br className="hidden md:inline" /> Needs
          </h2>
          <p className="mt-3 max-w-3xl font-lato text-sm leading-relaxed text-text-secondary sm:mt-4 sm:text-base">
            From beauty and personal care to repairs and event styling — browse
            verified artisans by category, see the work they deliver, and book
            in a few taps.
          </p>
        </header>

        {/* Category tabs — two columns on mobile, one row from tablet up */}
        <nav
          aria-label="Browse by category"
          className="mt-6 grid grid-cols-2 gap-x-5 gap-y-4 sm:mt-9 sm:flex sm:flex-wrap sm:gap-x-6 sm:gap-y-4"
        >
          {CATEGORIES.map((category, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => goToCategory(index)}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "group cursor-pointer text-left font-lato text-sm font-semibold transition-colors duration-200",
                  TAB_ORDER[category.id]
                )}
              >
                <span
                  className={cn(
                    "relative inline-block pb-2 transition-colors duration-200",
                    isActive
                      ? "text-brand-purple"
                      : "text-text-secondary group-hover:text-foreground"
                  )}
                >
                  <span className="sm:hidden">{category.shortLabel}</span>
                  <span className="hidden sm:inline">{category.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="marketplace-active-tab"
                      className="absolute inset-x-0 bottom-0 h-1 rounded-pill bg-brand-purple"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 38,
                      }}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </nav>
      </Container>

      {/* Strip — bleeds to the viewport edge; its left gutter mirrors the
          Container (max-w-6xl, px-6/8/26) so cards line up with the heading. */}
      <div
        ref={scrollerRef}
        className="no-scrollbar mt-5 flex gap-5 overflow-x-auto scroll-smooth pb-1 pl-6 pr-6 sm:mt-8 sm:gap-5 sm:pl-8 sm:pr-8 lg:pl-[max(6.5rem,calc((100vw-72rem)/2+6.5rem))] lg:pr-[max(6.5rem,calc((100vw-72rem)/2+6.5rem))]"
      >
        {CATEGORIES.map((category, categoryIndex) => (
          <div
            key={category.id}
            ref={(element) => {
              groupRefs.current[categoryIndex] = element;
            }}
            className="flex shrink-0 gap-4 sm:gap-6"
          >
            {category.items.map((item, itemIndex) => (
              <div
                key={item.title}
                role={item.image ? undefined : "img"}
                aria-label={item.image ? undefined : `${item.title} — placeholder`}
                className={cn(
                  "relative flex aspect-4/5 w-[46vw] shrink-0 items-center justify-center overflow-hidden rounded-sm border border-border/70 sm:w-56 lg:w-64",
                  !item.image && TILE_TONES[(categoryIndex + itemIndex) % TILE_TONES.length]
                )}
              >
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    loading={categoryIndex === 0 && itemIndex === 0 ? "eager" : "lazy"}
                    sizes="(min-width: 1024px) 256px, (min-width: 640px) 224px, 46vw"
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                ) : (
                  <HugeiconsIcon
                    icon={Image01Icon}
                    size={24}
                    className="text-foreground/15"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Mobile pager — desktop scrolls with the trackpad, so it stays hidden */}
      <Container className="mt-5 flex gap-3 sm:hidden">
        <button
          type="button"
          onClick={() => stepByCard(-1)}
          aria-label="Show previous items"
          className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-border-strong text-foreground/70 transition-colors hover:bg-surface"
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} size={16} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => stepByCard(1)}
          aria-label="Show next items"
          className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-border-strong text-foreground/70 transition-colors hover:bg-surface"
        >
          <HugeiconsIcon icon={ArrowRight01Icon} size={16} aria-hidden="true" />
        </button>
      </Container>
    </section>
  );
}
