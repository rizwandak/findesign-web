"use client";

import React from "react";
import { Camera, Check, Clock, MessageCircle, Sparkles } from "lucide-react";
import { PHOTO_PACKAGES, type PhotoPackageItem } from "@/data/foto-wisuda";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import {
  buildPackageWhatsAppUrl,
  buildRawWhatsAppUrl,
} from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

function getPackageWaHref(pkg: PhotoPackageItem): string {
  if (pkg.customWaMessage) {
    return buildRawWhatsAppUrl(pkg.customWaMessage);
  }

  return buildPackageWhatsAppUrl({
    layanan: "Foto Wisuda & Sidang",
    paket: `${pkg.name} (${pkg.subtitle})`,
    durasi: pkg.duration,
    harga: pkg.priceDisplay,
    formIsian: ["Tanggal", "Kampus / lokasi", "Jam mulai", "Jumlah orang"],
    closingLine: "Boleh dicek ketersediaan jadwalnya?",
  });
}

export function PhotoPackageCards() {
  const { playSound } = usePortfolio();

  return (
    <section
      id="paket"
      className="bg-elegant-dark scroll-mt-6 border-t border-white/10 py-10 text-white sm:py-12"
    >
      <Container className="space-y-6">
        <div className="max-w-2xl space-y-1.5">
          <p className="text-xs font-medium text-lilac sm:text-sm">
            03 · Pilihan Paket Pemotretan
          </p>
          <h2 className="heading-glow font-display text-xl leading-tight font-bold tracking-tight text-white sm:text-2xl">
            Paket Transparan Sesuai Kebutuhan Sesi
          </h2>
          <p className="max-w-[65ch] text-sm leading-relaxed text-white/80">
            Semua paket pre-order sudah termasuk All Files via Google Drive dan
            free transport area Malang Kota.
          </p>
        </div>

        {/* 4 Compact Responsive Pricing Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:items-stretch">
          {PHOTO_PACKAGES.map((pkg) => {
            const waHref = getPackageWaHref(pkg);

            return (
              <article
                key={pkg.id}
                className={cn(
                  "relative flex h-full flex-col justify-between rounded-[20px] border p-4 transition-all duration-200 sm:p-5",
                  pkg.highlight
                    ? "border-violet bg-[#1B0D36] shadow-[0_0_40px_-12px_rgba(139,92,246,0.7)] lg:-translate-y-1.5"
                    : pkg.onTheSpot
                      ? "border-dashed border-white/25 bg-[#160A2B]/85 hover:border-select/80"
                      : "border-white/12 bg-[#160A2B]/90 hover:-translate-y-0.5 hover:border-select/75"
                )}
              >
                <div>
                  {/* Top Row: Number & Optional Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-[11px] font-bold tracking-wider text-lilac/90">
                      PAKET {pkg.number}
                    </span>
                    {pkg.badge && (
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide",
                          pkg.highlight
                            ? "bg-violet text-white"
                            : "border border-lilac/35 bg-violet/25 text-lilac"
                        )}
                      >
                        {pkg.highlight && (
                          <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                        )}
                        <span>{pkg.badge}</span>
                      </span>
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    {pkg.name}
                  </h3>
                  <p className="text-xs font-medium text-lilac">
                    {pkg.subtitle}
                  </p>

                  {/* Price */}
                  <div className="mt-3.5 border-y border-white/10 py-3">
                    <div className="flex flex-wrap items-baseline gap-1.5">
                      <span className="font-display text-2xl font-bold tabular-nums text-white">
                        {pkg.priceDisplay}
                      </span>
                      {pkg.onTheSpot && (
                        <span className="text-xs font-semibold tabular-nums text-lilac">
                          / Rp100.000
                        </span>
                      )}
                    </div>
                    {pkg.priceSubnote && (
                      <p className="mt-0.5 text-[11px] leading-snug text-white/75">
                        {pkg.priceSubnote}
                      </p>
                    )}
                  </div>

                  {/* Duration & Gear Meta */}
                  <div className="mt-3 space-y-1.5 text-xs text-white/85">
                    <div className="flex items-start gap-2">
                      <Clock
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lilac"
                        aria-hidden="true"
                      />
                      <span>{pkg.duration}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Camera
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lilac"
                        aria-hidden="true"
                      />
                      <span>{pkg.gear}</span>
                    </div>
                  </div>

                  {/* Deliverables */}
                  <ul className="mt-3 space-y-2 text-[13px] leading-snug text-white/90">
                    {pkg.deliverables.map((item, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span
                          className={cn(
                            "mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full",
                            pkg.highlight
                              ? "bg-violet text-white"
                              : "bg-violet/30 text-lilac"
                          )}
                        >
                          <Check className="h-2.5 w-2.5" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Note & CTA */}
                <div className="mt-4 space-y-2.5 border-t border-white/10 pt-3.5">
                  <p className="text-[11px] leading-relaxed text-white/70">
                    {pkg.bestFor}
                  </p>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playSound("primary")}
                    className={cn(
                      "inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full px-4 text-xs font-semibold transition-colors active:scale-[0.97] sm:text-sm",
                      pkg.highlight
                        ? "bg-white text-ink shadow-lg hover:bg-mist"
                        : "border border-white/20 bg-[#1B0D36] text-white hover:border-select/80 hover:text-lilac"
                    )}
                  >
                    <MessageCircle
                      className={cn(
                        "h-3.5 w-3.5",
                        pkg.highlight ? "text-violet" : "text-lilac"
                      )}
                      aria-hidden="true"
                    />
                    <span>{pkg.ctaLabel}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
