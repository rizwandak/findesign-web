"use client";

import React from "react";
import { BookOpen, ExternalLink, MessageCircle, Sparkles } from "lucide-react";
import {
  HEYZINE_EMBED_URL,
  isHeyzinePlaceholder,
} from "@/data/banner-wisuda";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export function CatalogFlipbook() {
  const { playSound } = usePortfolio();
  const isPlaceholder = isHeyzinePlaceholder(HEYZINE_EMBED_URL);

  return (
    <section
      id="katalog"
      className="bg-elegant-alt scroll-mt-6 border-t border-white/10 py-14 text-white sm:py-20"
    >
      <Container className="space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-lilac">
              02 · Katalog Interaktif
            </p>
            <h2 className="heading-glow font-display text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl">
              Katalog Desain & Pricelist Interaktif
            </h2>
            <p className="max-w-[65ch] text-base leading-relaxed text-white/85">
              Jelajahi pilihan template desain banner sidang & wisuda langsung
              dari flipbook di bawah ini, lalu catat kode template favoritmu
              untuk dipesan lewat WhatsApp.
            </p>
          </div>
        </div>

        {/* Figma-style Viewer Frame (matching FilkomMerchandiseView) */}
        <div className="overflow-hidden rounded-[22px] border border-white/15 bg-[#160A2B]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#1B0D36] px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2.5 text-sm font-medium text-white/90">
              <BookOpen className="h-4 w-4 text-lilac" aria-hidden="true" />
              <span>Flipbook Katalog Banner Sidang & Wisuda</span>
            </div>
            <span className="rounded-full border border-lilac/30 bg-violet/25 px-3 py-0.5 text-xs font-medium text-lilac">
              Heyzine Interactive
            </span>
          </div>

          {isPlaceholder ? (
            <div className="flex h-[450px] flex-col items-center justify-center gap-5 bg-[#120825] px-6 text-center md:h-[600px]">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-[20px] border border-lilac/35 bg-[#1B0D36] text-lilac">
                <Sparkles className="h-7 w-7" aria-hidden="true" />
              </div>
              <div className="max-w-lg space-y-2.5">
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                  Katalog Flipbook Sedang Disinkronkan
                </h3>
                <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                  Tautan katalog Heyzine sedang diperbarui. Sementara itu, kamu
                  tetap bisa melihat seluruh daftar paket & harga lengkap di
                  bagian pricelist di bawah, atau minta contoh katalog terbaru
                  langsung via WhatsApp.
                </p>
              </div>
              <a
                href={buildQuickWhatsAppUrl(
                  "Katalog Template Banner Sidang & Wisuda",
                  "id"
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound("primary")}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-ink transition-colors hover:bg-mist active:scale-[0.97]"
              >
                <MessageCircle
                  className="h-4 w-4 text-violet"
                  aria-hidden="true"
                />
                <span>Minta Katalog via WhatsApp</span>
              </a>
            </div>
          ) : (
            <div className="relative w-full bg-[#120825]">
              <iframe
                src={HEYZINE_EMBED_URL}
                title="Katalog Desain dan Pricelist Interaktif Banner Sidang & Wisuda FinDesign Studios"
                loading="lazy"
                allowFullScreen
                className="block h-[450px] w-full border-0 md:h-[600px]"
              />
            </div>
          )}
        </div>

        {/* Secondary Fullscreen Action */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[18px] border border-white/10 bg-[#160A2B]/85 px-5 py-4">
          <p className="max-w-[62ch] text-sm leading-relaxed text-white/80">
            Ingin melihat contoh desain dengan tampilan lebih lega di tab baru?
          </p>
          <a
            href={HEYZINE_EMBED_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSound("primary")}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-[#1B0D36] px-5 text-sm font-medium text-white transition-colors hover:border-select/80 hover:text-lilac active:scale-[0.97]"
          >
            <span>Buka Katalog Layar Penuh</span>
            <ExternalLink className="h-4 w-4 text-lilac" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}
