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
      className="bg-dot-grid border-b border-ink/8 bg-white py-16 sm:py-20"
    >
      <Container>
        <ScrollReveal className="mb-10 max-w-xl">
          <p className="text-sm font-medium text-violet">{t.proof.eyebrow}</p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t.proof.heading}
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {PROOF_STATS.map((stat, idx) => (
            <ScrollReveal key={stat.id} delay={idx * 0.08}>
            <div
              className="h-full rounded-[20px] border border-ink/10 bg-white p-6 shadow-[0_10px_28px_-20px_rgba(22,10,43,0.35)] transition-colors hover:border-violet/35"
            >
              <p className="font-display text-4xl font-bold tracking-tight text-ink">
                {stat.value[locale]}
              </p>
              <p className="mt-2 text-base font-medium text-slate">
                {stat.label[locale]}
              </p>
              <p className="mt-4 text-sm text-slate">
                {t.proof.sourcePrefix}{" "}
                {stat.href ? (
                  <a
                    href={stat.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 font-medium text-violet underline decoration-violet/30 underline-offset-4 hover:decoration-violet"
                  >
                    <span>{stat.source[locale]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-medium text-ink">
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
