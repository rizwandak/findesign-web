"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  Check,
  Clock,
  MessageCircle,
  RefreshCw,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { TRANSLATIONS } from "@/data/translations";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { AssetImage } from "@/components/ui/AssetImage";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";
import { ServiceBottomSection, ServiceTopBar } from "./ServiceChrome";
import { ServiceFaq } from "./shared/ServiceFaq";

export function StandardServiceView({ service }: { service: ServiceItem }) {
  const { playSound, scrollToSection } = usePortfolio();
  const prefersReducedMotion = useReducedMotion();
  const t = TRANSLATIONS.id;

  return (
    <>
      {/* Main Hero — Full-Screen 100svh Centered Copy */}
      <section className="bg-hero-gradient relative flex min-h-[100svh] flex-col justify-between overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="hero-pattern pointer-events-none absolute inset-0 z-0 opacity-45"
        />
        <Container className="relative z-10 flex flex-1 flex-col justify-between pt-6 pb-10 sm:pt-8 sm:pb-12">
          <ServiceTopBar tone="dark" />

          <div className="my-auto flex flex-col items-center py-12 text-center">
            <h1 className="heading-glow max-w-2xl font-display text-[clamp(2.1rem,5vw,3.5rem)] leading-[1.08] font-bold tracking-tight text-white">
              {service.name.id}
            </h1>
            <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-white/90 sm:text-base">
              {service.shortDesc.id}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={buildQuickWhatsAppUrl(service.name.id, "id")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound("primary")}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-zinc-950 shadow-lg transition-colors hover:bg-zinc-200 active:scale-[0.97]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.common.orderWa}</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  playSound("primary");
                  scrollToSection("detail-layanan");
                }}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-white/30 bg-black/35 px-5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-black/55 active:scale-[0.97]"
              >
                <span>{service.price.id}</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {service.priceNote && (
              <p className="mt-3 text-xs text-white/75 sm:text-sm">
                {service.priceNote.id}
              </p>
            )}
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              aria-label="Gulir ke detail layanan"
              onClick={() => {
                playSound("primary");
                scrollToSection("detail-layanan");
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

      {/* Deliverables, Revisions, Turnaround — Scroll Revealed */}
      <section
        id="detail-layanan"
        className="bg-elegant-dark scroll-mt-6 border-t border-white/10 py-12 text-white sm:py-16"
      >
        <Container className="space-y-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-5 md:grid-cols-[1.45fr_1fr]"
          >
            <div className="rounded-[20px] border border-white/12 bg-[#160A2B]/90 p-5 sm:p-6">
              <h2 className="heading-glow font-display text-xl font-bold text-white sm:text-2xl">
                {t.servicePage.deliverables}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-white/85 sm:text-[15px]">
                {service.deliverables.id.map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet/35 text-lilac">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <div className="rounded-[18px] border border-white/12 bg-[#1B0D36] p-5">
                <div className="flex items-center gap-2.5 text-lilac">
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-white">
                    {t.servicePage.revisions}
                  </h3>
                </div>
                <p className="mt-2 text-sm text-white/80">
                  {service.revisions.id}
                </p>
              </div>

              <div className="rounded-[18px] border border-white/12 bg-[#1B0D36] p-5">
                <div className="flex items-center gap-2.5 text-lilac">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-white">
                    {t.servicePage.turnaround}
                  </h3>
                </div>
                <p className="mt-2 text-sm text-white/80">
                  {service.turnaround.id}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Gallery if service has real images */}
          {service.images.length > 0 && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              <h2 className="heading-glow font-display text-xl font-bold text-white sm:text-2xl">
                {t.servicePage.gallery}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {service.images.map((img, idx) => (
                  <AssetImage
                    key={idx}
                    src={img.src}
                    alt={img.alt.id}
                    sample={img.sample}
                    aspectClass="aspect-square"
                  />
                ))}
              </div>
            </motion.div>
          )}
        </Container>
      </section>

      {/* FAQ */}
      <ServiceFaq
        id="faq"
        heading={t.servicePage.faq}
        items={service.faq}
        bgClass="bg-elegant-alt"
        compact
      />

      {/* Closing CTA & Other Services */}
      <ServiceBottomSection
        service={service}
        ctaTitle={t.servicePage.orderTitle}
        ctaDesc={t.servicePage.orderDesc}
        ctaButtonLabel={t.common.orderWa}
        compact
      />
    </>
  );
}
