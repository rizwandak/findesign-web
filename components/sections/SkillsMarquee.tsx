"use client";

import React from "react";
import { SKILL_ITEMS } from "@/data/skills";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { TechLogo } from "@/components/ui/TechLogo";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

function MarqueeGroup({
  items,
  prefix,
}: {
  items: typeof SKILL_ITEMS;
  prefix: string;
}) {
  return (
    <div className="flex shrink-0 items-center gap-4 pr-4">
      {items.map((skill, idx) => (
        <div
          key={`${prefix}-${skill.id}-${idx}`}
          className="inline-flex min-h-[54px] shrink-0 items-center gap-3 rounded-full border border-ink/10 bg-white px-5 shadow-[0_8px_20px_-16px_rgba(22,10,43,0.45)] transition-colors hover:border-violet/45"
        >
          <TechLogo id={skill.id} className="h-5 w-5 shrink-0" />
          <span className="font-display text-sm font-bold whitespace-nowrap text-ink sm:text-base">
            {skill.name}
          </span>
        </div>
      ))}
    </div>
  );
}

function MarqueeRow({
  items,
  direction,
}: {
  items: typeof SKILL_ITEMS;
  direction: "left" | "right";
}) {
  const repeated = [...items, ...items];

  return (
    <div className="flex w-full overflow-hidden">
      <div
        className={
          direction === "right"
            ? "fd-track-right flex flex-nowrap py-1.5"
            : "fd-track-left flex flex-nowrap py-1.5"
        }
      >
        <MarqueeGroup items={repeated} prefix={`${direction}-a`} />
        <MarqueeGroup items={repeated} prefix={`${direction}-b`} />
      </div>
    </div>
  );
}

export function SkillsMarquee() {
  const { t } = usePortfolio();
  const topRow = SKILL_ITEMS.filter((s) => s.row === 1);
  const bottomRow = SKILL_ITEMS.filter((s) => s.row === 2);

  return (
    <section
      id="skill"
      className="overflow-hidden border-b border-ink/8 bg-mist/60 py-14 sm:py-16"
    >
      <Container>
        <ScrollReveal className="mb-8 text-center">
          <p className="text-sm font-medium text-violet">{t.skills.eyebrow}</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {t.skills.heading}
          </h2>
        </ScrollReveal>
      </Container>

      <div className="marquee-wrapper relative space-y-3.5 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#f8f6ff] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#f8f6ff] to-transparent sm:w-28"
        />

        {/* Top row moves RIGHT */}
        <MarqueeRow items={topRow} direction="right" />
        {/* Bottom row moves LEFT */}
        <MarqueeRow items={bottomRow} direction="left" />
      </div>
    </section>
  );
}
