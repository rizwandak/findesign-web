"use client";

import React, { useEffect, useRef } from "react";

export function CustomCursor() {
  const glowRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<SVGSVGElement>(null);
  const beamRef = useRef<SVGSVGElement>(null);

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
    let isTextInput = false;

    const applyMode = (textMode: boolean, hoverMode: boolean) => {
      if (arrowRef.current) {
        arrowRef.current.style.display = textMode ? "none" : "block";
        arrowRef.current.style.transform =
          !textMode && hoverMode ? "scale(1.22)" : "scale(1)";
      }
      if (beamRef.current) {
        beamRef.current.style.display = textMode ? "block" : "none";
      }
    };

    const renderFrame = () => {
      rafId = 0;
      const offsetX = isTextInput ? 11 : 3;
      const offsetY = isTextInput ? 12 : 3;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${lastX - 70}px, ${lastY - 70}px, 0)`;
        if (!isVisible) glowRef.current.style.opacity = "1";
      }
      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${lastX - offsetX}px, ${lastY - offsetY}px, 0)`;
        if (!isVisible) pointerRef.current.style.opacity = "1";
      }
      isVisible = true;
    };

    const onMove = (e: PointerEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;

      const target = e.target as HTMLElement | null;
      const textMode = Boolean(
        target?.closest("input[type='text'], input[type='search'], input:not([type]), textarea, [contenteditable='true']")
      );
      const hoverMode = Boolean(
        target?.closest("a, button, [role='button'], summary, [role='option'], select")
      );

      if (textMode !== isTextInput || hoverMode !== isHovering) {
        isTextInput = textMode;
        isHovering = hoverMode;
        applyMode(textMode, hoverMode);
      }

      const offsetX = isTextInput ? 11 : 3;
      const offsetY = isTextInput ? 12 : 3;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${lastX - 70}px, ${lastY - 70}px, 0)`;
        glowRef.current.style.opacity = "1";
      }
      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${lastX - offsetX}px, ${lastY - offsetY}px, 0)`;
        pointerRef.current.style.opacity = "1";
      }
      if (!rafId) rafId = window.requestAnimationFrame(renderFrame);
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
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          width: 140,
          height: 140,
          willChange: "transform",
          transform: "translate3d(-300px, -300px, 0)",
          background:
            "radial-gradient(circle, rgba(250,204,21,0.3) 0%, rgba(234,179,8,0.11) 42%, transparent 72%)",
        }}
        className="pointer-events-none fixed top-0 left-0 z-[38] rounded-full"
      />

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
        {/* Arrow cursor */}
        <svg
          ref={arrowRef}
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          style={{ transformOrigin: "4px 3px" }}
        >
          <path
            d="M4 3L19 10.5L12.2 12.6L9.5 19.5L4 3Z"
            fill="#6D28D9"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>

        {/* I-beam typing cursor for search bars & text inputs */}
        <svg
          ref={beamRef}
          width="22"
          height="24"
          viewBox="0 0 22 24"
          fill="none"
          style={{ display: "none" }}
        >
          <path
            d="M7 3H15M7 21H15M11 3V21"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M7 3H15M7 21H15M11 3V21"
            stroke="#6D28D9"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </>
  );
}
