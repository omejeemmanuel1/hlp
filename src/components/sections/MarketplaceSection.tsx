"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Image01Icon } from "@hugeicons/core-free-icons";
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

interface Category {
  id: string;
  label: string;
  /** Placeholder tiles for now — real imagery lands later. */
  items: string[];
}

const CATEGORIES: Category[] = [
  {
    id: "beauty",
    label: "Beauty & Personal Care",
    items: [
      "Skincare set",
      "Signature fragrance",
      "Salon hair styling",
      "Makeup kit",
      "Nail care",
      "Spa treatment",
    ],
  },
  {
    id: "cleaning",
    label: "Cleaning & Housekeeping",
    items: [
      "Deep home clean",
      "Laundry care",
      "Kitchen sanitising",
      "Carpet wash",
      "Window cleaning",
      "Move-out clean",
    ],
  },
  {
    id: "installations",
    label: "Installations & Repairs",
    items: [
      "Air-conditioner fitting",
      "Electrical repair",
      "Plumbing fix",
      "Carpentry work",
      "TV mounting",
      "Interior painting",
    ],
  },
  {
    id: "events",
    label: "Event & Interior decoration",
    items: [
      "Event styling",
      "Interior decor",
      "Table settings",
      "Floral design",
      "Lighting setup",
      "Catering setup",
    ],
  },
];

/** Placeholder tile surfaces, cycled so the strip reads as varied imagery. */
const TILE_TONES = [
  "bg-surface",
  "bg-secondary",
  "bg-journey",
  "bg-accent-subtle",
];

/** x-position of the scroller's content origin — offsets are read against it. */
function contentOrigin(scroller: HTMLDivElement) {
  const padding = Number.parseFloat(getComputedStyle(scroller).paddingLeft) || 0;
  return scroller.getBoundingClientRect().left - scroller.scrollLeft + padding;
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
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  /**
   * Set while a tab click is gliding the strip. It pins the indicator to the
   * clicked category so it doesn't flicker through the ones it passes on the
   * way, and clears once the strip arrives (or the glide times out).
   */
  const glide = useRef<{ left: number; startedAt: number } | null>(null);
  const scrollFrame = useRef(0);

  const syncActiveCategory = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const pending = glide.current;
    if (pending) {
      const arrived = Math.abs(scroller.scrollLeft - pending.left) <= 4;
      const expired = Date.now() - pending.startedAt > 900;
      if (!arrived && !expired) return;
      glide.current = null;
    }

    const origin = contentOrigin(scroller);
    let nextIndex = 0;
    groupRefs.current.forEach((group, index) => {
      if (group && group.getBoundingClientRect().left - origin <= 4) {
        nextIndex = index;
      }
    });
    setActiveIndex(nextIndex);
  }, []);

  // Coalesce scroll events into one measurement per frame.
  const handleScroll = useCallback(() => {
    if (scrollFrame.current) return;
    scrollFrame.current = requestAnimationFrame(() => {
      scrollFrame.current = 0;
      syncActiveCategory();
    });
  }, [syncActiveCategory]);

  useEffect(() => () => cancelAnimationFrame(scrollFrame.current), []);

  const goToCategory = useCallback((index: number) => {
    const scroller = scrollerRef.current;
    const group = groupRefs.current[index];
    if (!scroller || !group) return;

    const padding = Number.parseFloat(getComputedStyle(scroller).paddingLeft) || 0;
    const left = Math.max(
      0,
      scroller.scrollLeft +
        group.getBoundingClientRect().left -
        scroller.getBoundingClientRect().left -
        padding
    );

    setActiveIndex(index);

    // Already there — nothing to glide to, so don't hold the lock.
    if (Math.abs(scroller.scrollLeft - left) <= 4) {
      glide.current = null;
      return;
    }

    glide.current = { left, startedAt: Date.now() };
    scroller.scrollTo({ left, behavior: scrollBehaviour() });
  }, []);

  // Keep the active tab visible when the tab bar itself overflows (mobile).
  useEffect(() => {
    const list = tabListRef.current;
    const tab = tabRefs.current[activeIndex];
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;

    const left = tab.offsetLeft - (list.clientWidth - tab.clientWidth) / 2;
    list.scrollTo({ left: Math.max(0, left), behavior: scrollBehaviour() });
  }, [activeIndex]);

  return (
    <section
      id="marketplace"
      aria-labelledby="marketplace-heading"
      className="bg-background py-14 sm:py-20 lg:py-24"
    >
      <Container>
        <header className="max-w-2xl">
          <h2
            id="marketplace-heading"
            className="max-w-lg font-fraunces text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          >
            Everything Your{" "}
            <span className="italic text-brand-purple">Home</span> Needs
          </h2>
          <p className="mt-4 max-w-xl font-lato text-sm leading-relaxed text-text-secondary sm:text-base">
            From beauty and personal care to repairs and event styling — browse
            verified artisans by category, see the work they deliver, and book
            in a few taps.
          </p>
        </header>

        {/* Category tabs — the underline springs between labels */}
        <nav
          ref={tabListRef}
          aria-label="Browse by category"
          className="no-scrollbar relative mt-8 flex gap-6 overflow-x-auto sm:mt-10 sm:gap-8"
        >
          {CATEGORIES.map((category, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={category.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                type="button"
                onClick={() => goToCategory(index)}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative shrink-0 cursor-pointer pb-3 font-lato text-sm font-semibold transition-colors duration-200 focus-visible:rounded",
                  isActive
                    ? "text-brand-purple"
                    : "text-text-secondary hover:text-foreground"
                )}
              >
                {category.label}
                {isActive && (
                  <motion.span
                    layoutId="marketplace-active-tab"
                    className="absolute inset-x-0 bottom-0 h-[3px] rounded-pill bg-brand-purple"
                    transition={{ type: "spring", stiffness: 420, damping: 38 }}
                  />
                )}
              </button>
            );
          })}
        </nav>
      </Container>

      {/* Strip — bleeds to the viewport edge; its left gutter mirrors the
          Container (max-w-6xl, px-4/6/8) so cards line up with the heading. */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="no-scrollbar mt-6 flex gap-4 overflow-x-auto scroll-smooth pb-2 pl-4 pr-4 sm:mt-8 sm:gap-6 sm:pl-6 sm:pr-6 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))] lg:pr-8"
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
                key={item}
                role="img"
                aria-label={`${item} — image placeholder`}
                className={cn(
                  "flex aspect-[4/5] w-[68vw] shrink-0 items-center justify-center rounded-md border border-border/70 sm:w-[250px] lg:w-[268px]",
                  TILE_TONES[(categoryIndex + itemIndex) % TILE_TONES.length]
                )}
              >
                <HugeiconsIcon
                  icon={Image01Icon}
                  size={24}
                  className="text-foreground/15"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
