"use client";

import React from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Lightweight passthrough wrapper · section-level fade is controlled solely by
 * SectionFocus to prevent nested opacity conflicts or flickering.
 */
export function ScrollReveal({ children, className }: ScrollRevealProps) {
  return <div className={className}>{children}</div>;
}
