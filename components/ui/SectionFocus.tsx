"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SectionFocusProps {
  children: React.ReactNode;
  isHero?: boolean;
  fullFocus?: boolean;
  bgClassName?: string;
}

/**
 * Lightweight section band wrapper.
 * Avoids animating opacity on full-page subtrees (which causes heavy offscreen
 * compositing passes); each homepage section choreographs its own child layers
 * directly with GPU-composited transforms and opacity.
 */
export function SectionFocus({
  children,
  fullFocus = false,
  bgClassName,
}: SectionFocusProps) {
  return (
    <div
      className={cn(
        "relative w-full border-b border-white/10",
        fullFocus && "flex min-h-screen flex-col justify-center",
        bgClassName
      )}
    >
      {children}
    </div>
  );
}
