"use client";

import React from "react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale } = usePortfolio();

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={cn(
        "inline-flex items-center rounded-lg border border-white/[0.08] bg-[#15151A] p-0.5 font-mono text-[11px]",
        className
      )}
    >
      <button
        type="button"
        onClick={() => setLocale("id")}
        aria-pressed={locale === "id"}
        className={cn(
          "px-2 py-1 rounded-md transition-colors cursor-pointer",
          locale === "id"
            ? "bg-[#FAFAFA] text-[#09090B] font-semibold"
            : "text-[#A1A1AA] hover:text-[#FAFAFA]"
        )}
      >
        ID
      </button>
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        className={cn(
          "px-2 py-1 rounded-md transition-colors cursor-pointer",
          locale === "en"
            ? "bg-[#FAFAFA] text-[#09090B] font-semibold"
            : "text-[#A1A1AA] hover:text-[#FAFAFA]"
        )}
      >
        EN
      </button>
    </div>
  );
}
