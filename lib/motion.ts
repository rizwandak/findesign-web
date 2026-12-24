import type { Transition } from "framer-motion";

export const MOTION_DURATION = {
  fast: 0.18,
  reveal: 0.22,
  normal: 0.32,
  stagger: 0.03,
} as const;

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const REVEAL_TRANSITION: Transition = {
  duration: MOTION_DURATION.reveal,
  ease: MOTION_EASE,
};

export const ORB_SPRING: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 26,
  mass: 0.7,
};

export const SATELLITE_SPRING: Transition = {
  type: "spring",
  stiffness: 290,
  damping: 24,
  mass: 0.65,
};
