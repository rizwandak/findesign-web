"use client";

import React, { useEffect, useState } from "react";
import { Scan } from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { cn } from "@/lib/utils";

interface InspectedBox {
  label: string;
  width: number;
  height: number;
  top: number;
  left: number;
}

export function FounderXRayToggle() {
  const { locale, xrayMode, toggleXrayMode, playSound } = usePortfolio();

  return (
    <button
      type="button"
      onClick={() => {
        playSound("primary");
        toggleXrayMode();
      }}
      aria-pressed={xrayMode}
      className={cn(
        "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors",
        xrayMode
          ? "border-select bg-select/20 text-white"
          : "liquid-glass text-white hover:bg-white/25"
      )}
    >
      <Scan className="h-4 w-4" aria-hidden="true" />
      <span>
        {xrayMode
          ? locale === "id"
            ? "X-Ray aktif"
            : "X-Ray on"
          : "X-Ray mode"}
      </span>
    </button>
  );
}

export function FounderXRayOverlay() {
  const { xrayMode, setXrayMode } = usePortfolio();
  const [box, setBox] = useState<InspectedBox | null>(null);

  useEffect(() => {
    if (!xrayMode) {
      setBox(null);
      return;
    }

    const onMove = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        "[data-xray]"
      ) as HTMLElement | null;
      if (!target) {
        setBox(null);
        return;
      }
      const rect = target.getBoundingClientRect();
      setBox({
        label: target.getAttribute("data-xray") || "Frame",
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        top: rect.top,
        left: rect.left,
      });
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setXrayMode(false);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("keydown", onKeyDown);
      setXrayMode(false);
    };
  }, [xrayMode, setXrayMode]);

  if (!xrayMode || !box) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed z-[60] border-2 border-dashed border-select bg-select/10"
      style={{
        top: box.top,
        left: box.left,
        width: box.width,
        height: box.height,
      }}
    >
      <span className="absolute -top-6 left-0 rounded bg-select px-2 py-0.5 font-mono text-[10px] font-semibold whitespace-nowrap text-ink">
        {box.label} · {box.width}×{box.height}
      </span>
    </div>
  );
}
