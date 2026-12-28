"use client";

import React from "react";
import {
  ArrowDown,
  ChevronDown,
  MessageCircle,
  Palette,
  ShieldCheck,
  Truck,
  Zap,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";
import {
  BANNER_HERO,
  BANNER_USP_ITEMS,
  ORDER_STEPS,
  type UspIconKey,
} from "@/data/banner-wisuda";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";
import { ServiceBottomSection, ServiceTopBar } from "./ServiceChrome";
import { CatalogFlipbook } from "./banner-wisuda/CatalogFlipbook";
import { PricelistTabs } from "./banner-wisuda/PricelistTabs";

const USP_ICON_MAP: Record<UspIconKey, React.ComponentType<{ className?: string }>> = {
  truck: Truck,
  zap: Zap,
  palette: Palette,
  shield: ShieldCheck,
};

export function BannerWisudaView({ service }: { service: ServiceItem }) {
  const { playSound, scrollToSection } = usePortfolio();

  return (
    <>
      {/* Hero Section (matching FilkomMerchandiseView) */}
      <section className="bg-hero-gradient relative overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="hero-pattern pointer-events-none absolute inset-0 z-0 opacity-60"
        />
        <Container className="relative z-10 pt-7 pb-14 sm:pt-9 sm:pb-20">
          <ServiceTopBar />

          <div className="mt-10 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="liquid-glass rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide text-white">
                {BANNER_HERO.badge}
              </span>
            </div>

            <h1 className="heading-glow mt-4 font-display text-[clamp(2.2rem,5.5vw,3.75rem)] leading-[1.08] font-bold tracking-tight text-white">
              {BANNER_HERO.title}
            </h1>

            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-white/90 sm:text-lg">
              {BANNER_HERO.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={buildQuickWhatsAppUrl("Banner Sidang & Wisuda", "id")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound("primary")}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-ink shadow-lg transition-colors hover:bg-mist active:scale-[0.97]"
              >
                <MessageCircle
                  className="h-4 w-4 text-violet"
                  aria-hidden="true"
                />
                <span>Konsultasi via WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  playSound("primary");
                  scrollToSection("pricelist");
                }}
                className="liquid-glass inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full px-6 text-sm font-medium text-white transition-colors hover:bg-white/20 active:scale-[0.97]"
              >
                <span>Lihat Pricelist ({BANNER_HERO.startingPrice})</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Chapter Jump Links */}
            <nav
              aria-label="Navigasi bagian layanan Banner Sidang & Wisuda"
              className="mt-8 flex flex-wrap gap-2"
            >
              {BANNER_HERO.chapters.map((chapter) => (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => {
                    playSound("primary");
                    scrollToSection(chapter.id);
                  }}
                  className="liquid-glass inline-flex min-h-[44px] cursor-pointer items-center rounded-full px-4 text-xs font-medium text-white/95 transition-colors hover:bg-white/20 sm:text-sm"
                >
                  {chapter.label}
                </button>
              ))}
            </nav>
          </div>
        </Container>
      </section>

      {/* 01 · Keunggulan Utama (4 USP Cards) */}
      <section
        id="keunggulan"
        className="bg-elegant-dark scroll-mt-6 py-14 text-white sm:py-20"
      >
        <Container className="space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-medium text-lilac">
              01 · Keunggulan Utama
            </p>
            <h2 className="heading-glow font-display text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl">
              Cukup kirim foto dari rumah, banner siap pajang di kampus
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BANNER_USP_ITEMS.map((item) => {
              const Icon = USP_ICON_MAP[item.icon];
              return (
                <article
                  key={item.id}
                  className="flex h-full flex-col rounded-[20px] border border-white/12 bg-[#160A2B]/90 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-select/70 sm:p-6"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-lilac/30 bg-[#1B0D36] text-lilac">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 02 · Katalog Desain & Pricelist Interaktif (Heyzine Flipbook) */}
      <CatalogFlipbook />

      {/* 03 · Interactive Pricelist Tabs (4 Tabs) */}
      <PricelistTabs />

      {/* 04 · Alur Pemesanan (4-Step Responsive Stepper) */}
      <section
        id="cara-pesan"
        className="bg-elegant-alt scroll-mt-6 border-t border-white/10 py-14 text-white sm:py-20"
      >
        <Container className="space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-medium text-lilac">
              04 · Alur Pemesanan
            </p>
            <h2 className="heading-glow font-display text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl">
              Empat langkah mudah dari konsultasi sampai banner diantar
            </h2>
            <p className="max-w-[65ch] text-base leading-relaxed text-white/85">
              Semua tahap berjalan transparan lewat WhatsApp—termasuk preview
              dan revisi desain sebelum kami naik cetak.
            </p>
          </div>

          <div className="relative">
            {/* Desktop Horizontal Connector Line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-9 right-12 left-12 hidden h-px bg-gradient-to-r from-lilac/35 via-select/50 to-lilac/35 lg:block"
            />

            <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ORDER_STEPS.map((step) => (
                <li
                  key={step.number}
                  className="relative flex flex-col rounded-[20px] border border-white/12 bg-[#160A2B]/90 p-5 transition-colors hover:border-select/70 sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-select/60 bg-[#1B0D36] font-display text-sm font-bold text-select">
                      {step.number}
                    </span>
                    <span className="text-xs font-medium text-lilac">
                      Langkah {Number(step.number)}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* 05 · FAQ */}
      {service.faq.length > 0 && (
        <section
          id="faq"
          className="bg-elegant-dark scroll-mt-6 border-t border-white/10 py-14 text-white sm:py-20"
        >
          <Container className="space-y-8">
            <div className="max-w-3xl space-y-3">
              <p className="text-sm font-medium text-lilac">
                05 · Pertanyaan Umum
              </p>
              <h2 className="heading-glow font-display text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl">
                Hal yang sering ditanyakan sebelum pesan
              </h2>
            </div>

            <div className="max-w-3xl space-y-3">
              {service.faq.map((faq, idx) => (
                <details
                  key={idx}
                  className="group rounded-[18px] border border-white/12 bg-[#160A2B]/90 px-5 py-4 transition-colors open:border-select/70"
                >
                  <summary className="flex min-h-[36px] cursor-pointer list-none items-center justify-between gap-3 font-medium text-white">
                    <span>{faq.question.id}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-lilac transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                    {faq.answer.id}
                  </p>
                </details>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Closing CTA & Other Services */}
      <ServiceBottomSection
        service={service}
        ctaTitle="Siap bikin banner sidang atau wisudamu makin berkesan?"
        ctaDesc="Konsultasikan konsep, pilih template dari katalog, atau pesan paket terima beres dengan pengantaran gratis se-Malang Kota."
        ctaButtonLabel="Pesan Banner via WhatsApp"
      />
    </>
  );
}
