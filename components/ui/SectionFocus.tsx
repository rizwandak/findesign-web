"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionFocusProps {
  children: React.ReactNode;
  isHero?: boolean;
  fullFocus?: boolean;
  bgClassName?: string;
}

export function SectionFocus({
  children,
  isHero = false,
  fullFocus = false,
  bgClassName,
}: SectionFocusProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: isHero ? ["start start", "end start"] : ["start end", "end start"],
  });

  // Gentle spring removes choppy wheel-step jumps
  const smooth = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  const opacity = useTransform(
    smooth,
    isHero ? [0, 0.6, 1] : [0, 0.18, 0.82, 1],
    isHero ? [1, 0.78, 0.25] : [0.28, 1, 1, 0.28]
  );

  return (
    <div
      ref={ref}
      className={cn(
        "relative w-full border-b border-white/10",
        fullFocus && "flex min-h-screen flex-col justify-center",
        bgClassName
      )}
    >
      <motion.div style={{ opacity }} className="w-full">
        {children}
      </motion.div>
    </div>
  );
}
