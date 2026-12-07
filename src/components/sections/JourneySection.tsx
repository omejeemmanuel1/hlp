"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import {
  cubicBezier,
  motion,
  useMotionValue,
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
 * each feature slides in over the previous one while a progress rail fills.
 * Reduced-motion users get the same story as a static, stacked layout.
 */

const STEP_COUNT = 4;
/** Portion of a step's scroll range spent crossfading in/out — wider = calmer. */
const FADE = 0.22;
const EASE = cubicBezier(0.22, 1, 0.36, 1);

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
  /** Long copy — keeps tighter leading so the story still fits the panel. */
  dense?: boolean;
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
    imageAlt: "A woman stands by a leaking kitchen sink, holding her head in frustration",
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
    dense: true,
  },
  {
    label: "03",
    title: "Help has Arrived !",
    body: [
      {
        text: "You open Help App Africa, search for a plumber and find trusted artisans around you. You check their pictures, ratings and prices, choose one and book the service. You even order the plumbing materials you need directly from the same artisan. Before long, your provider arrives with your items, looking professional and matching the profile picture you saw on the app. Now, you have everything you need, all from one place!",
      },
    ],
    image: "/images/image_3.png",
    imageAlt: "A Help App Africa artisan in a purple branded jacket arriving at the customer's door with tools",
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
    imageAlt: "The woman relaxing on her sofa with a mug, smiling now that the repair is done",
  },
];

/**
 * Progress rail — fills in exact quarters, one quarter per step. The fill for
 * step i rises only while that step is crossfading in, then holds until the
 * next transition begins. Ranges are computed once at module scope.
 * Thinner on phones to match the mobile design, full weight from md up.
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
    <div className="w-1.5 shrink-0 self-stretch rounded-pill bg-border-strong/60 md:w-2">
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

/** Heading + lead copy for the section — shared by the pinned and static views. */
function JourneyHeader() {
  return (
    <>
      <h2 className="font-fraunces text-lg font-bold leading-tight tracking-tight sm:text-2xl md:text-3xl">
        Let&rsquo;s take you on a journey
      </h2>
      <p className="mt-1 sm:mt-2 max-w-2xl text-xs leading-relaxed text-text-secondary sm:text-sm md:text-base">
        From a leaking pipe to a power cut, home emergencies never pick a good
        time. Follow one such day — and see how Help turns it around in four
        small steps.
      </p>
    </>
  );
}

/**
 * Mobile-only white band behind the heading, bled to the viewport edges. From
 * md up it drops out so the heading sits directly on the greige canvas.
 * `pull` cancels the parent container's top padding so the band reaches the
 * top of its section on phones.
 */
function HeaderBand({
  pull,
  children,
}: {
  pull: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "-mx-8 shrink-0 bg-white px-8 pb-3 sm:pb-5 md:mx-0 md:bg-transparent md:px-0 md:pb-0",
        pull
      )}
    >
      {children}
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
    <div className="flex h-full items-stretch md:h-auto">
      {/* Rail + content. On phones the rail spans the whole panel; from md up
          it matches the height of the copy/image block, so it ends level with
          the bottom of the story image. */}
      <div className="flex w-full items-stretch gap-3 sm:gap-4 md:gap-5">
        <ProgressRail progress={progress} />

        <div className="flex h-full w-full min-w-0 flex-col gap-4 sm:gap-5 md:h-auto md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-start md:gap-6 lg:gap-10">
          {/* Number, title, copy — stacks above the image on phones, sits beside it from md up */}
          <div className="flex shrink-0 flex-col pt-0.5 sm:pt-1 md:shrink">
            <p className="font-metal-mania text-outline text-4xl leading-none sm:text-5xl md:text-[52px]">
              {feature.label}
            </p>
            <h3 className="mt-4 sm:mt-5 md:mt-2 font-fraunces text-lg sm:text-xl md:text-2xl font-semibold tracking-tight">
              {feature.title}
            </h3>
            <div
              className={cn(
                "mt-4 sm:mt-5 md:mt-2 max-w-sm sm:max-w-md md:max-w-none text-xs leading-relaxed text-text-secondary",
                feature.dense
                  ? "space-y-1.5 sm:space-y-2.5 md:space-y-2 md:text-[13px] md:leading-[1.45] lg:space-y-2.5 lg:text-sm lg:leading-[1.5]"
                  : "space-y-1.5 sm:space-y-3 md:space-y-3 md:text-[13px] md:leading-[1.7] lg:space-y-3.5 lg:text-sm lg:leading-[1.8]"
              )}
            >
              {feature.body.map((block) => (
                <p
                  key={block.text}
                  className={block.strong ? "font-bold text-foreground" : undefined}
                >
                  {block.text}
                </p>
              ))}
            </div>
          </div>

          {/* Story image — fills remaining viewport height on phones so no gray gap sits below; 7:5 from md up, bottom-aligned with the rail */}
          <div className="relative min-h-0 w-full flex-1 overflow-hidden rounded-md md:aspect-[7/5] md:flex-none md:shrink-0 md:self-end">
            <Image
              src={feature.image}
              alt={feature.imageAlt}
              fill
              sizes="(min-width: 768px) 55vw, 100vw"
              className="object-cover object-top md:object-center"
            />
          </div>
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

  // Drive progress from Lenis's actual scroll position so the crossfades
  // respect smooth-scroll inertia instead of jumping with native scrollY.
  const rawProgress = useMotionValue(0);

  useLenis(({ scroll, limit }) => {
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

  // Gentle spring so crossfades + rail settle gracefully.
  const smoothProgress = useSpring(rawProgress, {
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
      {/* sticky: 100dvh covers the actual visible viewport on every device */}
      <div className="sticky top-0 flex h-dvh flex-col overflow-hidden">
        <div
          className="noise-overlay pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <Container className="relative flex flex-1 flex-col pt-5 pb-6 sm:pt-8 sm:pb-8 md:py-14">
          {/* On phones the heading sits on its own full-bleed white band; from
              md up it floats directly on the greige canvas. */}
          <HeaderBand pull="-mt-5 pt-5 sm:-mt-8 sm:pt-8 md:mt-0 md:pt-0">
            <motion.header
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <JourneyHeader />
            </motion.header>
          </HeaderBand>

          {/* The step panels fill whatever vertical space remains under the
              heading so there is no excess gray or white gap below the section. */}
          <div className="relative mt-3 min-h-0 flex-1 sm:mt-6 md:mt-10">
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
      <Container className="relative py-16 sm:py-24">
        <HeaderBand pull="-mt-16 pt-16 sm:-mt-24 sm:pt-24 md:mt-0 md:pt-0">
          <JourneyHeader />
        </HeaderBand>

        <div className="mt-8 space-y-14 sm:mt-16 sm:space-y-20">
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