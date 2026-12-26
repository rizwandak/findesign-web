"use client";

import React, { useCallback, useRef, useSyncExternalStore } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { SCROLL_EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ScrollOffset = NonNullable<Parameters<typeof useScroll>[0]>["offset"];

/**
 * Safe scroll progress tracker that bypasses Framer Motion 14's experimental
 * WAAPI ViewTimeline acceleration (which can mis-evaluate JS-eased transforms
 * and hide elements at scrollY = 0 in Chrome).
 * Keeps 100% reactive MotionValue updates synced in lockstep with Lenis.
 */
export function useSafeScrollProgress(
  target: React.RefObject<HTMLElement | null>,
  offset: ScrollOffset
): MotionValue<number> {
  const { scrollYProgress } = useScroll({ target, offset });
  return useTransform(scrollYProgress, (v) => v);
}

/**
 * Returns true when viewport is large enough for an Apple-style pinned sticky
 * stage without clipping content.
 */
export function useCanStickyStage(minWidth = 1024, minHeight = 650): boolean {
  const query = `(min-width: ${minWidth}px) and (min-height: ${minHeight}px)`;

  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onStoreChange);
      return () => mq.removeEventListener("change", onStoreChange);
    },
    [query]
  );

  const getSnapshot = useCallback(
    () => window.matchMedia(query).matches,
    [query]
  );

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

interface StickyStageProps {
  id: string;
  /** Scroll runway height when sticky mode is active (e.g. "h-[195vh]") */
  runwayClassName?: string;
  /** Focus scroll ratio (0..1 of extra sticky runway) used when jumping via anchor */
  stickyFocusRatio?: number;
  className?: string;
  stickyClassName?: string;
  children: (ctx: {
    progress: MotionValue<number>;
    isSticky: boolean;
  }) => React.ReactNode;
}

/**
 * Apple-style scroll stage:
 * - On spacious desktop viewports: creates a scroll runway and pins its inner
 *   viewport with `position: sticky; top: 0` so scrolling choreographs & reveals
 *   layers onto a visible base rather than pushing static blocks past the screen.
 * - On mobile or short windows: renders at natural height while still driving
 *   smooth scroll-linked reveals.
 */
export function StickyStage({
  id,
  runwayClassName = "h-[190vh]",
  stickyFocusRatio = 0.62,
  className,
  stickyClassName,
  children,
}: StickyStageProps) {
  const outerRef = useRef<HTMLElement>(null);
  const isSticky = useCanStickyStage();

  const progress = useSafeScrollProgress(outerRef, ["start end", "end start"]);

  return (
    <section
      id={id}
      ref={outerRef}
      data-sticky-stage={isSticky ? "true" : undefined}
      data-sticky-focus={isSticky ? String(stickyFocusRatio) : undefined}
      className={cn("relative w-full", isSticky && runwayClassName, className)}
    >
      <div
        className={cn(
          isSticky
            ? "sticky top-0 flex min-h-screen w-full flex-col justify-center overflow-x-clip"
            : "relative w-full overflow-x-clip",
          stickyClassName
        )}
      >
        {children({ progress, isSticky })}
      </div>
    </section>
  );
}

interface ScrubRevealProps {
  progress: MotionValue<number>;
  /** [enterStart, enterEnd] normalized against parent scroll progress (0..1) */
  range: [number, number];
  /** Optional [exitStart, exitEnd] to softly fade/recede on leave */
  exitRange?: [number, number];
  y?: number;
  x?: number;
  scale?: number;
  rotate?: number;
  fromOpacity?: number;
  exitOpacity?: number;
  /** Enables an Apple-style bottom-up clip-path curtain reveal */
  clipMask?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * Single-element scroll-scrubbed reveal driven by a shared parent MotionValue.
 * Uses GPU-composited transform/opacity/clip-path only, with zero extra scroll
 * listeners or React re-renders.
 */
export function ScrubReveal({
  progress,
  range,
  exitRange,
  y = 28,
  x = 0,
  scale = 1,
  rotate = 0,
  fromOpacity = 0,
  exitOpacity = 0.45,
  clipMask = false,
  className,
  children,
}: ScrubRevealProps) {
  const [s, e] = range;
  const hasExit = Boolean(exitRange);
  const [xs, xe] = exitRange ?? [1, 1];

  const opacity = useTransform(
    progress,
    hasExit ? [s, e, xs, xe] : [s, e],
    hasExit ? [fromOpacity, 1, 1, exitOpacity] : [fromOpacity, 1],
    { ease: SCROLL_EASE_OUT }
  );

  const translateY = useTransform(
    progress,
    hasExit ? [s, e, xs, xe] : [s, e],
    hasExit ? [y, 0, 0, -14] : [y, 0],
    { ease: SCROLL_EASE_OUT }
  );

  const translateX = useTransform(progress, [s, e], [x, 0], {
    ease: SCROLL_EASE_OUT,
  });

  const scaleVal = useTransform(
    progress,
    hasExit ? [s, e, xs, xe] : [s, e],
    hasExit ? [scale, 1, 1, 0.98] : [scale, 1],
    { ease: SCROLL_EASE_OUT }
  );

  const rotateVal = useTransform(progress, [s, e], [rotate, 0], {
    ease: SCROLL_EASE_OUT,
  });

  const clipPath = useTransform(
    progress,
    [s, e],
    ["inset(0% 0% 100% 0%)", "inset(0% 0% 0% 0%)"],
    { ease: SCROLL_EASE_OUT }
  );

  return (
    <motion.div
      style={{
        opacity,
        y: translateY,
        x: x !== 0 ? translateX : undefined,
        scale: scale !== 1 || hasExit ? scaleVal : undefined,
        rotate: rotate !== 0 ? rotateVal : undefined,
        clipPath: clipMask ? clipPath : undefined,
        willChange: "transform, opacity",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ViewportScrubProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
  x?: number;
  scale?: number;
  fromOpacity?: number;
  clipMask?: boolean;
  /** Start/end viewport intersection offsets */
  offset?: ScrollOffset;
}

/**
 * Self-contained scroll-scrubbed reveal for natural-flow sections & lists
 * (e.g., Experience timeline items). Directly follows scroll up & down.
 */
export function ViewportScrub({
  children,
  className,
  y = 26,
  x = 0,
  scale = 0.95,
  fromOpacity = 0.2,
  clipMask = false,
  offset = ["start 94%", "start 68%"],
}: ViewportScrubProps) {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useSafeScrollProgress(ref, offset);

  const opacity = useTransform(progress, [0, 1], [fromOpacity, 1], {
    ease: SCROLL_EASE_OUT,
  });
  const translateY = useTransform(progress, [0, 1], [y, 0], {
    ease: SCROLL_EASE_OUT,
  });
  const translateX = useTransform(progress, [0, 1], [x, 0], {
    ease: SCROLL_EASE_OUT,
  });
  const scaleVal = useTransform(progress, [0, 1], [scale, 1], {
    ease: SCROLL_EASE_OUT,
  });
  const clipPath = useTransform(
    progress,
    [0, 1],
    ["inset(0% 0% 100% 0%)", "inset(0% 0% 0% 0%)"],
    { ease: SCROLL_EASE_OUT }
  );

  return (
    <motion.div
      ref={ref}
      style={{
        opacity,
        y: translateY,
        x: x !== 0 ? translateX : undefined,
        scale: scale !== 1 ? scaleVal : undefined,
        clipPath: clipMask ? clipPath : undefined,
        willChange: "transform, opacity",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
