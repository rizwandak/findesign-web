"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MessageCircle, Search, X } from "lucide-react";
import { ASSETS, STUDIO } from "@/data/profile";
import {
  CHIP_SERVICES,
  SERVICES,
  searchServices,
  type ServiceItem,
} from "@/data/services";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { AssetImage } from "@/components/ui/AssetImage";
import { LanguageToggle } from "@/components/interactive/LanguageToggle";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";
import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

const TYPEWRITER_PHRASES = ["findesign.studios.", "Rizwanda's Portfolio."];

function TypewriterBrand() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [text, setText] = useState(TYPEWRITER_PHRASES[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = TYPEWRITER_PHRASES[phraseIdx];
    let delay = deleting ? 45 : 75;

    if (!deleting && text === current) {
      delay = 2000;
    } else if (deleting && text === "") {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setPhraseIdx((prev) => (prev + 1) % TYPEWRITER_PHRASES.length);
      } else if (deleting) {
        setText(current.slice(0, text.length - 1));
      } else {
        setText(current.slice(0, text.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, phraseIdx]);

  return (
    <span className="relative mx-auto mt-1.5 inline-flex max-w-full items-center border-2 border-select px-2.5 py-0.5 sm:px-3">
      {/* Figma corner handles */}
      <span
        aria-hidden="true"
        className="absolute -top-1.5 -left-1.5 h-2 w-2 border-2 border-select bg-white"
      />
      <span
        aria-hidden="true"
        className="absolute -top-1.5 -right-1.5 h-2 w-2 border-2 border-select bg-white"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-1.5 -left-1.5 h-2 w-2 border-2 border-select bg-white"
      />
      <span
        aria-hidden="true"
        className="absolute -right-1.5 -bottom-1.5 h-2 w-2 border-2 border-select bg-white"
      />
      <span
        style={{
          backgroundImage:
            "linear-gradient(90deg, #EDE9FE 0%, #D8B4FE 32%, #A855F7 68%, #C084FC 100%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          textShadow: "none",
        }}
        className="min-h-[1.15em] whitespace-nowrap"
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        className="animate-cursor-blink ml-1 inline-block h-[0.9em] w-[2px] rounded-full bg-lilac"
      />
    </span>
  );
}

function CompactServiceCard({
  service,
  locale,
  orderLabel,
  detailLabel,
  onAction,
}: {
  service: ServiceItem;
  locale: "id" | "en";
  orderLabel: string;
  detailLabel: string;
  onAction: () => void;
}) {
  return (
    <div className="liquid-glass-card flex items-center gap-3 rounded-[16px] p-2.5 text-left transition-transform duration-150 hover:-translate-y-0.5 sm:p-3">
      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[12px] sm:h-[72px] sm:w-[72px]">
        <AssetImage
          src={service.images[0]?.src}
          alt={service.images[0]?.alt[locale] ?? service.name[locale]}
          sample={service.images[0]?.sample}
          aspectClass="aspect-square"
          sizes="80px"
          className="h-full w-full rounded-[12px]"
        />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h2 className="truncate font-display text-sm font-bold text-white sm:text-base">
            {service.name[locale]}
          </h2>
        </div>
        <p className="text-xs font-semibold text-lilac sm:text-sm">
          {service.price[locale]}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <a
            href={buildQuickWhatsAppUrl(service.name[locale], locale)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onAction}
            className="inline-flex min-h-[30px] items-center gap-1 rounded-full bg-white px-3 text-[11px] font-semibold text-ink transition-colors hover:bg-mist"
          >
            <MessageCircle className="h-3 w-3 text-violet" aria-hidden="true" />
            <span>{orderLabel}</span>
          </a>

          {service.hasPage && (
            <Link
              href={`/layanan/${service.slug}`}
              onClick={onAction}
              className="inline-flex min-h-[30px] items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3 text-[11px] font-medium text-white transition-colors hover:bg-white/20"
            >
              <span>{detailLabel}</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const { locale, t, playSound } = usePortfolio();
  const [query, setQuery] = useState("");
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const searchResults = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return [];
    return searchServices(trimmed, locale);
  }, [query, locale]);

  const displayedServices: ServiceItem[] = useMemo(() => {
    if (activeSlug) {
      const found = SERVICES.find((s) => s.slug === activeSlug);
      return found ? [found] : [];
    }
    if (query.trim()) {
      return searchResults;
    }
    return [];
  }, [activeSlug, query, searchResults]);

  const hasQuery = query.trim().length > 0;
  const showNoResults = hasQuery && displayedServices.length === 0;

  const handleSelectChip = (service: ServiceItem) => {
    playSound("service");
    if (activeSlug === service.slug) {
      setActiveSlug(null);
      setQuery("");
      return;
    }
    setActiveSlug(service.slug);
    setQuery(service.chipLabel?.[locale] ?? service.name[locale]);
  };

  const handleClear = () => {
    setQuery("");
    setActiveSlug(null);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      handleClear();
    }
  };

  return (
    <section
      id="layanan"
      className="relative flex min-h-screen w-full flex-col overflow-hidden text-white"
    >
      {/* GPU-light radial aurora blobs (no heavy CSS blur filter!) */}
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle, rgba(168,85,247,0.34) 0%, rgba(168,85,247,0.08) 45%, transparent 70%)",
        }}
        className="hero-aurora-a pointer-events-none absolute -top-36 -left-36 z-0 h-[560px] w-[560px] rounded-full sm:h-[700px] sm:w-[700px]"
      />
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle, rgba(196,181,253,0.28) 0%, rgba(196,181,253,0.07) 45%, transparent 70%)",
        }}
        className="hero-aurora-b pointer-events-none absolute -right-40 -bottom-36 z-0 h-[560px] w-[560px] rounded-full sm:h-[720px] sm:w-[720px]"
      />
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.16) 0%, rgba(56,189,248,0.04) 48%, transparent 70%)",
        }}
        className="hero-aurora-c pointer-events-none absolute top-1/3 left-1/3 z-0 h-[420px] w-[420px] rounded-full sm:h-[520px] sm:w-[520px]"
      />

      <div
        aria-hidden="true"
        className="hero-pattern pointer-events-none absolute inset-0 z-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="hero-grain pointer-events-none absolute inset-0 z-0"
      />

      {/* Transparent rings & Figma pen-tool decorative curve */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 z-0 h-[400px] w-[400px] rounded-full border border-white/12 sm:h-[520px] sm:w-[520px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -left-24 z-0 h-[340px] w-[340px] rounded-full border border-lilac/15"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 600 180"
        fill="none"
        className="pointer-events-none absolute bottom-6 left-1/2 z-0 hidden w-[600px] -translate-x-1/2 opacity-20 md:block"
      >
        <path
          d="M20 150 C 180 10, 420 170, 580 30"
          stroke="#C4B5FD"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <circle cx="20" cy="150" r="4" fill="#38BDF8" />
        <circle cx="580" cy="30" r="4" fill="#38BDF8" />
      </svg>

      {/* Decorative multiplayer cursor "Rizwanda" */}
      <motion.div
        aria-hidden="true"
        initial={{ x: 0, y: 0 }}
        animate={{ x: [0, 22, -10, 0], y: [0, -14, 10, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-[26%] right-[10%] z-10 hidden items-start md:flex"
      >
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 3L19 10.5L12.2 12.6L9.5 19.5L4 3Z"
            fill="#38BDF8"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
        <span className="ml-1 mt-3 rounded-full bg-select px-2.5 py-0.5 text-[11px] font-medium text-ink shadow">
          Rizwanda
        </span>
      </motion.div>

      <Container className="relative z-10 flex flex-1 flex-col pt-5 pb-10 sm:pt-6 sm:pb-12">
        {/* Top Hero Bar */}
        <div className="flex items-center justify-center gap-3 sm:justify-between">
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-2.5 rounded-full text-white transition-opacity hover:opacity-90"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ASSETS.logo}
              alt="Logo FinDesign Studios"
              width={28}
              height={28}
              className="h-7 w-7 shrink-0"
            />
            <span className="font-display text-lg font-bold tracking-tight">
              {STUDIO.name}
            </span>
          </Link>

          <div className="hidden items-center gap-2 sm:flex">
            <LanguageToggle tone="glass" />
            <a
              href={buildQuickWhatsAppUrl(undefined, locale)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playSound("primary")}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-ink shadow-md transition-all duration-150 hover:bg-mist active:scale-[0.97]"
            >
              <MessageCircle className="h-4 w-4 text-violet" aria-hidden="true" />
              <span>{t.common.contact}</span>
            </a>
          </div>
        </div>

        {/* Center Hero Block — tightened so results fit above the fold */}
        <div className="mx-auto my-auto w-full max-w-4xl pt-6 text-center sm:pt-8">
          <h1 className="heading-glow mx-auto font-display text-[clamp(1.65rem,4.1vw,2.75rem)] leading-[1.15] font-bold tracking-[-0.025em] text-white">
            <span className="block">{t.hero.titleLine1}</span>
            <TypewriterBrand />
            <span className="mt-1.5 block">{t.hero.titleLine2}</span>
          </h1>

          <p className="mx-auto mt-3 max-w-[56ch] text-sm leading-relaxed text-white/82 sm:text-base">
            {t.hero.subtitle}
          </p>

          {/* Compact Search Pill */}
          <div className="relative mx-auto mt-5 max-w-[580px]">
            <label htmlFor="service-search" className="sr-only">
              {t.hero.searchLabel}
            </label>
            <div className="relative flex items-center">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-4 h-4 w-4 text-slate"
              />
              <input
                ref={inputRef}
                id="service-search"
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveSlug(null);
                }}
                onKeyDown={handleKeyDown}
                placeholder={t.hero.searchPlaceholder}
                className="h-[50px] w-full rounded-full bg-white pr-12 pl-11 text-sm text-ink shadow-[0_18px_40px_-14px_rgba(22,10,43,0.6)] placeholder:text-slate/75 focus:outline-none focus:ring-2 focus:ring-select sm:text-base"
              />
              {hasQuery && (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label={t.hero.clearSearch}
                  className="absolute right-1.5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-slate transition-colors hover:bg-mist hover:text-ink"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Compact Liquid Glass Chips */}
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
            {CHIP_SERVICES.map((service) => {
              const isActive = activeSlug === service.slug;
              return (
                <button
                  key={service.slug}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSelectChip(service)}
                  className={cn(
                    "min-h-[38px] cursor-pointer rounded-full px-4 text-xs font-medium transition-all duration-150 active:scale-[0.97] sm:text-sm",
                    isActive
                      ? "bg-white text-ink shadow-md"
                      : "liquid-glass text-white hover:bg-white/25"
                  )}
                >
                  {service.chipLabel?.[locale] ?? service.name[locale]}
                </button>
              );
            })}
          </div>

          {/* Compact Multi-Result Grid (fits 4+ results efficiently above the fold) */}
          <AnimatePresence mode="wait">
            {displayedServices.length > 0 && (
              <motion.div
                key={displayedServices.map((s) => s.slug).join("-")}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.24, ease: MOTION_EASE }}
                className={cn(
                  "mx-auto mt-5 grid gap-3",
                  displayedServices.length === 1
                    ? "max-w-[460px] grid-cols-1"
                    : "max-w-[820px] grid-cols-1 sm:grid-cols-2"
                )}
              >
                {displayedServices.map((service) => (
                  <CompactServiceCard
                    key={service.slug}
                    service={service}
                    locale={locale}
                    orderLabel={t.common.orderWa}
                    detailLabel={t.common.seeDetail}
                    onAction={() => playSound("primary")}
                  />
                ))}
              </motion.div>
            )}

            {showNoResults && (
              <motion.div
                key="no-results"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.22, ease: MOTION_EASE }}
                className="liquid-glass-card mx-auto mt-5 max-w-[480px] rounded-[18px] p-4 text-center"
              >
                <p className="font-display text-base font-bold text-white">
                  {t.hero.noResultsTitle} “{query.trim()}”
                </p>
                <p className="mt-1 text-xs text-white/80 sm:text-sm">
                  {t.hero.noResultsDesc}
                </p>
                <a
                  href={buildQuickWhatsAppUrl(`"${query.trim()}"`, locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound("primary")}
                  className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-white px-5 text-xs font-semibold text-ink hover:bg-mist"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-violet" aria-hidden="true" />
                  <span>{t.common.askWa}</span>
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
