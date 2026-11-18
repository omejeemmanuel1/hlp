"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  cubicBezier,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

/**
 * Journey section — "Let's take you on a journey"
 * A scroll-pinned story told in four steps matching Figma node 24624:102746.
 * As the user scrolls, each step transitions in place while the vertical progress
 * rail smoothly fills.
 */

const STEP_COUNT = 4;
/** Portion of a step's scroll range spent crossfading in/out. */
const FADE = 0.2;
const EASE = cubicBezier(0.22, 1, 0.36, 1);

interface JourneyFeature {
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

const FEATURES: JourneyFeature[] = [
  {
    label: "01",
    title: "The Big Issue",
    description:
      "Something just broke. The sink is leaking, water is creeping across the floor, and suddenly finding a plumber becomes the biggest task of your day. Everything you had planned is on hold.",
    image: "/images/image_1.png",
    imageAlt: "A woman stands by a leaking kitchen sink, holding her head in frustration",
  },
  {
    label: "02",
    title: "Search for Help",
    description:
      "Lorem ipsum dolor sit amet consectetur. Vitae arcu quis mauris sapien leo placerat pellentesque. Pellentesque malesuada id euismod vel sem duis morbi quam.",
    image: "/images/image_2.png",
    imageAlt: "The customer searches and books a trusted artisan on the Help app",
  },
  {
    label: "03",
    title: "Help has Arrived !",
    description:
      "Lorem ipsum dolor sit amet consectetur. Vitae arcu quis mauris sapien leo placerat pellentesque. Pellentesque malesuada id euismod vel sem duis morbi quam.",
    image: "/images/image_3.png",
    imageAlt: "A verified Help specialist arrives promptly at the door ready to work",
  },
  {
    label: "04",
    title: "Enjoyment Continues",
    description:
      "Lorem ipsum dolor sit amet consectetur. Vitae arcu quis mauris sapien leo placerat pellentesque. Pellentesque malesuada id euismod vel sem duis morbi quam.",
    image: "/images/image_4.png",
    imageAlt: "The customer relaxing comfortably at home after the issue is resolved",
  },
];

/**
 * Progress rail ranges: fills progressively from 25% to 100% across the 4 steps.
 */
const RAIL_RANGES = (() => {
  const step = 1 / STEP_COUNT;
  const input: number[] = [0];
  const output: number[] = [step];
  for (let i = 1; i < STEP_COUNT; i++) {
    input.push(i * step, i * step + FADE);
    output.push(i * step, (i + 1) * step);
  }
  input.push(1);
  output.push(1);
  return { input, output };
})();

function ProgressRail({ progress }: { progress?: MotionValue<number> }) {
  const idle = useMotionValue(0);
  const fill = useTransform(
    progress ?? idle,
    RAIL_RANGES.input,
    RAIL_RANGES.output,
    { ease: EASE }
  );

  return (
    <div className="w-2 sm:w-2.5 shrink-0 self-stretch rounded-full bg-[#e6e6e6] overflow-hidden">
      {progress ? (
        <motion.div
          style={{ scaleY: fill }}
          className="h-full w-full origin-top rounded-full bg-foreground/75"
        />
      ) : (
        <div className="h-full w-full rounded-full bg-foreground/75" />
      )}
    </div>
  );
}

/** Heading + copy matching the Figma typography and layout */
function JourneyHeader() {
  return (
    <div className="max-w-3xl">
      <h2 className="font-fraunces text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[40px]">
        Let’s take you on a journey
      </h2>
      <p className="mt-3 font-lato text-base font-medium leading-relaxed text-muted sm:text-lg lg:text-[20px] lg:leading-[28px]">
        Lorem ipsum dolor sit amet consectetur. Vitae arcu quis mauris sapien leo
        placerat pellentesque. Pellentesque malesuada id euismod vel sem duis
        morbi quam.
      </p>
    </div>
  );
}

/** Content block for one feature step */
function FeatureContent({
  feature,
  progress,
}: {
  feature: JourneyFeature;
  progress?: MotionValue<number>;
}) {
  return (
    <div className="flex h-full w-full items-center">
      <div className="flex w-full items-stretch gap-4 sm:gap-6 md:gap-8">
        {/* Progress Rail (10px wide) */}
        <ProgressRail progress={progress} />

        {/* Content & Media Grid */}
        <div className="flex w-full min-w-0 flex-col gap-6 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:items-center md:gap-8 lg:gap-12">
          {/* Text Info */}
          <div className="flex flex-col justify-center">
            <p className="font-metal-mania text-outline text-6xl leading-none select-none sm:text-7xl lg:text-[96px]">
              {feature.label}
            </p>
            <h3 className="mt-2 font-fraunces text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-[34px]">
              {feature.title}
            </h3>
            <p className="mt-3 max-w-sm font-lato text-sm leading-relaxed text-muted sm:text-base lg:text-[17px]">
              {feature.description}
            </p>
          </div>

          {/* Story Photo */}
          <div className="relative aspect-[698/487] w-full overflow-hidden rounded-xl bg-secondary shadow-md sm:rounded-2xl">
            <Image
              src={feature.image}
              alt={feature.imageAlt}
              fill
              sizes="(min-width: 1024px) 58vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
              priority={feature.label === "01"}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/** One absolutely-positioned step panel crossfading with scroll progress */
function FeaturePanel({
  feature,
  index,
  progress,
}: {
  feature: JourneyFeature;
  index: number;
  progress: MotionValue<number>;
}) {
  const step = 1 / STEP_COUNT;
  const start = index * step;
  const end = start + step;
  const isFirst = index === 0;
  const isLast = index === STEP_COUNT - 1;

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
      <FeatureContent feature={feature} progress={progress} />
    </motion.div>
  );
}

/** Pinned Viewport: Header remains anchored while the 4 steps advance on scroll */
function PinnedJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 45,
    damping: 24,
    mass: 0.9,
    restDelta: 0.0005,
  });

  return (
    <section
      ref={sectionRef}
      className="relative h-[420vh] bg-journey"
      aria-label="How Help works, step by step"
    >
      {/* Multitone noise matching Figma settings */}
      <div className="noise-overlay-providers absolute inset-0 pointer-events-none" aria-hidden="true" />

      <div className="sticky top-0 flex h-svh flex-col justify-start overflow-hidden pt-16 sm:pt-20 lg:pt-24 pb-8 sm:pb-12">
        <Container className="flex flex-1 flex-col justify-start">
          <motion.header
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <JourneyHeader />
          </motion.header>

          <div className="relative mt-10 sm:mt-14 lg:mt-16 flex-1 min-h-[360px] sm:min-h-[440px]">
            {FEATURES.map((feature, index) => (
              <FeaturePanel
                key={feature.label}
                feature={feature}
                index={index}
                progress={smoothProgress}
              />
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}

/** Reduced-motion fallback */
function StaticJourney() {
  return (
    <section className="relative bg-journey pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24" aria-label="How Help works, step by step">
      <div className="noise-overlay-providers absolute inset-0 pointer-events-none" aria-hidden="true" />
      <Container>
        <JourneyHeader />

        <div className="mt-12 space-y-16 sm:mt-16 sm:space-y-20">
          {FEATURES.map((feature) => (
            <FeatureContent key={feature.label} feature={feature} />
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
