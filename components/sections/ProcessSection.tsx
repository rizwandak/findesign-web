"use client";

import React from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROCESS_STEPS } from "@/data/profile";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { ScrubReveal, StickyStage } from "@/components/ui/ScrollChoreography";
import { SCROLL_EASE_OUT } from "@/lib/motion";

function ProcessStageContent({
  progress,
  isSticky,
}: {
  progress: MotionValue<number>;
  isSticky: boolean;
}) {
  const { locale, t } = usePortfolio();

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

  // Horizontal connecting rail draws smoothly left-to-right synced with steps
  const beamScaleX = useTransform(
    progress,
    isSticky ? [0.16, 0.64] : [0.08, 0.46],
    [0.06, 1],
    { ease: SCROLL_EASE_OUT }
  );

  const eyebrowRange: [number, number] = isSticky ? [0.05, 0.19] : [0.02, 0.13];
  const headingRange: [number, number] = isSticky ? [0.08, 0.24] : [0.04, 0.17];

  const stepNodeRanges: [number, number][] = isSticky
    ? [
        [0.12, 0.27],
        [0.26, 0.41],
        [0.39, 0.54],
        [0.51, 0.65],
      ]
    : [
        [0.07, 0.20],
        [0.15, 0.29],
        [0.23, 0.37],
        [0.31, 0.44],
      ];

  const stepCardRanges: [number, number][] = isSticky
    ? [
        [0.14, 0.31],
        [0.29, 0.46],
        [0.42, 0.58],
        [0.54, 0.68],
      ]
    : [
        [0.09, 0.24],
        [0.17, 0.33],
        [0.25, 0.41],
        [0.33, 0.48],
      ];

  return (
    <motion.div
      style={{
        scale: stageScale,
        opacity: stageOpacity,
        willChange: "transform, opacity",
      }}
      className="py-8 text-white sm:py-11"
    >
      <Container>
        <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <ScrubReveal
              progress={progress}
              range={eyebrowRange}
              y={14}
              fromOpacity={0.6}
            >
              <p className="text-xs font-medium text-lilac sm:text-sm">
                {t.process.eyebrow}
              </p>
            </ScrubReveal>
            <ScrubReveal
              progress={progress}
              range={headingRange}
              y={22}
              fromOpacity={0.55}
            >
              <h2 className="heading-glow mt-0.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {t.process.heading}
              </h2>
            </ScrubReveal>
          </div>
        </div>

        {/* Compact Workflow Rail */}
        <div className="relative">
          {/* Continuous horizontal connecting line draws progressively with scroll */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[18px] right-12 left-12 hidden h-[2px] bg-white/10 lg:block"
          >
            <motion.div
              style={{
                scaleX: beamScaleX,
                transformOrigin: "0% 50%",
                willChange: "transform",
              }}
              className="h-full w-full bg-gradient-to-r from-select/85 via-lilac/80 to-violet"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {PROCESS_STEPS.map((step, idx) => {
              const nodeRange = stepNodeRanges[idx] ?? stepNodeRanges[3];
              const cardRange = stepCardRanges[idx] ?? stepCardRanges[3];

              return (
                <div key={step.id} className="relative flex flex-col">
                  {/* Node row pops cleanly as connecting beam arrives */}
                  <div className="relative z-10 mb-2.5 flex items-center gap-2">
                    <ScrubReveal
                      progress={progress}
                      range={nodeRange}
                      y={12}
                      scale={0.6}
                      fromOpacity={idx === 0 ? 0.6 : 0}
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-select/80 bg-[#1B0D36] font-display text-xs font-bold text-white shadow-[0_0_16px_rgba(56,189,248,0.28)]">
                        {step.step}
                      </span>
                    </ScrubReveal>

                    {idx < PROCESS_STEPS.length - 1 && (
                      <ScrubReveal
                        progress={progress}
                        range={nodeRange}
                        y={0}
                        x={-14}
                        fromOpacity={idx === 0 ? 0.45 : 0}
                        className="hidden lg:ml-auto lg:block"
                      >
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 text-select"
                        />
                      </ScrubReveal>
                    )}
                  </div>

                  {/* Compact Step Card */}
                  <ScrubReveal
                    progress={progress}
                    range={cardRange}
                    y={44}
                    scale={0.93}
                    fromOpacity={idx === 0 ? 0.5 : 0}
                    className="flex flex-1"
                  >
                    <div className="flex-1 rounded-[16px] border border-white/12 bg-[#160A2B]/80 px-4 py-3.5 transition-colors hover:border-select/80">
                      <h3 className="font-display text-base font-bold text-white">
                        {step.title[locale]}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-white/75 sm:text-sm">
                        {step.desc[locale]}
                      </p>
                    </div>
                  </ScrubReveal>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </motion.div>
  );
}

export function ProcessSection() {
  return (
    <StickyStage id="cara-pesan" runwayClassName="h-[185vh]" stickyFocusRatio={0.62}>
      {({ progress, isSticky }) => (
        <ProcessStageContent progress={progress} isSticky={isSticky} />
      )}
    </StickyStage>
  );
}
