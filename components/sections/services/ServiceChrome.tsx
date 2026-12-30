"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { ASSETS, STUDIO } from "@/data/profile";
import { PAGE_SERVICES, type ServiceItem } from "@/data/services";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export function ServiceTopBar({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const isLight = tone === "light";

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Link
        href="/"
        className={
          isLight
            ? "inline-flex min-h-[44px] items-center gap-2 rounded-full pr-2 text-ink hover:opacity-85"
            : "inline-flex min-h-[44px] items-center gap-2 rounded-full pr-2 text-white hover:opacity-90"
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ASSETS.logo}
          alt="Logo findesign.studios"
          width={30}
          height={30}
          className="h-7 w-7 shrink-0"
        />
        <span className="font-display text-lg font-bold tracking-tight">
          {STUDIO.name}
        </span>
      </Link>

      <Link
        href="/"
        className={
          isLight
            ? "inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/15 bg-white/80 px-4 text-sm font-medium text-ink shadow-sm backdrop-blur-md transition-colors hover:bg-white"
            : "liquid-glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-medium text-white transition-colors hover:bg-white/20"
        }
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">Kembali ke beranda</span>
      </Link>
    </div>
  );
}

export function ServiceBottomSection({
  service,
  ctaTitle = "Siap pesan atau mau konsultasi dulu?",
  ctaDesc = "Chat langsung lewat WhatsApp untuk cek antrean cetak, pilih template dari katalog, atau tanya ketersediaan stand ready stock di Malang.",
  ctaButtonLabel = "Chat WhatsApp Sekarang",
  theme = "purple",
  compact = false,
}: {
  service: ServiceItem;
  ctaTitle?: string;
  ctaDesc?: string;
  ctaButtonLabel?: string;
  theme?: "purple" | "neutral";
  compact?: boolean;
}) {
  const { playSound } = usePortfolio();
  const isNeutral = theme === "neutral";
  const others = PAGE_SERVICES.filter((item) => item.slug !== service.slug).slice(
    0,
    4
  );

  return (
    <section
      className={
        isNeutral
          ? compact
            ? "border-t border-white/10 bg-[#09090B] py-10 text-white sm:py-12"
            : "border-t border-white/10 bg-[#09090B] py-14 text-white sm:py-20"
          : compact
            ? "bg-elegant-dark border-t border-white/10 py-10 text-white sm:py-12"
            : "bg-elegant-dark border-t border-white/10 py-14 text-white sm:py-20"
      }
    >
      <Container className={compact ? "space-y-10" : "space-y-14"}>
        {/* Closing CTA */}
        <div
          className={
            isNeutral
              ? compact
                ? "rounded-[20px] border border-white/10 bg-zinc-950 p-6 text-center sm:p-8"
                : "rounded-[24px] border border-white/10 bg-zinc-950 p-7 text-center sm:p-10"
              : compact
                ? "rounded-[20px] border border-white/12 bg-[#160A2B]/90 p-6 text-center sm:p-8"
                : "rounded-[24px] border border-white/12 bg-[#160A2B]/90 p-7 text-center sm:p-10"
          }
        >
          <h2
            className={
              isNeutral
                ? compact
                  ? "font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
                  : "font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
                : compact
                  ? "heading-glow font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
                  : "heading-glow font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            }
          >
            {ctaTitle}
          </h2>
          <p
            className={
              isNeutral
                ? compact
                  ? "mx-auto mt-2 max-w-[58ch] text-xs leading-relaxed text-zinc-400 sm:text-sm"
                  : "mx-auto mt-3 max-w-[58ch] text-sm leading-relaxed text-zinc-400 sm:text-base"
                : compact
                  ? "mx-auto mt-2 max-w-[58ch] text-xs leading-relaxed text-white/80 sm:text-sm"
                  : "mx-auto mt-3 max-w-[58ch] text-sm leading-relaxed text-white/80 sm:text-base"
            }
          >
            {ctaDesc}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={buildQuickWhatsAppUrl(service.name.id, "id")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playSound("primary")}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 active:scale-[0.97]"
            >
              <MessageCircle
                className={isNeutral ? "h-4 w-4" : "h-4 w-4 text-violet"}
                aria-hidden="true"
              />
              <span>{ctaButtonLabel}</span>
            </a>

            <Link
              href="/#layanan"
              className={
                isNeutral
                  ? "inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-zinc-900 px-5 text-sm font-medium text-white transition-colors hover:border-white/45"
                  : "inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-[#1B0D36] px-6 text-sm font-medium text-white transition-colors hover:border-select/80 hover:text-lilac"
              }
            >
              <span>Lihat semua layanan</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Other Services */}
        {others.length > 0 && (
          <div>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                {!isNeutral && (
                  <p className="text-sm font-medium text-lilac">Jelajahi juga</p>
                )}
                <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                  Layanan lainnya
                </h2>
              </div>
              <Link
                href="/#layanan"
                className={
                  isNeutral
                    ? "inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 bg-zinc-950 px-4 text-xs font-medium text-zinc-200 transition-colors hover:border-white/40 hover:text-white sm:text-sm"
                    : "inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/15 bg-[#160A2B]/85 px-4 text-sm font-medium text-white/90 transition-colors hover:border-select/80 hover:text-white"
                }
              >
                <span>Semua layanan</span>
                <ArrowRight
                  className={isNeutral ? "h-4 w-4 text-zinc-400" : "h-4 w-4 text-lilac"}
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((other) => (
                <Link
                  key={other.slug}
                  href={`/layanan/${other.slug}`}
                  onClick={() => playSound("primary")}
                  className={
                    isNeutral
                      ? "group flex h-full flex-col justify-between rounded-[18px] border border-white/10 bg-zinc-950 p-4 transition-colors hover:border-white/30 sm:p-5"
                      : "group flex h-full flex-col justify-between rounded-[20px] border border-white/12 bg-[#160A2B]/85 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-select/80"
                  }
                >
                  <div>
                    <span
                      className={
                        isNeutral
                          ? "text-xs font-medium text-zinc-400"
                          : "inline-block rounded-full border border-lilac/30 bg-violet/25 px-3 py-1 text-xs font-medium text-lilac"
                      }
                    >
                      {other.price.id}
                    </span>
                    <h3
                      className={
                        isNeutral
                          ? "mt-2 font-display text-base font-bold text-white transition-colors group-hover:text-zinc-200"
                          : "mt-3 font-display text-lg font-bold text-white transition-colors group-hover:text-lilac"
                      }
                    >
                      {other.name.id}
                    </h3>
                    <p
                      className={
                        isNeutral
                          ? "mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-400"
                          : "mt-2 line-clamp-2 text-sm leading-relaxed text-white/75"
                      }
                    >
                      {other.shortDesc.id}
                    </p>
                  </div>

                  <span
                    className={
                      isNeutral
                        ? "mt-3.5 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200"
                        : "mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-lilac"
                    }
                  >
                    <span>Lihat detail</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
