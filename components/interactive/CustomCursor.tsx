"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePortfolio } from "@/components/providers/PortfolioProvider";

export function CustomCursor() {
  const { locale } = usePortfolio();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isNativeText, setIsNativeText] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, { stiffness: 650, damping: 38, mass: 0.35 });
  const smoothY = useSpring(cursorY, { stiffness: 650, damping: 38, mass: 0.35 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reduced) {
      setEnabled(false);
      document.body.classList.remove("custom-cursor-active");
      return;
    }

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const textTarget = Boolean(
        target.closest("input, textarea, select, p, [contenteditable='true']")
      );
      setIsNativeText(textTarget);

      const interactiveTarget = Boolean(
        target.closest("a, button, [role='button'], summary, [role='option']")
      );
      setIsInteractive(interactiveTarget);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [cursorX, cursorY]);

  if (!enabled || !visible || isNativeText) return null;

  return (
    <>
      {/* Ambient glowing cursor spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ x: smoothX, y: smoothY }}
        className="pointer-events-none fixed top-0 left-0 z-[5] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.22)_0%,rgba(109,40,217,0.1)_40%,transparent_72%)] blur-2xl" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{ x: smoothX, y: smoothY }}
        className="pointer-events-none fixed top-0 left-0 z-[100] -translate-x-1 -translate-y-1"
      >
        <motion.svg
          animate={{ scale: isInteractive ? 1.25 : 1 }}
          transition={{ duration: 0.14 }}
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          className="drop-shadow-[0_0_10px_rgba(196,181,253,0.75)]"
        >
          <path
            d="M4 3L19 10.5L12.2 12.6L9.5 19.5L4 3Z"
            fill="#6D28D9"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </motion.svg>
        <span className="ml-4 -mt-1 inline-block rounded-full bg-violet px-2.5 py-0.5 text-[11px] font-medium text-white shadow-[0_0_14px_rgba(196,181,253,0.45)]">
          {locale === "id" ? "Kamu" : "You"}
        </span>
      </motion.div>
    </>
  );
}
