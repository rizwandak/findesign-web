"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FileText } from "lucide-react";
import { ASSETS, STUDIO } from "@/data/profile";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function FounderSection() {
  const { locale, t, playSound } = usePortfolio();
  const [blend, setBlend] = useState(0); // 0 = founder-1, 100 = founder-2
  const frameRef = useRef<HTMLDivElement>(null);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothX = useSpring(tiltX, { stiffness: 200, damping: 22 });
  const smoothY = useSpring(tiltY, { stiffness: 200, damping: 22 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);

  const handleMove = (clientX: number, clientY: number) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const nx = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    tiltX.set(nx - 0.5);
    tiltY.set(ny - 0.5);
    setBlend(Math.round(nx * 100));
  };

  const handleLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <section
      id="founder"
      className="bg-elegant-alt relative border-b border-white/10 py-16 text-white sm:py-24"
    >
      <Container>
        <ScrollReveal>
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[360px_1fr] md:gap-14">
            {/* Lenticular Founder Photo */}
            <div>
              <div
                ref={frameRef}
                onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
                onMouseLeave={handleLeave}
                onTouchMove={(e) => {
                  const touch = e.touches[0];
                  if (touch) handleMove(touch.clientX, touch.clientY);
                }}
                className="mx-auto max-w-[360px] [perspective:1000px]"
              >
                <motion.div
                  style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                  className="relative aspect-[4/5] w-full overflow-hidden rounded-[22px] border border-white/20 bg-plum shadow-[0_28px_60px_-24px_rgba(109,40,217,0.55)]"
                >
                  <Image
                    src={ASSETS.founder1}
                    alt={STUDIO.founderName}
                    fill
                    sizes="(max-width: 768px) 92vw, 360px"
                    className="object-cover"
                  />
                  <Image
                    src={ASSETS.founder2}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(max-width: 768px) 92vw, 360px"
                    className="object-cover transition-opacity duration-75"
                    style={{ opacity: blend / 100 }}
                  />
                </motion.div>
              </div>

              <div className="mx-auto mt-4 max-w-[320px]">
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
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-lilac"
                />
                <p className="mt-1.5 text-center text-xs text-white/65">
                  {t.founder.dragHint}
                </p>
              </div>
            </div>

            {/* Founder Copy */}
            <div>
              <p className="text-sm font-medium text-lilac">
                {t.founder.eyebrow}
              </p>
              <h2 className="heading-glow mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {t.founder.heading}
              </h2>

              <h3 className="mt-6 font-display text-2xl font-bold text-white">
                {STUDIO.founderName}
              </h3>
              <p className="mt-1 text-base font-medium text-lilac">
                {STUDIO.founderRole[locale]}
              </p>
              <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-white/75">
                {STUDIO.founderBio[locale]}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={ASSETS.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound("primary")}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-violet px-6 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(167,139,250,0.5)] transition-all duration-150 hover:bg-lilac hover:text-ink active:scale-[0.97]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{t.founder.viewCv}</span>
                </a>
                <Link
                  href="/founder"
                  onClick={() => playSound("primary")}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 text-sm font-medium text-white transition-colors hover:border-lilac hover:bg-white/10"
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
        </ScrollReveal>
      </Container>
    </section>
  );
}
