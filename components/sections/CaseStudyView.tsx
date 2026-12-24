"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { ASSETS, STUDIO } from "@/data/profile";
import type { CaseStudyItem } from "@/data/case-studies";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { AssetImage } from "@/components/ui/AssetImage";
import { LanguageToggle } from "@/components/interactive/LanguageToggle";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export function CaseStudyView({ study }: { study: CaseStudyItem }) {
  const { locale, t, playSound } = usePortfolio();

  return (
    <>
      <section className="bg-hero-gradient relative overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="hero-grain pointer-events-none absolute inset-0 z-0"
        />
        <Container className="relative z-10 pt-7 pb-14 sm:pt-9 sm:pb-20">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full pr-2 text-white hover:opacity-90"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ASSETS.logo}
                alt="Logo findesign.studios"
                width={30}
                height={30}
                className="h-7 w-7 shrink-0"
              />
              <span className="font-display text-lg font-bold tracking-tight">
                {STUDIO.name}
              </span>
            </Link>

            <div className="flex items-center gap-2">
              <LanguageToggle tone="glass" />
              <Link
                href="/"
                className="liquid-glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-medium text-white hover:bg-white/20"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{t.common.backHome}</span>
              </Link>
            </div>
          </div>

          <div className="mt-10 max-w-3xl">
            <p className="text-sm font-medium text-lilac">
              {study.year} · {study.client}
            </p>
            <h1 className="mt-2 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.1] font-bold tracking-tight text-white">
              {study.title[locale]}
            </h1>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-white/85 sm:text-lg">
              {study.summary[locale]}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {study.liveUrl && (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-ink hover:bg-mist"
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

      <section className="bg-dot-grid bg-white py-14 sm:py-20">
        <Container className="space-y-12">
          <AssetImage
            src={study.image}
            alt={study.title[locale]}
            aspectClass="aspect-[16/9]"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[20px] border border-ink/10 bg-white p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-ink">
                {locale === "id" ? "Masalah" : "Problem"}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate">
                {study.problem[locale]}
              </p>
            </div>

            <div className="rounded-[20px] border border-ink/10 bg-mist/60 p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-ink">
                {locale === "id" ? "Peran" : "Role"}
              </h2>
              <p className="mt-3 text-base font-medium text-violet">
                {study.role[locale]}
              </p>
              <p className="mt-2 text-sm text-slate">{study.client}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[20px] border border-ink/10 bg-white p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-ink">
                {locale === "id" ? "Proses" : "Process"}
              </h2>
              <ul className="mt-4 space-y-3 text-base text-slate">
                {study.process[locale].map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mist text-violet">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[20px] border border-ink/10 bg-white p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-ink">
                {locale === "id" ? "Hasil" : "Results"}
              </h2>
              <ul className="mt-4 space-y-3 text-base text-ink">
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

          <div className="rounded-[20px] border border-ink/10 bg-mist/70 p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-ink">
              {locale === "id" ? "Pemakaian oleh klien" : "Client usage"}
            </h2>
            <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-slate">
              {study.usage[locale]}
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
