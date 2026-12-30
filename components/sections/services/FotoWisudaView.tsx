"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  HardDrive,
  MapPin,
  MessageCircle,
  Users,
  Zap,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";
import {
  FOTO_ADDONS_AND_TERMS,
  FOTO_GALLERY_ITEMS,
  FOTO_HERO,
  FOTO_USP_ITEMS,
  type PhotoGalleryItem,
  type PhotoUspIconKey,
} from "@/data/foto-wisuda";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";
import { ServiceBottomSection, ServiceTopBar } from "./ServiceChrome";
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
  // Build a 3-photo triptych window from the current index (handles 1, 2, or 3+ photos cleanly)
  const visibleBgSlides =
    slides.length >= 3
      ? [
          slides[safeBgIndex],
          slides[(safeBgIndex + 1) % slides.length],
          slides[(safeBgIndex + 2) % slides.length],
        ]
      : slides;

  // Pick 3 photos dynamically for the hero focal stage
  const leftPhoto = slides[1] ?? slides[0];
  const centerPhoto = slides[2] ?? slides[0];
  const rightPhoto = slides[0];

  return (
    <>
      {/* Main Hero — Taller Neutral Black Base + Uncropped Multi-Photo Slideshow Background */}
      <section className="relative flex min-h-[540px] flex-col justify-between overflow-hidden bg-[#09090B] text-white sm:min-h-[640px] lg:min-h-[700px]">
        {/* Background Slideshow Layer (z-0): 1 photo on mobile, 2 on tablet, 3 on desktop — 100% uncropped */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#09090B]"
        >
          <AnimatePresence mode="sync">
            <motion.div
              key={`triptych-${safeBgIndex}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.88 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.0, ease: "easeInOut" }}
              className="absolute inset-0 flex h-full w-full items-center justify-center gap-2 px-2 sm:gap-3 sm:px-3"
            >
              {visibleBgSlides.map((photo, idx) => (
                <div
                  key={`${photo.id}-${idx}`}
                  className={cn(
                    "relative h-full shrink-0",
                    idx === 1 && "hidden sm:block",
                    idx === 2 && "hidden lg:block"
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt=""
                    className="h-full w-auto max-w-full object-contain"
                  />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Lighter directional scrim so all uncropped photos stay vivid while text remains crisp */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(9, 9, 11, 0.72) 0%, rgba(9, 9, 11, 0.28) 52%, rgba(9, 9, 11, 0.34) 100%), linear-gradient(180deg, rgba(9, 9, 11, 0.34) 0%, rgba(9, 9, 11, 0.10) 55%, rgba(20, 9, 43, 0.94) 100%)",
            }}
          />
        </div>

        {/* Foreground Content (z-10) */}
        <Container className="relative z-10 flex flex-1 flex-col justify-between pt-6 pb-16 sm:pt-8 sm:pb-24">
          <ServiceTopBar />

          <div className="my-auto grid grid-cols-1 items-center gap-10 py-10 lg:grid-cols-[1.15fr_0.85fr] lg:py-12">
            {/* Left: Clean Copy & Primary CTAs Only */}
            <div>
              <h1 className="font-display text-[clamp(2rem,4.4vw,3.15rem)] leading-[1.08] font-bold tracking-tight text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.65)]">
                {FOTO_HERO.title}
              </h1>

              <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-white/95 drop-shadow-[0_1px_10px_rgba(0,0,0,0.65)] sm:text-base">
                {FOTO_HERO.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={buildQuickWhatsAppUrl("Foto Wisuda & Sidang", "id")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound("primary")}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-zinc-950 shadow-lg transition-colors hover:bg-zinc-200 active:scale-[0.97]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Booking via WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    playSound("primary");
                    scrollToSection("paket");
                  }}
                  className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-white/30 bg-black/50 px-5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-black/70 active:scale-[0.97]"
                >
                  <span>Lihat Paket ({FOTO_HERO.startingPrice})</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right: Compact 3-Card Photo Stage + Slideshow Dots */}
            <div className="flex flex-col items-center">
              <div className="group relative mx-auto flex h-[230px] w-full max-w-[340px] items-end justify-center pb-3 sm:h-[270px] sm:max-w-[370px]">
                {/* Left Tilted Frame */}
                <div className="relative z-10 -mr-6 mb-1.5 w-[35%] -rotate-6 overflow-hidden rounded-[16px] border border-white/25 bg-zinc-900 shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none group-hover:-translate-x-1.5 group-hover:-rotate-[9deg]">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src={leftPhoto.src}
                      alt={leftPhoto.alt}
                      fill
                      priority
                      sizes="(max-width: 768px) 35vw, 135px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                {/* Center Focal Frame */}
                <div className="relative z-20 w-[43%] overflow-hidden rounded-[18px] border border-white/45 bg-zinc-900 shadow-[0_20px_45px_-14px_rgba(0,0,0,0.9)] transition-transform duration-300 ease-out motion-reduce:transition-none group-hover:-translate-y-1">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src={centerPhoto.src}
                      alt={centerPhoto.alt}
                      fill
                      priority
                      sizes="(max-width: 768px) 43vw, 165px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                {/* Right Tilted Frame */}
                <div className="relative z-10 -ml-6 mb-1.5 w-[35%] rotate-6 overflow-hidden rounded-[16px] border border-white/25 bg-zinc-900 shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none group-hover:translate-x-1.5 group-hover:rotate-[9deg]">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src={rightPhoto.src}
                      alt={rightPhoto.alt}
                      fill
                      priority
                      sizes="(max-width: 768px) 35vw, 135px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              {/* Minimal Slideshow Dots */}
              {slides.length > 1 && (
                <div
                  role="group"
                  aria-label="Indikator slideshow latar belakang"
                  className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 backdrop-blur-sm"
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
                          ? "w-5 bg-white"
                          : "w-1.5 bg-white/40 hover:bg-white/80"
                      )}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Keunggulan Utama (Compact 4 USP Cards on Purple Theme) */}
      <section
        id="keunggulan"
        className="bg-elegant-dark scroll-mt-6 border-t border-white/10 py-10 text-white sm:py-12"
      >
        <Container className="space-y-5">
          <h2 className="heading-glow font-display text-xl leading-tight font-bold tracking-tight text-white sm:text-2xl">
            Mengapa memilih sesi foto di FinDesign Studios?
          </h2>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {FOTO_USP_ITEMS.map((item) => {
              const Icon = USP_ICON_MAP[item.icon];
              return (
                <article
                  key={item.id}
                  className="flex h-full flex-col rounded-[18px] border border-white/12 bg-[#160A2B]/90 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-select/70 sm:p-5"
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
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Hasil Karya & Moodboard Pemotretan (Full-Bleed Interactive Showcase) */}
      <PortfolioGallery items={slides} />

      {/* Pilihan Paket Pemotretan (Compact 4 Cards) */}
      <PhotoPackageCards />

      {/* Add-Ons & Ketentuan (Clean 3-Column Row, no Photobook / Bundling) */}
      <section
        id="addons-promo"
        className="bg-elegant-alt scroll-mt-6 border-t border-white/10 py-10 text-white sm:py-12"
      >
        <Container className="space-y-5">
          <h2 className="heading-glow font-display text-xl leading-tight font-bold tracking-tight text-white sm:text-2xl">
            Add-Ons & Ketentuan Sesi
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {FOTO_ADDONS_AND_TERMS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-[18px] border border-white/12 bg-[#160A2B]/90 p-5 transition-colors hover:border-select/70"
              >
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/75 sm:text-[13px]">
                    {item.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-white/10 pt-3 font-display text-base font-bold tabular-nums text-lilac">
                  {item.priceText}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ (Compact Purple Accordion) */}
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
        ctaTitle="Siap abadikan momen wisuda atau sidangmu?"
        ctaDesc="Hubungi kami lewat WhatsApp untuk mengecek slot jadwal di kampusmu atau konsultasi pilihan paket yang paling pas."
        ctaButtonLabel="Cek Jadwal via WhatsApp"
        compact
      />
    </>
  );
}
