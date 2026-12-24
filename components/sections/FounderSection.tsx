"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, PenTool } from "lucide-react";
import { ASSETS, STUDIO } from "@/data/profile";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { CvPreviewButton } from "@/components/interactive/CvModal";
import { MOTION_EASE } from "@/lib/motion";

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
      <path
        d="M17.5 2L22 4.1V19.9L17.5 22V2Z"
        fill="#1F9CF0"
      />
      <path
        d="M17.5 2L8.4 10.6L4.2 7.4L2 8.7L6 12L2 15.3L4.2 16.6L8.4 13.4L17.5 22L17.5 17.6L11.2 12L17.5 6.4V2Z"
        fill="#007ACC"
      />
    </svg>
  );
}

const FOUNDER_SLIDES = [
  {
    src: ASSETS.founderCutout,
    alt: "Rizwanda Keysha, BoD SGE FILKOM UB",
    // Normalized scale/offset so head size & eye line match slide 2
    imgClass: "scale-[1.06] translate-y-[2%]",
  },
  {
    src: ASSETS.founderCutout2,
    alt: "Rizwanda Keysha, Wakadiv DDM PKKMB 2025",
    imgClass: "scale-[1.0] translate-y-[1%]",
  },
];

export function FounderSection() {
  const { locale, t, playSound } = usePortfolio();
  const [photoHovered, setPhotoHovered] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [scanKey, setScanKey] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % FOUNDER_SLIDES.length);
      setScanKey((k) => k + 1);
    }, 3600);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = FOUNDER_SLIDES[slideIdx];
  const backTextRef = useRef<HTMLDivElement>(null);
  const cutoutRef = useRef<HTMLDivElement>(null);
  const figmaRef = useRef<HTMLDivElement>(null);
  const vscodeRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const penRef = useRef<HTMLDivElement>(null);

  const updateParallax = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = ((clientX - rect.left) / rect.width - 0.5) * 2;
    const dy = ((clientY - rect.top) / rect.height - 0.5) * 2;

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
    const reset = (el: HTMLDivElement | null, base: string) => {
      if (el) el.style.transform = base;
    };
    reset(backTextRef.current, "translate3d(0, 0, 0)");
    reset(cutoutRef.current, "translate3d(0, 0, 0)");
    reset(figmaRef.current, "translate3d(0, 0, 0) rotate(-8deg)");
    reset(vscodeRef.current, "translate3d(0, 0, 0) rotate(10deg)");
    reset(cameraRef.current, "translate3d(0, 0, 0) rotate(6deg)");
    reset(penRef.current, "translate3d(0, 0, 0) rotate(-12deg)");
  };

  const bigLines =
    locale === "id"
      ? ["DIRANCANG", "UNTUK IDE", "YANG BERANI."]
      : ["CRAFTED", "FOR BOLD", "CREATIONS."];

  const topRightNote =
    locale === "id"
      ? "Aku Rizwanda Keysha, meramu desain grafis, antarmuka, fotografi, dan kode web jadi karya yang berkarakter."
      : "I’m Rizwanda Keysha, blending graphic design, interfaces, photography, and web code into bold work.";

  return (
    <section
      id="founder"
      className="relative overflow-hidden py-12 text-white sm:py-16"
    >
      <Container>
        <div
          ref={stageRef}
          onMouseMove={(e) => updateParallax(e.clientX, e.clientY)}
          onMouseLeave={resetParallax}
          onTouchMove={(e) => {
            const touch = e.touches[0];
            if (touch) updateParallax(touch.clientX, touch.clientY);
          }}
          className="relative flex min-h-[480px] flex-col items-center justify-end overflow-hidden rounded-[28px] border border-white/15 px-5 pt-10 pb-8 sm:min-h-[540px] sm:px-8 sm:pb-10"
          style={{
            background:
              "radial-gradient(60% 55% at 50% 42%, rgba(139,92,246,0.34) 0%, transparent 65%), radial-gradient(45% 45% at 15% 85%, rgba(56,189,248,0.18) 0%, transparent 62%), linear-gradient(160deg, #24104D 0%, #160A30 55%, #0F0722 100%)",
          }}
        >
          {/* Graphic-design canvas backdrop (bezier paths, artboard frames & color swatches) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 560"
            fill="none"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-35"
          >
            <path
              d="M-20 420 C 200 100, 480 540, 1020 140"
              stroke="#C4B5FD"
              strokeWidth="1.5"
              strokeDasharray="8 8"
            />
            <path
              d="M-40 160 C 260 440, 680 60, 1040 360"
              stroke="#38BDF8"
              strokeWidth="1.2"
              strokeDasharray="5 9"
            />
            <rect
              x="70"
              y="110"
              width="140"
              height="92"
              rx="10"
              stroke="#C4B5FD"
              strokeOpacity="0.4"
              strokeWidth="1.2"
            />
            <rect
              x="790"
              y="260"
              width="130"
              height="160"
              rx="12"
              stroke="#38BDF8"
              strokeOpacity="0.35"
              strokeWidth="1.2"
            />
            <circle cx="240" cy="240" r="5" fill="#38BDF8" />
            <circle cx="760" cy="180" r="5" fill="#FDE047" />
          </svg>

          {/* Subtle color swatch bar top-left */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 left-5 z-30 hidden items-center gap-1.5 sm:flex"
          >
            {["#6D28D9", "#C4B5FD", "#38BDF8", "#FDE047"].map((hex) => (
              <span
                key={hex}
                style={{ backgroundColor: hex }}
                className="h-3 w-3 rounded-full border border-white/30"
              />
            ))}
            <span className="ml-2 text-xs text-white/75">
              Design · Code · Photo
            </span>
          </div>

          <p className="absolute top-5 right-5 z-30 hidden max-w-[260px] text-right text-xs leading-relaxed text-white/78 sm:block">
            {topRightNote}
          </p>

          <p className="absolute bottom-5 left-5 z-30 hidden text-xs font-medium text-lilac/85 sm:block">
            {t.founder.heading}
          </p>

          <p className="absolute right-5 bottom-5 z-30 hidden text-xs text-white/65 sm:block">
            Malang, Indonesia
          </p>

          {/* Back Giant Bold Typography (Layer 1) */}
          <div
            ref={backTextRef}
            style={{
              willChange: "transform",
              transition: "transform 160ms ease-out",
            }}
            className="pointer-events-none absolute inset-x-0 top-[44%] z-10 flex -translate-y-1/2 flex-col items-center text-center select-none"
          >
            {bigLines.map((line) => (
              <span
                key={line}
                className="font-display text-[clamp(2.4rem,8.8vw,6.2rem)] leading-[0.9] font-bold tracking-[-0.04em] text-white/92"
              >
                {line}
              </span>
            ))}
          </div>

          {/* Floating Creative Tool Badges (Figma, VS Code, Camera, Pen Tool) */}
          <div
            ref={figmaRef}
            style={{
              transform: "translate3d(0, 0, 0) rotate(-8deg)",
              willChange: "transform",
              transition: "transform 180ms ease-out",
            }}
            className="pointer-events-none absolute top-[24%] left-[9%] z-30 hidden h-14 w-14 items-center justify-center rounded-2xl border border-white/25 bg-[#1B0D36]/90 shadow-xl sm:flex"
          >
            <FigmaBadgeIcon />
          </div>

          <div
            ref={vscodeRef}
            style={{
              transform: "translate3d(0, 0, 0) rotate(10deg)",
              willChange: "transform",
              transition: "transform 180ms ease-out",
            }}
            className="pointer-events-none absolute top-[24%] right-[9%] z-30 hidden h-14 w-14 items-center justify-center rounded-2xl border border-white/25 bg-[#1B0D36]/90 shadow-xl sm:flex"
          >
            <VsCodeBadgeIcon />
          </div>

          <div
            ref={cameraRef}
            style={{
              transform: "translate3d(0, 0, 0) rotate(6deg)",
              willChange: "transform",
              transition: "transform 180ms ease-out",
            }}
            className="pointer-events-none absolute bottom-[26%] left-[13%] z-30 hidden h-13 w-13 items-center justify-center rounded-2xl border border-white/25 bg-[#1B0D36]/90 text-lilac shadow-xl sm:flex"
          >
            <Camera className="h-6 w-6" aria-hidden="true" />
          </div>

          <div
            ref={penRef}
            style={{
              transform: "translate3d(0, 0, 0) rotate(-12deg)",
              willChange: "transform",
              transition: "transform 180ms ease-out",
            }}
            className="pointer-events-none absolute right-[13%] bottom-[26%] z-30 hidden h-13 w-13 items-center justify-center rounded-2xl border border-white/25 bg-[#1B0D36]/90 text-select shadow-xl sm:flex"
          >
            <PenTool className="h-6 w-6" aria-hidden="true" />
          </div>

          {/* Transparent Cutout Founder Portrait (hover or tap to show bio card) */}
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
            className="relative z-20 mx-auto h-[340px] w-[200px] cursor-pointer sm:h-[420px] sm:w-[250px] md:h-[450px] md:w-[270px]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.src}
                initial={{
                  opacity: 0,
                  filter: "brightness(1.35) saturate(1.4) hue-rotate(18deg)",
                  clipPath: "inset(0% 0% 18% 0%)",
                }}
                animate={{
                  opacity: 1,
                  filter: "brightness(1) saturate(1) hue-rotate(0deg)",
                  clipPath: "inset(0% 0% 0% 0%)",
                }}
                exit={{
                  opacity: 0,
                  filter: "brightness(1.4) hue-rotate(-18deg)",
                  clipPath: "inset(16% 0% 0% 0%)",
                }}
                transition={{ duration: 0.42, ease: MOTION_EASE }}
                className="relative h-full w-full"
              >
                <Image
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  fill
                  priority
                  sizes="(max-width: 640px) 220px, 280px"
                  className={`object-contain object-bottom ${currentSlide.imgClass}`}
                />
              </motion.div>
            </AnimatePresence>

            {/* Hologram scanline beam sweeping down on each transition */}
            <motion.div
              key={`scan-${scanKey}`}
              aria-hidden="true"
              initial={{ top: "-8%", opacity: 0.9 }}
              animate={{ top: "108%", opacity: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="pointer-events-none absolute inset-x-0 z-30 h-[4px] bg-gradient-to-r from-transparent via-select to-transparent shadow-[0_0_16px_rgba(56,189,248,0.95)]"
            />

            {/* Animated bio popup card when hovering/tapping founder photo */}
            <AnimatePresence>
              {photoHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.94 }}
                  transition={{ duration: 0.24, ease: MOTION_EASE }}
                  style={{ backgroundColor: "rgba(22, 10, 43, 0.95)" }}
                  className="pointer-events-none absolute bottom-[36%] left-1/2 z-40 w-[260px] -translate-x-1/2 rounded-[18px] border border-select/60 p-4 text-left text-white shadow-[0_22px_50px_-14px_rgba(0,0,0,0.85)] sm:left-[calc(100%+12px)] sm:bottom-[30%] sm:w-[280px] sm:translate-x-0"
                >
                  <p className="text-xs font-semibold text-select">
                    {locale === "id" ? "Tentang aku" : "About me"}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/88 sm:text-[13px]">
                    {STUDIO.founderBio[locale]}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Soft bottom gradient fading the lower hem neatly into the caption */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-25 h-44 bg-gradient-to-t from-[#120826] via-[#120826]/90 to-transparent"
          />

          {/* Bottom Name + CTA */}
          <div className="relative z-30 -mt-12 text-center">
            <h2 className="heading-glow font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {STUDIO.founderName}
            </h2>
            <p className="mt-0.5 text-xs font-medium text-lilac sm:text-sm">
              {STUDIO.founderRole[locale]}
            </p>

            {/* Manual photo selector dots */}
            <div className="mt-3 flex items-center justify-center gap-2">
              {FOUNDER_SLIDES.map((s, idx) => {
                const active = idx === slideIdx;
                return (
                  <button
                    key={s.src}
                    type="button"
                    aria-label={`Foto founder ${idx + 1}`}
                    onClick={() => {
                      playSound("service");
                      setSlideIdx(idx);
                      setScanKey((k) => k + 1);
                    }}
                    className={
                      active
                        ? "h-2 w-6 cursor-pointer rounded-full bg-lilac transition-all duration-200"
                        : "h-2 w-2 cursor-pointer rounded-full bg-white/35 transition-all duration-200 hover:bg-white/70"
                    }
                  />
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <CvPreviewButton variant="light" />
              <Link
                href="/founder"
                onClick={() => playSound("primary")}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-sm font-medium text-white transition-colors hover:border-lilac hover:bg-white/20"
              >
                <span>
                  {locale === "id"
                    ? "Profil lengkap & terminal"
                    : "Full profile & terminal"}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
