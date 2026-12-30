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
}

export function ServiceFaq({
  id = "faq",
  eyebrow,
  heading,
  items,
  bgClass = "bg-elegant-dark",
}: ServiceFaqProps) {
  if (items.length === 0) return null;

  return (
    <section
      id={id}
      className={cn(
        bgClass,
        "scroll-mt-6 border-t border-white/10 py-14 text-white sm:py-20"
      )}
    >
      <Container className="space-y-8">
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-medium text-lilac">{eyebrow}</p>
          <h2 className="heading-glow font-display text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl">
            {heading}
          </h2>
        </div>

        <div className="max-w-3xl space-y-3">
          {items.map((faq, idx) => (
            <details
              key={idx}
              className="group rounded-[18px] border border-white/12 bg-[#160A2B]/90 px-5 py-4 transition-colors open:border-select/70"
            >
              <summary className="flex min-h-[36px] cursor-pointer list-none items-center justify-between gap-3 font-medium text-white">
                <span>{faq.question.id}</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-lilac transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                {faq.answer.id}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
