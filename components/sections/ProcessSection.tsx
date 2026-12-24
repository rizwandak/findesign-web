"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { PROCESS_STEPS } from "@/data/profile";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";

export function ProcessSection() {
  const { locale, t } = usePortfolio();

  return (
    <section id="cara-pesan" className="py-8 text-white sm:py-11">
      <Container>
        <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-lilac sm:text-sm">
              {t.process.eyebrow}
            </p>
            <h2 className="heading-glow mt-0.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.process.heading}
            </h2>
          </div>
        </div>

        {/* Compact Workflow Rail */}
        <div className="relative">
          {/* Continuous horizontal connecting line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[18px] right-12 left-12 hidden h-[2px] bg-gradient-to-r from-select/70 via-lilac/60 to-violet lg:block"
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {PROCESS_STEPS.map((step, idx) => (
              <div key={step.id} className="relative flex flex-col">
                {/* Node row */}
                <div className="relative z-10 mb-2.5 flex items-center gap-2">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-select/80 bg-[#1B0D36] font-display text-xs font-bold text-white shadow-[0_0_16px_rgba(56,189,248,0.28)]">
                    {step.step}
                  </span>

                  {idx < PROCESS_STEPS.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden h-4 w-4 text-select lg:ml-auto lg:block"
                    />
                  )}
                </div>

                {/* Compact Step Card */}
                <div className="flex-1 rounded-[16px] border border-white/12 bg-[#160A2B]/80 px-4 py-3.5 transition-colors hover:border-select/80">
                  <h3 className="font-display text-base font-bold text-white">
                    {step.title[locale]}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/75 sm:text-sm">
                    {step.desc[locale]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
