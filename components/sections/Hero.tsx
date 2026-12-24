"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  GraduationCap,
  Layers,
  Terminal,
} from "lucide-react";
import { ASSETS, PROFILE } from "@/data/profile";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { InteractivePortrait } from "@/components/interactive/InteractivePortrait";
import { Button } from "@/components/ui/Button";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export function Hero() {
  const { locale, t, scrollToSection } = usePortfolio();
  const [cvNotice, setCvNotice] = useState(false);

  const handleDownloadCv = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    try {
      const res = await fetch(ASSETS.cvPath, { method: "HEAD" });
      if (res.ok) {
        const a = document.createElement("a");
        a.href = ASSETS.cvPath;
        a.download = "CV-Rizwanda-Keysha.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();
        return;
      }
    } catch {
      // Fallback below
    }
    setCvNotice(true);
    setTimeout(() => setCvNotice(false), 5000);
  };

  return (
    <section
      id="hero"
      data-xray="HeroSection"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#09090B] bg-studio-grid"
    >
      {/* Subtle controlled radial ambient depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#3B82F6]/[0.06] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-1/4 h-[420px] w-[420px] rounded-full bg-[#10B981]/[0.05] blur-[120px]"
      />

      <div
        data-xray="HeroContainer"
        className="relative mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8 lg:pt-20 lg:pb-28"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Editorial introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 rounded-md border border-white/[0.08] bg-[#101014]/90 px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-[#A1A1AA]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
              <span>{t.hero.eyebrow}</span>
            </div>

            {/* Name */}
            <h1 className="mt-6 text-4xl font-semibold tracking-[-0.035em] leading-[1.05] text-[#FAFAFA] sm:text-5xl lg:text-[64px]">
              {PROFILE.name}
            </h1>

            {/* Supporting headline */}
            <p className="mt-4 text-xl font-medium tracking-[-0.02em] text-[#D4D4D8] sm:text-2xl lg:text-[28px] lg:leading-[1.25]">
              {t.hero.headline}
            </p>

            {/* Description */}
            <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
              {t.hero.description}
            </p>

            {/* Supporting credentials */}
            <div className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {[
                { icon: Layers, text: PROFILE.credentials[0][locale] },
                { icon: GraduationCap, text: PROFILE.credentials[1][locale] },
                { icon: Terminal, text: PROFILE.credentials[2][locale] },
              ].map((cred, idx) => {
                const Icon = cred.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-white/[0.08] bg-[#101014]/80 px-3.5 py-3"
                  >
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
                    <span className="text-xs leading-snug text-[#D4D4D8]">
                      {cred.text}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                type="button"
                variant="primary"
                size="lg"
                onClick={() => scrollToSection("projects")}
              >
                <span>{t.hero.exploreWork}</span>
                <ArrowDownRight className="h-4 w-4" />
              </Button>

              <a
                href={buildQuickWhatsAppUrl(undefined, locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-[#15151A] px-6 text-sm font-medium text-[#FAFAFA] transition-all duration-200 hover:border-white/[0.24] hover:bg-[#1C1C22]"
              >
                <span>{t.hero.collaborate}</span>
                <ArrowUpRight className="h-4 w-4 text-[#10B981]" />
              </a>

              <a
                href={ASSETS.cvPath}
                onClick={handleDownloadCv}
                className="inline-flex h-12 items-center gap-2 px-3 font-mono text-xs text-[#A1A1AA] underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#FAFAFA] hover:decoration-white/50"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{t.hero.downloadCv}</span>
              </a>
            </div>

            {cvNotice && (
              <p
                role="status"
                className="mt-3 inline-block rounded-lg border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3 py-2 font-mono text-xs text-[#93C5FD]"
              >
                {t.hero.cvUnavailable}
              </p>
            )}
          </motion.div>

          {/* Right column: Interactive 3D Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <InteractivePortrait />
          </motion.div>
        </div>

        {/* Subtle bottom studio coordinates bar */}
        <div className="mt-14 hidden items-center justify-between border-t border-white/[0.06] pt-5 font-mono text-[11px] text-[#71717A] sm:flex">
          <span>{PROFILE.coreMessage[locale]}</span>
          <button
            type="button"
            onClick={() => scrollToSection("about")}
            className="inline-flex items-center gap-2 text-[#A1A1AA] transition-colors hover:text-[#FAFAFA] cursor-pointer"
          >
            <span>{t.hero.scrollHint}</span>
            <ArrowDownRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
