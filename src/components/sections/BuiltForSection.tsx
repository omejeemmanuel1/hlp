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
import { useBuiltForStackCard } from "@/lib/use-built-for-stack-card";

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
  tone: "blue" | "green" | "yellow" | "cyan";
}

interface SectionHeaderProps {
  className?: string;
}

interface MobileStackedCardProps {
  step: BuiltForStep;
  index: number;
  progress: MotionValue<number>;
}

interface MobileCardBodyProps {
  step: BuiltForStep;
  index: number;
  fill?: boolean;
}

const CARD_TONES: Record<BuiltForStep["tone"], string> = {
  blue: "bg-built-for-card-blue",
  green: "bg-built-for-card-green",
  yellow: "bg-built-for-card-yellow",
  cyan: "bg-built-for-card-cyan",
};

const FRAME_TONES: Record<BuiltForStep["tone"], string> = {
  blue: "bg-built-for-frame-blue",
  green: "bg-built-for-frame-green",
  yellow: "bg-built-for-frame-yellow",
  cyan: "bg-built-for-frame-cyan",
};

const CARD_LAYERS = ["z-30", "z-20", "z-10", "z-0"];

const STEPS: BuiltForStep[] = [
  {
    title: "Create An Account",
    description:
      "Create an account in the role of your choice, either as a client or customer who wants to book a provider or order a product, or as a provider or vendor who wants to get booked or sell products.",
    frameImage: "/images/blue_Frame.png",
    tone: "blue",
  },
  {
    title: "Browse Services Or Products",
    description:
      "Browse trusted service providers for jobs like cleaning, repairs, and beauty, or explore products from vendors near you, including food, groceries, and everyday items",
    frameImage: "/images/green_Frame.png",
    tone: "green",
  },
  {
    title: "Book or Order",
    description:
      "Found what you need? Book a service provider for the job, or order a product and have it delivered to you. Pick a time or add items to your cart, check your details, and confirm when you are ready.",
    frameImage: "/images/yellow_Frame.png",
    tone: "yellow",
  },
  {
    title: "Fast & Speedy Delivery",
    description:
      "Whether you are booking a service or ordering a product, you get it fast. Providers arrive on time, and riders bring your order straight to your door without delay",
    frameImage: "/images/light_Blue_Frame.png",
    tone: "cyan",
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

function SectionHeader({ className }: SectionHeaderProps) {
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
        <h2 className="font-fraunces text-2xl font-bold tracking-tight sm:text-3xl">
          Built For
        </h2>
        <div className="mt-2 space-y-0.5 md:mt-1.5 md:space-y-0">
          {ITALIC_WORDS.map((word) => (
            <p
              key={word}
              className="font-fraunces text-base italic font-extralight text-foreground sm:text-lg md:text-base"
            >
              {word}
            </p>
          ))}
        </div>
      </div>

      {/* Right — description paragraph */}
      <p className="max-w-md font-lato self-start text-left font-semibold text-xs leading-relaxed text-text-secondary sm:text-sm md:text-right">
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
    <li className="flex gap-4">
      {/* Dot — sits at the top of the card, centred on the rail. `relative`
          makes the dot a positioned element so it paints ABOVE the absolutely
          positioned rail instead of underneath it. */}
      <div className="flex w-4.5 shrink-0 justify-center">
        <span
          aria-hidden="true"
          className="relative mt-1 block size-4.5 rounded-full bg-brand-purple"
        />
      </div>

      {/* Card */}
      <motion.div
        style={{ borderColor, boxShadow }}
        className="flex-1 rounded-sm border bg-background px-5 py-3 [@media(min-height:900px)]:py-4 [@media(max-height:600px)]:py-2"
      >
        <h3 className="font-lato text-base font-bold leading-tight tracking-tight text-foreground lg:text-base">
          {step.title}
        </h3>
        <p className="mt-1.5 font-lato text-xs leading-normal text-text-secondary">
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
      <div className="sticky top-0 z-10 flex min-h-screen flex-col justify-center bg-canvas py-4 [@media(min-height:900px)]:py-6 [@media(max-height:600px)]:py-3">
        <Container className="my-auto flex flex-col">
          <SectionHeader />

          {/* Steps + Phone grid — both columns stretch to the same row height
              (no items-center) so the timeline and the phone stay levelled. */}
          <div className="mt-6 grid flex-1 grid-cols-2 gap-8 [@media(min-height:900px)]:mt-8 [@media(max-height:600px)]:mt-4 lg:gap-12">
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
    <ol className="relative flex flex-col justify-between gap-3 [@media(min-height:900px)]:gap-5 [@media(max-height:600px)]:gap-2">
      {/* Continuous rail — from the first dot to the bottom of the last card */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-1.75 top-3.5 w-1 rounded-full bg-timeline-rail"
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
      <div
        className={cn(
          "mx-auto aspect-570/634 h-full max-w-full overflow-hidden rounded-sm",
          FRAME_TONES[step.tone],
        )}
      >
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
 * The next cards sit ten pixels below the front card. The entire deck stays
 * pinned while the front card lifts out and the following card moves up.
 * ------------------------------------------------------------------ */

function MobileBuiltFor() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      className="bg-canvas min-h-[100dvh] md:hidden"
      aria-label="Built For — four steps to get help"
    >
      <Container className="py-14">
        <SectionHeader />

        <div ref={stackRef} className="relative mt-8 h-built-for-stack-scroll">
          <div className="sticky top-built-for-stack-top">
            <div className="relative isolate h-built-for-stack overflow-hidden">
              {STEPS.map((step, i) => (
                <MobileStackedCard
                  key={step.title}
                  step={step}
                  index={i}
                  progress={scrollYProgress}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** The front card lifts out; each following card moves up one peek distance. */
function MobileStackedCard({
  step,
  index,
  progress,
}: MobileStackedCardProps) {
  const { cardRef, controls } = useBuiltForStackCard({
    progress,
    index,
    count: STEP_COUNT,
  });

  return (
    <motion.div
      ref={cardRef}
      animate={controls}
      initial={false}
      className={cn(
        "built-for-stack-card absolute inset-x-0 top-0 flex h-built-for-stack-card flex-col overflow-hidden rounded-sm",
        CARD_TONES[step.tone],
        CARD_LAYERS[index],
      )}
    >
      <MobileCardBody step={step} index={index} fill />
    </motion.div>
  );
}

/** Card body shared by the sticky mobile stack and the reduced-motion list.
 *  `fill` stretches the phone frame to the card's remaining height (used by
 *  the fixed-height stacked cards); otherwise it keeps its intrinsic aspect. */
function MobileCardBody({
  step,
  index,
  fill = false,
}: MobileCardBodyProps) {
  return (
    <>
      {/* Number + title + description */}
      <div className="px-4 pt-4">
        <span className="font-lato text-3xl font-bold text-foreground">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="mt-2 font-lato text-xl font-bold text-foreground">
          {step.title}
        </h3>
        <p className="mt-2 font-lato text-sm leading-relaxed text-text-secondary">
          {step.description}
        </p>
      </div>

      {/* Phone image — already carries its own colored background */}
      <div
        className={cn(
          "mx-2 mb-1 mt-4 overflow-hidden rounded-sm",
          FRAME_TONES[step.tone],
          fill && "built-for-mobile-image min-h-0 flex-1",
        )}
      >
        <Image
          src={step.frameImage}
          alt={`Help App — ${step.title}`}
          width={570}
          height={634}
          className={fill ? "h-full w-full object-cover" : "h-auto w-full"}
        />
      </div>
    </>
  );
}

/* ─── Export ──────────────────────────────────────────────────────── */

export function BuiltForSection() {
  const prefersReducedMotion = useReducedMotion();

  /* On reduced motion, show a simple stacked layout — no scroll pinning. */
  if (prefersReducedMotion) {
    return (
      <section
        className="bg-canvas min-h-[100dvh]"
        aria-label="Built For — four steps to get help"
      >
        <Container className="py-14">
          <SectionHeader />
          <div className="mt-8 space-y-6">
            {STEPS.map((step, i) => (
              <div
                key={step.title}
                className={cn(
                  "overflow-hidden rounded-sm",
                  CARD_TONES[step.tone],
                )}
              >
                <MobileCardBody step={step} index={i} />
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
