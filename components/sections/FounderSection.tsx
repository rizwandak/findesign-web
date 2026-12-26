"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Award, Camera, PenTool } from "lucide-react";
import { ASSETS, STUDIO } from "@/data/profile";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { CvPreviewButton } from "@/components/interactive/CvModal";
import { ScrubReveal, StickyStage } from "@/components/ui/ScrollChoreography";
import { MOTION_EASE, SCROLL_EASE_OUT } from "@/lib/motion";

function FigmaBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
      <path d="M9 2H12V8H9C7.3 8 6 6.7 6 5C6 3.3 7.3 2 9 2Z" fill="#F24E1E" />
      <path d="M12 2H15C16.7 2 18 3.3 18 5C18 6.7 16.7 8 15 8H12V2Z" fill="#FF7262" />
      <path d="M9 8H12V14H9C7.3 14 6 12.7 6 11C6 9.3 7.3 8 9 8Z" fill="#A259FF" />
      <circle cx="15" cy="11" r="3" fill="#1ABCFE" />
      <path d="M9 14H12V17C12 18.7 10.7 20 9 20C7.3 20 6 18.7 6 17C6 15.3 7.3 14 9 14Z" fill="#0ACF83" />
    </svg>
  );
}

function VsCodeBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden="true">
      <path d="M17.5 2L22 4.1V19.9L17.5 22V2Z" fill="#1F9CF0" />
      <path
        d="M17.5 2L8.4 10.6L4.2 7.4L2 8.7L6 12L2 15.3L4.2 16.6L8.4 13.4L17.5 22L17.5 17.6L11.2 12L17.5 6.4V2Z"
        fill="#007ACC"
      />
    </svg>
  );
}

interface FounderStageContentProps {
  progress: MotionValue<number>;
  isSticky: boolean;
}

function FounderStageContent({ progress, isSticky }: FounderStageContentProps) {
  const { locale, t, playSound } = usePortfolio();
  const [photoHovered, setPhotoHovered] = useState(false);
  const pointerActiveRef = useRef(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const backTextRef = useRef<HTMLDivElement>(null);
  const cutoutRef = useRef<HTMLDivElement>(null);
  const topLayerRef = useRef<HTMLDivElement>(null);
  const laserLineRef = useRef<HTMLDivElement>(null);
  const figmaRef = useRef<HTMLDivElement>(null);
  const vscodeRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const penRef = useRef<HTMLDivElement>(null);

  const setSplitPercent = useCallback((pct: number) => {
    const clamped = Math.min(100, Math.max(0, pct));
    if (topLayerRef.current) {
      topLayerRef.current.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    }
    if (laserLineRef.current) {
      laserLineRef.current.style.left = `${clamped}%`;
    }
  }, []);

  // Scroll-scrubbed dual-persona scanner sweep when pointer is idle
  useEffect(() => {
    const syncScanner = (p: number) => {
      if (pointerActiveRef.current) return;
      const start = isSticky ? 0.24 : 0.14;
      const end = isSticky ? 0.56 : 0.42;
      const ratio = Math.min(1, Math.max(0, (p - start) / (end - start)));
      const eased = 1 - Math.pow(1 - ratio, 3);
      setSplitPercent(16 + eased * 34);
    };

    syncScanner(progress.get());
    return progress.on("change", syncScanner);
  }, [progress, isSticky, setSplitPercent]);

  const updateParallax = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    pointerActiveRef.current = true;
    const rect = el.getBoundingClientRect();
    const nx = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const dx = (nx - 0.5) * 2;
    const dy = (ny - 0.5) * 2;

    setSplitPercent(nx * 100);

    if (backTextRef.current) {
      backTextRef.current.style.transform = `translate3d(${dx * -16}px, ${dy * -10}px, 0)`;
    }
    if (cutoutRef.current) {
      cutoutRef.current.style.transform = `translate3d(${dx * 12}px, ${dy * 8}px, 0)`;
    }
    if (figmaRef.current) {
      figmaRef.current.style.transform = `translate3d(${dx * -28}px, ${dy * -20}px, 0) rotate(${dx * -10 - 8}deg)`;
    }
    if (vscodeRef.current) {
      vscodeRef.current.style.transform = `translate3d(${dx * 30}px, ${dy * -22}px, 0) rotate(${dx * 12 + 10}deg)`;
    }
    if (cameraRef.current) {
      cameraRef.current.style.transform = `translate3d(${dx * -22}px, ${dy * 24}px, 0) rotate(${dx * 10 + 6}deg)`;
    }
    if (penRef.current) {
      penRef.current.style.transform = `translate3d(${dx * 24}px, ${dy * 20}px, 0) rotate(${dx * -12 - 12}deg)`;
    }
  };

  const resetParallax = () => {
    pointerActiveRef.current = false;
    const reset = (el: HTMLDivElement | null, base: string) => {
      if (el) el.style.transform = base;
    };
    reset(backTextRef.current, "translate3d(0, 0, 0)");
    reset(cutoutRef.current, "translate3d(0, 0, 0)");
    reset(figmaRef.current, "translate3d(0, 0, 0) rotate(-8deg)");
    reset(vscodeRef.current, "translate3d(0, 0, 0) rotate(10deg)");
    reset(cameraRef.current, "translate3d(0, 0, 0) rotate(6deg)");
    reset(penRef.current, "translate3d(0, 0, 0) rotate(-12deg)");
    setSplitPercent(50);
  };

  // Smooth gentle exit recede once sticky unlocks (never goes totally blank)
  const stageScale = useTransform(
    progress,
    isSticky ? [0.75, 0.96] : [0.84, 1],
    [1, 0.96],
    { ease: SCROLL_EASE_OUT }
  );
  const stageOpacity = useTransform(
    progress,
    isSticky ? [0.77, 0.96] : [0.86, 1],
    [1, 0.42],
    { ease: SCROLL_EASE_OUT }
  );
  const bgCurveY = useTransform(progress, [0, 1], [44, -44]);

  // Base elements (eyebrow, giant typography, portrait) stay visibly anchored from entry;
  // surrounding details (badges, name, award, CTAs) conjure in smoothly on scroll.
  const r = isSticky
    ? {
        eyebrow: [0.05, 0.22] as [number, number],
        line0: [0.08, 0.28] as [number, number],
        line1: [0.14, 0.34] as [number, number],
        line2: [0.20, 0.40] as [number, number],
        portrait: [0.10, 0.38] as [number, number],
        figma: [0.28, 0.47] as [number, number],
        vscode: [0.32, 0.50] as [number, number],
        camera: [0.36, 0.53] as [number, number],
        pen: [0.40, 0.56] as [number, number],
        name: [0.41, 0.55] as [number, number],
        award: [0.46, 0.59] as [number, number],
        cta: [0.50, 0.63] as [number, number],
      }
    : {
        eyebrow: [0.02, 0.16] as [number, number],
        line0: [0.04, 0.20] as [number, number],
        line1: [0.08, 0.24] as [number, number],
        line2: [0.12, 0.28] as [number, number],
        portrait: [0.06, 0.26] as [number, number],
        figma: [0.14, 0.32] as [number, number],
        vscode: [0.17, 0.35] as [number, number],
        camera: [0.20, 0.38] as [number, number],
        pen: [0.23, 0.40] as [number, number],
        name: [0.22, 0.38] as [number, number],
        award: [0.26, 0.42] as [number, number],
        cta: [0.30, 0.45] as [number, number],
      };

  const bigLines =
    locale === "id"
      ? ["DIRANCANG", "UNTUK IDE", "YANG BERANI."]
      : ["CRAFTED", "FOR BOLD", "CREATIONS."];

  const lineRanges = [r.line0, r.line1, r.line2];
  const lineOffsetsX = [-44, 44, -34];

  return (
    <div
      ref={stageRef}
      onMouseMove={(e) => updateParallax(e.clientX, e.clientY)}
      onMouseLeave={resetParallax}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (touch) updateParallax(touch.clientX, touch.clientY);
      }}
      className="relative overflow-hidden py-12 text-white sm:py-16"
    >
      {/* Subtle full-section graphic-design bezier curves — always visible base */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 1200 560"
        fill="none"
        style={{ y: bgCurveY, willChange: "transform" }}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-25"
      >
        <path
          d="M-20 420 C 260 80, 620 540, 1220 140"
          stroke="#C4B5FD"
          strokeWidth="1.5"
          strokeDasharray="8 8"
        />
        <path
          d="M-40 160 C 320 440, 820 60, 1240 360"
          stroke="#38BDF8"
          strokeWidth="1.2"
          strokeDasharray="5 9"
        />
      </motion.svg>

      <motion.div
        style={{
          scale: stageScale,
          opacity: stageOpacity,
          willChange: "transform, opacity",
        }}
      >
        <Container className="relative z-10 flex flex-col items-center">
          {/* Base eyebrow: visible immediately, glides smoothly into place */}
          <ScrubReveal
            progress={progress}
            range={r.eyebrow}
            y={18}
            fromOpacity={0.55}
          >
            <p className="mb-2 text-center text-sm font-medium text-lilac">
              {t.founder.heading}
            </p>
          </ScrubReveal>

          {/* Unboxed full-width interactive stage */}
          <div className="relative flex min-h-[420px] w-full flex-col items-center justify-end sm:min-h-[470px]">
            {/* Base Giant Bold Typography: softly visible as anchor, glides/expands on scroll */}
            <div
              ref={backTextRef}
              style={{
                willChange: "transform",
                transition: "transform 160ms ease-out",
              }}
              className="pointer-events-none absolute inset-x-0 top-[42%] z-10 flex -translate-y-1/2 flex-col items-center text-center select-none"
            >
              {bigLines.map((line, idx) => (
                <ScrubReveal
                  key={line}
                  progress={progress}
                  range={lineRanges[idx]}
                  y={28}
                  x={lineOffsetsX[idx]}
                  scale={0.89}
                  fromOpacity={idx === 0 ? 0.55 : idx === 1 ? 0.35 : 0.22}
                >
                  <span className="block font-display text-[clamp(2.5rem,9vw,6.4rem)] leading-[0.9] font-bold tracking-[-0.04em] text-white/92">
                    {line}
                  </span>
                </ScrubReveal>
              ))}
            </div>

            {/* Floating Creative Tool Badges — bloom radially outward on scroll */}
            <ScrubReveal
              progress={progress}
              range={r.figma}
              x={88}
              y={52}
              scale={0.45}
              rotate={18}
              fromOpacity={0}
              className="pointer-events-none absolute top-[18%] left-[7%] z-30 hidden sm:block"
            >
              <div
                ref={figmaRef}
                style={{
                  transform: "translate3d(0, 0, 0) rotate(-8deg)",
                  willChange: "transform",
                  transition: "transform 180ms ease-out",
                }}
                className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/25 bg-[#1B0D36]/90 shadow-xl"
              >
                <FigmaBadgeIcon />
              </div>
            </ScrubReveal>

            <ScrubReveal
              progress={progress}
              range={r.vscode}
              x={-88}
              y={52}
              scale={0.45}
              rotate={-18}
              fromOpacity={0}
              className="pointer-events-none absolute top-[18%] right-[7%] z-30 hidden sm:block"
            >
              <div
                ref={vscodeRef}
                style={{
                  transform: "translate3d(0, 0, 0) rotate(10deg)",
                  willChange: "transform",
                  transition: "transform 180ms ease-out",
                }}
                className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/25 bg-[#1B0D36]/90 shadow-xl"
              >
                <VsCodeBadgeIcon />
              </div>
            </ScrubReveal>

            <ScrubReveal
              progress={progress}
              range={r.camera}
              x={74}
              y={-40}
              scale={0.45}
              rotate={-16}
              fromOpacity={0}
              className="pointer-events-none absolute bottom-[22%] left-[12%] z-30 hidden sm:block"
            >
              <div
                ref={cameraRef}
                style={{
                  transform: "translate3d(0, 0, 0) rotate(6deg)",
                  willChange: "transform",
                  transition: "transform 180ms ease-out",
                }}
                className="flex h-13 w-13 items-center justify-center rounded-2xl border border-white/25 bg-[#1B0D36]/90 text-lilac shadow-xl"
              >
                <Camera className="h-6 w-6" aria-hidden="true" />
              </div>
            </ScrubReveal>

            <ScrubReveal
              progress={progress}
              range={r.pen}
              x={-74}
              y={-40}
              scale={0.45}
              rotate={16}
              fromOpacity={0}
              className="pointer-events-none absolute right-[12%] bottom-[22%] z-30 hidden sm:block"
            >
              <div
                ref={penRef}
                style={{
                  transform: "translate3d(0, 0, 0) rotate(-12deg)",
                  willChange: "transform",
                  transition: "transform 180ms ease-out",
                }}
                className="flex h-13 w-13 items-center justify-center rounded-2xl border border-white/25 bg-[#1B0D36]/90 text-select shadow-xl"
              >
                <PenTool className="h-6 w-6" aria-hidden="true" />
              </div>
            </ScrubReveal>

            {/* Stacked Cutout Portraits — visible as centerpiece base, elevates smoothly on scroll */}
            <ScrubReveal
              progress={progress}
              range={r.portrait}
              y={58}
              scale={0.9}
              fromOpacity={0.5}
              className="relative z-20 mx-auto"
            >
              <div
                ref={cutoutRef}
                onMouseEnter={() => setPhotoHovered(true)}
                onMouseLeave={() => setPhotoHovered(false)}
                onClick={() => {
                  playSound("primary");
                  setPhotoHovered((prev) => !prev);
                }}
                style={{
                  willChange: "transform",
                  transition: "transform 120ms ease-out",
                }}
                className="relative mx-auto h-[350px] w-[205px] cursor-pointer sm:h-[420px] sm:w-[245px] md:h-[440px] md:w-[258px]"
              >
                {/* Base layer: BoD SGE FILKOM (visible on right side of scanner) */}
                <Image
                  src={ASSETS.founderCutout}
                  alt="Rizwanda Keysha, BoD SGE FILKOM UB"
                  fill
                  priority
                  sizes="(max-width: 640px) 220px, 280px"
                  className="object-contain object-bottom"
                />

                {/* Top clipped layer: Wakadiv DDM PKKMB (revealed on left side of scanner) */}
                <div
                  ref={topLayerRef}
                  style={{
                    clipPath: "inset(0 50% 0 0)",
                    willChange: "clip-path",
                  }}
                  className="pointer-events-none absolute inset-0"
                >
                  <Image
                    src={ASSETS.founderCutout2}
                    alt="Rizwanda Keysha, Wakadiv DDM PKKMB 2025"
                    fill
                    priority
                    sizes="(max-width: 640px) 220px, 280px"
                    className="object-contain object-bottom"
                  />
                </div>

                {/* Vertical glowing scanner line synced with scroll & mouse */}
                <div
                  ref={laserLineRef}
                  aria-hidden="true"
                  style={{ left: "50%" }}
                  className="pointer-events-none absolute inset-y-4 z-30 w-[2px] -translate-x-1/2 rounded-full bg-gradient-to-b from-transparent via-select to-transparent shadow-[0_0_12px_rgba(56,189,248,0.95)]"
                />

                <AnimatePresence>
                  {photoHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.95 }}
                      transition={{ duration: 0.2, ease: MOTION_EASE }}
                      style={{ backgroundColor: "rgba(22, 10, 43, 0.96)" }}
                      className="pointer-events-none absolute bottom-[34%] left-1/2 z-50 w-[264px] -translate-x-1/2 rounded-[18px] border border-select/60 p-4 text-left text-white shadow-[0_22px_50px_-14px_rgba(0,0,0,0.85)] sm:top-1/2 sm:bottom-auto sm:left-[calc(100%+18px)] sm:w-[300px] sm:translate-x-0 sm:-translate-y-1/2"
                    >
                      <p className="text-xs font-semibold text-select">
                        {locale === "id" ? "Tentang aku" : "About me"}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-white/90 sm:text-[13px]">
                        {STUDIO.founderBio[locale]}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrubReveal>
          </div>

          {/* Name, role, award badge & CTA — revealed cleanly as you scroll */}
          <div className="relative z-50 mt-4 text-center">
            <ScrubReveal
              progress={progress}
              range={r.name}
              y={28}
              fromOpacity={0.18}
            >
              <h2 className="heading-glow font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {STUDIO.founderName}
              </h2>
              <p className="mt-0.5 text-xs font-medium text-lilac sm:text-sm">
                {STUDIO.founderRole[locale]}
              </p>
            </ScrubReveal>

            {/* Highlighted Scholarship Award Badge */}
            <ScrubReveal
              progress={progress}
              range={r.award}
              y={24}
              scale={0.9}
              fromOpacity={0}
            >
              <div className="mt-2.5 flex justify-center">
                <span className="inline-flex max-w-[92vw] items-center gap-1.5 rounded-full border border-[#FDE047]/40 bg-[#FDE047]/10 px-3.5 py-1 text-center text-[11px] font-semibold text-[#FDE047] sm:text-xs">
                  <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{STUDIO.founderAward[locale]}</span>
                </span>
              </div>
            </ScrubReveal>

            <ScrubReveal
              progress={progress}
              range={r.cta}
              y={24}
              fromOpacity={0}
            >
              <p className="mt-2 text-[11px] text-white/60">
                {locale === "id"
                  ? "Geser kursor kiri / kanan untuk melihat dua sisi peran"
                  : "Move cursor left / right to compare both personas"}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                <CvPreviewButton variant="light" />
                <Link
                  href="/founder"
                  onClick={() => playSound("primary")}
                  className="frosted-glass-btn inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-sm font-medium text-white transition-all hover:bg-white/25"
                >
                  <span>
                    {locale === "id"
                      ? "Profil lengkap & terminal"
                      : "Full profile & terminal"}
                  </span>
                </Link>
              </div>
            </ScrubReveal>
          </div>
        </Container>
      </motion.div>
    </div>
  );
}

export function FounderSection() {
  return (
    <StickyStage id="founder" runwayClassName="h-[200vh]" stickyFocusRatio={0.62}>
      {({ progress, isSticky }) => (
        <FounderStageContent progress={progress} isSticky={isSticky} />
      )}
    </StickyStage>
  );
}
