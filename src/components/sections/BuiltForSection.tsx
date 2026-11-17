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
 * through the timeline. Mobile: stacked cards with visible colored frames beneath.
 *
 * The card highlight (left column) and the phone crossfade (right column) are
 * both driven from the exact same per-step windowed opacity function, so they
 * are mathematically locked to the same scroll position — no drift between
 * "when a card lights up" and "when its phone appears", including on the
 * last step.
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

/** Tailwind bg classes for the mobile stacked-card backgrounds, by index. */
const MOBILE_CARD_BG = [
  "bg-frame-blue",
  "bg-frame-green",
  "bg-frame-yellow",
  "bg-frame-lightblue",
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
    <motion.div
      style={{ opacity }}
      className="absolute inset-0"
    >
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

/* ─── Mobile: stacked cards ──────────────────────────────────────── */

function MobileBuiltFor() {
  return (
    <section
      className="bg-canvas md:hidden"
      aria-label="Built For — four steps to get help"
    >
      <Container className="px-8 py-14 sm:px-12">
        <SectionHeader />

        {/* Steps — stacked vertically */}
        <div className="mt-8 space-y-8">
          {STEPS.map((step, i) => (
            <MobileStepCard key={step.title} step={step} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}

/** Mobile step card — numbered header, text, then phone in colored card with
 *  the remaining cards peeking out beneath as a stack. */
function MobileStepCard({
  step,
  index,
}: {
  step: BuiltForStep;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  /* The remaining cards after this one, to show as the stack beneath */
  const remainingBgs = MOBILE_CARD_BG.slice(index + 1);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      {/* Step number + text */}
      <div className={cn("rounded-t-xl p-6", MOBILE_CARD_BG[index])}>
        <span className="text-sm font-bold text-white/90">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="mt-1 text-xl font-bold text-white">{step.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/80">
          {step.description}
        </p>
      </div>

      {/* Phone image inside the colored card */}
      <div className={cn("px-6 pb-6", MOBILE_CARD_BG[index])}>
        <div className="overflow-hidden rounded-xl bg-white/10">
          <Image
            src={step.frameImage}
            alt={`Help App — ${step.title}`}
            width={570}
            height={634}
            className="h-auto w-full"
          />
        </div>
      </div>

      {/* Stacked card edges peeking beneath */}
      {remainingBgs.length > 0 && (
        <div className="relative mx-2 flex flex-col">
          {remainingBgs.map((bg, j) => (
            <div
              key={bg + j}
              className={cn("h-2 rounded-b-lg", bg, j > 0 && "mx-1")}
              style={{
                marginLeft: `${(j + 1) * 4}px`,
                marginRight: `${(j + 1) * 4}px`,
                opacity: 1 - j * 0.2,
              }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}

/* ─── Export ──────────────────────────────────────────────────────── */

export function BuiltForSection() {
  const prefersReducedMotion = useReducedMotion();

  /* On reduced motion, show the mobile layout for everyone */
  if (prefersReducedMotion) {
    return <MobileBuiltFor />;
  }

  return (
    <>
      <PinnedBuiltFor />
      <MobileBuiltFor />
    </>
  );
}