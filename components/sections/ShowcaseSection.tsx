"use client";

import React from "react";
import Link from "next/link";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CASE_STUDIES } from "@/data/case-studies";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { AssetImage } from "@/components/ui/AssetImage";
import { ScrubReveal, StickyStage } from "@/components/ui/ScrollChoreography";
import { SCROLL_EASE_OUT } from "@/lib/motion";

function ShowcaseCard({
  study,
  locale,
  progress,
  range,
  fromOpacity,
  y,
  onSelect,
}: {
  study: (typeof CASE_STUDIES)[number];
  locale: "id" | "en";
  progress: MotionValue<number>;
  range: [number, number];
  fromOpacity: number;
  y: number;
  onSelect: () => void;
}) {
  // Subtle Apple-style cover image settle-zoom synced to card emergence
  const mediaScale = useTransform(progress, range, [1.12, 1], {
    ease: SCROLL_EASE_OUT,
  });

  return (
    <ScrubReveal
      progress={progress}
      range={range}
      y={y}
      scale={0.91}
      fromOpacity={fromOpacity}
      className="h-full"
    >
      <Link
        href={`/karya/${study.slug}`}
        onClick={onSelect}
        className="group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-white/12 bg-[#160A2B]/85 transition-all duration-200 hover:-translate-y-1 hover:border-select/80"
      >
        {/* Image area with scroll-scrubbed settle zoom + hover CTA overlay */}
        <div className="relative overflow-hidden">
          <motion.div style={{ scale: mediaScale, willChange: "transform" }}>
            <AssetImage
              src={study.image}
              alt={study.title[locale]}
              aspectClass="aspect-[16/10]"
              sizes="(max-width: 768px) 100vw, 340px"
              className="rounded-none bg-[#1B0D36]"
              imgClassName="transition-transform duration-300 group-hover:scale-105"
            />
          </motion.div>

          {/* Hover overlay pill ("Lihat selengkapnya") */}
          <div className="absolute inset-0 flex items-center justify-center bg-[#0D061B]/60 opacity-100 transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100">
            <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-white px-5 text-xs font-semibold text-ink shadow-lg transition-transform duration-200 md:translate-y-2 md:group-hover:translate-y-0">
              <span>
                {locale === "id" ? "Lihat selengkapnya" : "View case study"}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-violet" aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* Card caption */}
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full border border-lilac/30 bg-violet/25 px-2.5 py-0.5 text-[11px] font-medium text-lilac">
              {study.category[locale]}
            </span>
            <span className="text-[11px] text-white/60">{study.year}</span>
          </div>

          <h3 className="mt-2.5 font-display text-lg font-bold text-white">
            {study.title[locale]}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/75 sm:text-sm">
            {study.summary[locale]}
          </p>
        </div>
      </Link>
    </ScrubReveal>
  );
}

function ShowcaseStageContent({
  progress,
  isSticky,
}: {
  progress: MotionValue<number>;
  isSticky: boolean;
}) {
  const { locale, playSound } = usePortfolio();

  const stageScale = useTransform(
    progress,
    isSticky ? [0.76, 0.96] : [0.84, 1],
    [1, 0.96],
    { ease: SCROLL_EASE_OUT }
  );
  const stageOpacity = useTransform(
    progress,
    isSticky ? [0.78, 0.96] : [0.86, 1],
    [1, 0.42],
    { ease: SCROLL_EASE_OUT }
  );

  const eyebrowRange: [number, number] = isSticky ? [0.05, 0.20] : [0.03, 0.14];
  const headingRange: [number, number] = isSticky ? [0.08, 0.25] : [0.05, 0.19];
  const cardRanges: [number, number][] = isSticky
    ? [
        [0.14, 0.35],
        [0.29, 0.50],
        [0.42, 0.63],
      ]
    : [
        [0.08, 0.25],
        [0.17, 0.35],
        [0.26, 0.44],
      ];

  return (
    <motion.div
      style={{
        scale: stageScale,
        opacity: stageOpacity,
        willChange: "transform, opacity",
      }}
      className="py-10 text-white sm:py-14"
    >
      <Container>
        <div className="mb-7 max-w-xl">
          <ScrubReveal
            progress={progress}
            range={eyebrowRange}
            y={14}
            fromOpacity={0.6}
          >
            <p className="text-xs font-medium text-lilac sm:text-sm">
              {locale === "id" ? "Highlight Showcase" : "Highlight Showcase"}
            </p>
          </ScrubReveal>
          <ScrubReveal
            progress={progress}
            range={headingRange}
            y={22}
            fromOpacity={0.55}
          >
            <h2 className="heading-glow mt-0.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {locale === "id"
                ? "Proyek & karya yang diunggulkan"
                : "Featured projects & selected work"}
            </h2>
          </ScrubReveal>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CASE_STUDIES.map((study, idx) => (
            <ShowcaseCard
              key={study.slug}
              study={study}
              locale={locale}
              progress={progress}
              range={cardRanges[idx] ?? cardRanges[cardRanges.length - 1]}
              fromOpacity={idx === 0 ? 0.45 : 0}
              y={idx === 0 ? 44 : 72}
              onSelect={() => playSound("primary")}
            />
          ))}
        </div>
      </Container>
    </motion.div>
  );
}

export function ShowcaseSection() {
  return (
    <StickyStage id="showcase" runwayClassName="h-[185vh]" stickyFocusRatio={0.62}>
      {({ progress, isSticky }) => (
        <ShowcaseStageContent progress={progress} isSticky={isSticky} />
      )}
    </StickyStage>
  );
}
