"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Scan, X } from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";

interface InspectedRect {
  label: string;
  left: number;
  top: number;
  width: number;
  height: number;
  padding: string;
  gap: string;
}

export function XRayMode() {
  const { xrayMode, setXrayMode, t } = usePortfolio();
  const [inspected, setInspected] = useState<InspectedRect | null>(null);

  const measureElement = useCallback((el: HTMLElement | null) => {
    if (!el) {
      setInspected(null);
      return;
    }
    const rect = el.getBoundingClientRect();
    const styles = window.getComputedStyle(el);
    const padTop = Math.round(parseFloat(styles.paddingTop) || 0);
    const padLeft = Math.round(parseFloat(styles.paddingLeft) || 0);
    const gapVal = Math.round(parseFloat(styles.gap || styles.rowGap) || 0);

    setInspected({
      label: el.getAttribute("data-xray") || el.tagName.toLowerCase(),
      left: Math.round(rect.left),
      top: Math.round(rect.top),
      width: Math.round(rect.width),
      height: Math.round(rect.height),
      padding:
        padTop > 0 || padLeft > 0
          ? `PADDING ${padTop === padLeft ? padTop : `${padTop}/${padLeft}`}`
          : "",
      gap: gapVal > 0 ? `${gapVal}px GAP` : "",
    });
  }, []);

  useEffect(() => {
    if (!xrayMode) {
      setInspected(null);
      return;
    }

    const findTarget = (target: EventTarget | null): HTMLElement | null => {
      if (!(target instanceof HTMLElement)) return null;
      return target.closest<HTMLElement>("[data-xray]");
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const target = findTarget(e.target);
      if (target) {
        measureElement(target);
      }
    };

    const handleTouchTap = (e: PointerEvent) => {
      if (e.pointerType !== "touch") return;
      const target = findTarget(e.target);
      if (target) {
        measureElement(target);
      }
    };

    const handleScrollOrResize = () => {
      setInspected(null);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setXrayMode(false);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handleTouchTap, { passive: true });
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handleTouchTap);
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [xrayMode, measureElement, setXrayMode]);

  return (
    <AnimatePresence>
      {xrayMode && (
        <>
          {/* Global non-blocking measurement overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
          >
            {inspected && (
              <>
                {/* Red horizontal alignment guides */}
                <div
                  className="fixed inset-x-0 border-t border-dashed border-rose-500/45"
                  style={{ top: inspected.top }}
                />
                <div
                  className="fixed inset-x-0 border-t border-dashed border-rose-500/45"
                  style={{ top: inspected.top + inspected.height }}
                />

                {/* Red vertical alignment guides */}
                <div
                  className="fixed inset-y-0 border-l border-dashed border-rose-500/45"
                  style={{ left: inspected.left }}
                />
                <div
                  className="fixed inset-y-0 border-l border-dashed border-rose-500/45"
                  style={{ left: inspected.left + inspected.width }}
                />

                {/* Figma selection bounding box */}
                <div
                  className="fixed border-[1.5px] border-[#3B82F6] bg-[#3B82F6]/[0.05]"
                  style={{
                    left: inspected.left,
                    top: inspected.top,
                    width: inspected.width,
                    height: inspected.height,
                  }}
                >
                  {/* Corner handles */}
                  <span className="absolute -top-1 -left-1 h-2 w-2 border border-[#3B82F6] bg-[#FAFAFA]" />
                  <span className="absolute -top-1 -right-1 h-2 w-2 border border-[#3B82F6] bg-[#FAFAFA]" />
                  <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-[#3B82F6] bg-[#FAFAFA]" />
                  <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-[#3B82F6] bg-[#FAFAFA]" />

                  {/* Component name & coordinates label */}
                  <div
                    className="absolute left-0 flex flex-wrap items-center gap-1.5 whitespace-nowrap font-mono text-[10px] font-medium"
                    style={{
                      top: inspected.top < 32 ? 6 : -24,
                    }}
                  >
                    <span className="rounded bg-[#3B82F6] px-1.5 py-0.5 text-white shadow">
                      {inspected.label}
                    </span>
                    <span className="rounded bg-[#09090B]/90 px-1.5 py-0.5 text-[#FAFAFA] border border-white/15">
                      X:{inspected.left} Y:{inspected.top}
                    </span>
                    {inspected.padding && (
                      <span className="rounded bg-rose-500/90 px-1.5 py-0.5 text-white">
                        {inspected.padding}
                      </span>
                    )}
                    {inspected.gap && (
                      <span className="rounded bg-[#10B981]/90 px-1.5 py-0.5 text-[#052E16] font-semibold">
                        {inspected.gap}
                      </span>
                    )}
                  </div>

                  {/* Dimension pill centered at bottom */}
                  <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[#3B82F6] px-2 py-0.5 font-mono text-[10px] font-semibold text-white shadow">
                    {inspected.width} × {inspected.height}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Floating active indicator pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-xl border border-[#3B82F6]/50 bg-[#09090B]/92 px-3.5 py-2 shadow-2xl backdrop-blur-xl max-w-[94vw]"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] font-medium text-[#93C5FD] truncate">
              <Scan className="h-3.5 w-3.5 shrink-0 text-[#3B82F6]" />
              <span className="truncate">{t.xray.activeBanner}</span>
            </span>
            <button
              type="button"
              onClick={() => setXrayMode(false)}
              className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#3B82F6] px-2 py-1 font-mono text-[10px] font-semibold text-white hover:bg-[#2563EB] cursor-pointer"
            >
              <X className="h-3 w-3" />
              <span>{t.xray.exit}</span>
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
