"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  cubicBezier,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

/**
 * "Built For" section — scroll-driven interactive showcase of the Help app's
 * four key steps. Desktop: pinned phone frame changes color as the user scrolls
 * through the timeline. Mobile: a pinned card stack — each card sticks in place
 * while the next card slides up and covers it, continuing down the stack.
 */

const EASE = cubicBezier(0.22, 1, 0.36, 1);
/** Identity easing — for scroll-scrubbed values, so opacity tracks scroll 1:1. */
const LINEAR = (t: number) => t;
const STEP_COUNT = 4;
/** Portion of a step's scroll slice spent crossfading. Shared by both the
 *  timeline cards and the phone frames so they stay in lockstep. Wide enough
 *  that the morph takes up roughly half the scroll distance between two
 *  adjacent cards — clearly visible, not a snap. */
const FADE = 0.12;

interface BuiltForStep {
  title: string;
  description: string;
  frameImage: string;
}

const STEPS: BuiltForStep[] = [
  {
    title: "Create An Account",
    description:
      "Create an account in the role of your choice, either as a client or customer who wants to book a provider or order a product, or as a provider or vendor who wants to get booked or sell products.",
    frameImage: "/images/blue_Frame.png",
  },
  {
    title: "Browse Services Or Products",
    description:
      "Browse trusted service providers for jobs like cleaning, repairs, and beauty, or explore products from vendors near you, including food, groceries, and everyday items",
    frameImage: "/images/green_Frame.png",
  },
  {
    title: "Book or Order",
    description:
      "Found what you need? Book a service provider for the job, or order a product and have it delivered to you. Pick a time or add items to your cart, check your details, and confirm when you are ready.",
    frameImage: "/images/yellow_Frame.png",
  },
  {
    title: "Fast & Speedy Delivery",
    description:
      "Whether you are booking a service or ordering a product, you get it fast. Providers arrive on time, and riders bring your order straight to your door without delay",
    frameImage: "/images/light_Blue_Frame.png",
  },
];

const ITALIC_WORDS = ["Connection", "Convenience", "Soft- life"];

/**
 * Shared windowed-opacity calculation: for a given step index, returns 1
 * while that step is the active one. Crossfades straddle the boundary
 * between two slices — the outgoing step fades out over exactly the same
 * scroll window that the incoming step fades in ([start − FADE, start]),
 * so the phone morphs uniformly from one image to the next with no blank
 * dip in between. Both the timeline card highlight and the phone frame use
 * this exact function so they can never drift out of sync.
 *
 * The ease is deliberately LINEAR, not the section's ease-out EASE: this
 * value is scrubbed by scroll position, not time, so opacity must track
 * scroll 1:1 for the morph to feel evenly paced with the scrollbar. An
 * ease-out curve front-loads the change and makes it read as a snap.
 */
function useStepOpacity(progress: MotionValue<number>, index: number) {
  const slice = 1 / STEP_COUNT;
  const start = index * slice;
  const end = start + slice;
  const isFirst = index === 0;
  const isLast = index === STEP_COUNT - 1;

  return useTransform(
    progress,
    isFirst
      ? [0, end - FADE, end]
      : isLast
        ? [start - FADE, start, 1]
        : [start - FADE, start, end - FADE, end],
    isFirst ? [1, 1, 0] : isLast ? [0, 1, 1] : [0, 1, 1, 0],
    { ease: LINEAR }
  );
}

/* ─── Shared header ──────────────────────────────────────────────── */

function SectionHeader({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: 0.5, ease: EASE }}
      className={cn(
        "grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-10 lg:gap-14",
        className
      )}
    >
      {/* Left — title + italic words */}
      <div>
        <h2 className="font-fraunces text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
          Built For
        </h2>
        <div className="mt-2 space-y-0.5">
          {ITALIC_WORDS.map((word) => (
            <p
              key={word}
              className="font-fraunces text-base italic font-extralight text-black sm:text-lg"
            >
              {word}
            </p>
          ))}
        </div>
      </div>

      {/* Right — description paragraph */}
      <p className="max-w-md font-lato self-start text-right font-semibold text-xs leading-relaxed text-[#545454] sm:text-sm">
        Help App is built on four principles: partnership, seamless connection,
        user autonomy, and safety and trust. We make it easy for people to find
        and reach the services, products they need, without confusion or
        unnecessary steps
      </p>
    </motion.div>
  );
}

/* ─── Desktop: scroll-pinned timeline ──────────────────────────── */

/** A single timeline step: purple dot on the shared rail, then a white step
 *  card. Only the active card carries the hairline border and soft shadow —
 *  every card keeps its white surface and full-strength text, exactly as the
 *  design's "current step" state shows. */
function TimelineStep({
  step,
  progress,
  index,
}: {
  step: BuiltForStep;
  index: number;
  progress: MotionValue<number>;
}) {
  const activeAmount = useStepOpacity(progress, index);
  const borderColor = useTransform(
    activeAmount,
    (v) => `rgba(0, 0, 0, ${0.075 * v})`
  );
  const boxShadow = useTransform(
    activeAmount,
    (v) =>
      `0 1px 2px rgba(0, 0, 0, ${0.05 * v}), 0 8px 20px -8px rgba(0, 0, 0, ${
        0.1 * v
      })`
  );

  return (
    <li className="flex gap-5">
      {/* Dot — sits at the top of the card, centred on the rail. `relative`
          makes the dot a positioned element so it paints ABOVE the absolutely
          positioned rail instead of underneath it. */}
      <div className="flex w-[18px] shrink-0 justify-center">
        <span
          aria-hidden="true"
          className="relative mt-1 block size-[18px] rounded-full bg-brand-purple"
        />
      </div>

      {/* Card */}
      <motion.div
        style={{ borderColor, boxShadow }}
        className="flex-1 rounded-[12px] border bg-white px-6 py-4 [@media(min-height:900px)]:py-5"
      >
        <h3 className="font-lato text-base font-bold leading-[1.2] tracking-tight text-foreground lg:text-base">
          {step.title}
        </h3>
        <p className="mt-1.5 font-lato text-xs leading-[1.5] text-muted">
          {step.description}
        </p>
      </motion.div>
    </li>
  );
}

/** Desktop pinned view — timeline on left, animated phone on right. */
function PinnedBuiltFor() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      ref={sectionRef}
      className="relative hidden h-[300vh] md:block"
      aria-label="Built For — four steps to get help"
    >
      <div className="sticky top-0 z-10 flex min-h-screen flex-col justify-center bg-canvas py-5 [@media(min-height:900px)]:py-8">
        <Container className="my-auto flex flex-col px-8 sm:px-12 lg:px-16">
          <SectionHeader />

          {/* Steps + Phone grid — both columns stretch to the same row height
              (no items-center) so the timeline and the phone stay levelled. */}
          <div className="mt-3 grid flex-1 grid-cols-[minmax(0,5fr)_minmax(0,5fr)] gap-8 [@media(min-height:900px)]:mt-6 lg:gap-12">
            {/* Left — timeline */}
            <TimelineColumn progress={scrollYProgress} />

            {/* Right — phone frames */}
            <PhoneStack progress={scrollYProgress} />
          </div>
        </Container>
      </div>
    </section>
  );
}

/** The left column of timeline steps — one continuous rail runs behind the
 *  four dots, and each step's highlight is driven by the same windowed
 *  opacity function used by the phone frames. Stretched to the grid row and
 *  justify-between so the four cards span the exact same height as the phone
 *  frame beside them. */
function TimelineColumn({ progress }: { progress: MotionValue<number> }) {
  return (
    <ol className="relative flex flex-col justify-between gap-4 [@media(min-height:900px)]:gap-8">
      {/* Continuous rail — from the first dot to the bottom of the last card */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-[7px] top-[13px] w-1 rounded-full bg-timeline-rail"
      />
      {STEPS.map((step, i) => (
        <TimelineStep key={step.title} step={step} index={i} progress={progress} />
      ))}
    </ol>
  );
}

/** Right column — stacked phone frames that crossfade based on scroll. The
 *  column stretches to the grid row height; each frame fills it so the phone
 *  stays levelled with the timeline column. */
function PhoneStack({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="relative">
      {STEPS.map((step, i) => (
        <PhoneFrame key={step.title} step={step} index={i} progress={progress} />
      ))}
    </div>
  );
}

/** A single phone frame that fades in/out based on scroll range — uses the
 *  exact same windowed opacity function as the timeline cards. The frame is
 *  height-locked to the column (`h-full` + intrinsic aspect ratio, clamped by
 *  the column width) and object-cover absorbs any sub-pixel mismatch, so the
 *  image is always exactly as tall as the step cards beside it. */
function PhoneFrame({
  step,
  index,
  progress,
}: {
  step: BuiltForStep;
  index: number;
  progress: MotionValue<number>;
}) {
  const opacity = useStepOpacity(progress, index);

  return (
    <motion.div style={{ opacity }} className="absolute inset-0">
      <div className="mx-auto aspect-[570/634] h-full max-w-full overflow-hidden rounded-[24px]">
        <Image
          src={step.frameImage}
          alt={`Help App — ${step.title}`}
          width={570}
          height={634}
          className="h-full w-full object-cover"
        />
      </div>
    </motion.div>
  );
}

/* ─── Mobile: pinned card stack ─────────────────────────────────────
 * Each card is `sticky` at the same offset, stacked with an increasing
 * z-index. As the page scrolls, the current (topmost) card stays pinned
 * in place while the buffer space below it scrolls past; once that buffer
 * is used up, the *next* card — later in the DOM, higher z-index — reaches
 * its own sticky point and slides up to cover the previous one completely.
 * The covered card gets a gentle scale-down + dim just before it's hidden,
 * for the same layered "cards stacking" depth real card-deck effects have.
 * ------------------------------------------------------------------ */

function MobileBuiltFor() {
  return (
    <section
      className="bg-canvas md:hidden"
      aria-label="Built For — four steps to get help"
    >
      <Container className="px-8 py-14 sm:px-12">
        <SectionHeader />

        <div className="relative mt-8">
          {STEPS.map((step, i) => (
            <MobileStackedCard
              key={step.title}
              step={step}
              index={i}
              isLast={i === STEPS.length - 1}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

/** One card in the mobile stack. `wrapperRef` + `useScroll` on the wrapper
 *  gives a 0→1 progress for exactly this card's own pinned window, used to
 *  scale/dim it down just before the next card covers it. */
function MobileStackedCard({
  step,
  index,
  isLast,
}: {
  step: BuiltForStep;
  index: number;
  isLast: boolean;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    // Progress 0 at the moment this card reaches its sticky position,
    // 1 once it's about to be fully covered by the next card.
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0.5]);
  const translateY = useTransform(scrollYProgress, [0, 1], [0, -8]);

  return (
    <div
      ref={wrapperRef}
      className="sticky top-20"
      style={{
        zIndex: index + 1,
        // Extra scroll room beneath each card (except the last) so it has
        // somewhere to stay pinned before the next one slides over it.
        marginBottom: isLast ? 0 : "42vh",
      }}
    >
      <motion.div
        style={isLast ? undefined : { scale, opacity, y: translateY }}
        className="overflow-hidden rounded-[24px] bg-white shadow-[0_8px_30px_-8px_rgba(0,0,0,0.15)]"
      >
        {/* Number + title + description */}
        <div className="px-6 pt-6">
          <span className="font-fraunces text-3xl font-bold text-foreground">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-2 font-lato text-xl font-bold text-foreground">
            {step.title}
          </h3>
          <p className="mt-2 font-lato text-sm leading-relaxed text-muted">
            {step.description}
          </p>
        </div>

        {/* Phone image — already carries its own colored background */}
        <div className="mt-5">
          <Image
            src={step.frameImage}
            alt={`Help App — ${step.title}`}
            width={570}
            height={634}
            className="h-auto w-full"
          />
        </div>
      </motion.div>
    </div>
  );
}

/* ─── Export ──────────────────────────────────────────────────────── */

export function BuiltForSection() {
  const prefersReducedMotion = useReducedMotion();

  /* On reduced motion, show a simple stacked layout — no scroll pinning. */
  if (prefersReducedMotion) {
    return (
      <section
        className="bg-canvas"
        aria-label="Built For — four steps to get help"
      >
        <Container className="px-8 py-14 sm:px-12">
          <SectionHeader />
          <div className="mt-8 space-y-6">
            {STEPS.map((step, i) => (
              <div
                key={step.title}
                className="overflow-hidden rounded-[24px] bg-white shadow-[0_8px_30px_-8px_rgba(0,0,0,0.15)]"
              >
                <div className="px-6 pt-6">
                  <span className="font-fraunces text-3xl font-bold text-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-lato text-xl font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 font-lato text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
                <div className="mt-5">
                  <Image
                    src={step.frameImage}
                    alt={`Help App — ${step.title}`}
                    width={570}
                    height={634}
                    className="h-auto w-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <>
      <PinnedBuiltFor />
      <MobileBuiltFor />
    </>
  );
}