"use client";

import React, { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Images } from "lucide-react";
import {
  AWARD_ITEMS,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  WORK_ITEMS,
  type ExperienceItem,
  type ExperienceMedia,
} from "@/data/experience";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { AssetImage } from "@/components/ui/AssetImage";
import { OrgLogo } from "@/components/ui/OrgLogo";
import {
  useSafeScrollProgress,
  ViewportScrub,
} from "@/components/ui/ScrollChoreography";
import {
  ExperienceDetailModal,
  type DetailModalEntry,
} from "@/components/interactive/ExperienceDetailModal";
import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

type TabId = "work" | "org" | "education" | "awards";
const ALL_YEAR = "all";

function StackedMediaPreview({
  media,
  locale,
}: {
  media: ExperienceMedia[];
  locale: "id" | "en";
}) {
  if (media.length === 0) return null;

  return (
    <div className="relative flex h-[110px] w-[196px] items-center">
      {media.slice(0, 3).map((m, i) => {
        const rotate = i === 0 ? -5 : i === 1 ? 3 : 8;
        const offsetX = i * 22;
        const offsetY = i * -2;
        return (
          <div
            key={i}
            style={{
              left: offsetX,
              top: offsetY,
              zIndex: 10 + i,
              transform: `rotate(${rotate}deg)`,
            }}
            className="absolute w-[148px] overflow-hidden rounded-[12px] border border-white/25 bg-[#1B0D36] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.8)]"
          >
            <AssetImage
              src={m.src}
              alt={m.alt[locale]}
              aspectClass="aspect-[16/10]"
              sizes="160px"
            />
          </div>
        );
      })}
    </div>
  );
}

export function ExperienceSection() {
  const { locale, t, playSound } = usePortfolio();
  const [activeTab, setActiveTab] = useState<TabId>("work");
  const [selectedYear, setSelectedYear] = useState<string>(ALL_YEAR);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [modalEntry, setModalEntry] = useState<DetailModalEntry | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const orgYears = useMemo(() => {
    const unique = Array.from(new Set(EXPERIENCE_ITEMS.map((i) => i.period)));
    return unique.sort((a, b) => Number(b) - Number(a));
  }, []);

  const filteredOrgItems = useMemo(() => {
    if (selectedYear === ALL_YEAR) return EXPERIENCE_ITEMS;
    return EXPERIENCE_ITEMS.filter((item) => item.period === selectedYear);
  }, [selectedYear]);

  // Safe direct scroll-scrubbed line (zero extra spring lag on top of Lenis!)
  const scrollYProgress = useSafeScrollProgress(timelineRef, [
    "start 82%",
    "end 70%",
  ]);

  const tabs: { id: TabId; label: string }[] = [
    { id: "work", label: locale === "id" ? "Pekerjaan" : "Work" },
    {
      id: "org",
      label: locale === "id" ? "Organisasi & Kepanitiaan" : "Organizations",
    },
    { id: "education", label: locale === "id" ? "Pendidikan" : "Education" },
    { id: "awards", label: locale === "id" ? "Penghargaan" : "Awards" },
  ];

  const renderExperienceTimeline = (items: ExperienceItem[]) => (
    <div className="space-y-4">
      {items.map((item, idx) => {
        const isLeft = idx % 2 === 0;
        const prevYear = items[idx - 1]?.period;
        const showYearBadge = item.period !== prevYear;
        const media = [...(item.docs ?? []), ...(item.certificates ?? [])];
        const hasMedia = media.length > 0;
        const isHovered = hoveredId === item.id;

        return (
          <div key={item.id} className="relative">
            {showYearBadge && (
              <ViewportScrub
                y={14}
                scale={0.9}
                offset={["start 95%", "start 78%"]}
                className="mb-2 flex justify-start pl-10 md:justify-center md:pl-0"
              >
                <span className="relative z-10 inline-flex items-center rounded-full border border-lilac/40 bg-[#1B0D36] px-3.5 py-0.5 font-display text-xs font-bold text-lilac">
                  {item.period}
                </span>
              </ViewportScrub>
            )}

            <div className="relative grid grid-cols-1 items-start md:grid-cols-2 md:gap-9">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-6 left-[9px] z-10 h-3.5 w-3.5 rounded-full border-2 border-[#160A30] transition-transform duration-150 md:left-1/2 md:-translate-x-1/2",
                  isHovered ? "scale-125 bg-select" : "bg-lilac"
                )}
              />

              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute top-[30px] hidden h-[2px] w-4 bg-lilac/40 md:block",
                  isLeft ? "right-1/2 mr-1.5" : "left-1/2 ml-1.5"
                )}
              />

              <div
                className={cn(
                  "space-y-2 pl-10 md:pl-0",
                  isLeft
                    ? "md:col-start-1 md:row-start-1 md:pr-2"
                    : "md:col-start-2 md:row-start-1 md:pl-2"
                )}
              >
                <ViewportScrub
                  y={28}
                  x={isLeft ? -34 : 34}
                  scale={0.94}
                  offset={["start 95%", "start 70%"]}
                >
                  <button
                    type="button"
                    onClick={() => {
                      playSound("primary");
                      setModalEntry({ kind: "work", item });
                    }}
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className={cn(
                      "w-full cursor-pointer rounded-[16px] border bg-[#160A2B]/85 px-4 py-3 text-left transition-all duration-150",
                      isHovered
                        ? "border-select"
                        : "border-white/14 hover:border-select/80"
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <OrgLogo
                        src={item.logo}
                        alt={item.organization}
                        initials={item.initials}
                        accent={item.accent}
                        className="h-10 w-10 rounded-lg text-xs"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-display text-sm font-bold leading-snug text-white sm:text-base">
                            {item.role[locale]}
                          </h3>
                          {hasMedia && (
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-select/35 bg-select/10 px-2 py-0.5 text-[10px] font-medium text-select">
                              <Images className="h-3 w-3" aria-hidden="true" />
                              <span>{media.length}</span>
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs font-medium text-lilac/90">
                          {item.organization}
                          {item.cabinet ? ` · ${item.cabinet}` : ""}
                        </p>
                        {item.dateRange && (
                          <p className="mt-0.5 text-[11px] text-white/60">
                            {item.dateRange}
                          </p>
                        )}
                      </div>
                    </div>
                  </button>
                </ViewportScrub>

                {item.children && item.children.length > 0 && (
                  <div className="ml-5 space-y-1.5 border-l-2 border-lilac/25 pl-3">
                    {item.children.map((sub) => (
                      <ViewportScrub
                        key={sub.id}
                        y={16}
                        x={isLeft ? -14 : 14}
                        scale={0.97}
                        offset={["start 96%", "start 76%"]}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            playSound("primary");
                            setModalEntry({
                              kind: "work",
                              item: {
                                ...item,
                                id: sub.id,
                                dateRange: sub.dateRange,
                                role: sub.role,
                                organization: sub.organization,
                                logo: sub.logo ?? item.logo,
                                initials: sub.initials,
                                accent: sub.accent,
                                points: sub.points,
                                docs: sub.docs,
                                certificates: sub.certificates,
                              },
                            });
                          }}
                          className="flex w-full cursor-pointer items-center gap-2.5 rounded-[12px] border border-white/10 bg-[#1B0D36]/75 px-3 py-2 text-left transition-colors hover:border-select/70"
                        >
                          <OrgLogo
                            src={sub.logo}
                            alt={sub.organization}
                            initials={sub.initials}
                            accent={sub.accent}
                            className="h-7 w-7 rounded-md text-[10px]"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold leading-snug text-white">
                              {sub.role[locale]}
                            </p>
                            <p className="text-[11px] leading-snug text-white/65">
                              {sub.organization}
                            </p>
                            {sub.dateRange && (
                              <p className="text-[10px] text-lilac/70">
                                {sub.dateRange}
                              </p>
                            )}
                          </div>
                        </button>
                      </ViewportScrub>
                    ))}
                  </div>
                )}
              </div>

              <div
                className={cn(
                  "hidden md:row-start-1 md:flex md:items-center",
                  isLeft
                    ? "md:col-start-2 md:justify-start md:pl-2"
                    : "md:col-start-1 md:justify-end md:pr-2"
                )}
              >
                <AnimatePresence>
                  {hasMedia && isHovered && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.2, ease: MOTION_EASE }}
                    >
                      <StackedMediaPreview media={media} locale={locale} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <section id="pengalaman" className="relative py-10 text-white sm:py-12">
      <Container>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <ViewportScrub
                y={12}
                scale={1}
                fromOpacity={0.6}
                offset={["start 94%", "start 76%"]}
              >
                <p className="text-xs font-medium text-lilac sm:text-sm">
                  {t.experience.eyebrow}
                </p>
              </ViewportScrub>
              <ViewportScrub
                y={18}
                scale={0.98}
                fromOpacity={0.55}
                offset={["start 92%", "start 72%"]}
              >
                <h2 className="heading-glow mt-0.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {t.experience.heading}
                </h2>
              </ViewportScrub>
            </div>

            {activeTab === "org" && (
              <div
                role="group"
                aria-label={locale === "id" ? "Filter tahun" : "Filter by year"}
                className="inline-flex w-fit flex-wrap gap-1 rounded-full border border-white/15 bg-white/5 p-1"
              >
                {[ALL_YEAR, ...orgYears].map((year) => {
                  const active = selectedYear === year;
                  const label =
                    year === ALL_YEAR
                      ? locale === "id"
                        ? "Semua"
                        : "All"
                      : year;
                  return (
                    <button
                      key={year}
                      type="button"
                      onClick={() => {
                        playSound("service");
                        setSelectedYear(year);
                      }}
                      aria-pressed={active}
                      className={cn(
                        "relative min-h-[32px] cursor-pointer rounded-full px-3 text-xs font-semibold transition-colors",
                        active ? "text-white" : "text-white/70 hover:text-white"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="exp-year-pill"
                          transition={{ duration: 0.24, ease: MOTION_EASE }}
                          className="absolute inset-0 rounded-full bg-violet"
                        />
                      )}
                      <span className="relative z-10">{label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 4 Tabs: Pekerjaan | Organisasi & Kepanitiaan | Pendidikan | Penghargaan */}
          <ViewportScrub
            y={14}
            scale={0.98}
            fromOpacity={0.55}
            offset={["start 94%", "start 74%"]}
          >
            <div
              role="tablist"
              aria-label={
                locale === "id" ? "Kategori riwayat" : "Experience category"
              }
              className="flex w-fit flex-wrap gap-1 rounded-2xl border border-white/15 bg-white/5 p-1 sm:rounded-full"
            >
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      playSound("service");
                      setActiveTab(tab.id);
                    }}
                    className={cn(
                      "relative min-h-[36px] cursor-pointer rounded-full px-3.5 text-xs font-semibold transition-colors sm:text-sm",
                      active ? "text-ink" : "text-white/75 hover:text-white"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="exp-main-tab"
                        transition={{ duration: 0.24, ease: MOTION_EASE }}
                        className="absolute inset-0 rounded-full bg-white shadow"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </ViewportScrub>
        </div>

        {/* Shared Timeline */}
        <div className="relative mt-7">
          <div ref={timelineRef} className="relative">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-4 w-[3px] rounded-full bg-white/15 md:left-1/2 md:-translate-x-1/2"
            >
              <motion.div
                style={{
                  scaleY: scrollYProgress,
                  transformOrigin: "50% 0%",
                  willChange: "transform",
                }}
                className="h-full w-full rounded-full bg-gradient-to-b from-select via-lilac to-violet"
              />
            </div>

            <AnimatePresence mode="wait">
              {activeTab === "work" && (
                <motion.div
                  key="tab-work"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: MOTION_EASE }}
                >
                  {renderExperienceTimeline(WORK_ITEMS)}
                </motion.div>
              )}

              {activeTab === "org" && (
                <motion.div
                  key="tab-org"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: MOTION_EASE }}
                >
                  {renderExperienceTimeline(filteredOrgItems)}
                </motion.div>
              )}

              {activeTab === "education" && (
                <motion.div
                  key="tab-education"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: MOTION_EASE }}
                  className="space-y-4"
                >
                  {EDUCATION_ITEMS.map((edu, idx) => {
                    const isLeft = idx % 2 === 0;
                    const isHovered = hoveredId === edu.id;

                    return (
                      <div key={edu.id} className="relative">
                        <ViewportScrub
                          y={14}
                          scale={0.9}
                          offset={["start 95%", "start 78%"]}
                          className="mb-2 flex justify-start pl-10 md:justify-center md:pl-0"
                        >
                          <span className="relative z-10 inline-flex items-center rounded-full border border-lilac/40 bg-[#1B0D36] px-3.5 py-0.5 font-display text-xs font-bold text-lilac">
                            {edu.period}
                          </span>
                        </ViewportScrub>

                        <div className="relative grid grid-cols-1 items-center md:grid-cols-2 md:gap-9">
                          <span
                            aria-hidden="true"
                            className={cn(
                              "absolute top-6 left-[9px] z-10 h-3.5 w-3.5 rounded-full border-2 border-[#160A30] transition-transform duration-150 md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2",
                              isHovered ? "scale-125 bg-select" : "bg-lilac"
                            )}
                          />

                          <span
                            aria-hidden="true"
                            className={cn(
                              "pointer-events-none absolute top-1/2 hidden h-[2px] w-4 -translate-y-1/2 bg-lilac/40 md:block",
                              isLeft ? "right-1/2 mr-1.5" : "left-1/2 ml-1.5"
                            )}
                          />

                          <div
                            className={cn(
                              "pl-10 md:pl-0",
                              isLeft
                                ? "md:col-start-1 md:row-start-1 md:pr-2"
                                : "md:col-start-2 md:row-start-1 md:pl-2"
                            )}
                          >
                            <ViewportScrub
                              y={28}
                              x={isLeft ? -34 : 34}
                              scale={0.94}
                              offset={["start 95%", "start 70%"]}
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  playSound("primary");
                                  setModalEntry({
                                    kind: "education",
                                    item: edu,
                                  });
                                }}
                                onMouseEnter={() => setHoveredId(edu.id)}
                                onMouseLeave={() => setHoveredId(null)}
                                className={cn(
                                  "w-full cursor-pointer rounded-[16px] border bg-[#160A2B]/85 px-4 py-3 text-left transition-all duration-150",
                                  isHovered
                                    ? "border-select"
                                    : "border-white/12 hover:border-select/80"
                                )}
                              >
                                <div className="flex items-start gap-3">
                                  <OrgLogo
                                    src={edu.logo}
                                    alt={edu.institution}
                                    initials={edu.initials}
                                    accent={edu.accent}
                                    className="h-10 w-10 rounded-lg text-xs"
                                  />
                                  <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                      <h3 className="font-display text-sm font-bold leading-snug text-white sm:text-base">
                                        {edu.institution}
                                      </h3>
                                      <span className="shrink-0 rounded-full border border-select/40 bg-select/10 px-2 py-0.5 text-[10px] font-bold text-select">
                                        GPA {edu.gpa}
                                      </span>
                                    </div>
                                    <p className="text-xs font-medium text-lilac/85">
                                      {edu.major[locale]}
                                    </p>
                                    <ul className="mt-2 space-y-1 text-xs leading-snug text-white/75">
                                      {edu.points[locale].map((pt, pIdx) => (
                                        <li key={pIdx} className="flex gap-1.5">
                                          <span
                                            aria-hidden="true"
                                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-lilac"
                                          />
                                          <span>{pt}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>
                              </button>
                            </ViewportScrub>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              )}

              {activeTab === "awards" && (
                <motion.div
                  key="tab-awards"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: MOTION_EASE }}
                  className="space-y-4"
                >
                  {AWARD_ITEMS.map((award, idx) => {
                    const isLeft = idx % 2 === 0;
                    const isHovered = hoveredId === award.id;

                    return (
                      <div key={award.id} className="relative">
                        <ViewportScrub
                          y={14}
                          scale={0.9}
                          offset={["start 95%", "start 78%"]}
                          className="mb-2 flex justify-start pl-10 md:justify-center md:pl-0"
                        >
                          <span className="relative z-10 inline-flex items-center rounded-full border border-[#FDE047]/45 bg-[#1B0D36] px-3.5 py-0.5 font-display text-xs font-bold text-[#FDE047]">
                            {award.period}
                          </span>
                        </ViewportScrub>

                        <div className="relative grid grid-cols-1 items-center md:grid-cols-2 md:gap-9">
                          <span
                            aria-hidden="true"
                            className={cn(
                              "absolute top-6 left-[9px] z-10 h-3.5 w-3.5 rounded-full border-2 border-[#160A30] transition-transform duration-150 md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2",
                              isHovered
                                ? "scale-125 bg-[#FDE047]"
                                : "bg-[#FDE047]/80"
                            )}
                          />

                          <span
                            aria-hidden="true"
                            className={cn(
                              "pointer-events-none absolute top-1/2 hidden h-[2px] w-4 -translate-y-1/2 bg-[#FDE047]/35 md:block",
                              isLeft ? "right-1/2 mr-1.5" : "left-1/2 ml-1.5"
                            )}
                          />

                          <div
                            className={cn(
                              "pl-10 md:pl-0",
                              isLeft
                                ? "md:col-start-1 md:row-start-1 md:pr-2"
                                : "md:col-start-2 md:row-start-1 md:pl-2"
                            )}
                          >
                            <ViewportScrub
                              y={28}
                              x={isLeft ? -34 : 34}
                              scale={0.94}
                              offset={["start 95%", "start 70%"]}
                            >
                              <div
                                onMouseEnter={() => setHoveredId(award.id)}
                                onMouseLeave={() => setHoveredId(null)}
                                className={cn(
                                  "w-full rounded-[16px] border bg-[#160A2B]/85 px-4 py-3 text-left transition-all duration-150",
                                  isHovered
                                    ? "border-[#FDE047]/70"
                                    : "border-white/12 hover:border-[#FDE047]/60"
                                )}
                              >
                                <div className="flex items-start gap-3">
                                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#FDE047]/35 bg-[#FDE047]/15 text-[#FDE047]">
                                    <Award className="h-5 w-5" aria-hidden="true" />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <h3 className="font-display text-sm font-bold leading-snug text-white sm:text-base">
                                      {award.title[locale]}
                                    </h3>
                                    <p className="mt-0.5 text-xs font-medium text-lilac/90">
                                      {award.issuer}
                                    </p>
                                    {award.dateRange && (
                                      <p className="mt-0.5 text-[11px] text-[#FDE047]/80">
                                        {award.dateRange}
                                      </p>
                                    )}
                                    <ul className="mt-2 space-y-1 text-xs leading-snug text-white/78">
                                      {award.points[locale].map((pt, pIdx) => (
                                        <li key={pIdx} className="flex gap-1.5">
                                          <span
                                            aria-hidden="true"
                                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#FDE047]"
                                          />
                                          <span>{pt}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>
                              </div>
                            </ViewportScrub>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Container>

      <ExperienceDetailModal
        entry={modalEntry}
        onClose={() => setModalEntry(null)}
      />
    </section>
  );
}
