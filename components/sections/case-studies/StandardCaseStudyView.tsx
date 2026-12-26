"use client";

import React from "react";
import { ArrowUpRight, Check, ImageOff, MessageCircle } from "lucide-react";
import type { CaseStudyItem } from "@/data/case-studies";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { AssetImage } from "@/components/ui/AssetImage";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";
import { CaseStudyBottomSection, CaseStudyTopBar } from "./CaseStudyChrome";

export function StandardCaseStudyView({ study }: { study: CaseStudyItem }) {
  const { locale, playSound } = usePortfolio();

  return (
    <>
      <section className="bg-hero-gradient relative overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="hero-pattern pointer-events-none absolute inset-0 z-0 opacity-60"
        />
        <Container className="relative z-10 pt-7 pb-14 sm:pt-9 sm:pb-20">
          <CaseStudyTopBar />

          <div className="mt-10 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="liquid-glass rounded-full px-3.5 py-1.5 text-xs font-medium text-white">
                {study.category[locale]}
              </span>
              <span className="text-sm font-medium text-lilac">
                {study.year} · {study.client}
              </span>
            </div>

            <h1 className="heading-glow mt-4 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.1] font-bold tracking-tight text-white">
              {study.title[locale]}
            </h1>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-white/90 sm:text-lg">
              {study.summary[locale]}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {study.liveUrl && (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-ink transition-colors hover:bg-mist"
                >
                  <span>
                    {locale === "id" ? "Kunjungi situs" : "Visit live site"}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-violet" aria-hidden="true" />
                </a>
              )}
              <a
                href={buildQuickWhatsAppUrl(study.title[locale], locale)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound("primary")}
                className="liquid-glass inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 text-sm font-medium text-white hover:bg-white/20"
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
        </Container>
      </section>

      <section className="bg-elegant-alt py-14 text-white sm:py-20">
        <Container className="space-y-8">
          {study.image ? (
            <div className="overflow-hidden rounded-[22px] border border-white/15 bg-[#160A2B]">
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
            <div className="flex aspect-[16/9] flex-col items-center justify-center gap-3 rounded-[22px] border border-white/12 bg-[#160A2B]/90 px-6 text-center text-white/80">
              <ImageOff className="h-7 w-7 text-lilac/75" aria-hidden="true" />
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

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[20px] border border-white/12 bg-[#160A2B]/90 p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-white">
                {locale === "id" ? "Masalah" : "Problem"}
              </h2>
              <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-white/85">
                {study.problem[locale]}
              </p>
            </div>

            <div className="rounded-[20px] border border-white/12 bg-[#1B0D36] p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-white">
                {locale === "id" ? "Peran" : "Role"}
              </h2>
              <p className="mt-3 text-base font-semibold text-lilac">
                {study.role[locale]}
              </p>
              <p className="mt-2 text-sm text-white/75">{study.client}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[20px] border border-white/12 bg-[#160A2B]/90 p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-white">
                {locale === "id" ? "Proses" : "Process"}
              </h2>
              <ul className="mt-4 space-y-3 text-base text-white/85">
                {study.process[locale].map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet/35 text-lilac">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[20px] border border-white/12 bg-[#160A2B]/90 p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-white">
                {locale === "id" ? "Hasil" : "Results"}
              </h2>
              <ul className="mt-4 space-y-3 text-base text-white">
                {study.results[locale].map((item, idx) => (
                  <li key={idx} className="flex gap-3 font-medium">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet text-white">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-[20px] border border-white/12 bg-[#1B0D36] p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white">
              {locale === "id" ? "Pemakaian oleh klien" : "Client usage"}
            </h2>
            <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-white/85">
              {study.usage[locale]}
            </p>
          </div>
        </Container>
      </section>

      <CaseStudyBottomSection study={study} />
    </>
  );
}
