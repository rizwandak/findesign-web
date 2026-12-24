"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { PROOF_STATS } from "@/data/profile";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ProofSection() {
  const { locale, t } = usePortfolio();

  return (
    <section
      id="bukti"
      className="bg-elegant-alt border-b border-white/10 py-16 text-white sm:py-20"
    >
      <Container>
        <ScrollReveal className="mb-10 max-w-xl">
          <p className="text-sm font-medium text-lilac">{t.proof.eyebrow}</p>
          <h2 className="heading-glow mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.proof.heading}
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {PROOF_STATS.map((stat, idx) => (
            <ScrollReveal key={stat.id} delay={idx * 0.08}>
              <div className="h-full rounded-[20px] border border-white/12 bg-[#160A2B]/80 p-6 shadow-[0_14px_34px_-22px_rgba(109,40,217,0.5)] backdrop-blur-sm transition-colors hover:border-lilac/50">
                <p className="heading-glow font-display text-4xl font-bold tracking-tight text-white">
                  {stat.value[locale]}
                </p>
                <p className="mt-2 text-base font-medium text-white/80">
                  {stat.label[locale]}
                </p>
                <p className="mt-4 text-sm text-white/60">
                  {t.proof.sourcePrefix}{" "}
                  {stat.href ? (
                    <a
                      href={stat.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-medium text-lilac underline decoration-lilac/40 underline-offset-4 hover:decoration-lilac"
                    >
                      <span>{stat.source[locale]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-medium text-white/85">
                      {stat.source[locale]}
                    </span>
                  )}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
