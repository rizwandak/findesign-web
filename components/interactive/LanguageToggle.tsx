"use client";

import React from "react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { cn } from "@/lib/utils";

interface LanguageToggleProps {
  tone?: "light" | "dark" | "glass";
  className?: string;
}

export function LanguageToggle({
  tone = "glass",
  className,
}: LanguageToggleProps) {
  const { locale, setLocale } = usePortfolio();

  const wrapStyles = {
    glass: "liquid-glass text-white",
    light: "bg-mist border border-ink/10 text-ink",
    dark: "bg-white/10 border border-white/15 text-white",
  };

  return (
    <div
      role="group"
      aria-label="Pilih bahasa / Language"
      className={cn(
        "inline-flex min-h-[44px] items-center rounded-full p-1 text-xs font-medium",
        wrapStyles[tone],
        className
      )}
    >
      {(["id", "en"] as const).map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={active}
            className={cn(
              "min-h-[36px] min-w-[40px] cursor-pointer rounded-full px-3 transition-colors",
              active
                ? tone === "light"
                  ? "bg-violet text-white"
                  : "bg-white text-ink"
                : tone === "light"
                  ? "text-slate hover:text-ink"
                  : "text-white/80 hover:text-white"
            )}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
