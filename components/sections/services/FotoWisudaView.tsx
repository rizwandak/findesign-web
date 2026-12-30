"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  Check,
  HardDrive,
  Info,
  MapPin,
  MessageCircle,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";
import {
  FOTO_ADDONS_AND_TERMS,
  FOTO_BANNER_PROMO,
  FOTO_BOOKING_STEPS,
  FOTO_HERO,
  FOTO_USP_ITEMS,
  type PhotoUspIconKey,
} from "@/data/foto-wisuda";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import {
  buildPackageWhatsAppUrl,
  buildQuickWhatsAppUrl,
} from "@/lib/whatsapp";
import { ServiceBottomSection, ServiceTopBar } from "./ServiceChrome";
import { ServiceStepper } from "./shared/ServiceStepper";
import { ServiceFaq } from "./shared/ServiceFaq";
import { PortfolioGallery } from "./foto-wisuda/PortfolioGallery";
import { PhotoPackageCards } from "./foto-wisuda/PhotoPackageCards";

const USP_ICON_MAP: Record<
  PhotoUspIconKey,
  React.ComponentType<{ className?: string }>
> = {
  drive: HardDrive,
  strobist: Zap,
  map: MapPin,
  pose: Users,
};

export function FotoWisudaView({ service }: { service: ServiceItem }) {
  const { playSound, scrollToSection } = usePortfolio();
  const [leftPhoto, centerPhoto, rightPhoto] = FOTO_HERO.stagePhotos;

  return (
    <>
      {/* Hero Section with 3-Frame Photo Stage (matching poster + FilkomMerchandiseView) */}
      <section className="bg-hero-gradient relative overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="hero-pattern pointer-events-none absolute inset-0 z-0 opacity-60"
        />
        <Container className="relative z-10 pt-7 pb-14 sm:pt-9 sm:pb-20">
          <ServiceTopBar />

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            {/* Left: Copy & CTAs */}
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="liquid-glass rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide text-white">
                  {FOTO_HERO.badge}
                </span>
              </div>

              <h1 className="heading-glow mt-4 font-display text-[clamp(2.2rem,5.2vw,3.65rem)] leading-[1.08] font-bold tracking-tight text-white">
                {FOTO_HERO.title}
              </h1>

              <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-white/90 sm:text-lg">
                {FOTO_HERO.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={buildQuickWhatsAppUrl("Foto Wisuda & Sidang", "id")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound("primary")}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-ink shadow-lg transition-colors hover:bg-mist active:scale-[0.97]"
                >
                  <MessageCircle
                    className="h-4 w-4 text-violet"
                    aria-hidden="true"
                  />
                  <span>Booking via WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    playSound("primary");
                    scrollToSection("paket");
                  }}
                  className="liquid-glass inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full px-6 text-sm font-medium text-white transition-colors hover:bg-white/20 active:scale-[0.97]"
                >
                  <span>Lihat Paket ({FOTO_HERO.startingPrice})</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Chapter Jump Links */}
              <nav
                aria-label="Navigasi bagian layanan Foto Wisuda & Sidang"
                className="mt-8 flex flex-wrap gap-2"
              >
                {FOTO_HERO.chapters.map((chapter) => (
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

            {/* Right: 3-Card 4:5 Photo Stage inspired by the pricelist poster */}
            <div className="flex flex-col items-center">
              <div className="group relative mx-auto flex h-[280px] w-full max-w-[420px] items-end justify-center pb-5 sm:h-[340px] lg:h-[360px]">
                {/* Subtle stage floor glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-6 bottom-2 left-6 h-8 rounded-full bg-lilac/20 blur-xl"
                />

                {/* Left Tilted Frame */}
                <div className="relative z-10 -mr-7 mb-2 w-[36%] -rotate-6 overflow-hidden rounded-[20px] border border-white/25 bg-[#1B0D36] shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none group-hover:-translate-x-2 group-hover:-rotate-[9deg]">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src={leftPhoto.src}
                      alt={leftPhoto.alt}
                      fill
                      priority
                      sizes="(max-width: 768px) 36vw, 170px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                {/* Center Focal Frame */}
                <div className="relative z-20 w-[44%] overflow-hidden rounded-[22px] border-2 border-white/45 bg-[#1B0D36] shadow-[0_24px_55px_-16px_rgba(10,4,24,0.85)] transition-transform duration-300 ease-out motion-reduce:transition-none group-hover:-translate-y-1.5">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src={centerPhoto.src}
                      alt={centerPhoto.alt}
                      fill
                      priority
                      sizes="(max-width: 768px) 44vw, 200px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                {/* Right Tilted Frame */}
                <div className="relative z-10 -ml-7 mb-2 w-[36%] rotate-6 overflow-hidden rounded-[20px] border border-white/25 bg-[#1B0D36] shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none group-hover:translate-x-2 group-hover:rotate-[9deg]">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src={rightPhoto.src}
                      alt={rightPhoto.alt}
                      fill
                      priority
                      sizes="(max-width: 768px) 36vw, 170px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              <span className="liquid-glass mt-2 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-white/95">
                <Sparkles className="h-3.5 w-3.5 text-lilac" aria-hidden="true" />
                <span>{FOTO_HERO.stageTag}</span>
              </span>
            </div>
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
              Mengapa memilih sesi foto di FinDesign Studios?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FOTO_USP_ITEMS.map((item) => {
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

      {/* 02 · Hasil Karya & Moodboard Pemotretan */}
      <PortfolioGallery />

      {/* 03 · Pilihan Paket Pemotretan (4 Cards) */}
      <PhotoPackageCards />

      {/* 04 · Add-Ons, Ketentuan & Promo Cross-Selling Banner */}
      <section
        id="addons-promo"
        className="bg-elegant-alt scroll-mt-6 border-t border-white/10 py-14 text-white sm:py-20"
      >
        <Container className="space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-medium text-lilac">
              04 · Add-ons & Promo Bundling
            </p>
            <h2 className="heading-glow font-display text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl">
              Tambahan Layanan, Ketentuan & Promo Bundling Banner
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch">
            {/* Left Column: Add-Ons & Ketentuan */}
            <div className="flex flex-col justify-between rounded-[24px] border border-white/12 bg-[#160A2B]/90 p-6 sm:p-8">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-lilac">
                  <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Add-Ons & Ketentuan Sesi</span>
                </div>

                <div className="mt-5 space-y-3">
                  {FOTO_ADDONS_AND_TERMS.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-[16px] border border-white/10 bg-[#1B0D36] p-4"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-base font-bold text-white">
                          {item.title}
                        </h3>
                        <span className="font-display text-sm font-bold tabular-nums text-lilac">
                          {item.priceText}
                        </span>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-white/75">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Highlight Card Promo Bundling Banner */}
            <div className="flex flex-col justify-between rounded-[24px] border border-select/65 bg-[#1B0D36] p-6 sm:p-8">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-lilac/40 bg-violet/35 px-3 py-1 text-xs font-semibold text-lilac">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{FOTO_BANNER_PROMO.badge}</span>
                </span>

                <h3 className="heading-glow font-display text-2xl font-bold text-white sm:text-[1.75rem]">
                  {FOTO_BANNER_PROMO.title}
                </h3>

                <p className="text-sm leading-relaxed text-white/85 sm:text-base">
                  {FOTO_BANNER_PROMO.description}
                </p>

                <ul className="space-y-2.5 pt-1 text-sm text-white/90">
                  {FOTO_BANNER_PROMO.highlights.map((point, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet text-white">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                <Link
                  href="/layanan/banner-sidang-wisuda#pricelist"
                  onClick={() => playSound("primary")}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-ink transition-colors hover:bg-mist active:scale-[0.97]"
                >
                  <span>Lihat Layanan Banner Sidang & Wisuda</span>
                  <ArrowRight
                    className="h-4 w-4 text-violet"
                    aria-hidden="true"
                  />
                </Link>

                <a
                  href={buildPackageWhatsAppUrl({
                    layanan: "Promo Bundling Foto + X-Banner Sidang & Wisuda",
                    paket: "Bundling Foto Wisuda + X-Banner",
                    harga: "Diskon Rp20.000 / Bundling +Rp159.000",
                    formIsian: ["Tanggal", "Kampus / lokasi", "Paket foto pilihan"],
                    closingLine:
                      "Aku mau klaim promo bundling foto + banner, boleh info detailnya?",
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound("primary")}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/20 bg-[#160A2B] px-5 text-sm font-semibold text-white transition-colors hover:border-select/80 hover:text-lilac active:scale-[0.97]"
                >
                  <MessageCircle className="h-4 w-4 text-lilac" aria-hidden="true" />
                  <span>Klaim via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 05 · Alur Booking (Shared 4-Step Stepper) */}
      <ServiceStepper
        id="alur-booking"
        eyebrow="05 · Alur Booking"
        heading="Empat langkah simpel dari cek jadwal sampai terima foto"
        intro="Jadwal langsung dikunci setelah DP minimal Rp50.000—tim kami hadir lebih awal di kampus agar sesi fotomu berjalan santai tanpa terburu-buru."
        steps={FOTO_BOOKING_STEPS}
        bgClass="bg-elegant-dark"
      />

      {/* 06 · FAQ (Shared FAQ Accordion) */}
      <ServiceFaq
        id="faq"
        eyebrow="06 · Pertanyaan Umum"
        heading="Hal yang sering ditanyakan sebelum booking foto"
        items={service.faq}
        bgClass="bg-elegant-alt"
      />

      {/* Closing CTA & Other Services */}
      <ServiceBottomSection
        service={service}
        ctaTitle="Siap abadikan momen wisuda atau sidangmu?"
        ctaDesc="Hubungi kami lewat WhatsApp untuk mengecek slot jadwal di kampusmu, konsultasi pilihan paket, atau sekalian klaim promo bundling X-Banner."
        ctaButtonLabel="Cek Jadwal via WhatsApp"
      />
    </>
  );
}
