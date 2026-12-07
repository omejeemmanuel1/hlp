"use client";

import { useCallback, useEffect, useRef } from "react";
import {
  useAnimationControls,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";

interface BuiltForStackCardOptions {
  progress: MotionValue<number>;
  index: number;
  count: number;
}

/** Keep the next cards one peek apart while the front card lifts away. */
export function useBuiltForStackCard({
  progress,
  index,
  count,
}: BuiltForStackCardOptions) {
  const cardRef = useRef<HTMLDivElement>(null);
  const controls = useAnimationControls();
  const metrics = useRef({ height: 0, peek: 0, ready: false });

  const update = useCallback(
    (value: number) => {
      if (!metrics.current.ready || !Number.isFinite(value)) return;

      const position = Math.min(1, Math.max(0, value)) * (count - 1);
      const distance = index - position;
      const exitDistance =
        metrics.current.height + metrics.current.peek * (count - 1);

      controls.set({
        y:
          distance >= 0
            ? distance * metrics.current.peek
            : distance * exitDistance,
        opacity: Math.min(1, Math.max(0, (distance + 1) / 0.15)),
        visibility: distance <= -1 ? "hidden" : "visible",
      });
    },
    [controls, count, index],
  );

  useMotionValueEvent(progress, "change", update);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const measure = () => {
      metrics.current = {
        height: card.offsetHeight,
        peek: Number.parseFloat(
          getComputedStyle(card).getPropertyValue("--built-for-stack-peek"),
        ),
        ready: card.offsetHeight > 0,
      };
      update(progress.get());
    };

    const observer = new ResizeObserver(measure);
    observer.observe(card);
    measure();

    return () => {
      observer.disconnect();
      metrics.current.ready = false;
    };
  }, [progress, update]);

  return { cardRef, controls };
}
