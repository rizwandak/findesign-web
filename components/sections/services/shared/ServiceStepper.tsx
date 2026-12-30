"use client";

import React from "react";
import type { OrderStepItem } from "@/data/banner-wisuda";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

interface ServiceStepperProps {
  id: string;
  eyebrow: string;
  heading: string;
  intro: string;
  steps: OrderStepItem[];
  bgClass?: "bg-elegant-dark" | "bg-elegant-alt";
}

export function ServiceStepper({
  id,
  eyebrow,
  heading,
  intro,
  steps,
  bgClass = "bg-elegant-alt",
}: ServiceStepperProps) {
  return (
    <section
      id={id}
      className={cn(
        bgClass,
        "scroll-mt-6 border-t border-white/10 py-14 text-white sm:py-20"
      )}
    >
      <Container className="space-y-10">
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-medium text-lilac">{eyebrow}</p>
          <h2 className="heading-glow font-display text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl">
            {heading}
          </h2>
          <p className="max-w-[65ch] text-base leading-relaxed text-white/85">
            {intro}
          </p>
        </div>

        <div className="relative">
          {/* Desktop Horizontal Connector Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-9 right-12 left-12 hidden h-px bg-gradient-to-r from-lilac/35 via-select/50 to-lilac/35 lg:block"
          />

          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <li
                key={step.number}
                className="relative flex flex-col rounded-[20px] border border-white/12 bg-[#160A2B]/90 p-5 transition-colors hover:border-select/70 sm:p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-select/60 bg-[#1B0D36] font-display text-sm font-bold text-select">
                    {step.number}
                  </span>
                  <span className="text-xs font-medium text-lilac">
                    Langkah {Number(step.number)}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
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
