"use client";

import React from "react";
import { ChevronDown } from "lucide-react";
import type { ServiceFaq as ServiceFaqItem } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

interface ServiceFaqProps {
  id?: string;
  eyebrow: string;
  heading: string;
  items: ServiceFaqItem[];
  bgClass?: "bg-elegant-dark" | "bg-elegant-alt";
  compact?: boolean;
}

export function ServiceFaq({
  id = "faq",
  eyebrow,
  heading,
  items,
  bgClass = "bg-elegant-dark",
  compact = false,
}: ServiceFaqProps) {
  if (items.length === 0) return null;

  return (
    <section
      id={id}
      className={cn(
        bgClass,
        "scroll-mt-6 border-t border-white/10 text-white",
        compact ? "py-10 sm:py-12" : "py-14 sm:py-20"
      )}
    >
      <Container className={compact ? "space-y-5" : "space-y-8"}>
        <div className={cn("max-w-3xl", compact ? "space-y-1.5" : "space-y-3")}>
          <p className="text-xs font-medium text-lilac sm:text-sm">{eyebrow}</p>
          <h2
            className={cn(
              "heading-glow font-display leading-tight font-bold tracking-tight text-white",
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
                "group rounded-[16px] border border-white/12 bg-[#160A2B]/90 transition-colors open:border-select/70",
                compact ? "px-4 py-3" : "rounded-[18px] px-5 py-4"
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
                  className="h-4 w-4 shrink-0 text-lilac transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p
                className={cn(
                  "leading-relaxed text-white/80",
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
