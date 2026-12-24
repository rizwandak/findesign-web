"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { PROCESS_STEPS } from "@/data/profile";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ProcessSection() {
  const { locale, t } = usePortfolio();

  return (
    <section
      id="cara-pesan"
      className="bg-elegant-alt border-b border-white/10 py-16 text-white sm:py-24"
    >
      <Container>
        <ScrollReveal className="mb-12 max-w-2xl">
          <p className="text-sm font-medium text-lilac">{t.process.eyebrow}</p>
          <h2 className="heading-glow mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.process.heading}
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, idx) => (
            <ScrollReveal key={step.id} delay={idx * 0.07} className="relative">
              <div className="flex h-full flex-col rounded-[20px] border border-white/12 bg-[#160A2B]/80 p-6 backdrop-blur-sm transition-colors hover:border-select">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-lilac/35 bg-violet/30 font-display text-sm font-bold text-lilac">
                  {step.step}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  {step.title[locale]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {step.desc[locale]}
                </p>
              </div>

              {idx < PROCESS_STEPS.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 -right-3.5 z-10 hidden h-5 w-5 -translate-y-1/2 rounded-full bg-[#120826] text-lilac lg:block"
                />
              )}
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
