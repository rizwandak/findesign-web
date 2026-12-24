"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionFocusProps {
  children: React.ReactNode;
  isHero?: boolean;
  fullFocus?: boolean;
  /** Background class applied to the outer seamless container so there are never black gaps */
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

  // Smooth direct scroll-linked fade — no bounce/flicker, no auto-scroll
  const opacity = useTransform(
    scrollYProgress,
    isHero ? [0, 0.55, 0.95] : [0, 0.25, 0.75, 1],
    isHero ? [1, 0.65, 0] : [0, 1, 1, 0]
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
      <motion.div style={{ opacity, willChange: "opacity" }} className="w-full">
        {children}
      </motion.div>
    </div>
  );
}
