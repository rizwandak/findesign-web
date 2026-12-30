"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
  FOTO_GALLERY_ITEMS,
  FOTO_HERO,
  FOTO_USP_ITEMS,
  type PhotoGalleryItem,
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
import { cn } from "@/lib/utils";

const USP_ICON_MAP: Record<
  PhotoUspIconKey,
  React.ComponentType<{ className?: string }>
> = {
  drive: HardDrive,
  strobist: Zap,
  map: MapPin,
  pose: Users,
};

export function FotoWisudaView({
  service,
  galleryItems = FOTO_GALLERY_ITEMS,
}: {
  service: ServiceItem;
  galleryItems?: PhotoGalleryItem[];
}) {
  const { playSound, scrollToSection } = usePortfolio();
  const prefersReducedMotion = useReducedMotion();

  const slides = galleryItems.length > 0 ? galleryItems : FOTO_GALLERY_ITEMS;
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setBgIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, slides.length]);

  const safeBgIndex = bgIndex % slides.length;
  const activeSlide = slides[safeBgIndex];

  // Pick 3 photos dynamically for the hero focal stage
  const leftPhoto = slides[1] ?? slides[0];
  const centerPhoto = slides[2] ?? slides[0];
  const rightPhoto = slides[0];

  return (
    <>
      {/* Hero Section with Full-Bleed Auto-Cycling Photo Slideshow Background */}
      <section className="relative overflow-hidden bg-[#14092B] text-white">
        {/* Background Slideshow Layer (z-0, behind all text & controls) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <AnimatePresence mode="sync">
            <motion.div
              key={activeSlide.src}
              initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.06 }}
              animate={{ opacity: 0.42, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.15, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src={activeSlide.src}
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>

          {/* Rich midnight-purple gradient scrim for crisp foreground readability */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(80% 70% at 80% 25%, rgba(109, 40, 217, 0.32) 0%, transparent 60%), linear-gradient(180deg, rgba(20, 9, 43, 0.84) 0%, rgba(28, 13, 61, 0.72) 48%, rgba(20, 9, 43, 0.96) 100%)",
            }}
          />
          <div className="hero-pattern absolute inset-0 opacity-35" />
        </div>

        {/* Foreground Content (z-10) */}
        <Container className="relative z-10 pt-5 pb-10 sm:pt-7 sm:pb-12">
          <ServiceTopBar />

          <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.18fr_0.82fr] lg:gap-10">
            {/* Left: Compact Copy & CTAs */}
            <div>
              <span className="liquid-glass inline-block rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-wide text-white sm:text-xs">
                {FOTO_HERO.badge}
              </span>

              <h1 className="heading-glow mt-3 font-display text-[clamp(1.85rem,4vw,2.9rem)] leading-[1.1] font-bold tracking-tight text-white">
                {FOTO_HERO.title}
              </h1>

              <p className="mt-3.5 max-w-[60ch] text-sm leading-relaxed text-white/90 sm:text-base">
                {FOTO_HERO.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <a
                  href={buildQuickWhatsAppUrl("Foto Wisuda & Sidang", "id")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound("primary")}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-ink shadow-lg transition-colors hover:bg-mist active:scale-[0.97]"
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
                  className="liquid-glass inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 text-sm font-medium text-white transition-colors hover:bg-white/20 active:scale-[0.97]"
                >
                  <span>Lihat Paket ({FOTO_HERO.startingPrice})</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Compact Chapter Jump Links */}
              <nav
                aria-label="Navigasi bagian layanan Foto Wisuda & Sidang"
                className="mt-5 flex flex-wrap gap-1.5"
              >
                {FOTO_HERO.chapters.map((chapter) => (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => {
                      playSound("primary");
                      scrollToSection(chapter.id);
                    }}
                    className="liquid-glass inline-flex min-h-[36px] cursor-pointer items-center rounded-full px-3.5 text-xs font-medium text-white/95 transition-colors hover:bg-white/20"
                  >
                    {chapter.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Right: Compact 3-Card 4:5 Photo Stage */}
            <div className="flex flex-col items-center">
              <div className="group relative mx-auto flex h-[220px] w-full max-w-[330px] items-end justify-center pb-3 sm:h-[255px] sm:max-w-[360px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-6 bottom-1 left-6 h-7 rounded-full bg-lilac/25 blur-xl"
                />

                {/* Left Tilted Frame */}
                <div className="relative z-10 -mr-6 mb-1.5 w-[35%] -rotate-6 overflow-hidden rounded-[16px] border border-white/25 bg-[#1B0D36] shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none group-hover:-translate-x-1.5 group-hover:-rotate-[9deg]">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src={leftPhoto.src}
                      alt={leftPhoto.alt}
                      fill
                      priority
                      sizes="(max-width: 768px) 35vw, 130px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                {/* Center Focal Frame */}
                <div className="relative z-20 w-[43%] overflow-hidden rounded-[18px] border-2 border-white/50 bg-[#1B0D36] shadow-[0_20px_45px_-14px_rgba(10,4,24,0.85)] transition-transform duration-300 ease-out motion-reduce:transition-none group-hover:-translate-y-1">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src={centerPhoto.src}
                      alt={centerPhoto.alt}
                      fill
                      priority
                      sizes="(max-width: 768px) 43vw, 160px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                {/* Right Tilted Frame */}
                <div className="relative z-10 -ml-6 mb-1.5 w-[35%] rotate-6 overflow-hidden rounded-[16px] border border-white/25 bg-[#1B0D36] shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none group-hover:translate-x-1.5 group-hover:rotate-[9deg]">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src={rightPhoto.src}
                      alt={rightPhoto.alt}
                      fill
                      priority
                      sizes="(max-width: 768px) 35vw, 130px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5">
                <span className="liquid-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-medium text-white/95">
                  <Sparkles
                    className="h-3 w-3 text-lilac"
                    aria-hidden="true"
                  />
                  <span>{FOTO_HERO.stageTag}</span>
                </span>

                {/* Interactive Background Slideshow Indicators */}
                {slides.length > 1 && (
                  <div
                    role="group"
                    aria-label="Indikator slideshow latar belakang"
                    className="liquid-glass inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5"
                  >
                    {slides.map((s, idx) => (
                      <button
                        key={`bg-dot-${s.id}`}
                        type="button"
                        aria-label={`Tampilkan latar foto ${idx + 1}`}
                        onClick={() => setBgIndex(idx)}
                        className={cn(
                          "h-1.5 cursor-pointer rounded-full transition-all",
                          idx === safeBgIndex
                            ? "w-4 bg-white"
                            : "w-1.5 bg-white/40 hover:bg-white/75"
                        )}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 01 · Keunggulan Utama (Compact 4 USP Cards) */}
      <section
        id="keunggulan"
        className="bg-elegant-dark scroll-mt-6 py-10 text-white sm:py-12"
      >
        <Container className="space-y-5">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-xs font-medium text-lilac sm:text-sm">
              01 · Keunggulan Utama
            </p>
            <h2 className="heading-glow font-display text-xl leading-tight font-bold tracking-tight text-white sm:text-2xl">
              Mengapa memilih sesi foto di FinDesign Studios?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {FOTO_USP_ITEMS.map((item) => {
              const Icon = USP_ICON_MAP[item.icon];
              return (
                <article
                  key={item.id}
                  className="flex h-full flex-col rounded-[18px] border border-white/12 bg-[#160A2B]/90 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-select/70 sm:p-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] border border-lilac/30 bg-[#1B0D36] text-lilac">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-base leading-snug font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-white/80 sm:text-[13px]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 02 · Hasil Karya & Moodboard Pemotretan (Interactive Coverflow Carousel) */}
      <PortfolioGallery items={slides} />

      {/* 03 · Pilihan Paket Pemotretan (Compact 4 Cards) */}
      <PhotoPackageCards />

      {/* 04 · Add-Ons, Ketentuan & Promo Cross-Selling Banner */}
      <section
        id="addons-promo"
        className="bg-elegant-alt scroll-mt-6 border-t border-white/10 py-10 text-white sm:py-12"
      >
        <Container className="space-y-6">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-xs font-medium text-lilac sm:text-sm">
              04 · Add-ons & Promo Bundling
            </p>
            <h2 className="heading-glow font-display text-xl leading-tight font-bold tracking-tight text-white sm:text-2xl">
              Tambahan Layanan, Ketentuan & Promo Bundling Banner
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:items-stretch">
            {/* Left Column: Add-Ons & Ketentuan */}
            <div className="flex flex-col justify-between rounded-[20px] border border-white/12 bg-[#160A2B]/90 p-5 sm:p-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-lilac sm:text-sm">
                  <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Add-Ons & Ketentuan Sesi</span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {FOTO_ADDONS_AND_TERMS.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-[14px] border border-white/10 bg-[#1B0D36] px-4 py-3"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-sm font-bold text-white sm:text-[15px]">
                          {item.title}
                        </h3>
                        <span className="font-display text-xs font-bold tabular-nums text-lilac sm:text-sm">
                          {item.priceText}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-white/75">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Highlight Card Promo Bundling Banner */}
            <div className="flex flex-col justify-between rounded-[20px] border border-select/65 bg-[#1B0D36] p-5 sm:p-6">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-lilac/40 bg-violet/35 px-3 py-1 text-[11px] font-semibold text-lilac">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>{FOTO_BANNER_PROMO.badge}</span>
                </span>

                <h3 className="heading-glow font-display text-xl font-bold text-white sm:text-2xl">
                  {FOTO_BANNER_PROMO.title}
                </h3>

                <p className="text-xs leading-relaxed text-white/85 sm:text-sm">
                  {FOTO_BANNER_PROMO.description}
                </p>

                <ul className="space-y-2 pt-1 text-xs text-white/90 sm:text-sm">
                  {FOTO_BANNER_PROMO.highlights.map((point, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-violet text-white">
                        <Check className="h-2.5 w-2.5" aria-hidden="true" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5 border-t border-white/10 pt-4">
                <Link
                  href="/layanan/banner-sidang-wisuda#pricelist"
                  onClick={() => playSound("primary")}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-white px-5 text-xs font-semibold text-ink transition-colors hover:bg-mist active:scale-[0.97] sm:text-sm"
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
                    formIsian: [
                      "Tanggal",
                      "Kampus / lokasi",
                      "Paket foto pilihan",
                    ],
                    closingLine:
                      "Aku mau klaim promo bundling foto + banner, boleh info detailnya?",
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound("primary")}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/20 bg-[#160A2B] px-4 text-xs font-semibold text-white transition-colors hover:border-select/80 hover:text-lilac active:scale-[0.97] sm:text-sm"
                >
                  <MessageCircle
                    className="h-4 w-4 text-lilac"
                    aria-hidden="true"
                  />
                  <span>Klaim via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 05 · Alur Booking (Compact Shared 4-Step Stepper) */}
      <ServiceStepper
        id="alur-booking"
        eyebrow="05 · Alur Booking"
        heading="Empat langkah simpel dari cek jadwal sampai terima foto"
        intro="Jadwal langsung dikunci setelah DP minimal Rp50.000—tim kami hadir lebih awal di kampus agar sesi fotomu berjalan santai."
        steps={FOTO_BOOKING_STEPS}
        bgClass="bg-elegant-dark"
        compact
      />

      {/* 06 · FAQ (Compact Shared FAQ Accordion) */}
      <ServiceFaq
        id="faq"
        eyebrow="06 · Pertanyaan Umum"
        heading="Hal yang sering ditanyakan sebelum booking foto"
        items={service.faq}
        bgClass="bg-elegant-alt"
        compact
      />

      {/* Closing CTA & Other Services */}
      <ServiceBottomSection
        service={service}
        ctaTitle="Siap abadikan momen wisuda atau sidangmu?"
        ctaDesc="Hubungi kami lewat WhatsApp untuk mengecek slot jadwal di kampusmu, konsultasi pilihan paket, atau sekalian klaim promo bundling X-Banner."
        ctaButtonLabel="Cek Jadwal via WhatsApp"
        compact
      />
    </>
  );
}
