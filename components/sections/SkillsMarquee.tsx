"use client";

import React, { useRef } from "react";
import { motion, useTransform } from "framer-motion";
import { SKILL_ITEMS } from "@/data/skills";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { TechLogo } from "@/components/ui/TechLogo";
import {
  ScrubReveal,
  useSafeScrollProgress,
} from "@/components/ui/ScrollChoreography";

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
          className="inline-flex min-h-[54px] shrink-0 items-center gap-3 rounded-full border border-white/15 bg-[#1B0D36]/90 px-5 shadow-[0_10px_24px_-16px_rgba(0,0,0,0.65)] transition-colors hover:border-lilac/60"
        >
          <TechLogo id={skill.id} className="h-5 w-5 shrink-0" />
          <span className="font-display text-sm font-bold whitespace-nowrap text-white sm:text-base">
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
  const sectionRef = useRef<HTMLElement>(null);

  const scrollYProgress = useSafeScrollProgress(sectionRef, [
    "start end",
    "end start",
  ]);

  // Scroll-coupled horizontal parallax glides in opposite directions on top of CSS marquee
  const topDriftX = useTransform(scrollYProgress, [0, 1], [-88, 88]);
  const bottomDriftX = useTransform(scrollYProgress, [0, 1], [88, -88]);

  const topRow = SKILL_ITEMS.filter((s) => s.row === 1);
  const bottomRow = SKILL_ITEMS.filter((s) => s.row === 2);

  return (
    <section
      id="skill"
      ref={sectionRef}
      className="overflow-hidden py-10 text-white sm:py-12"
    >
      <Container>
        <div className="mb-8 text-center">
          <ScrubReveal
            progress={scrollYProgress}
            range={[0.04, 0.24]}
            y={14}
            fromOpacity={0.6}
          >
            <p className="text-sm font-medium text-lilac">{t.skills.eyebrow}</p>
          </ScrubReveal>
          <ScrubReveal
            progress={scrollYProgress}
            range={[0.08, 0.30]}
            y={22}
            fromOpacity={0.55}
          >
            <h2 className="heading-glow mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.skills.heading}
            </h2>
          </ScrubReveal>
        </div>
      </Container>

      <div className="marquee-wrapper relative space-y-3.5 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#160A30] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#160A30] to-transparent sm:w-28"
        />

        {/* Top row moves RIGHT + subtle scroll-coupled right parallax */}
        <ScrubReveal
          progress={scrollYProgress}
          range={[0.10, 0.34]}
          exitRange={[0.82, 0.98]}
          y={22}
          scale={0.96}
          fromOpacity={0.5}
        >
          <motion.div style={{ x: topDriftX, willChange: "transform" }}>
            <MarqueeRow items={topRow} direction="right" />
          </motion.div>
        </ScrubReveal>

        {/* Bottom row moves LEFT + subtle scroll-coupled left parallax */}
        <ScrubReveal
          progress={scrollYProgress}
          range={[0.16, 0.40]}
          exitRange={[0.84, 0.99]}
          y={26}
          scale={0.96}
          fromOpacity={0.4}
        >
          <motion.div style={{ x: bottomDriftX, willChange: "transform" }}>
            <MarqueeRow items={bottomRow} direction="left" />
          </motion.div>
        </ScrubReveal>
      </div>
    </section>
  );
}
