"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

interface SectionFocusProps {
  children: React.ReactNode;
  isHero?: boolean;
  /** Give section calm breathing room so one section feels focused on screen */
  fullFocus?: boolean;
}

export function SectionFocus({
  children,
  isHero = false,
  fullFocus = false,
}: SectionFocusProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: isHero ? ["start start", "end start"] : ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const opacity = useTransform(
    smoothProgress,
    isHero ? [0, 0.55, 1] : [0, 0.24, 0.76, 1],
    isHero ? [1, 0.68, 0.12] : [0.1, 1, 1, 0.1]
  );

  const y = useTransform(
    smoothProgress,
    isHero ? [0, 1] : [0, 0.24, 0.76, 1],
    isHero ? [0, -28] : [28, 0, 0, -24]
  );

  return (
    <div
      ref={ref}
      className={fullFocus ? "snap-section relative" : "snap-section relative"}
    >
      <motion.div
        style={{ opacity, y, willChange: "opacity, transform" }}
        className={
          fullFocus ? "flex min-h-[88vh] flex-col justify-center" : undefined
        }
      >
        {children}
      </motion.div>
    </div>
  );
}
