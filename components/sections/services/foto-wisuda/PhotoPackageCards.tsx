"use client";

import React from "react";
import { Camera, Check, Clock, MessageCircle } from "lucide-react";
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
      className="scroll-mt-6 border-t border-white/10 bg-[#09090B] py-10 text-white sm:py-12"
    >
      <Container className="space-y-6">
        <div className="max-w-2xl space-y-1">
          <h2 className="font-display text-xl leading-tight font-bold tracking-tight text-white sm:text-2xl">
            Pilihan Paket Pemotretan
          </h2>
          <p className="text-sm leading-relaxed text-zinc-400">
            Semua paket pre-order sudah termasuk All Files via Google Drive dan
            free transport area Malang Kota.
          </p>
        </div>

        {/* 4 Clean Neutral Pricing Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:items-stretch">
          {PHOTO_PACKAGES.map((pkg) => {
            const waHref = getPackageWaHref(pkg);

            return (
              <article
                key={pkg.id}
                className={cn(
                  "relative flex h-full flex-col justify-between rounded-[18px] border p-4 transition-colors sm:p-5",
                  pkg.highlight
                    ? "border-violet bg-zinc-950 shadow-[0_0_32px_-14px_rgba(139,92,246,0.55)]"
                    : pkg.onTheSpot
                      ? "border-dashed border-white/20 bg-zinc-950/70 hover:border-white/35"
                      : "border-white/10 bg-zinc-950 hover:border-white/25"
                )}
              >
                <div>
                  {/* Title & Optional Best Value Tag Only */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {pkg.name}
                      </h3>
                      <p className="text-xs text-zinc-400">{pkg.subtitle}</p>
                    </div>
                    {pkg.highlight && (
                      <span className="shrink-0 rounded-full bg-violet px-2.5 py-0.5 text-[10px] font-semibold text-white">
                        Best Value
                      </span>
                    )}
                  </div>

                  {/* Price */}
                  <div className="mt-3.5 border-y border-white/10 py-3">
                    <div className="flex flex-wrap items-baseline gap-1.5">
                      <span className="font-display text-2xl font-bold tabular-nums text-white">
                        {pkg.priceDisplay}
                      </span>
                      {pkg.onTheSpot && (
                        <span className="text-xs font-semibold tabular-nums text-zinc-400">
                          / Rp100.000
                        </span>
                      )}
                    </div>
                    {pkg.priceSubnote && (
                      <p className="mt-0.5 text-[11px] leading-snug text-zinc-400">
                        {pkg.priceSubnote}
                      </p>
                    )}
                  </div>

                  {/* Duration & Gear */}
                  <div className="mt-3 space-y-1.5 text-xs text-zinc-300">
                    <div className="flex items-start gap-2">
                      <Clock
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-400"
                        aria-hidden="true"
                      />
                      <span>{pkg.duration}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Camera
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-400"
                        aria-hidden="true"
                      />
                      <span>{pkg.gear}</span>
                    </div>
                  </div>

                  {/* Deliverables */}
                  <ul className="mt-3 space-y-2 text-[13px] leading-snug text-zinc-200">
                    {pkg.deliverables.map((item, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span
                          className={cn(
                            "mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full",
                            pkg.highlight
                              ? "bg-violet text-white"
                              : "bg-zinc-800 text-zinc-200"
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
                  <p className="text-[11px] leading-relaxed text-zinc-400">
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
                        ? "bg-white text-zinc-950 hover:bg-zinc-200"
                        : "border border-white/20 bg-zinc-900 text-white hover:border-white/45"
                    )}
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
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
