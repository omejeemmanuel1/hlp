"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  cubicBezier,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useLenis } from "lenis/react";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

/**
 * Journey section — a scroll-pinned story told in four steps.
 * While the section is pinned, continuing to scroll advances the story:
 * each step crossfades in place while the segmented progress bar fills.
 * Reduced-motion users get the same story as a static, stacked layout.
 */

const STEP_COUNT = 4;
/** Portion of a step's scroll range spent crossfading in/out — wider = calmer. */
const FADE = 0.22;
const EASE = cubicBezier(0.22, 1, 0.36, 1);
const STEP = 1 / STEP_COUNT;

interface JourneyBodyBlock {
  text: string;
  /** Rendered as a bold emphasis line (e.g. the HELP APP AFRICA callout). */
  strong?: boolean;
}

interface JourneyFeature {
  /** Zero-padded step label, e.g. "01". */
  label: string;
  title: string;
  /** Body copy, one entry per paragraph. */
  body: JourneyBodyBlock[];
  image: string;
  imageAlt: string;
}

const FEATURES: JourneyFeature[] = [
  {
    label: "01",
    title: "The Big Issue",
    body: [
      {
        text: "Something just went wrong. Your kitchen sink has started leaking, and water is slowly spreading across the floor. Just like that, what was supposed to be a really good day has turned into a frustrating one. You're already thinking about the mess, the inconvenience and how much of your day this little problem is about to take away.",
      },
      {
        text: "Honestly, who has time for all that stress?",
      },
    ],
    image: "/images/image_1.png",
    imageAlt:
      "A woman stands by a leaking kitchen sink, holding her head in frustration",
  },
  {
    label: "02",
    title: "Search for Help",
    body: [
      {
        text: "You start scrolling through your contacts, sending messages to friends, asking neighbors for recommendations and hoping someone has a reliable contact. But then come the questions: Will this person actually show up? How much will they charge? Can I trust them to do a good job, or will I be dealing with the same leaking sink again next week?",
      },
      {
        text: "This is where HELP APP AFRICA comes in!",
        strong: true,
      },
      {
        text: "A simpler, more reliable way to find service professionals and businesses you can trust, without the endless calls, uncertainty and unnecessary stress.",
      },
    ],
    image: "/images/image_2.png",
    imageAlt:
      "The same woman at home, scrolling through her phone in search of a reliable plumber",
  },
  {
    label: "03",
    title: "Help has Arrived",
    body: [
      {
        text: "You open Help App Africa, search for a plumber and find trusted artisans around you. You check their pictures, ratings and prices, choose one and book the service. You even order the plumbing materials you need directly from the same artisan. Before long, your provider arrives with your items, looking professional and matching the profile picture you saw on the app. Now, you have everything you need, all from one place!",
      },
    ],
    image: "/images/image_3.png",
    imageAlt:
      "A Help App Africa artisan in a purple branded jacket arriving at the customer's door with tools",
  },
  {
    label: "04",
    title: "Enjoyment Continues",
    body: [
      {
        text: "The sink is finally fixed, and your morning is yours again. You make yourself a cup of tea, sit back, take a deep breath and enjoy a moment of peace. The mess is gone, the stress is over, and you can finally get back to everything you had planned for the day. What started as a frustrating morning has turned around, all because help was just a few taps away. Something broke, help arrived, and now you can get back to enjoying life without the extra stress. That's what Help App Africa is here for!",
      },
    ],
    image: "/images/image_4.png",
    imageAlt:
      "The woman relaxing on her sofa with a mug, smiling now that the repair is done",
  },
];

/** Section eyebrow + the "01/04" step counter on the opposite edge. */
function JourneyHeader({ index }: { index?: number }) {
  return (
    <div className="flex items-baseline justify-between gap-6">
      <p className="font-fraunces text-sm leading-none tracking-[0.01em] text-text-secondary sm:text-base md:text-lg">
        The Help App Journey
      </p>
      {index !== undefined ? (
        <p
          className="font-fraunces shrink-0 text-sm leading-none tracking-[0.01em] text-text-secondary sm:text-base md:text-lg"
          aria-live="polite"
        >
          {String(index + 1).padStart(2, "0")}/
          {String(STEP_COUNT).padStart(2, "0")}
        </p>
      ) : null}
    </div>
  );
}

/**
 * One segment of the progress bar. While pinned, its fill rises over the first
 * sliver of its own step and then holds; the first segment reads as complete
 * from the moment the section is in view. Static view uses the `filled` flag.
 */
function ProgressSegment({
  index,
  progress,
  filled,
}: {
  index: number;
  progress?: MotionValue<number>;
  filled: boolean;
}) {
  const idle = useMotionValue(0);
  const scaleX = useTransform(
    progress ?? idle,
    index === 0 ? [0, 1] : [index * STEP, index * STEP + 0.02],
    index === 0 ? [1, 1] : [0, 1],
    { clamp: true, ease: EASE }
  );

  return (
    <div className="h-1 flex-1 overflow-hidden rounded-pill bg-white sm:h-1.5">
      {progress ? (
        <motion.div
          style={{ scaleX }}
          className="h-full w-full origin-left rounded-pill bg-foreground/60"
        />
      ) : (
        <div
          className={cn(
            "h-full w-full origin-left rounded-pill bg-foreground/60 transition-transform duration-500",
            filled ? "scale-x-100" : "scale-x-0"
          )}
        />
      )}
    </div>
  );
}

function ProgressTrack({
  progress,
  filledCount = 0,
}: {
  progress?: MotionValue<number>;
  filledCount?: number;
}) {
  return (
    <div className="flex gap-3 sm:gap-5" aria-hidden="true">
      {FEATURES.map((feature, index) => (
        <ProgressSegment
          key={feature.label}
          index={index}
          progress={progress}
          filled={index < filledCount}
        />
      ))}
    </div>
  );
}

/** Copy + story image — shared by the pinned and reduced-motion views. */
function FeatureContent({ feature }: { feature: JourneyFeature }) {
  return (
    <div className="flex h-full flex-col gap-6 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.18fr)] md:items-start md:gap-10 lg:gap-14">
      {/* Step number, title, copy — stacks above the image on phones */}
      <div className="flex shrink-0 flex-col">
        <p className="font-lato text-4xl font-bold leading-none text-contact-eyebrow md:text-[44px]">
          {feature.label}
        </p>
        <h3 className="mt-5 font-lato text-[30px] font-bold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-4xl md:mt-7 md:text-[44px] lg:text-[58px]">
          {feature.title}
        </h3>
        <div className="mt-4 space-y-2.5 text-sm leading-[1.7] text-muted sm:text-[15px] md:mt-6 md:space-y-3">
          {feature.body.map((block) => (
            <p
              key={block.text}
              className={cn(
                block.strong && "font-semibold text-foreground/80"
              )}
            >
              {block.text}
            </p>
          ))}
        </div>
      </div>

      {/* Story image — fills remaining viewport height on phones, 5:4 from md up */}
      <div className="relative min-h-0 w-full flex-1 overflow-hidden rounded-lg md:aspect-[5/4] md:flex-none md:shrink-0">
        <Image
          src={feature.image}
          alt={feature.imageAlt}
          fill
          sizes="(min-width: 768px) 55vw, 100vw"
          className="object-cover object-center"
        />
      </div>
    </div>
  );
}

/**
 * Tracks which step is active so the counter in the header can update without
 * re-rendering the panels on every scroll tick.
 */
function useActiveStep(progress: MotionValue<number>) {
  const [active, setActive] = useState(0);

  useMotionValueEvent(progress, "change", (value) => {
    const next = Math.min(
      STEP_COUNT - 1,
      Math.floor(value * STEP_COUNT + 0.0001)
    );
    setActive((prev) => (prev === next ? prev : next));
  });

  return active;
}

/** One absolutely-positioned step, revealed and dismissed by scroll progress. */
function FeaturePanel({
  feature,
  index,
  progress,
}: {
  feature: JourneyFeature;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = index * STEP;
  const end = start + STEP;
  const isFirst = index === 0;
  const isLast = index === STEP_COUNT - 1;

  // Content swaps in place — no positional movement, only a crossfade.
  const opacity = useTransform(
    progress,
    isFirst
      ? [0, end - FADE, end]
      : isLast
        ? [start, start + FADE, 1]
        : [start, start + FADE, end - FADE, end],
    isFirst ? [1, 1, 0] : isLast ? [0, 1, 1] : [0, 1, 1, 0],
    { ease: EASE }
  );

  return (
    <motion.div
      style={{ opacity }}
      className="pointer-events-none absolute inset-0"
    >
      <FeatureContent feature={feature} />
    </motion.div>
  );
}

/** Pinned viewport: header stays put while the steps change beneath it. */
function PinnedJourney() {
  const sectionRef = useRef<HTMLElement>(null);

  // Drive progress from Lenis's actual scroll position so the crossfades
  // respect smooth-scroll inertia instead of jumping with native scrollY.
  const rawProgress = useMotionValue(0);

  useLenis(({ scroll }) => {
    const el = sectionRef.current;
    if (!el) return;
    const { top, height } = el.getBoundingClientRect();
    // Convert section-relative scroll into a 0→1 progress value.
    const sectionStart = scroll + top; // scroll offset where section top is at viewport top
    const scrollable = height - window.innerHeight; // total scrollable range inside the section
    if (scrollable <= 0) return;
    const p = Math.min(1, Math.max(0, (scroll - sectionStart) / scrollable));
    rawProgress.set(p);
  });

  // Gentle spring so crossfades + progress settle gracefully.
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 40,
    damping: 25,
    mass: 1,
    restDelta: 0.0005,
  });

  const step = useActiveStep(smoothProgress);

  return (
    <section
      ref={sectionRef}
      className="relative h-[500vh] bg-journey"
      aria-label="How Help works, step by step"
    >
      {/* sticky: 100dvh covers the actual visible viewport on every device */}
      <div className="sticky top-0 flex h-dvh flex-col overflow-hidden">
        <div
          className="noise-overlay pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <Container className="relative flex flex-1 flex-col pt-6 pb-6 sm:pt-10 sm:pb-8 md:pt-14 md:pb-10 lg:pt-20">
          <motion.header
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <JourneyHeader index={step} />
          </motion.header>

          {/* The step panels fill whatever vertical space remains between the
              header and the progress bar. */}
          <div className="relative mt-6 min-h-0 flex-1 sm:mt-8 md:mt-14 lg:mt-16">
            {FEATURES.map((feature, index) => (
              <FeaturePanel
                key={feature.label}
                feature={feature}
                index={index}
                progress={smoothProgress}
              />
            ))}
          </div>

          <div className="mt-6 shrink-0 sm:mt-8 md:mt-10">
            <ProgressTrack progress={smoothProgress} />
          </div>
        </Container>
      </div>
    </section>
  );
}

/** Reduced-motion fallback — the same story, simply stacked. */
function StaticJourney() {
  return (
    <section className="relative bg-journey" aria-label="How Help works, step by step">
      <div className="noise-overlay absolute inset-0" aria-hidden="true" />
      <Container className="relative py-14 sm:py-20 md:py-24">
        <JourneyHeader />

        <div className="mt-10 space-y-14 sm:mt-14 sm:space-y-20">
          {FEATURES.map((feature, index) => (
            <div key={feature.label}>
              <FeatureContent feature={feature} />
              <div className="mt-6">
                <ProgressTrack filledCount={index + 1} />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function JourneySection() {
  const prefersReducedMotion = useReducedMotion();
  return prefersReducedMotion ? <StaticJourney /> : <PinnedJourney />;
}
