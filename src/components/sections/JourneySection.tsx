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

/**
 * Journey section — a scroll-pinned story told in four steps.
 * While the section is pinned, continuing to scroll advances the story:
 * each feature slides in over the previous one while a progress rail fills.
 * Reduced-motion users get the same story as a static, stacked layout.
 */

const STEP_COUNT = 4;
/** Portion of a step's scroll range spent crossfading in/out — wider = calmer. */
const FADE = 0.22;
const EASE = cubicBezier(0.22, 1, 0.36, 1);

interface JourneyFeature {
  /** Zero-padded step label, e.g. "01". */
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
    title: "Help Is a Few Taps Away",
    description:
      "She opens the Help app, describes the problem, and picks a time that suits her. Verified plumbers nearby respond within minutes — no calls, no chasing, no guesswork.",
    image: "/images/image_2.png",
    imageAlt: "The same woman booking a plumber on the Help app from her sofa",
  },
  {
    label: "03",
    title: "The Right Artisan Arrives",
    description:
      "A vetted plumber arrives at the door, tools in hand, exactly when promised. Every artisan on Help is background-checked, skilled, and rated by real customers.",
    image: "/images/image_3.png",
    imageAlt: "A Help plumber in a branded purple uniform greeting the customer at her door",
  },
  {
    label: "04",
    title: "Back to Life as Usual",
    description:
      "The leak is fixed, the floor is dry, and the day is saved. That is what Help really sells — not repairs, but the return of your time and your peace of mind.",
    image: "/images/image_4.png",
    imageAlt: "The woman relaxing on her sofa with a mug, smiling now that the repair is done",
  },
];

/**
 * Progress rail — fills in exact quarters, one quarter per step. The fill for
 * step i rises only while that step is crossfading in, then holds until the
 * next transition begins. Ranges are computed once at module scope.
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
    <div className="w-2 shrink-0 self-stretch rounded-pill bg-border-strong/60">
      {progress ? (
        <motion.div
          style={{ scaleY: fill }}
          className="h-full w-full origin-top rounded-pill bg-foreground/70"
        />
      ) : (
        <div className="h-full w-full rounded-pill bg-foreground/70" />
      )}
    </div>
  );
}

/** Static layout of one feature — shared by the pinned and reduced-motion views. */
function FeatureContent({
  feature,
  progress,
}: {
  feature: JourneyFeature;
  /** When provided, the rail fill is driven by overall scroll progress. */
  progress?: MotionValue<number>;
}) {
  return (
    <div className="flex h-full items-center">
      <div className="grid w-full grid-cols-1 gap-4 sm:gap-5 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-stretch md:gap-6 lg:gap-10">
        {/* Text block — rail + number, title, copy. The rail spans the FULL
            height of this row (matching the image), and the text content is
            vertically centered within that full height, not the rail's own
            content height. */}
        <div className="flex gap-3 sm:gap-4 md:gap-5 md:h-full">
          <ProgressRail progress={progress} />
          <div className="flex flex-col justify-center">
            <p className="font-metal-mania text-outline text-4xl leading-none sm:text-5xl md:text-6xl">
              {feature.label}
            </p>
            <h3 className="mt-2 font-fraunces text-lg font-semibold tracking-tight sm:text-xl">
              {feature.title}
            </h3>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-text-secondary sm:text-sm">
              {feature.description}
            </p>
          </div>
        </div>

        {/* Story image — fixed 7:5 frame. On desktop it defines the row's
            height; the text column (including the rail) stretches to match. */}
        <div className="relative aspect-[7/5] w-full max-h-52 overflow-hidden rounded-md sm:max-h-64 md:max-h-none">
          <Image
            src={feature.image}
            alt={feature.imageAlt}
            fill
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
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
  const step = 1 / STEP_COUNT;
  const start = index * step;
  const end = start + step;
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
      <FeatureContent feature={feature} progress={progress} />
    </motion.div>
  );
}

/** Pinned viewport: heading stays put while the steps change beneath it. */
function PinnedJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Spring-smooth the raw scroll progress: wheel flicks become a glide, and
  // the crossfades + rail settle gently instead of tracking the scrollbar 1:1.
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 40,
    damping: 25,
    mass: 1,
    restDelta: 0.0005,
  });

  return (
    <section
      ref={sectionRef}
      className="relative h-[500vh] bg-journey"
      aria-label="How Help works, step by step"
    >
      <div className="noise-overlay absolute inset-0" aria-hidden="true" />

      <div className="sticky top-0 flex h-svh flex-col overflow-hidden">
        <Container className="flex flex-1 flex-col justify-center px-8 py-10 sm:px-12 sm:py-14 lg:px-16">
          <motion.header
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="shrink-0"
          >
            <h2 className="font-fraunces text-2xl font-bold tracking-tight sm:text-3xl">
              Let&rsquo;s take you on a journey
            </h2>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-text-secondary sm:text-sm">
              From a leaking pipe to a power cut, home emergencies never pick a
              good time. Follow one such day — and see how Help turns it around
              in four small steps.
            </p>
          </motion.header>

          <div className="relative mt-12 min-h-0 flex-1 sm:mt-16">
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

/** Reduced-motion fallback — the same story, simply stacked. */
function StaticJourney() {
  return (
    <section className="relative bg-journey" aria-label="How Help works, step by step">
      <div className="noise-overlay absolute inset-0" aria-hidden="true" />
      <Container className="relative px-8 py-16 sm:px-12 sm:py-24 lg:px-16">
        <h2 className="font-fraunces text-2xl font-bold tracking-tight sm:text-3xl">
          Let&rsquo;s take you on a journey
        </h2>
        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-text-secondary sm:text-sm">
          From a leaking pipe to a power cut, home emergencies never pick a
          good time. Follow one such day — and see how Help turns it around in
          four small steps.
        </p>

        <div className="mt-12 space-y-14 sm:mt-16 sm:space-y-20">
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