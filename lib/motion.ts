import { cubicBezier, type Transition } from "framer-motion";

export const MOTION_DURATION = {
  fast: 0.2,
  reveal: 0.38,
  normal: 0.52,
  stagger: 0.05,
} as const;

/** Silky Apple-inspired exponential ease-out */
export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

/** Reusable cubic-bezier easing function for Framer Motion useTransform */
export const SCROLL_EASE_OUT = cubicBezier(0.22, 1, 0.36, 1);
export const SCROLL_EASE_IN_OUT = cubicBezier(0.42, 0, 0.2, 1);

export const REVEAL_TRANSITION: Transition = {
  duration: MOTION_DURATION.reveal,
  ease: MOTION_EASE,
};

export const ORB_SPRING: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 28,
  mass: 0.85,
};

export const SATELLITE_SPRING: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 26,
  mass: 0.75,
};
