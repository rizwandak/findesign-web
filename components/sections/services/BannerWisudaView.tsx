"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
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
import { ServiceStepper } from "./shared/ServiceStepper";
import { ServiceFaq } from "./shared/ServiceFaq";
import { CatalogFlipbook } from "./banner-wisuda/CatalogFlipbook";
import { PricelistTabs } from "./banner-wisuda/PricelistTabs";

const USP_ICON_MAP: Record<
  UspIconKey,
  React.ComponentType<{ className?: string }>
> = {
  truck: Truck,
  zap: Zap,
  palette: Palette,
  shield: ShieldCheck,
};

export function BannerWisudaView({ service }: { service: ServiceItem }) {
  const { playSound, scrollToSection } = usePortfolio();
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Hero Section — Full-Screen 100svh Centered Copy */}
      <section className="bg-hero-gradient relative flex min-h-[100svh] flex-col justify-between overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="hero-pattern pointer-events-none absolute inset-0 z-0 opacity-45"
        />
        <Container className="relative z-10 flex flex-1 flex-col justify-between pt-6 pb-10 sm:pt-8 sm:pb-12">
          <ServiceTopBar tone="dark" />

          <div className="my-auto flex flex-col items-center py-12 text-center">
            <h1 className="heading-glow max-w-2xl font-display text-[clamp(2.1rem,5vw,3.5rem)] leading-[1.08] font-bold tracking-tight text-white">
              {BANNER_HERO.title}
            </h1>

            <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-white/90 sm:text-base">
              {BANNER_HERO.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={buildQuickWhatsAppUrl("Banner Sidang & Wisuda", "id")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound("primary")}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-zinc-950 shadow-lg transition-colors hover:bg-zinc-200 active:scale-[0.97]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Konsultasi via WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  playSound("primary");
                  scrollToSection("pricelist");
                }}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-white/30 bg-black/35 px-5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-black/55 active:scale-[0.97]"
              >
                <span>Lihat Pricelist ({BANNER_HERO.startingPrice})</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              aria-label="Gulir ke keunggulan layanan"
              onClick={() => {
                playSound("primary");
                scrollToSection("keunggulan");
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

      {/* Keunggulan Utama — Scroll Revealed */}
      <section
        id="keunggulan"
        className="bg-elegant-dark scroll-mt-6 border-t border-white/10 py-12 text-white sm:py-16"
      >
        <Container className="space-y-6">
          <motion.h2
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="heading-glow font-display text-xl leading-tight font-bold tracking-tight text-white sm:text-2xl"
          >
            Cukup kirim foto dari rumah, banner siap pajang di kampus
          </motion.h2>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {BANNER_USP_ITEMS.map((item, idx) => {
              const Icon = USP_ICON_MAP[item.icon];
              return (
                <motion.article
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: prefersReducedMotion ? 0 : idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex h-full flex-col rounded-[18px] border border-white/12 bg-[#160A2B]/90 p-4 transition-colors duration-200 hover:border-select/70 sm:p-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-lilac/30 bg-[#1B0D36] text-lilac">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-[15px] leading-snug font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-white/80 sm:text-[13px]">
                    {item.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Katalog Desain & Pricelist Interaktif (Heyzine Flipbook) */}
      <CatalogFlipbook />

      {/* Interactive Pricelist Tabs (4 Tabs) */}
      <PricelistTabs />

      {/* Alur Pemesanan */}
      <ServiceStepper
        id="cara-pesan"
        heading="Empat langkah mudah dari konsultasi sampai banner diantar"
        intro="Semua tahap berjalan transparan lewat WhatsApp—termasuk preview dan revisi desain sebelum kami naik cetak."
        steps={ORDER_STEPS}
        bgClass="bg-elegant-alt"
        compact
      />

      {/* FAQ */}
      <ServiceFaq
        id="faq"
        heading="Pertanyaan Umum"
        items={service.faq}
        bgClass="bg-elegant-dark"
        compact
      />

      {/* Closing CTA & Other Services */}
      <ServiceBottomSection
        service={service}
        ctaTitle="Siap bikin banner sidang atau wisudamu makin berkesan?"
        ctaDesc="Konsultasikan konsep, pilih template dari katalog, atau pesan paket terima beres dengan pengantaran gratis se-Malang Kota."
        ctaButtonLabel="Pesan Banner via WhatsApp"
        compact
      />
    </>
  );
}
