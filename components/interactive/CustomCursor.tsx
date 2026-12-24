"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";

export function CustomCursor() {
  const { locale } = usePortfolio();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isNativeText, setIsNativeText] = useState(false);

  const glowRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(false);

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
      const x = e.clientX;
      const y = e.clientY;

      // Update transforms directly on DOM nodes — zero spring delay, zero React lag
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-4px, -4px)`;
      }

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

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

    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Instant glowing spotlight (no delay, visible over dark sections) */}
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{
          opacity: visible ? 1 : 0,
          willChange: "transform",
          transform: "translate3d(-400px, -400px, 0)",
        }}
        className="pointer-events-none fixed top-0 left-0 z-[38] mix-blend-screen"
      >
        <div
          className="h-[360px] w-[360px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(196,181,253,0.34) 0%, rgba(109,40,217,0.2) 32%, rgba(56,189,248,0.08) 54%, transparent 72%)",
            filter: "blur(18px)",
          }}
        />
      </div>

      {/* Instant multiplayer cursor pointer (no delay) */}
      <div
        ref={pointerRef}
        aria-hidden="true"
        style={{
          opacity: visible && !isNativeText ? 1 : 0,
          willChange: "transform",
          transform: "translate3d(-100px, -100px, 0)",
        }}
        className="pointer-events-none fixed top-0 left-0 z-[100]"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          className="drop-shadow-[0_0_12px_rgba(196,181,253,0.9)] transition-transform duration-100"
          style={{ transform: isInteractive ? "scale(1.22)" : "scale(1)" }}
        >
          <path
            d="M4 3L19 10.5L12.2 12.6L9.5 19.5L4 3Z"
            fill="#6D28D9"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
        <span className="ml-4 -mt-1 inline-block rounded-full bg-violet px-2.5 py-0.5 text-[11px] font-medium text-white shadow-[0_0_16px_rgba(196,181,253,0.55)]">
          {locale === "id" ? "Kamu" : "You"}
        </span>
      </div>
    </>
  );
}
