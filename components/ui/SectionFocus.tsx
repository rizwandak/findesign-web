"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface SectionFocusProps {
  children: React.ReactNode;
  /** Set true for hero so it starts fully visible at top and fades out as you scroll away */
  isHero?: boolean;
}

export function SectionFocus({ children, isHero = false }: SectionFocusProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: isHero ? ["start start", "end start"] : ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    isHero ? [0, 0.55, 1] : [0, 0.18, 0.82, 1],
    isHero ? [1, 0.72, 0] : [0, 1, 1, 0]
  );

  const y = useTransform(
    scrollYProgress,
    isHero ? [0, 1] : [0, 0.18, 0.82, 1],
    isHero ? [0, -36] : [36, 0, 0, -28]
  );

  return (
    <div ref={ref} className="relative">
      <motion.div style={{ opacity, y, willChange: "opacity, transform" }}>
        {children}
      </motion.div>
    </div>
  );
}
