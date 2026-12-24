"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ASSETS, STUDIO } from "@/data/profile";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { CvPreviewButton } from "@/components/interactive/CvModal";

function StarburstIcon({
  color,
  className,
}: {
  color: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M32 2L37.5 22.5L56 12L43.5 29L62 32L43.5 35L56 52L37.5 41.5L32 62L26.5 41.5L8 52L20.5 35L2 32L20.5 29L8 12L26.5 22.5L32 2Z"
        fill={color}
      />
    </svg>
  );
}

export function FounderSection() {
  const { locale, t, playSound } = usePortfolio();
  const [blend, setBlend] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const backTextRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const decorLeftRef = useRef<HTMLDivElement>(null);
  const decorRightRef = useRef<HTMLDivElement>(null);

  // Zero-lag direct DOM parallax following mouse position
  const updateParallax = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const dx = (nx - 0.5) * 2; // -1 .. 1
    const dy = (ny - 0.5) * 2;

    if (backTextRef.current) {
      backTextRef.current.style.transform = `translate3d(${dx * -18}px, ${dy * -12}px, 0)`;
    }
    if (photoRef.current) {
      photoRef.current.style.transform = `perspective(900px) translate3d(${dx * 14}px, ${dy * 10}px, 0) rotateY(${dx * 6}deg) rotateX(${dy * -5}deg)`;
    }
    if (decorLeftRef.current) {
      decorLeftRef.current.style.transform = `translate3d(${dx * 28}px, ${dy * 22}px, 0) rotate(${dx * 16}deg)`;
    }
    if (decorRightRef.current) {
      decorRightRef.current.style.transform = `translate3d(${dx * -26}px, ${dy * 24}px, 0) rotate(${dx * -18}deg)`;
    }

    setBlend(Math.round(nx * 100));
  };

  const resetParallax = () => {
    if (backTextRef.current) {
      backTextRef.current.style.transform = "translate3d(0, 0, 0)";
    }
    if (photoRef.current) {
      photoRef.current.style.transform =
        "perspective(900px) translate3d(0, 0, 0) rotateY(0deg) rotateX(0deg)";
    }
    if (decorLeftRef.current) {
      decorLeftRef.current.style.transform = "translate3d(0, 0, 0) rotate(0deg)";
    }
    if (decorRightRef.current) {
      decorRightRef.current.style.transform = "translate3d(0, 0, 0) rotate(0deg)";
    }
  };

  const bigLines =
    locale === "id"
      ? ["DIRANCANG", "UNTUK IDE", "YANG BERANI."]
      : ["CRAFTED", "FOR BOLD", "CREATIONS."];

  const topRightNote =
    locale === "id"
      ? "Aku Rizwanda Keysha — meramu desain grafis, antarmuka, dan kode web jadi karya yang hidup dan berkarakter."
      : "I’m Rizwanda Keysha — blending graphic design, interfaces, and web engineering into bold digital work.";

  return (
    <section
      id="founder"
      className="relative overflow-hidden py-14 text-white sm:py-18"
    >
      <Container>
        {/* Interactive Editorial Parallax Stage */}
        <div
          ref={stageRef}
          onMouseMove={(e) => updateParallax(e.clientX, e.clientY)}
          onMouseLeave={resetParallax}
          onTouchMove={(e) => {
            const touch = e.touches[0];
            if (touch) updateParallax(touch.clientX, touch.clientY);
          }}
          className="relative flex min-h-[460px] flex-col items-center justify-center overflow-hidden rounded-[28px] border border-white/15 bg-gradient-to-b from-[#2A115A]/80 via-[#1B0D36]/90 to-[#14092B] px-5 py-10 sm:min-h-[540px] sm:px-8 sm:py-12"
        >
          {/* Corner editorial micro-copy */}
          <p className="absolute top-5 left-5 z-30 hidden max-w-[200px] text-xs leading-relaxed text-white/75 sm:block">
            Graphic Design, UI/UX,
            <br />
            Creative Direction &amp; Full-Stack Web
          </p>

          <p className="absolute top-5 right-5 z-30 hidden max-w-[250px] text-right text-xs leading-relaxed text-white/75 sm:block">
            {topRightNote}
          </p>

          <p className="absolute bottom-5 left-5 z-30 hidden text-xs font-medium text-lilac/80 sm:block">
            {t.founder.heading} —
          </p>

          <p className="absolute right-5 bottom-5 z-30 hidden text-xs text-white/65 sm:block">
            {locale === "id"
              ? "Dari Malang, Untuk Karya Nyata —"
              : "From Malang, Built to Stand Out —"}
          </p>

          {/* Back Giant Bold Headline (Parallax Layer 1) */}
          <div
            ref={backTextRef}
            style={{
              willChange: "transform",
              transition: "transform 180ms ease-out",
            }}
            className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center text-center select-none"
          >
            {bigLines.map((line) => (
              <span
                key={line}
                className="font-display text-[clamp(2.5rem,9vw,6.4rem)] leading-[0.9] font-bold tracking-[-0.04em] text-white/90"
              >
                {line}
              </span>
            ))}
          </div>

          {/* Floating playful starbursts (Parallax Layer 3) */}
          <div
            ref={decorLeftRef}
            style={{
              willChange: "transform",
              transition: "transform 220ms ease-out",
            }}
            className="pointer-events-none absolute bottom-[22%] left-[7%] z-30 hidden sm:block"
          >
            <StarburstIcon color="#A3E635" className="h-14 w-14 sm:h-16 sm:w-16" />
          </div>

          <div
            ref={decorRightRef}
            style={{
              willChange: "transform",
              transition: "transform 220ms ease-out",
            }}
            className="pointer-events-none absolute top-[24%] right-[8%] z-30 hidden sm:block"
          >
            <StarburstIcon color="#FDE047" className="h-12 w-12 sm:h-16 sm:w-16" />
          </div>

          {/* Center Lenticular Founder Portrait (Parallax Layer 2) */}
          <div
            ref={photoRef}
            style={{
              willChange: "transform",
              transition: "transform 140ms ease-out",
            }}
            className="relative z-20 mx-auto w-[220px] sm:w-[270px] md:w-[290px]"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[22px] border-2 border-white/25 bg-plum shadow-[0_26px_60px_-20px_rgba(0,0,0,0.75)]">
              <Image
                src={ASSETS.founder1}
                alt={STUDIO.founderName}
                fill
                sizes="(max-width: 640px) 220px, 290px"
                className="object-cover"
              />
              <Image
                src={ASSETS.founder2}
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 640px) 220px, 290px"
                className="object-cover transition-opacity duration-150"
                style={{ opacity: blend / 100 }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#14092B]/80 to-transparent"
              />
            </div>
          </div>

          {/* Bottom bold tagline + compact controls */}
          <div className="relative z-30 mt-5 text-center">
            <p className="text-xs font-medium text-lilac sm:hidden">
              {t.founder.heading}
            </p>
            <h2 className="heading-glow mt-0.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {STUDIO.founderName}
            </h2>
            <p className="mt-0.5 text-xs font-medium text-white/80 sm:text-sm">
              {STUDIO.founderRole[locale]}
            </p>

            {/* Compact slider to flip lenticular expression on touch devices too */}
            <div className="mx-auto mt-3 max-w-[180px]">
              <label htmlFor="lenticular-slider" className="sr-only">
                {t.founder.sliderLabel}
              </label>
              <input
                id="lenticular-slider"
                type="range"
                min={0}
                max={100}
                value={blend}
                onChange={(e) => setBlend(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/25 accent-lilac"
              />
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
