"use client";

import { useEffect, useRef, useState } from "react";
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
const STEP_COUNT = 4;
/** Portion of a step's scroll slice spent crossfading in/out. Shared by
 *  both the timeline cards and the phone frames so they stay in lockstep. */
const FADE = 0.08;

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
 * while that step is the active one, with an eased crossfade of width FADE
 * on either side (or just one side, for the first/last step). Both the
 * timeline card highlight and the phone frame use this exact function so
 * they can never drift out of sync.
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
        ? [start, start + FADE, 1]
        : [start, start + FADE, end - FADE, end],
    isFirst ? [1, 1, 0] : isLast ? [0, 1, 1] : [0, 1, 1, 0],
    { ease: EASE }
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
              className="font-fraunces text-base italic text-text-secondary sm:text-lg"
            >
              {word}
            </p>
          ))}
        </div>
      </div>

      {/* Right — description paragraph */}
      <p className="max-w-md self-start text-xs leading-relaxed text-text-secondary sm:text-sm">
        Help App is built on four principles: partnership, seamless connection,
        user autonomy, and safety and trust. We make it easy for people to find
        and reach the services, products they need, without confusion or
        unnecessary steps
      </p>
    </motion.div>
  );
}

/* ─── Desktop: scroll-pinned timeline ──────────────────────────── */

/** A single timeline step with dot, line, title, and description. The dot
 *  is always purple; the card border/shadow fades in using `activeAmount`,
 *  the same continuous value driving the phone crossfade opposite it. */
function TimelineStep({
  step,
  index,
  activeAmount,
}: {
  step: BuiltForStep;
  index: number;
  activeAmount: number;
}) {
  return (
    <div className="relative flex gap-4">
      {/* Dot + vertical line */}
      <div className="flex flex-col items-center">
        <div className="h-2.5 w-2.5 shrink-0 rounded-full bg-purple-600" />
        {index < STEP_COUNT - 1 && (
          <div className="mt-1 w-px flex-1 bg-purple-200" />
        )}
      </div>

      {/* Card content */}
      <div className={cn("flex-1", index === STEP_COUNT - 1 ? "pb-0" : "pb-3")}>
        <div
          className="rounded-xl border px-4 py-1"
          style={{
            borderColor: `rgba(0,0,0,${0.08 * activeAmount})`,
            backgroundColor: `rgba(255,255,255,${activeAmount})`,
            boxShadow: `0 1px 3px rgba(0,0,0,${0.06 * activeAmount})`,
          }}
        >
          <h3 className="text-base font-bold tracking-tight text-foreground">
            {step.title}
          </h3>
          <p className="mt-1 max-w-sm text-xs leading-relaxed text-text-secondary/70">
            {step.description}
          </p>
        </div>
      </div>
    </div>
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
      <div className="sticky top-0 z-10 flex min-h-screen flex-col justify-center bg-background py-8 sm:py-10">
        <Container className="my-auto flex flex-col px-8 sm:px-12 lg:px-16">
          <SectionHeader />

          {/* Steps + Phone grid */}
          <div className="mt-6 grid flex-1 grid-cols-[minmax(0,5fr)_minmax(0,5fr)] items-center gap-8 lg:mt-8 lg:gap-12">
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

/** The left column of timeline steps — each step's highlight is driven by
 *  the same windowed opacity function used by the phone frames. */
function TimelineColumn({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="flex flex-col">
      {STEPS.map((step, i) => (
        <TimelineStepAnimated key={step.title} step={step} index={i} progress={progress} />
      ))}
    </div>
  );
}

/** Reads the shared step-opacity MotionValue into React state so the card
 *  can re-render with it as an inline style. */
function TimelineStepAnimated({
  step,
  index,
  progress,
}: {
  step: BuiltForStep;
  index: number;
  progress: MotionValue<number>;
}) {
  const opacity = useStepOpacity(progress, index);
  const [amount, setAmount] = useState(index === 0 ? 1 : 0);

  useEffect(() => {
    const unsubscribe = opacity.on("change", (v) => setAmount(v));
    return unsubscribe;
  }, [opacity]);

  return <TimelineStep step={step} index={index} activeAmount={amount} />;
}

/** Right column — stacked phone frames that crossfade based on scroll. */
function PhoneStack({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="relative flex items-center justify-center">
      {STEPS.map((step, i) => (
        <PhoneFrame key={step.title} step={step} index={i} progress={progress} />
      ))}
    </div>
  );
}

/** A single phone frame that fades in/out based on scroll range — uses the
 *  exact same windowed opacity function as the timeline cards. */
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
      className={cn(
        "w-full max-w-[340px] lg:max-w-[380px]",
        index === 0 ? "relative" : "absolute inset-0 m-auto"
      )}
    >
      <Image
        src={step.frameImage}
        alt={`Help App — ${step.title}`}
        width={570}
        height={634}
        className="h-auto w-full"
      />
    </motion.div>
  );
}

/* ─── Mobile: stacked cards ──────────────────────────────────────── */

function MobileBuiltFor() {
  return (
    <section className="md:hidden" aria-label="Built For — four steps to get help">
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