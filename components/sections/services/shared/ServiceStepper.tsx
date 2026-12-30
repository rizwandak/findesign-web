"use client";

import React from "react";
import type { OrderStepItem } from "@/data/banner-wisuda";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

interface ServiceStepperProps {
  id: string;
  eyebrow?: string;
  heading: string;
  intro: string;
  steps: OrderStepItem[];
  bgClass?: "bg-elegant-dark" | "bg-elegant-alt";
  theme?: "purple" | "neutral";
  compact?: boolean;
}

export function ServiceStepper({
  id,
  eyebrow,
  heading,
  intro,
  steps,
  bgClass = "bg-elegant-alt",
  theme = "purple",
  compact = false,
}: ServiceStepperProps) {
  const isNeutral = theme === "neutral";

  return (
    <section
      id={id}
      className={cn(
        isNeutral ? "bg-[#09090B]" : bgClass,
        "scroll-mt-6 border-t border-white/10 text-white",
        compact ? "py-10 sm:py-12" : "py-14 sm:py-20"
      )}
    >
      <Container className={compact ? "space-y-6" : "space-y-10"}>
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
          <p
            className={cn(
              "max-w-[65ch] leading-relaxed",
              isNeutral ? "text-zinc-400" : "text-white/85",
              compact ? "text-sm" : "text-base"
            )}
          >
            {intro}
          </p>
        </div>

        <div className="relative">
          {/* Desktop Horizontal Connector Line */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute right-12 left-12 hidden h-px lg:block",
              isNeutral
                ? "bg-white/15"
                : "bg-gradient-to-r from-lilac/35 via-select/50 to-lilac/35",
              compact ? "top-8" : "top-9"
            )}
          />

          <ol
            className={cn(
              "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
              compact ? "gap-3.5" : "gap-4"
            )}
          >
            {steps.map((step) => (
              <li
                key={step.number}
                className={cn(
                  "relative flex flex-col border transition-colors",
                  isNeutral
                    ? "rounded-[18px] border-white/10 bg-zinc-950 hover:border-white/25"
                    : "rounded-[20px] border-white/12 bg-[#160A2B]/90 hover:border-select/70",
                  compact ? "p-4 sm:p-5" : "p-5 sm:p-6"
                )}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "relative z-10 inline-flex shrink-0 items-center justify-center rounded-full border font-display font-bold",
                      isNeutral
                        ? "border-white/20 bg-zinc-900 text-white"
                        : "border-select/60 bg-[#1B0D36] text-select",
                      compact ? "h-8 w-8 text-xs" : "h-10 w-10 text-sm"
                    )}
                  >
                    {step.number}
                  </span>
                  {!isNeutral && (
                    <span className="text-xs font-medium text-lilac">
                      Langkah {Number(step.number)}
                    </span>
                  )}
                </div>
                <h3
                  className={cn(
                    "font-display font-bold text-white",
                    compact ? "mt-3 text-base" : "mt-4 text-lg"
                  )}
                >
                  {step.title}
                </h3>
                <p
                  className={cn(
                    "leading-relaxed",
                    isNeutral ? "text-zinc-400" : "text-white/80",
                    compact ? "mt-1.5 text-xs sm:text-[13px]" : "mt-2 text-sm"
                  )}
                >
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
