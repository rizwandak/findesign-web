import type { Transition } from "framer-motion";

export const MOTION_DURATION = {
  fast: 0.2,
  reveal: 0.32,
  normal: 0.42,
  stagger: 0.04,
} as const;

/** Silky exponential ease-out for calm, smooth UI transitions */
export const MOTION_EASE = [0.16, 1, 0.3, 1] as const;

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
