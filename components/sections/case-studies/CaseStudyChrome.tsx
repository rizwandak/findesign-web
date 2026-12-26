"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, ImageOff, MessageCircle } from "lucide-react";
import { ASSETS, STUDIO } from "@/data/profile";
import { CASE_STUDIES, type CaseStudyItem } from "@/data/case-studies";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { AssetImage } from "@/components/ui/AssetImage";
import { LanguageToggle } from "@/components/interactive/LanguageToggle";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export function CaseStudyTopBar() {
  const { t } = usePortfolio();

  return (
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
  );
}

export function CaseStudyBottomSection({ study }: { study: CaseStudyItem }) {
  const { locale, playSound } = usePortfolio();
  const others = CASE_STUDIES.filter((item) => item.slug !== study.slug);

  return (
    <section className="bg-elegant-dark border-t border-white/10 py-14 text-white sm:py-20">
      <Container className="space-y-14">
        {/* Closing CTA */}
        <div className="rounded-[24px] border border-white/12 bg-[#160A2B]/90 p-7 text-center sm:p-10">
          <h2 className="heading-glow font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {locale === "id"
              ? "Punya ide proyek atau sistem serupa?"
              : "Planning a similar project or system?"}
          </h2>
          <p className="mx-auto mt-3 max-w-[58ch] text-sm leading-relaxed text-white/80 sm:text-base">
            {locale === "id"
              ? "Kalau kamu butuh website, katalog online, atau sistem yang menyesuaikan alur operasional bisnismu, yuk ngobrol santai lewat WhatsApp."
              : "If you need a website, online catalog, or custom operational system tailored to your workflow, let's chat casually on WhatsApp."}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={buildQuickWhatsAppUrl(study.title[locale], locale)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playSound("primary")}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-ink transition-colors hover:bg-mist active:scale-[0.97]"
            >
              <MessageCircle className="h-4 w-4 text-violet" aria-hidden="true" />
              <span>
                {locale === "id"
                  ? "Diskusi proyek serupa"
                  : "Discuss a similar project"}
              </span>
            </a>

            {study.liveUrl && (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/20 bg-[#1B0D36] px-6 text-sm font-medium text-white transition-colors hover:border-select/80 hover:text-lilac"
              >
                <span>
                  {locale === "id" ? "Kunjungi situs" : "Visit live site"}
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Other Works */}
        {others.length > 0 && (
          <div>
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-lilac">
                  {locale === "id" ? "Jelajahi juga" : "Explore next"}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {locale === "id" ? "Karya lainnya" : "More work"}
                </h2>
              </div>
              <Link
                href="/#showcase"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/15 bg-[#160A2B]/85 px-4 text-sm font-medium text-white/90 transition-colors hover:border-select/80 hover:text-white"
              >
                <span>{locale === "id" ? "Semua karya" : "All work"}</span>
                <ArrowRight className="h-4 w-4 text-lilac" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {others.map((other) => (
                <Link
                  key={other.slug}
                  href={`/karya/${other.slug}`}
                  onClick={() => playSound("primary")}
                  className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-white/12 bg-[#160A2B]/85 transition-all duration-200 hover:-translate-y-1 hover:border-select/80"
                >
                  {other.image ? (
                    <div className="overflow-hidden border-b border-white/10">
                      <AssetImage
                        src={other.image}
                        alt={other.title[locale]}
                        aspectClass="aspect-[16/9]"
                        sizes="(max-width: 768px) 100vw, 520px"
                        className="rounded-none bg-[#1B0D36]"
                        imgClassName="transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[16/9] flex-col items-center justify-center gap-2 border-b border-white/10 bg-[#1B0D36] px-4 text-center text-white/65">
                      <ImageOff className="h-6 w-6 text-lilac/65" aria-hidden="true" />
                      <span className="text-xs font-medium">
                        {locale === "id" ? "Foto karya menyusul" : "Project visuals coming soon"}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full border border-lilac/30 bg-violet/25 px-3 py-1 text-xs font-medium text-lilac">
                        {other.category[locale]}
                      </span>
                      <span className="text-xs text-white/65">{other.year}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-white group-hover:text-lilac">
                      {other.title[locale]}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/75">
                      {other.summary[locale]}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-lilac">
                      <span>
                        {locale === "id" ? "Lihat studi kasus" : "Read case study"}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
