"use client";

import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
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
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;
    video.play().catch(() => {
      // Ignore autoplay promise rejection if browser blocks it
    });
  }, []);

  const slides = galleryItems.length > 0 ? galleryItems : FOTO_GALLERY_ITEMS;

  return (
    <>
      {/* Main Hero — Full-Screen 100svh Looping Video + Centered Copy (no photo cards) */}
      <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#09090B] text-white">
        {/* Background Video Layer (z-0, 100% opacity, muted autoplay loop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="h-full w-full object-cover opacity-100"
          >
            <source src="/layanan/foto-wisuda/videoo.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Foreground Content (z-10) */}
        <Container className="relative z-10 flex flex-1 flex-col justify-between pt-6 pb-10 sm:pt-8 sm:pb-12">
          <ServiceTopBar tone="dark" />

          {/* Vertically & Horizontally Centered Hero Copy */}
          <div className="my-auto flex flex-col items-center py-12 text-center">
            <h1 className="max-w-2xl font-display text-[clamp(2.1rem,5vw,3.5rem)] leading-[1.08] font-bold tracking-tight text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.85)]">
              {FOTO_HERO.title}
            </h1>

            <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)] sm:text-base">
              {FOTO_HERO.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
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
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-white/35 bg-black/50 px-5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-white/70 hover:bg-black/70 active:scale-[0.97]"
              >
                <span>Lihat Paket ({FOTO_HERO.startingPrice})</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Subtle Scroll Indicator at bottom of 100svh Hero */}
          <div className="flex justify-center">
            <button
              type="button"
              aria-label="Gulir ke keunggulan layanan"
              onClick={() => {
                playSound("primary");
                scrollToSection("keunggulan");
              }}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-black/40 text-white/90 backdrop-blur-sm transition-colors hover:border-white/70 hover:text-white"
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

      {/* Keunggulan Utama — Hidden until scrolled into view */}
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
            Mengapa memilih sesi foto di FinDesign Studios?
          </motion.h2>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {FOTO_USP_ITEMS.map((item, idx) => {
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

      {/* Hasil Karya & Moodboard Pemotretan (Full-Bleed Interactive Showcase) */}
      <PortfolioGallery items={slides} />

      {/* Pilihan Paket Pemotretan (Compact 4 Cards) */}
      <PhotoPackageCards />

      {/* Add-Ons & Ketentuan (Clean 3-Column Row) */}
      <section
        id="addons-promo"
        className="bg-elegant-alt scroll-mt-6 border-t border-white/10 py-10 text-white sm:py-12"
      >
        <Container className="space-y-5">
          <motion.h2
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="heading-glow font-display text-xl leading-tight font-bold tracking-tight text-white sm:text-2xl"
          >
            Add-Ons & Ketentuan Sesi
          </motion.h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {FOTO_ADDONS_AND_TERMS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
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
              </motion.div>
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
