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

  const cursorX = useMotionValue(-300);
  const cursorY = useMotionValue(-300);

  const smoothX = useSpring(cursorX, { stiffness: 650, damping: 38, mass: 0.35 });
  const smoothY = useSpring(cursorY, { stiffness: 650, damping: 38, mass: 0.35 });

  // Slightly softer spring for the ambient light trail
  const glowX = useSpring(cursorX, { stiffness: 220, damping: 30, mass: 0.55 });
  const glowY = useSpring(cursorY, { stiffness: 220, damping: 30, mass: 0.55 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) {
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

  if (!enabled || !visible) return null;

  return (
    <>
      {/* Always-visible glowing cursor spotlight blended over dark sections */}
      <motion.div
        aria-hidden="true"
        style={{ x: glowX, y: glowY }}
        className="pointer-events-none fixed top-0 left-0 z-[38] -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
      >
        <div
          className="h-[380px] w-[380px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(196,181,253,0.34) 0%, rgba(109,40,217,0.2) 32%, rgba(56,189,248,0.08) 54%, transparent 72%)",
            filter: "blur(18px)",
          }}
        />
      </motion.div>

      {/* Multiplayer cursor pointer (reverts to native cursor over text/inputs) */}
      {!isNativeText && (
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
            className="drop-shadow-[0_0_12px_rgba(196,181,253,0.9)]"
          >
            <path
              d="M4 3L19 10.5L12.2 12.6L9.5 19.5L4 3Z"
              fill="#6D28D9"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </motion.svg>
          <span className="ml-4 -mt-1 inline-block rounded-full bg-violet px-2.5 py-0.5 text-[11px] font-medium text-white shadow-[0_0_16px_rgba(196,181,253,0.55)]">
            {locale === "id" ? "Kamu" : "You"}
          </span>
        </motion.div>
      )}
    </>
  );
}
