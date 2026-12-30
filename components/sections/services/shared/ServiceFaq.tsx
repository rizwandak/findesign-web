"use client";

import React from "react";
import { ChevronDown } from "lucide-react";
import type { ServiceFaq as ServiceFaqItem } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

interface ServiceFaqProps {
  id?: string;
  eyebrow?: string;
  heading: string;
  items: ServiceFaqItem[];
  bgClass?: "bg-elegant-dark" | "bg-elegant-alt";
  theme?: "purple" | "neutral";
  compact?: boolean;
}

export function ServiceFaq({
  id = "faq",
  eyebrow,
  heading,
  items,
  bgClass = "bg-elegant-dark",
  theme = "purple",
  compact = false,
}: ServiceFaqProps) {
  if (items.length === 0) return null;
  const isNeutral = theme === "neutral";

  return (
    <section
      id={id}
      className={cn(
        isNeutral ? "bg-[#0E0E11]" : bgClass,
        "scroll-mt-6 border-t border-white/10 text-white",
        compact ? "py-10 sm:py-12" : "py-14 sm:py-20"
      )}
    >
      <Container className={compact ? "space-y-5" : "space-y-8"}>
        <div className={cn("max-w-3xl", compact ? "space-y-1.5" : "space-y-3")}>
          {eyebrow && (
            <p
              className={cn(
                "text-xs font-medium sm:text-sm",
                isNeutral ? "text-zinc-400" : "text-lilac"
              )}
            >
              {eyebrow}
            </p>
          )}
          <h2
            className={cn(
              "font-display leading-tight font-bold tracking-tight text-white",
              !isNeutral && "heading-glow",
              compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
            )}
          >
            {heading}
          </h2>
        </div>

        <div className="max-w-3xl space-y-2.5">
          {items.map((faq, idx) => (
            <details
              key={idx}
              className={cn(
                "group border transition-colors",
                isNeutral
                  ? "rounded-[16px] border-white/10 bg-zinc-950 open:border-white/30"
                  : "rounded-[18px] border-white/12 bg-[#160A2B]/90 open:border-select/70",
                compact ? "px-4 py-3" : "px-5 py-4"
              )}
            >
              <summary
                className={cn(
                  "flex cursor-pointer list-none items-center justify-between gap-3 font-medium text-white",
                  compact ? "min-h-[32px] text-sm" : "min-h-[36px]"
                )}
              >
                <span>{faq.question.id}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 transition-transform group-open:rotate-180",
                    isNeutral ? "text-zinc-400" : "text-lilac"
                  )}
                  aria-hidden="true"
                />
              </summary>
              <p
                className={cn(
                  "leading-relaxed",
                  isNeutral ? "text-zinc-400" : "text-white/80",
                  compact ? "mt-2 text-xs sm:text-sm" : "mt-3 text-sm sm:text-base"
                )}
              >
                {faq.answer.id}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
