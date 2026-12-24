"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  MessageCircle,
  Search,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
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
import { REVEAL_TRANSITION } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const { locale, t, soundEnabled, toggleSound, playSound } = usePortfolio();
  const [query, setQuery] = useState("");
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  const searchResults = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return [];
    return searchServices(trimmed, locale);
  }, [query, locale]);

  const activeService: ServiceItem | null = useMemo(() => {
    if (activeSlug) {
      return SERVICES.find((s) => s.slug === activeSlug) ?? null;
    }
    if (query.trim() && searchResults.length === 1) {
      return searchResults[0];
    }
    return null;
  }, [activeSlug, query, searchResults]);

  const hasQuery = query.trim().length > 0;
  const showNoResults = hasQuery && searchResults.length === 0 && !activeSlug;
  const showResultsList = hasQuery && searchResults.length > 0 && !activeService;

  const handleSelectChip = (service: ServiceItem) => {
    playSound("service");
    if (activeSlug === service.slug) {
      setActiveSlug(null);
      setQuery("");
      return;
    }
    setActiveSlug(service.slug);
    setQuery(service.chipLabel?.[locale] ?? service.name[locale]);
    setHighlightIndex(-1);
  };

  const handleSelectResult = (service: ServiceItem) => {
    playSound("service");
    setActiveSlug(service.slug);
    setQuery(service.name[locale]);
    setHighlightIndex(-1);
  };

  const handleClear = () => {
    setQuery("");
    setActiveSlug(null);
    setHighlightIndex(-1);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      handleClear();
      return;
    }
    if (!searchResults.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveSlug(null);
      setHighlightIndex((prev) => (prev + 1) % searchResults.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveSlug(null);
      setHighlightIndex((prev) =>
        prev <= 0 ? searchResults.length - 1 : prev - 1
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target =
        highlightIndex >= 0 ? searchResults[highlightIndex] : searchResults[0];
      if (target) handleSelectResult(target);
    }
  };

  return (
    <section
      id="layanan"
      className="relative flex min-h-screen w-full flex-col overflow-hidden text-white"
    >
      {/* Static softer grain + Figma grid/dot pattern filling the entire hero */}
      <div
        aria-hidden="true"
        className="hero-pattern pointer-events-none absolute inset-0 z-0 opacity-65"
      />
      <div
        aria-hidden="true"
        className="hero-grain pointer-events-none absolute inset-0 z-0"
      />
      {/* Subtle neon-yellow ambient light blended with purple hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 z-0 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FACC15]/12 blur-[120px]"
      />

      {/* Transparent rings & Figma pen-tool decorative shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 z-0 h-[440px] w-[440px] rounded-full border border-white/12 sm:h-[560px] sm:w-[560px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -left-24 z-0 h-[360px] w-[360px] rounded-full border border-lilac/15"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 600 180"
        fill="none"
        className="pointer-events-none absolute bottom-10 left-1/2 z-0 hidden w-[640px] -translate-x-1/2 opacity-25 md:block"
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
        animate={{ x: [0, 26, -12, 0], y: [0, -18, 12, 0] }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute top-[28%] right-[12%] z-10 hidden md:flex items-start"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          className="drop-shadow"
        >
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

      <Container className="relative z-10 flex flex-1 flex-col pt-7 pb-16 sm:pt-9 sm:pb-24">
        {/* Top Hero Bar: centered logo on mobile; controls move to FloatingNavOrb on mobile */}
        <div className="flex items-center justify-center sm:justify-between gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full text-white transition-opacity hover:opacity-90"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ASSETS.logo}
              alt="Logo FinDesign Studios"
              width={32}
              height={32}
              className="h-8 w-8 shrink-0"
            />
            <span className="font-display text-lg font-bold tracking-tight sm:text-xl">
              {STUDIO.name}
            </span>
          </Link>

          <div className="hidden items-center gap-2 sm:flex">
            <LanguageToggle tone="glass" />

            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? t.common.soundOn : t.common.soundOff}
              title={soundEnabled ? t.common.soundOn : t.common.soundOff}
              className="liquid-glass inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:bg-white/25"
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4 opacity-80" aria-hidden="true" />
              )}
            </button>

            <a
              href={buildQuickWhatsAppUrl(undefined, locale)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playSound("primary")}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-ink shadow-md transition-all duration-150 hover:bg-mist active:scale-[0.97]"
            >
              <MessageCircle className="h-4 w-4 text-violet" aria-hidden="true" />
              <span>{t.common.contact}</span>
            </a>
          </div>
        </div>

        {/* Center Hero Headline */}
        <div className="mx-auto my-auto w-full max-w-3xl pt-10 text-center sm:pt-14">
          <h1 className="heading-glow mx-auto font-display text-[clamp(1.75rem,7.2vw,3.85rem)] leading-[1.15] font-bold tracking-[-0.03em] text-white">
            <span className="block">{t.hero.titleLine1}</span>
            <span className="relative mx-auto mt-2 inline-block max-w-full border-2 border-select px-2.5 py-0.5 text-lilac sm:px-3">
              {/* Figma corner handles */}
              <span
                aria-hidden="true"
                className="absolute -top-1.5 -left-1.5 h-2.5 w-2.5 border-2 border-select bg-white"
              />
              <span
                aria-hidden="true"
                className="absolute -top-1.5 -right-1.5 h-2.5 w-2.5 border-2 border-select bg-white"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 -left-1.5 h-2.5 w-2.5 border-2 border-select bg-white"
              />
              <span
                aria-hidden="true"
                className="absolute -right-1.5 -bottom-1.5 h-2.5 w-2.5 border-2 border-select bg-white"
              />
              {t.hero.titleBrand}
            </span>
            <span className="mt-2.5 block">{t.hero.titleLine2}</span>
          </h1>

          <p className="mx-auto mt-5 max-w-[60ch] text-base leading-relaxed text-white/85 sm:text-lg">
            {t.hero.subtitle}
          </p>

          {/* Search Pill 60px */}
          <div className="relative mx-auto mt-9 max-w-[640px]">
            <label htmlFor="service-search" className="sr-only">
              {t.hero.searchLabel}
            </label>
            <div className="relative flex items-center">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-5 h-5 w-5 text-slate"
              />
              <input
                ref={inputRef}
                id="service-search"
                type="text"
                role="combobox"
                aria-expanded={showResultsList}
                aria-controls="service-search-listbox"
                aria-autocomplete="list"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveSlug(null);
                  setHighlightIndex(-1);
                }}
                onKeyDown={handleKeyDown}
                placeholder={t.hero.searchPlaceholder}
                className="h-[60px] w-full rounded-full bg-white pr-14 pl-13 text-base text-ink shadow-[0_22px_50px_-16px_rgba(22,10,43,0.6)] placeholder:text-slate/75 focus:outline-none focus:ring-2 focus:ring-select"
              />
              {hasQuery && (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label={t.hero.clearSearch}
                  className="absolute right-2.5 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-slate transition-colors hover:bg-mist hover:text-ink"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Search Dropdown Listbox */}
            <AnimatePresence>
              {showResultsList && (
                <motion.ul
                  id="service-search-listbox"
                  role="listbox"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={REVEAL_TRANSITION}
                  className="mt-2.5 overflow-hidden rounded-[20px] bg-white p-2 text-left text-ink shadow-[0_24px_56px_-18px_rgba(22,10,43,0.65)]"
                >
                  {searchResults.map((service, idx) => (
                    <li
                      key={service.slug}
                      role="option"
                      aria-selected={idx === highlightIndex}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectResult(service)}
                        onMouseEnter={() => setHighlightIndex(idx)}
                        className={cn(
                          "flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-3 text-left transition-colors",
                          idx === highlightIndex ? "bg-mist" : "hover:bg-mist/70"
                        )}
                      >
                        <div>
                          <p className="text-sm font-semibold text-ink">
                            {service.name[locale]}
                          </p>
                          <p className="text-xs text-slate">
                            {service.price[locale]}
                          </p>
                        </div>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-violet"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          {/* Liquid Glass Chips */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            {CHIP_SERVICES.map((service) => {
              const isActive = activeSlug === service.slug;
              return (
                <button
                  key={service.slug}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSelectChip(service)}
                  className={cn(
                    "min-h-[44px] cursor-pointer rounded-full px-5 text-sm font-medium transition-all duration-150 active:scale-[0.97]",
                    isActive
                      ? "bg-white text-ink shadow-lg"
                      : "liquid-glass text-white hover:bg-white/25"
                  )}
                >
                  {service.chipLabel?.[locale] ?? service.name[locale]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Service Result Panel (Liquid Glass Card) */}
        <AnimatePresence mode="wait">
          {activeService && (
            <motion.div
              key={activeService.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={REVEAL_TRANSITION}
              className="liquid-glass-card mx-auto mt-9 max-w-[780px] rounded-[22px] p-5 text-left sm:p-6"
            >
              <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-[220px_1fr]">
                <AssetImage
                  src={activeService.images[0]?.src}
                  alt={
                    activeService.images[0]?.alt[locale] ??
                    activeService.name[locale]
                  }
                  sample={activeService.images[0]?.sample}
                  aspectClass="aspect-square"
                  sizes="240px"
                />

                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-white">
                        {activeService.name[locale]}
                      </h2>
                      <p className="mt-1 text-lg font-semibold text-lilac">
                        {activeService.price[locale]}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleClear}
                      aria-label={t.hero.clearSearch}
                      className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                    {activeService.shortDesc[locale]}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <a
                      href={buildQuickWhatsAppUrl(
                        activeService.name[locale],
                        locale
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playSound("primary")}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-ink shadow transition-all hover:bg-mist active:scale-[0.97]"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-violet"
                        aria-hidden="true"
                      />
                      <span>{t.common.orderWa}</span>
                    </a>

                    {activeService.hasPage && (
                      <Link
                        href={`/layanan/${activeService.slug}`}
                        onClick={() => playSound("primary")}
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 text-sm font-medium text-white transition-colors hover:bg-white/20"
                      >
                        <span>{t.common.seeDetail}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {showNoResults && (
            <motion.div
              key="no-results"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={REVEAL_TRANSITION}
              className="liquid-glass-card mx-auto mt-9 max-w-[560px] rounded-[22px] p-6 text-center"
            >
              <p className="font-display text-lg font-bold text-white">
                {t.hero.noResultsTitle} “{query.trim()}”
              </p>
              <p className="mt-2 text-sm text-white/85">{t.hero.noResultsDesc}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                <a
                  href={buildQuickWhatsAppUrl(`"${query.trim()}"`, locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound("primary")}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-ink transition-colors hover:bg-mist"
                >
                  <MessageCircle
                    className="h-4 w-4 text-violet"
                    aria-hidden="true"
                  />
                  <span>{t.common.askWa}</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </section>
  );
}
