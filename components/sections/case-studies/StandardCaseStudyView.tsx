"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ImageOff,
  MessageCircle,
} from "lucide-react";
import type { CaseStudyItem } from "@/data/case-studies";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { AssetImage } from "@/components/ui/AssetImage";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";
import { CaseStudyBottomSection, CaseStudyTopBar } from "./CaseStudyChrome";

export function StandardCaseStudyView({ study }: { study: CaseStudyItem }) {
  const { locale, playSound, scrollToSection } = usePortfolio();
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Main Hero — Full-Screen 100svh Centered Copy */}
      <section className="bg-hero-gradient relative flex min-h-[100svh] flex-col justify-between overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="hero-pattern pointer-events-none absolute inset-0 z-0 opacity-45"
        />
        <Container className="relative z-10 flex flex-1 flex-col justify-between pt-6 pb-10 sm:pt-8 sm:pb-12">
          <CaseStudyTopBar />

          <div className="my-auto flex flex-col items-center py-12 text-center">
            <p className="text-xs font-medium text-lilac sm:text-sm">
              {study.year} · {study.client}
            </p>

            <h1 className="heading-glow mt-3 max-w-3xl font-display text-[clamp(2.1rem,5vw,3.5rem)] leading-[1.08] font-bold tracking-tight text-white">
              {study.title[locale]}
            </h1>
            <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-white/90 sm:text-base">
              {study.summary[locale]}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {study.liveUrl && (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-zinc-950 shadow-lg transition-colors hover:bg-zinc-200 active:scale-[0.97]"
                >
                  <span>
                    {locale === "id" ? "Kunjungi situs" : "Visit live site"}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={buildQuickWhatsAppUrl(study.title[locale], locale)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound("primary")}
                className={
                  study.liveUrl
                    ? "inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/30 bg-black/35 px-5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-black/55 active:scale-[0.97]"
                    : "inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-zinc-950 shadow-lg transition-colors hover:bg-zinc-200 active:scale-[0.97]"
                }
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>
                  {locale === "id"
                    ? "Diskusi proyek serupa"
                    : "Discuss a similar project"}
                </span>
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              aria-label={
                locale === "id"
                  ? "Gulir ke ringkasan studi kasus"
                  : "Scroll to case study details"
              }
              onClick={() => {
                playSound("primary");
                scrollToSection("ringkasan-karya");
              }}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-black/30 text-white/90 backdrop-blur-sm transition-colors hover:border-white/70 hover:text-white"
            >
              <motion.span
                animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </motion.span>
            </button>
          </div>
        </Container>
      </section>

      {/* Case Study Content — Scroll Revealed */}
      <section
        id="ringkasan-karya"
        className="bg-elegant-alt scroll-mt-6 border-t border-white/10 py-12 text-white sm:py-16"
      >
        <Container className="space-y-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {study.image ? (
              <div className="overflow-hidden rounded-[20px] border border-white/15 bg-[#160A2B]">
                <AssetImage
                  src={study.image}
                  alt={study.title[locale]}
                  aspectClass="aspect-[16/9]"
                  sizes="(max-width: 1080px) 100vw, 1080px"
                  priority
                  className="rounded-none bg-[#1B0D36]"
                />
              </div>
            ) : (
              <div className="flex aspect-[16/9] flex-col items-center justify-center gap-3 rounded-[20px] border border-white/12 bg-[#160A2B]/90 px-6 text-center text-white/80">
                <ImageOff
                  className="h-7 w-7 text-lilac/75"
                  aria-hidden="true"
                />
                <p className="font-display text-lg font-bold text-white">
                  {study.title[locale]}
                </p>
                <p className="max-w-[44ch] text-sm text-white/70">
                  {locale === "id"
                    ? "Dokumentasi visual untuk karya ini sedang disiapkan."
                    : "Visual documentation for this project is being prepared."}
                </p>
              </div>
            )}
          </motion.div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[18px] border border-white/12 bg-[#160A2B]/90 p-5 sm:p-6"
            >
              <h2 className="font-display text-lg font-bold text-white sm:text-xl">
                {locale === "id" ? "Masalah" : "Problem"}
              </h2>
              <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-white/85 sm:text-[15px]">
                {study.problem[locale]}
              </p>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: prefersReducedMotion ? 0 : 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-[18px] border border-white/12 bg-[#1B0D36] p-5 sm:p-6"
            >
              <h2 className="font-display text-lg font-bold text-white sm:text-xl">
                {locale === "id" ? "Peran" : "Role"}
              </h2>
              <p className="mt-2.5 text-sm font-semibold text-lilac sm:text-base">
                {study.role[locale]}
              </p>
              <p className="mt-1.5 text-xs text-white/75 sm:text-sm">
                {study.client}
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[18px] border border-white/12 bg-[#160A2B]/90 p-5 sm:p-6"
            >
              <h2 className="font-display text-lg font-bold text-white sm:text-xl">
                {locale === "id" ? "Proses" : "Process"}
              </h2>
              <ul className="mt-3.5 space-y-2.5 text-sm text-white/85 sm:text-[15px]">
                {study.process[locale].map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet/35 text-lilac">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: prefersReducedMotion ? 0 : 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-[18px] border border-white/12 bg-[#160A2B]/90 p-5 sm:p-6"
            >
              <h2 className="font-display text-lg font-bold text-white sm:text-xl">
                {locale === "id" ? "Hasil" : "Results"}
              </h2>
              <ul className="mt-3.5 space-y-2.5 text-sm text-white sm:text-[15px]">
                {study.results[locale].map((item, idx) => (
                  <li key={idx} className="flex gap-3 font-medium">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet text-white">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[18px] border border-white/12 bg-[#1B0D36] p-5 sm:p-6"
          >
            <h2 className="font-display text-lg font-bold text-white sm:text-xl">
              {locale === "id" ? "Pemakaian oleh klien" : "Client usage"}
            </h2>
            <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-white/85 sm:text-[15px]">
              {study.usage[locale]}
            </p>
          </motion.div>
        </Container>
      </section>

      <CaseStudyBottomSection study={study} />
    </>
  );
}
