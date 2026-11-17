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
 */

const EASE = cubicBezier(0.22, 1, 0.36, 1);
const STEP_COUNT = 4;

interface BuiltForStep {
  title: string;
  description: string;
  frameImage: string;
  /** Tailwind bg class for the dot / active indicator */
  dotColor: string;
  /** Tailwind bg class for the mobile card background */
  cardBg: string;
}

const STEPS: BuiltForStep[] = [
  {
    title: "Create An Account",
    description:
      "Create an account in the role of your choice, either as a client or customer who wants to book a provider or order a product, or as a provider or vendor who wants to get booked or sell products.",
    frameImage: "/images/blue_Frame.png",
    dotColor: "bg-frame-blue",
    cardBg: "bg-frame-blue",
  },
  {
    title: "Browse Services Or Products",
    description:
      "Browse trusted service providers for jobs like cleaning, repairs, and beauty, or explore products from vendors near you, including food, groceries, and everyday items",
    frameImage: "/images/green_Frame.png",
    dotColor: "bg-frame-green",
    cardBg: "bg-frame-green",
  },
  {
    title: "Book or Order",
    description:
      "Found what you need? Book a service provider for the job, or order a product and have it delivered to you. Pick a time or add items to your cart, check your details, and confirm when you are ready.",
    frameImage: "/images/yellow_Frame.png",
    dotColor: "bg-frame-yellow",
    cardBg: "bg-frame-yellow",
  },
  {
    title: "Fast & Speedy Delivery",
    description:
      "Whether you are booking a service or ordering a product, you get it fast. Providers arrive on time, and riders bring your order straight to your door without delay",
    frameImage: "/images/light_Blue_Frame.png",
    dotColor: "bg-frame-lightblue",
    cardBg: "bg-frame-lightblue",
  },
];

const ITALIC_WORDS = ["Connection", "Convenience", "Soft- life"];

/* ─── Shared header ──────────────────────────────────────────────── */

function SectionHeader({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, ease: EASE }}
      className={cn(
        "grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12 lg:gap-20",
        className
      )}
    >
      {/* Left — title + italic words */}
      <div>
        <h2 className="font-fraunces text-3xl font-bold tracking-tight sm:text-4xl">
          Built For
        </h2>
        <div className="mt-3 space-y-1">
          {ITALIC_WORDS.map((word) => (
            <p
              key={word}
              className="font-serif text-lg italic text-text-secondary sm:text-xl"
            >
              {word}
            </p>
          ))}
        </div>
      </div>

      {/* Right — description paragraph */}
      <p className="max-w-lg self-start text-sm leading-relaxed text-text-secondary md:text-left">
        Help App is built on four principles: partnership, seamless connection,
        user autonomy, and safety and trust. We make it easy for people to find
        and reach the services, products they need, without confusion or
        unnecessary steps
      </p>
    </motion.div>
  );
}

/* ─── Desktop: scroll-pinned timeline ──────────────────────────── */

/**
 * A single timeline step with dot, line, title, and description.
 * The dot is always purple; only the surrounding card gains a visible
 * border/shadow "card appearance" once the step becomes active.
 */
function TimelineStep({
  step,
  index,
  isActive,
}: {
  step: BuiltForStep;
  index: number;
  isActive: boolean;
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
      <div className={cn("flex-1", index === STEP_COUNT - 1 ? "pb-0" : "pb-4")}>
        <div
          className={cn(
            "rounded-xl border px-4 py-3 transition-all duration-500",
            isActive
              ? "border-border-strong/10 bg-white shadow-sm"
              : "border-transparent bg-transparent shadow-none"
          )}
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
      <div className="sticky top-0 z-10 flex min-h-screen items-center bg-background py-10 lg:py-14">
        <Container className="flex flex-col justify-center px-8 sm:px-12 lg:px-16">
          <SectionHeader />

          {/* Steps + Phone grid */}
          <div className="mt-8 grid flex-1 grid-cols-[minmax(0,5fr)_minmax(0,5fr)] items-center gap-10 lg:mt-10 lg:gap-16">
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

/** The left column of timeline steps — highlights the active one. */
function TimelineColumn({ progress }: { progress: MotionValue<number> }) {
  /* Derive active index from scroll progress (0–1 → 0–3). */
  const activeRaw = useTransform(progress, [0, 1], [0, STEP_COUNT - 0.01]);

  /* We need a React state to re-render on change. */
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div ref={ref} className="flex flex-col">
      {STEPS.map((step, i) => (
        <TimelineStepAnimated
          key={step.title}
          step={step}
          index={i}
          progress={activeRaw}
        />
      ))}
    </div>
  );
}

/** Wraps TimelineStep and calculates isActive from a MotionValue. */
function TimelineStepAnimated({
  step,
  index,
  progress,
}: {
  step: BuiltForStep;
  index: number;
  progress: MotionValue<number>;
}) {
  /* Map the continuous progress into a 0/1 for this step's active state. */
  const opacity = useTransform(progress, (v) => {
    const active = Math.floor(v);
    return active === index ? 1 : 0;
  });

  /* Use opacity as a proxy — if 1, this step is active. We need to read
     the latest value synchronously for the className toggle. */
  const isActive = useTransform(opacity, (o) => o === 1);

  return (
    <motion.div style={{ "--step-active": opacity } as React.CSSProperties}>
      <TimelineStepWithMotion step={step} index={index} active={isActive} />
    </motion.div>
  );
}

/** Reads a boolean MotionValue to toggle class names. */
function TimelineStepWithMotion({
  step,
  index,
  active,
}: {
  step: BuiltForStep;
  index: number;
  active: MotionValue<boolean>;
}) {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const unsubscribe = active.on("change", (v) => setIsActive(v));
    return unsubscribe;
  }, [active]);

  return <TimelineStep step={step} index={index} isActive={isActive} />;
}

/** Right column — stacked phone frames that crossfade based on scroll. */
function PhoneStack({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="relative flex items-center justify-center">
      {STEPS.map((step, i) => {
        const isFirst = i === 0;
        const isLast = i === STEP_COUNT - 1;
        return (
          <PhoneFrame
            key={step.title}
            step={step}
            index={i}
            progress={progress}
            isFirst={isFirst}
            isLast={isLast}
          />
        );
      })}
    </div>
  );
}

/** A single phone frame that fades in/out based on scroll range. */
function PhoneFrame({
  step,
  index,
  progress,
  isFirst,
  isLast,
}: {
  step: BuiltForStep;
  index: number;
  progress: MotionValue<number>;
  isFirst: boolean;
  isLast: boolean;
}) {
  const slice = 1 / STEP_COUNT;
  const start = index * slice;
  const end = start + slice;
  const fade = 0.08;

  const opacity = useTransform(
    progress,
    isFirst
      ? [0, end - fade, end]
      : isLast
        ? [start, start + fade, 1]
        : [start, start + fade, end - fade, end],
    isFirst ? [1, 1, 0] : isLast ? [0, 1, 1] : [0, 1, 1, 0],
    { ease: EASE }
  );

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
      <Container className="px-8 py-16 sm:px-12">
        <SectionHeader />

        {/* Steps — stacked vertically */}
        <div className="mt-10 space-y-10">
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
  const remainingCards = STEPS.slice(index + 1);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      {/* Step number + text */}
      <div className={cn("rounded-t-xl p-6", step.cardBg)}>
        <span className="text-sm font-bold text-white/90">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="mt-1 text-xl font-bold text-white">{step.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/80">
          {step.description}
        </p>
      </div>

      {/* Phone image inside the colored card */}
      <div className={cn("px-6 pb-6", step.cardBg)}>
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
      {remainingCards.length > 0 && (
        <div className="relative mx-2 flex flex-col">
          {remainingCards.map((card, j) => (
            <div
              key={card.title}
              className={cn(
                "h-2 rounded-b-lg",
                card.cardBg,
                j > 0 && "mx-1"
              )}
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