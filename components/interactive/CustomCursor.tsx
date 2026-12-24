"use client";

import React, { useEffect, useRef } from "react";

export function CustomCursor() {
  const glowRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) {
      document.body.classList.remove("custom-cursor-active");
      return;
    }

    document.body.classList.add("custom-cursor-active");

    let lastX = -300;
    let lastY = -300;
    let rafId = 0;
    let isVisible = false;
    let isHovering = false;

    const renderFrame = () => {
      rafId = 0;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${lastX - 170}px, ${lastY - 170}px, 0)`;
        if (!isVisible) glowRef.current.style.opacity = "1";
      }
      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${lastX - 3}px, ${lastY - 3}px, 0)`;
        if (!isVisible) pointerRef.current.style.opacity = "1";
      }
      isVisible = true;
    };

    const onMove = (e: PointerEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      // Direct sync update on pointer move for minimum latency
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${lastX - 170}px, ${lastY - 170}px, 0)`;
        glowRef.current.style.opacity = "1";
      }
      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${lastX - 3}px, ${lastY - 3}px, 0)`;
        pointerRef.current.style.opacity = "1";
      }
      if (!rafId) rafId = window.requestAnimationFrame(renderFrame);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, [role='button'], summary, [role='option'], input, textarea, select")
      );
      if (interactive !== isHovering && svgRef.current) {
        isHovering = interactive;
        svgRef.current.style.transform = interactive ? "scale(1.25)" : "scale(1)";
      }
    };

    const onLeave = () => {
      isVisible = false;
      if (glowRef.current) glowRef.current.style.opacity = "0";
      if (pointerRef.current) pointerRef.current.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      {/* Zero-lag radial glow (no expensive CSS blur filter) */}
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          width: 340,
          height: 340,
          willChange: "transform",
          transform: "translate3d(-400px, -400px, 0)",
          background:
            "radial-gradient(circle, rgba(196,181,253,0.26) 0%, rgba(109,40,217,0.14) 30%, rgba(56,189,248,0.05) 55%, transparent 72%)",
        }}
        className="pointer-events-none fixed top-0 left-0 z-[38] rounded-full mix-blend-screen"
      />

      {/* Clean illustrated website cursor — no label text, zero lag */}
      <div
        ref={pointerRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          willChange: "transform",
          transform: "translate3d(-100px, -100px, 0)",
        }}
        className="pointer-events-none fixed top-0 left-0 z-[100]"
      >
        <svg
          ref={svgRef}
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          style={{
            transformOrigin: "4px 3px",
            filter: "drop-shadow(0 0 8px rgba(196,181,253,0.85))",
          }}
        >
          <path
            d="M4 3L19 10.5L12.2 12.6L9.5 19.5L4 3Z"
            fill="#6D28D9"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  );
}
