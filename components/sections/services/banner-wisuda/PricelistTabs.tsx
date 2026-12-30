"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Check,
  Info,
  Layers,
  MessageCircle,
  Printer,
  Sparkles,
  Tag,
} from "lucide-react";
import {
  ADDON_ITEMS,
  BUNDLING_PHOTO_PROMO,
  DESAIN_SAJA_NOTES,
  DESAIN_SAJA_ROWS,
  PRICELIST_TABS,
  PRINT_AND_STAND_ROWS,
  PRINT_ONLY_ROWS,
  STAND_ONLY_GROUPS,
  TERIMA_BERES_NOTES,
  TERIMA_BERES_ROWS,
  formatRupiah,
  type PricelistTabId,
  type TierPriceRow,
} from "@/data/banner-wisuda";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { buildPackageWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

function TierComparisonPanel({
  kategori,
  rows,
  notes,
  onOrderClick,
}: {
  kategori: string;
  rows: TierPriceRow[];
  notes: { title: string; detail: string }[];
  onOrderClick: () => void;
}) {
  return (
    <div className="space-y-6">
      {/* Desktop Table-like Grid */}
      <div className="hidden overflow-hidden rounded-[22px] border border-white/12 bg-[#160A2B]/90 md:block">
        <div className="grid grid-cols-[1.25fr_1fr_1fr] border-b border-white/10 bg-[#1B0D36] px-6 py-4 text-sm font-semibold text-white">
          <div>Paket & Jumlah Orang</div>
          <div>Template Katalog</div>
          <div>Custom Request</div>
        </div>

        <div className="divide-y divide-white/10">
          {rows.map((row) => {
            const templatePriceText = formatRupiah(row.templatePrice);
            const customPriceText = formatRupiah(row.customPrice);

            return (
              <div
                key={row.id}
                className={cn(
                  "grid grid-cols-[1.25fr_1fr_1fr] items-center gap-4 px-6 py-5 transition-colors hover:bg-[#1B0D36]/60",
                  row.recommended && "bg-[#1B0D36]/40"
                )}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-display text-lg font-bold text-white">
                      {row.tier}
                    </h4>
                    {row.recommended && (
                      <span className="rounded-full border border-lilac/35 bg-violet/25 px-2.5 py-0.5 text-xs font-medium text-lilac">
                        Favorit
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-white/75">{row.people}</p>
                  <p className="mt-0.5 text-xs text-lilac/90">
                    {row.defaultSize}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <p className="font-display text-2xl font-bold tabular-nums text-white">
                    {templatePriceText}
                  </p>
                  <a
                    href={buildPackageWhatsAppUrl({
                      kategori,
                      paket: `${row.tier} (${row.people})`,
                      opsi: "Template Katalog",
                      ukuran: row.defaultSize,
                      harga: templatePriceText,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onOrderClick}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-[#1B0D36] px-4 text-xs font-semibold text-white transition-colors hover:border-select/80 hover:text-lilac active:scale-[0.97]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pesan Paket Ini</span>
                  </a>
                </div>

                <div className="space-y-2.5">
                  <p className="font-display text-2xl font-bold tabular-nums text-white">
                    {customPriceText}
                  </p>
                  <a
                    href={buildPackageWhatsAppUrl({
                      kategori,
                      paket: `${row.tier} (${row.people})`,
                      opsi: "Custom Request",
                      ukuran: row.defaultSize,
                      harga: customPriceText,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onOrderClick}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-4 text-xs font-semibold text-ink transition-colors hover:bg-mist active:scale-[0.97]"
                  >
                    <MessageCircle
                      className="h-3.5 w-3.5 text-violet"
                      aria-hidden="true"
                    />
                    <span>Pesan Paket Ini</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Stacked Cards */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {rows.map((row) => {
          const templatePriceText = formatRupiah(row.templatePrice);
          const customPriceText = formatRupiah(row.customPrice);

          return (
            <div
              key={row.id}
              className={cn(
                "rounded-[20px] border bg-[#160A2B]/90 p-5",
                row.recommended ? "border-select/60" : "border-white/12"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-display text-lg font-bold text-white">
                    {row.tier}
                  </h4>
                  <p className="text-sm text-white/75">{row.people}</p>
                </div>
                {row.recommended && (
                  <span className="rounded-full border border-lilac/35 bg-violet/25 px-2.5 py-0.5 text-xs font-medium text-lilac">
                    Favorit
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-lilac/90">{row.defaultSize}</p>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex flex-col justify-between rounded-[16px] border border-white/10 bg-[#1B0D36] p-4">
                  <div>
                    <p className="text-xs font-medium text-lilac">
                      Template Katalog
                    </p>
                    <p className="mt-1 font-display text-xl font-bold tabular-nums text-white">
                      {templatePriceText}
                    </p>
                  </div>
                  <a
                    href={buildPackageWhatsAppUrl({
                      kategori,
                      paket: `${row.tier} (${row.people})`,
                      opsi: "Template Katalog",
                      ukuran: row.defaultSize,
                      harga: templatePriceText,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onOrderClick}
                    className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-[#160A2B] px-4 text-xs font-semibold text-white transition-colors hover:border-select/80 active:scale-[0.97]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pesan Paket Ini</span>
                  </a>
                </div>

                <div className="flex flex-col justify-between rounded-[16px] border border-violet/45 bg-[#1B0D36] p-4">
                  <div>
                    <p className="text-xs font-medium text-lilac">
                      Custom Request
                    </p>
                    <p className="mt-1 font-display text-xl font-bold tabular-nums text-white">
                      {customPriceText}
                    </p>
                  </div>
                  <a
                    href={buildPackageWhatsAppUrl({
                      kategori,
                      paket: `${row.tier} (${row.people})`,
                      opsi: "Custom Request",
                      ukuran: row.defaultSize,
                      harga: customPriceText,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onOrderClick}
                    className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-white px-4 text-xs font-semibold text-ink transition-colors hover:bg-mist active:scale-[0.97]"
                  >
                    <MessageCircle
                      className="h-3.5 w-3.5 text-violet"
                      aria-hidden="true"
                    />
                    <span>Pesan Paket Ini</span>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Additional Notes Info Box */}
      <div className="rounded-[20px] border border-white/12 bg-[#1B0D36] p-5 sm:p-6">
        <div className="flex items-center gap-2 text-sm font-semibold text-lilac">
          <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Info Tambahan & Opsi Ukuran Lebar</span>
        </div>
        <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-white/85">
          {notes.map((note, idx) => (
            <li key={idx} className="flex gap-3">
              <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet/35 text-lilac">
                <Check className="h-3 w-3" aria-hidden="true" />
              </span>
              <span>
                <strong className="font-semibold text-white">
                  {note.title}:
                </strong>{" "}
                {note.detail}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function PricelistTabs() {
  const { playSound } = usePortfolio();
  const [activeTab, setActiveTab] = useState<PricelistTabId>("terima-beres");
  const tabRefs = useRef<Record<PricelistTabId, HTMLButtonElement | null>>({
    "terima-beres": null,
    "desain-saja": null,
    "cetak-stand": null,
    addons: null,
  });

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#addons") {
        setActiveTab("addons");
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const currentTabMeta =
    PRICELIST_TABS.find((t) => t.id === activeTab) ?? PRICELIST_TABS[0];

  const handleSelectTab = (id: PricelistTabId) => {
    setActiveTab(id);
    playSound("service");
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") {
      nextIdx = (idx + 1) % PRICELIST_TABS.length;
    } else if (e.key === "ArrowLeft") {
      nextIdx = (idx - 1 + PRICELIST_TABS.length) % PRICELIST_TABS.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = PRICELIST_TABS.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      const nextId = PRICELIST_TABS[nextIdx].id;
      handleSelectTab(nextId);
      tabRefs.current[nextId]?.focus();
    }
  };

  return (
    <section
      id="pricelist"
      className="bg-elegant-dark scroll-mt-6 border-t border-white/10 py-14 text-white sm:py-20"
    >
      {/* Hidden anchor target for /layanan/banner-foto-sidang-trial redirect */}
      <span id="addons" className="scroll-mt-24" aria-hidden="true" />

      <Container className="space-y-8">
        {/* Heading */}
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-medium text-lilac">
            03 · Pricelist Lengkap
          </p>
          <h2 className="heading-glow font-display text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl">
            Pilih Paket Sesuai Kebutuhanmu
          </h2>
          <p className="max-w-[65ch] text-base leading-relaxed text-white/85">
            Harga transparan tanpa biaya tersembunyi. Klik tombol{" "}
            <strong className="font-semibold text-white">
              Pesan Paket Ini
            </strong>{" "}
            di kartu mana pun untuk langsung terhubung ke WhatsApp dengan detail
            paket terisi otomatis.
          </p>
        </div>

        {/* Pill Tab Bar (matching FilkomMerchandiseView filter pills) */}
        <div className="-mx-1 overflow-x-auto px-1 pb-1">
          <div
            role="tablist"
            aria-label="Kategori pricelist Banner Sidang & Wisuda"
            className="flex min-w-max flex-nowrap gap-2 sm:min-w-0 sm:flex-wrap"
          >
            {PRICELIST_TABS.map((tab, idx) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => handleSelectTab(tab.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={cn(
                    "inline-flex min-h-[46px] shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors",
                    isActive
                      ? "border-white bg-white text-ink"
                      : "border-white/15 bg-[#1B0D36] text-white/85 hover:border-select/80 hover:text-white"
                  )}
                >
                  <span>{tab.shortLabel}</span>
                  {tab.badge && (
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide",
                        isActive
                          ? "bg-violet text-white"
                          : "border border-lilac/35 bg-violet/25 text-lilac"
                      )}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Tab Intro Strip */}
        <div
          id={`panel-${currentTabMeta.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${currentTabMeta.id}`}
          className="space-y-6"
        >
          <div className="rounded-[20px] border border-white/12 bg-[#160A2B]/90 p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                {currentTabMeta.label}
              </h3>
              {currentTabMeta.badge && (
                <span className="rounded-full border border-lilac/40 bg-violet/30 px-3 py-1 text-xs font-semibold text-lilac">
                  {currentTabMeta.badge}
                </span>
              )}
            </div>
            <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-white/85 sm:text-base">
              {currentTabMeta.description}
            </p>
          </div>

          {/* TAB 1: PAKET TERIMA BERES */}
          {activeTab === "terima-beres" && (
            <TierComparisonPanel
              kategori="Paket Terima Beres"
              rows={TERIMA_BERES_ROWS}
              notes={TERIMA_BERES_NOTES}
              onOrderClick={() => playSound("primary")}
            />
          )}

          {/* TAB 2: JASA DESAIN SAJA */}
          {activeTab === "desain-saja" && (
            <TierComparisonPanel
              kategori="Jasa Desain Saja (Softfile Siap Cetak)"
              rows={DESAIN_SAJA_ROWS}
              notes={DESAIN_SAJA_NOTES}
              onOrderClick={() => playSound("primary")}
            />
          )}

          {/* TAB 3: CETAK BANNER & STAND SAJA */}
          {activeTab === "cetak-stand" && (
            <div className="space-y-8">
              {/* Sub-bagian A */}
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] border border-lilac/30 bg-[#1B0D36] text-lilac">
                    <Printer className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-lilac">
                      Sub-bagian A
                    </p>
                    <h4 className="font-display text-lg font-bold text-white sm:text-xl">
                      Paket Cetak 290gr + Stand X-Banner
                    </h4>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                  {PRINT_AND_STAND_ROWS.map((item) => {
                    const poText = formatRupiah(item.poPrice);
                    const readyText = formatRupiah(item.readyPrice);

                    return (
                      <div
                        key={item.id}
                        className="flex flex-col justify-between rounded-[20px] border border-white/12 bg-[#160A2B]/90 p-5 transition-colors hover:border-select/70 sm:p-6"
                      >
                        <div>
                          <span className="inline-block rounded-full border border-lilac/30 bg-violet/25 px-3 py-1 text-xs font-medium text-lilac">
                            {item.detail}
                          </span>
                          <h5 className="mt-3 font-display text-xl font-bold text-white">
                            {item.size}
                          </h5>
                        </div>

                        <div className="mt-5 space-y-3">
                          <div className="flex items-center justify-between gap-3 rounded-[14px] border border-white/10 bg-[#1B0D36] p-3.5">
                            <div>
                              <p className="text-xs font-medium text-white/75">
                                Stand PO H-3
                              </p>
                              <p className="font-display text-lg font-bold tabular-nums text-white">
                                {poText}
                              </p>
                            </div>
                            <a
                              href={buildPackageWhatsAppUrl({
                                kategori: "Cetak Banner 290gr + Stand X-Banner",
                                paket: item.detail,
                                ukuran: item.size,
                                opsi: "Stand PO H-3",
                                harga: poText,
                              })}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => playSound("primary")}
                              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 bg-[#160A2B] px-3.5 text-xs font-semibold text-white transition-colors hover:border-select/80 hover:text-lilac active:scale-[0.97]"
                            >
                              <MessageCircle
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              <span>Pesan</span>
                            </a>
                          </div>

                          <div className="flex items-center justify-between gap-3 rounded-[14px] border border-violet/45 bg-[#1B0D36] p-3.5">
                            <div>
                              <p className="text-xs font-medium text-lilac">
                                Ready H-1 / Hari-H
                              </p>
                              <p className="font-display text-lg font-bold tabular-nums text-white">
                                {readyText}
                              </p>
                            </div>
                            <a
                              href={buildPackageWhatsAppUrl({
                                kategori: "Cetak Banner 290gr + Stand X-Banner",
                                paket: item.detail,
                                ukuran: item.size,
                                opsi: "Stand Ready H-1/Hari-H",
                                harga: readyText,
                              })}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => playSound("primary")}
                              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white px-3.5 text-xs font-semibold text-ink transition-colors hover:bg-mist active:scale-[0.97]"
                            >
                              <MessageCircle
                                className="h-3.5 w-3.5 text-violet"
                                aria-hidden="true"
                              />
                              <span>Pesan</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Sub-bagian B */}
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] border border-lilac/30 bg-[#1B0D36] text-lilac">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-lilac">
                      Sub-bagian B
                    </p>
                    <h4 className="font-display text-lg font-bold text-white sm:text-xl">
                      Cetak Banner 290gr Saja (Tanpa Stand)
                    </h4>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {PRINT_ONLY_ROWS.map((item) => {
                    const priceText = formatRupiah(item.price);
                    return (
                      <div
                        key={item.id}
                        className="flex flex-col justify-between rounded-[20px] border border-white/12 bg-[#160A2B]/90 p-5 transition-colors hover:border-select/70"
                      >
                        <div>
                          <p className="text-xs font-medium text-lilac">
                            Bahan Flexi 290gr • Tanpa Stand
                          </p>
                          <h5 className="mt-1.5 font-display text-xl font-bold text-white">
                            {item.size}
                          </h5>
                          <p className="mt-3 font-display text-2xl font-bold tabular-nums text-white">
                            {priceText}
                          </p>
                        </div>
                        <a
                          href={buildPackageWhatsAppUrl({
                            kategori: "Cetak Banner 290gr Saja (Tanpa Stand)",
                            paket: "Cetak Flexi 290gr",
                            ukuran: item.size,
                            harga: priceText,
                          })}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => playSound("primary")}
                          className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-[#1B0D36] px-4 text-xs font-semibold text-white transition-colors hover:border-select/80 hover:text-lilac active:scale-[0.97]"
                        >
                          <MessageCircle
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>Pesan Paket Ini</span>
                        </a>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Sub-bagian C */}
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] border border-lilac/30 bg-[#1B0D36] text-lilac">
                    <Tag className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-lilac">
                      Sub-bagian C
                    </p>
                    <h4 className="font-display text-lg font-bold text-white sm:text-xl">
                      Jual Rangka Stand X-Banner Saja (60 × 160 cm)
                    </h4>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {STAND_ONLY_GROUPS.map((group) => (
                    <div
                      key={group.id}
                      className="rounded-[20px] border border-white/12 bg-[#160A2B]/90 p-5 sm:p-6"
                    >
                      <span className="inline-block rounded-full border border-lilac/30 bg-violet/25 px-3 py-1 text-xs font-medium text-lilac">
                        {group.badge}
                      </span>
                      <h5 className="mt-3 font-display text-xl font-bold text-white">
                        {group.title}
                      </h5>
                      <p className="mt-1.5 text-sm text-white/75">
                        {group.description}
                      </p>

                      <div className="mt-5 space-y-2.5">
                        {group.tiers.map((tier) => (
                          <div
                            key={tier.qtyLabel}
                            className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-white/10 bg-[#1B0D36] px-4 py-3"
                          >
                            <div>
                              <p className="text-xs font-medium text-white/75">
                                {tier.qtyLabel}
                              </p>
                              <p className="font-display text-base font-bold tabular-nums text-white sm:text-lg">
                                {tier.priceDisplay}
                              </p>
                            </div>
                            <a
                              href={buildPackageWhatsAppUrl({
                                kategori: "Rangka Stand X-Banner Saja",
                                paket: `${group.title} – ${tier.qtyLabel}`,
                                ukuran: "60 × 160 cm",
                                harga: tier.priceDisplay,
                              })}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => playSound("primary")}
                              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 bg-[#160A2B] px-4 text-xs font-semibold text-white transition-colors hover:border-select/80 hover:text-lilac active:scale-[0.97]"
                            >
                              <MessageCircle
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              <span>Pesan Paket Ini</span>
                            </a>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: ADD-ONS & UPGRADE OPSIONAL */}
          {activeTab === "addons" && (
            <div className="space-y-6">
              {/* Highlight Card — Promo Bundling Foto Sidang / Grup */}
              <div className="rounded-[24px] border border-select/65 bg-[#1B0D36] p-6 sm:p-8">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-lilac/40 bg-violet/35 px-3 py-1 text-xs font-semibold text-lilac">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{BUNDLING_PHOTO_PROMO.badge}</span>
                      </span>
                    </div>

                    <h4 className="heading-glow font-display text-2xl font-bold text-white sm:text-3xl">
                      {BUNDLING_PHOTO_PROMO.title}
                    </h4>

                    <p className="max-w-[60ch] text-sm leading-relaxed text-white/85 sm:text-base">
                      {BUNDLING_PHOTO_PROMO.description}
                    </p>

                    <ul className="space-y-2 text-sm text-white/90">
                      {BUNDLING_PHOTO_PROMO.highlights.map((point, idx) => (
                        <li key={idx} className="flex gap-2.5">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet text-white">
                            <Check className="h-3 w-3" aria-hidden="true" />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col justify-between rounded-[20px] border border-white/12 bg-[#160A2B] p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-lilac">
                        <Camera className="h-4 w-4" aria-hidden="true" />
                        <span>Harga Tambahan Bundling</span>
                      </div>
                      <div className="mt-3 flex flex-wrap items-baseline gap-3">
                        <span className="font-display text-3xl font-bold tabular-nums text-white sm:text-4xl">
                          {BUNDLING_PHOTO_PROMO.promoPrice}
                        </span>
                        <span className="text-base font-medium tabular-nums text-white/55 line-through">
                          {BUNDLING_PHOTO_PROMO.normalPrice}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs font-medium text-select">
                        Hemat Rp40.000 dari harga normal Rp199.000
                      </p>
                    </div>

                    <div className="mt-6 space-y-2.5">
                      <a
                        href={buildPackageWhatsAppUrl({
                          kategori: "Add-ons & Promo Bundling",
                          paket: BUNDLING_PHOTO_PROMO.title,
                          opsi: "Sesi foto 1 jam + semua file via Google Drive",
                          harga: BUNDLING_PHOTO_PROMO.promoPrice,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => playSound("primary")}
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-ink transition-colors hover:bg-mist active:scale-[0.97]"
                      >
                        <MessageCircle
                          className="h-4 w-4 text-violet"
                          aria-hidden="true"
                        />
                        <span>Pesan Paket Ini</span>
                      </a>
                      <Link
                        href="/layanan/foto-wisuda"
                        onClick={() => playSound("primary")}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border border-white/15 bg-[#1B0D36] px-5 text-xs font-medium text-white/90 transition-colors hover:border-select/80 hover:text-lilac"
                      >
                        <span>Lihat detail layanan Foto Wisuda</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Other Optional Upgrades */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {ADDON_ITEMS.map((addon) => (
                  <div
                    key={addon.id}
                    className={cn(
                      "flex flex-col justify-between rounded-[20px] border bg-[#160A2B]/90 p-5 transition-colors hover:border-select/70 sm:p-6",
                      addon.badge ? "border-lilac/35" : "border-white/12"
                    )}
                  >
                    <div>
                      {addon.badge && (
                        <span className="mb-3 inline-block rounded-full border border-lilac/35 bg-violet/25 px-3 py-1 text-xs font-semibold text-lilac">
                          {addon.badge}
                        </span>
                      )}
                      <h4 className="font-display text-lg font-bold text-white">
                        {addon.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                        {addon.description}
                      </p>

                      <div className="mt-4 space-y-2">
                        {addon.prices.map((p) => (
                          <div
                            key={p.label}
                            className="flex items-center justify-between gap-2 rounded-[12px] border border-white/10 bg-[#1B0D36] px-3.5 py-2.5 text-sm"
                          >
                            <span className="text-white/80">{p.label}</span>
                            <span className="font-display font-bold tabular-nums text-white">
                              {p.priceText}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <a
                      href={buildPackageWhatsAppUrl({
                        kategori: "Add-ons & Upgrade Opsional",
                        paket: addon.title,
                        ukuran:
                          addon.prices.length > 1
                            ? addon.prices.map((p) => p.label).join(" / ")
                            : undefined,
                        harga: addon.prices
                          .map((p) =>
                            addon.prices.length > 1
                              ? `${p.label}: ${p.priceText}`
                              : p.priceText
                          )
                          .join(" | "),
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playSound("primary")}
                      className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-[#1B0D36] px-4 text-xs font-semibold text-white transition-colors hover:border-select/80 hover:text-lilac active:scale-[0.97]"
                    >
                      <MessageCircle
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <span>Pesan Paket Ini</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
