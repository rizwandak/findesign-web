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
      className="bg-elegant-dark scroll-mt-6 border-t border-white/10 py-14 text-white sm:py-20"
    >
      <Container className="space-y-10">
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-medium text-lilac">
            03 · Pilihan Paket Pemotretan
          </p>
          <h2 className="heading-glow font-display text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl">
            Paket Transparan Sesuai Kebutuhan Sesi
          </h2>
          <p className="max-w-[65ch] text-base leading-relaxed text-white/85">
            Semua paket pre-order sudah termasuk All Files via Google Drive dan
            free transport area Malang Kota. Klik tombol booking untuk langsung
            mengisi jadwal di WhatsApp.
          </p>
        </div>

        {/* 4 Responsive Pricing Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 lg:items-stretch">
          {PHOTO_PACKAGES.map((pkg) => {
            const waHref = getPackageWaHref(pkg);

            return (
              <article
                key={pkg.id}
                className={cn(
                  "relative flex h-full flex-col justify-between rounded-[22px] border p-5 transition-all duration-200 sm:p-6",
                  pkg.highlight
                    ? "border-violet bg-[#1B0D36] shadow-[0_0_48px_-12px_rgba(139,92,246,0.7)] lg:-translate-y-2"
                    : pkg.onTheSpot
                      ? "border-dashed border-white/25 bg-[#160A2B]/85 hover:border-select/80"
                      : "border-white/12 bg-[#160A2B]/90 hover:-translate-y-0.5 hover:border-select/75"
                )}
              >
                <div>
                  {/* Top Row: Number & Optional Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xs font-bold tracking-wider text-lilac/90">
                      PAKET {pkg.number}
                    </span>
                    {pkg.badge && (
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide",
                          pkg.highlight
                            ? "bg-violet text-white"
                            : "border border-lilac/35 bg-violet/25 text-lilac"
                        )}
                      >
                        {pkg.highlight && (
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                        )}
                        <span>{pkg.badge}</span>
                      </span>
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-3 font-display text-xl font-bold text-white">
                    {pkg.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-lilac">
                    {pkg.subtitle}
                  </p>

                  {/* Price */}
                  <div className="mt-5 border-y border-white/10 py-4">
                    <div className="flex flex-wrap items-baseline gap-1.5">
                      <span className="font-display text-3xl font-bold tabular-nums text-white">
                        {pkg.priceDisplay}
                      </span>
                      {pkg.onTheSpot && (
                        <span className="text-sm font-semibold tabular-nums text-lilac">
                          / Rp100.000
                        </span>
                      )}
                    </div>
                    {pkg.priceSubnote && (
                      <p className="mt-1 text-xs leading-snug text-white/75">
                        {pkg.priceSubnote}
                      </p>
                    )}
                  </div>

                  {/* Duration & Gear Meta */}
                  <div className="mt-4 space-y-2 text-xs text-white/85">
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
                  <ul className="mt-4 space-y-2.5 text-sm leading-snug text-white/90">
                    {pkg.deliverables.map((item, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span
                          className={cn(
                            "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                            pkg.highlight
                              ? "bg-violet text-white"
                              : "bg-violet/30 text-lilac"
                          )}
                        >
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Note & CTA */}
                <div className="mt-6 space-y-3 border-t border-white/10 pt-4">
                  <p className="text-xs leading-relaxed text-white/70">
                    {pkg.bestFor}
                  </p>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playSound("primary")}
                    className={cn(
                      "inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors active:scale-[0.97]",
                      pkg.highlight
                        ? "bg-white text-ink shadow-lg hover:bg-mist"
                        : "border border-white/20 bg-[#1B0D36] text-white hover:border-select/80 hover:text-lilac"
                    )}
                  >
                    <MessageCircle
                      className={cn(
                        "h-4 w-4",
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
