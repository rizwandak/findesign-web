"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  Layers,
  MessageCircle,
  Monitor,
  ShieldCheck,
  ShoppingBag,
  Store,
} from "lucide-react";
import type { CaseStudyItem } from "@/data/case-studies";
import {
  FILKOM_MERCH_STORY,
  type FilkomScreenGroup,
  type FilkomScreenItem,
} from "@/data/filkom-merchandise";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { AssetImage } from "@/components/ui/AssetImage";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";
import { CaseStudyBottomSection, CaseStudyTopBar } from "./CaseStudyChrome";
import { cn } from "@/lib/utils";

type ScreenFilter = "all" | FilkomScreenGroup;

export function FilkomMerchandiseView({ study }: { study: CaseStudyItem }) {
  const { locale, playSound, scrollToSection } = usePortfolio();
  const prefersReducedMotion = useReducedMotion();
  const story = FILKOM_MERCH_STORY;

  const [activeFilter, setActiveFilter] = useState<ScreenFilter>("all");
  const [selectedScreenId, setSelectedScreenId] = useState<string>(
    story.screens[0].id
  );

  const filteredScreens: FilkomScreenItem[] =
    activeFilter === "all"
      ? story.screens
      : story.screens.filter((screen) => screen.group === activeFilter);

  const activeIndex = Math.max(
    0,
    filteredScreens.findIndex((screen) => screen.id === selectedScreenId)
  );
  const activeScreen = filteredScreens[activeIndex] ?? story.screens[0];

  const handleFilterChange = (nextFilter: ScreenFilter) => {
    setActiveFilter(nextFilter);
    const nextList =
      nextFilter === "all"
        ? story.screens
        : story.screens.filter((screen) => screen.group === nextFilter);
    if (
      nextList.length > 0 &&
      !nextList.some((screen) => screen.id === selectedScreenId)
    ) {
      setSelectedScreenId(nextList[0].id);
    }
    playSound("service");
  };

  const handleSelectScreen = (id: string) => {
    setSelectedScreenId(id);
    playSound("primary");
  };

  const handleStep = (direction: -1 | 1) => {
    if (filteredScreens.length <= 1) return;
    const nextIndex =
      (activeIndex + direction + filteredScreens.length) %
      filteredScreens.length;
    setSelectedScreenId(filteredScreens[nextIndex].id);
    playSound("primary");
  };

  const storefrontCount = story.screens.filter(
    (s) => s.group === "storefront"
  ).length;
  const adminCount = story.screens.filter((s) => s.group === "admin").length;

  const filterOptions: {
    id: ScreenFilter;
    label: string;
    count: number;
  }[] = [
    {
      id: "all",
      label: locale === "id" ? "Semua" : "All",
      count: story.screens.length,
    },
    {
      id: "storefront",
      label: locale === "id" ? "Sisi Pembeli" : "Buyer Side",
      count: storefrontCount,
    },
    {
      id: "admin",
      label: locale === "id" ? "Panel Admin" : "Admin Panel",
      count: adminCount,
    },
  ];

  return (
    <>
      {/* 1. Hero — Full-Screen 100svh Centered Copy */}
      <section className="bg-hero-gradient relative flex min-h-[100svh] flex-col justify-between overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="hero-pattern pointer-events-none absolute inset-0 z-0 opacity-45"
        />
        <Container className="relative z-10 flex flex-1 flex-col justify-between pt-6 pb-10 sm:pt-8 sm:pb-12">
          <CaseStudyTopBar />

          <div className="my-auto flex flex-col items-center py-12 text-center">
            <p className="text-xs font-medium text-lilac sm:text-sm">
              {study.year} · {study.client}
            </p>

            <h1 className="heading-glow mt-3 max-w-3xl font-display text-[clamp(2.1rem,5vw,3.5rem)] leading-[1.08] font-bold tracking-tight text-white">
              {study.title[locale]}
            </h1>

            <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-white/90 sm:text-base">
              {story.heroHook[locale]}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {study.liveUrl && (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-zinc-950 shadow-lg transition-colors hover:bg-zinc-200 active:scale-[0.97]"
                >
                  <span>
                    {locale === "id"
                      ? "Kunjungi filkommerch.com"
                      : "Visit filkommerch.com"}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={buildQuickWhatsAppUrl(study.title[locale], locale)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound("primary")}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/30 bg-black/35 px-5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-black/55 active:scale-[0.97]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>
                  {locale === "id"
                    ? "Diskusi proyek serupa"
                    : "Discuss a similar project"}
                </span>
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              aria-label={
                locale === "id"
                  ? "Gulir ke ringkasan studi kasus"
                  : "Scroll to case study overview"
              }
              onClick={() => {
                playSound("primary");
                scrollToSection("ringkasan");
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

      {/* 2. Cover & Record Metrics — Scroll Revealed */}
      <section
        id="ringkasan"
        className="bg-elegant-dark scroll-mt-6 border-t border-white/10 py-12 text-white sm:py-16"
      >
        <Container className="space-y-8">
          {/* Figma-style Browser Frame Cover */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-[22px] border border-white/15 bg-[#160A2B]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#1B0D36] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2.5 text-sm font-medium text-white/85">
                <Monitor className="h-4 w-4 text-lilac" aria-hidden="true" />
                <span>filkommerch.com</span>
              </div>
              <span className="text-xs text-white/65">
                {locale === "id" ? "Tangkapan layar utama" : "Main storefront preview"}
              </span>
            </div>
            <AssetImage
              src={study.image}
              alt={study.title[locale]}
              aspectClass="aspect-[16/9]"
              sizes="(max-width: 1080px) 100vw, 1080px"
              priority
              className="rounded-none bg-[#1B0D36]"
            />
          </motion.div>

          {/* 4 Record Metrics */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {story.metrics.map((metric, idx) => (
              <motion.div
                key={metric.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.48,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col rounded-[18px] border border-white/12 bg-[#160A2B]/90 p-5"
              >
                <p className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {metric.value[locale]}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-lilac">
                  {metric.label[locale]}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/75">
                  {metric.detail[locale]}
                </p>
              </motion.div>
            ))}
          </div>

          {/* 4-Column Metadata Strip */}
          <div className="grid grid-cols-1 gap-4 rounded-[20px] border border-white/12 bg-[#1B0D36] p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
            {story.metaFacts.map((fact) => (
              <div key={fact.id} className="space-y-1">
                <p className="text-xs font-medium text-lilac">
                  {fact.label[locale]}
                </p>
                <p className="text-sm leading-relaxed font-medium text-white">
                  {fact.value[locale]}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Chapter 01 — Latar Belakang */}
      <section
        id="latar-belakang"
        className="bg-elegant-alt scroll-mt-6 border-t border-white/10 py-14 text-white sm:py-20"
      >
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div className="space-y-4">
              <p className="text-sm font-medium text-lilac">
                01 · {story.originStory.eyebrow[locale]}
              </p>
              <h2 className="heading-glow font-display text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl">
                {story.originStory.heading[locale]}
              </h2>
              <div className="space-y-4 pt-2">
                {story.originStory.paragraphs[locale].map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="max-w-[65ch] text-base leading-relaxed text-white/85"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="rounded-[22px] border border-white/12 bg-[#160A2B]/90 p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-lilac">
                <Layers className="h-5 w-5" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-white">
                  {story.originStory.pillarsTitle[locale]}
                </h3>
              </div>
              <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-white/75">
                {story.originStory.pillarsSubtitle[locale]}
              </p>

              <ol className="mt-6 space-y-3">
                {story.originStory.skillPillars.map((pillar) => (
                  <li
                    key={pillar.id}
                    className="flex gap-4 rounded-[16px] border border-white/10 bg-[#1B0D36] p-4"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-select/60 bg-[#160A2B] font-display text-xs font-bold text-select">
                      {pillar.number}
                    </span>
                    <div>
                      <h4 className="font-display text-base font-bold text-white">
                        {pillar.title[locale]}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-white/75">
                        {pillar.description[locale]}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Chapter 02 — GForm ke Website */}
      <section
        id="transformasi"
        className="bg-elegant-dark scroll-mt-6 border-t border-white/10 py-14 text-white sm:py-20"
      >
        <Container className="space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-medium text-lilac">
              02 · {story.transformation.eyebrow[locale]}
            </p>
            <h2 className="heading-glow font-display text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl">
              {story.transformation.heading[locale]}
            </h2>
            <p className="max-w-[65ch] text-base leading-relaxed text-white/85">
              {story.transformation.intro[locale]}
            </p>
          </div>

          {/* Before / After Comparison */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Batch 1 */}
            <div className="flex flex-col rounded-[22px] border border-white/12 bg-[#1B0D36] p-6 sm:p-8">
              <span className="w-fit rounded-full border border-white/15 bg-[#160A2B] px-3 py-1 text-xs font-medium text-white/85">
                {story.transformation.batch1.badge[locale]}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-white">
                {story.transformation.batch1.title[locale]}
              </h3>
              <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-white/80">
                {story.transformation.batch1.subtitle[locale]}
              </p>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-white/85 sm:text-base">
                {story.transformation.batch1.points[locale].map((point, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#160A2B] text-xs font-semibold text-white/80">
                      {idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Batch 2 */}
            <div className="flex flex-col rounded-[22px] border border-select/50 bg-[#160A2B]/90 p-6 sm:p-8">
              <span className="w-fit rounded-full border border-lilac/40 bg-violet/35 px-3 py-1 text-xs font-medium text-white">
                {story.transformation.batch2.badge[locale]}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-white">
                {story.transformation.batch2.title[locale]}
              </h3>
              <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-white/80">
                {story.transformation.batch2.subtitle[locale]}
              </p>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-white sm:text-base">
                {story.transformation.batch2.points[locale].map((point, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet text-white">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Horizontal Stacked Proportion Bar (~75% vs ~25%) */}
          <div className="rounded-[22px] border border-white/12 bg-[#160A2B]/90 p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                {story.transformation.comparisonBar.title[locale]}
              </h3>
              <span className="text-sm font-medium text-lilac">
                {story.transformation.comparisonBar.webPercent}% /{" "}
                {story.transformation.comparisonBar.nonWebPercent}%
              </span>
            </div>

            <div
              role="img"
              aria-label={`${story.transformation.comparisonBar.webLabel[locale]}, ${story.transformation.comparisonBar.nonWebLabel[locale]}`}
              className="mt-5 flex h-11 w-full overflow-hidden rounded-full border border-white/15 bg-[#1B0D36]"
            >
              <div
                style={{
                  width: `${story.transformation.comparisonBar.webPercent}%`,
                }}
                className="flex items-center justify-center bg-violet px-3 text-xs font-semibold text-white sm:text-sm"
              >
                {story.transformation.comparisonBar.webPercent}%
              </div>
              <div
                style={{
                  width: `${story.transformation.comparisonBar.nonWebPercent}%`,
                }}
                className="flex items-center justify-center border-l border-white/15 bg-white/15 px-2 text-xs font-semibold text-white/90 sm:text-sm"
              >
                {story.transformation.comparisonBar.nonWebPercent}%
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 shrink-0 rounded-[4px] bg-violet" aria-hidden="true" />
                <span>{story.transformation.comparisonBar.webLabel[locale]}</span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-3 shrink-0 rounded-[4px] border border-white/25 bg-white/15"
                  aria-hidden="true"
                />
                <span>{story.transformation.comparisonBar.nonWebLabel[locale]}</span>
              </div>
            </div>

            <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-white/75">
              {story.transformation.comparisonBar.caption[locale]}
            </p>
          </div>
        </Container>
      </section>

      {/* 5. Chapter 03 — E-Commerce & POS */}
      <section
        id="ekosistem"
        className="bg-elegant-alt scroll-mt-6 border-t border-white/10 py-14 text-white sm:py-20"
      >
        <Container className="space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-medium text-lilac">
              03 · {story.dualMode.eyebrow[locale]}
            </p>
            <h2 className="heading-glow font-display text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl">
              {story.dualMode.heading[locale]}
            </h2>
            <p className="max-w-[65ch] text-base leading-relaxed text-white/85">
              {story.dualMode.intro[locale]}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {story.dualMode.modes.map((mode) => {
              const Icon = mode.id === "ecommerce" ? ShoppingBag : Store;
              return (
                <div
                  key={mode.id}
                  className="flex flex-col rounded-[22px] border border-white/12 bg-[#160A2B]/90 p-6 transition-colors hover:border-select/70 sm:p-8"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-lilac/30 bg-[#1B0D36] text-lilac">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-lilac">
                        {mode.label[locale]}
                      </p>
                      <h3 className="font-display text-xl font-bold text-white">
                        {mode.title[locale]}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-white/85 sm:text-base">
                    {mode.summary[locale]}
                  </p>

                  <ul className="mt-5 space-y-3 text-sm leading-relaxed text-white/85 sm:text-base">
                    {mode.capabilities[locale].map((item, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet/35 text-lilac">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 6. Chapter 04 — Interactive 10-Page Explorer */}
      <section
        id="halaman-website"
        className="bg-elegant-dark scroll-mt-6 border-t border-white/10 py-14 text-white sm:py-20"
      >
        <Container className="space-y-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-lilac">
                04 · {story.explorer.eyebrow[locale]}
              </p>
              <h2 className="heading-glow font-display text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl">
                {story.explorer.heading[locale]}
              </h2>
              <p className="max-w-[65ch] text-base leading-relaxed text-white/85">
                {story.explorer.intro[locale]}
              </p>
            </div>

            {/* Filter Pills */}
            <div
              role="tablist"
              aria-label={
                locale === "id" ? "Filter kelompok halaman" : "Filter page group"
              }
              className="flex flex-wrap gap-2"
            >
              {filterOptions.map((option) => {
                const isActive = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleFilterChange(option.id)}
                    className={cn(
                      "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors",
                      isActive
                        ? "border-white bg-white text-ink"
                        : "border-white/15 bg-[#1B0D36] text-white/85 hover:border-select/80 hover:text-white"
                    )}
                  >
                    <span>{option.label}</span>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-xs font-semibold",
                        isActive
                          ? "bg-mist text-violet"
                          : "bg-white/10 text-lilac"
                      )}
                    >
                      {option.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Master-Detail Explorer */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[340px_1fr] lg:items-start">
            {/* Left Screen Index */}
            <div
              aria-label={
                locale === "id" ? "Daftar halaman website" : "Website page list"
              }
              className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1"
            >
              {filteredScreens.map((screen) => {
                const isSelected = screen.id === activeScreen.id;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectScreen(screen.id)}
                    className={cn(
                      "flex min-h-[56px] w-full cursor-pointer items-start gap-3 rounded-[16px] border p-3.5 text-left transition-colors",
                      isSelected
                        ? "border-select bg-[#1B0D36] text-white"
                        : "border-white/10 bg-[#160A2B]/85 text-white/85 hover:border-select/60 hover:bg-[#1B0D36]/80"
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-display text-xs font-bold",
                        isSelected
                          ? "bg-violet text-white"
                          : "border border-white/15 bg-[#160A2B] text-lilac"
                      )}
                    >
                      {screen.number}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-white">
                        {screen.title[locale]}
                      </span>
                      <span className="mt-0.5 block text-xs leading-snug text-white/70">
                        {screen.moduleLabel[locale]}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Showcase Stage */}
            <div className="overflow-hidden rounded-[22px] border border-white/15 bg-[#160A2B]">
              {/* Frame Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#1B0D36] px-5 py-3.5">
                <div className="flex items-center gap-2.5 text-sm font-medium text-white">
                  <span className="rounded-full border border-lilac/35 bg-violet/25 px-2.5 py-0.5 text-xs text-lilac">
                    {activeScreen.moduleLabel[locale]}
                  </span>
                  <span className="text-white/85">
                    {activeScreen.title[locale]}
                  </span>
                </div>
                <span className="text-xs font-medium text-white/70">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(filteredScreens.length).padStart(2, "0")}
                </span>
              </div>

              {/* Screenshot Preview Area */}
              {activeScreen.image ? (
                <div className="border-b border-white/10 bg-[#120726]">
                  <AssetImage
                    src={activeScreen.image}
                    alt={activeScreen.title[locale]}
                    aspectClass="aspect-[16/10]"
                    sizes="(max-width: 1024px) 100vw, 680px"
                    className="rounded-none bg-[#1B0D36]"
                  />
                </div>
              ) : (
                <div className="flex aspect-[16/10] flex-col items-center justify-center border-b border-white/10 bg-[#120726] px-6 text-center">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-lilac/30 bg-[#1B0D36] text-lilac">
                    <ImageIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {activeScreen.number} · {activeScreen.title[locale]}
                  </p>
                  <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-white/75">
                    {locale === "id"
                      ? "Slot tangkapan layar asli sudah siap — tinggal unggah gambar untuk menampilkan preview halaman ini."
                      : "Screenshot slot is ready — upload the real capture later to preview this page here."}
                  </p>
                  <p className="mt-3 rounded-full border border-white/12 bg-[#1B0D36] px-3.5 py-1.5 font-mono text-[11px] text-lilac">
                    public{activeScreen.plannedAssetPath}
                  </p>
                </div>
              )}

              {/* Screen Detail Copy & Tour Controls */}
              <div className="space-y-5 p-6 sm:p-8">
                <div>
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    {activeScreen.title[locale]}
                  </h3>
                  <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-white/85 sm:text-base">
                    {activeScreen.description[locale]}
                  </p>
                </div>

                <ul className="space-y-2.5 text-sm leading-relaxed text-white/90 sm:text-base">
                  {activeScreen.highlights[locale].map((item, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet/35 text-lilac">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#1B0D36] px-4 text-sm font-medium text-white transition-colors hover:border-select/80 hover:text-lilac"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>{locale === "id" ? "Sebelumnya" : "Previous"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#1B0D36] px-4 text-sm font-medium text-white transition-colors hover:border-select/80 hover:text-lilac"
                  >
                    <span>{locale === "id" ? "Berikutnya" : "Next"}</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[18px] border border-white/10 bg-[#1B0D36] px-5 py-4">
            <p className="max-w-[70ch] text-sm leading-relaxed text-white/80">
              {story.explorer.moreModulesNote[locale]}
            </p>
          </div>
        </Container>
      </section>

      {/* 7. Chapter 05 — Dampak & Legacy */}
      <section
        id="legacy"
        className="bg-elegant-alt scroll-mt-6 border-t border-white/10 py-14 text-white sm:py-20"
      >
        <Container>
          <div className="grid grid-cols-1 gap-8 rounded-[24px] border border-white/12 bg-[#160A2B]/90 p-7 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-lilac">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                <p className="text-sm font-medium">
                  05 · {story.legacyTakeaway.eyebrow[locale]}
                </p>
              </div>
              <h2 className="heading-glow font-display text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl">
                {story.legacyTakeaway.heading[locale]}
              </h2>
              <div className="space-y-3 pt-1">
                {story.legacyTakeaway.paragraphs[locale].map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="max-w-[65ch] text-base leading-relaxed text-white/85"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="rounded-[20px] border border-white/10 bg-[#1B0D36] p-6">
              <ul className="space-y-3.5 text-sm leading-relaxed font-medium text-white sm:text-base">
                {story.legacyTakeaway.highlights[locale].map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet text-white">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 8. Closing CTA & Other Works */}
      <CaseStudyBottomSection study={study} />
    </>
  );
}
