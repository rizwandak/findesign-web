"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Images } from "lucide-react";
import {
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  type ExperienceMedia,
} from "@/data/experience";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { AssetImage } from "@/components/ui/AssetImage";
import { OrgLogo } from "@/components/ui/OrgLogo";
import {
  ExperienceDetailModal,
  type DetailModalEntry,
} from "@/components/interactive/ExperienceDetailModal";
import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

type TabId = "work" | "education";
const ALL_YEAR = "all";
const INITIAL_VISIBLE_COUNT = 3;

function StackedMediaPreview({
  media,
  locale,
}: {
  media: ExperienceMedia[];
  locale: "id" | "en";
}) {
  if (media.length === 0) return null;

  return (
    <div className="relative flex h-[116px] w-[200px] items-center">
      {media.slice(0, 3).map((m, i) => {
        const rotate = i === 0 ? -5 : i === 1 ? 3 : 8;
        const offsetX = i * 24;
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
            className="absolute w-[152px] overflow-hidden rounded-[12px] border border-white/25 bg-[#1B0D36] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.8)]"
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
      {media.length > 3 && (
        <span className="absolute right-0 bottom-0 z-30 rounded-full bg-violet px-2 py-0.5 text-[10px] font-bold text-white shadow">
          +{media.length - 3}
        </span>
      )}
    </div>
  );
}

export function ExperienceSection() {
  const { locale, t, playSound } = usePortfolio();
  const [activeTab, setActiveTab] = useState<TabId>("work");
  const [selectedYear, setSelectedYear] = useState<string>(ALL_YEAR);
  const [showAll, setShowAll] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [modalEntry, setModalEntry] = useState<DetailModalEntry | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const years = useMemo(() => {
    const unique = Array.from(new Set(EXPERIENCE_ITEMS.map((i) => i.period)));
    return unique.sort((a, b) => Number(b) - Number(a));
  }, []);

  const filteredItems = useMemo(() => {
    if (selectedYear === ALL_YEAR) return EXPERIENCE_ITEMS;
    return EXPERIENCE_ITEMS.filter((item) => item.period === selectedYear);
  }, [selectedYear]);

  const hasHiddenItems =
    selectedYear === ALL_YEAR && filteredItems.length > INITIAL_VISIBLE_COUNT;

  const visibleItems =
    hasHiddenItems && !showAll
      ? filteredItems.slice(0, INITIAL_VISIBLE_COUNT)
      : filteredItems;

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 70%"],
  });

  const lineScale = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="pengalaman" className="relative py-10 text-white sm:py-12">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-lilac sm:text-sm">
              {t.experience.eyebrow}
            </p>
            <h2 className="heading-glow mt-0.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.experience.heading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Primary Tabs: Pekerjaan | Pendidikan */}
            <div
              role="tablist"
              aria-label={
                locale === "id" ? "Kategori riwayat" : "Experience category"
              }
              className="inline-flex gap-1 rounded-full border border-white/15 bg-white/5 p-1"
            >
              {[
                {
                  id: "work" as const,
                  label: locale === "id" ? "Pekerjaan" : "Experience",
                },
                {
                  id: "education" as const,
                  label: locale === "id" ? "Pendidikan" : "Education",
                },
              ].map((tab) => {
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
                      "relative min-h-[34px] cursor-pointer rounded-full px-3.5 text-xs font-semibold transition-colors sm:text-sm",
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

            {activeTab === "work" && (
              <div
                role="group"
                aria-label={locale === "id" ? "Filter tahun" : "Filter by year"}
                className="inline-flex flex-wrap gap-1 rounded-full border border-white/15 bg-white/5 p-1"
              >
                {[ALL_YEAR, ...years].map((year) => {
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
                        if (year !== ALL_YEAR) setShowAll(true);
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
        </div>

        {/* Shared Timeline Container */}
        <div className="relative mt-7">
          <div ref={timelineRef} className="relative">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-4 w-[3px] rounded-full bg-white/15 md:left-1/2 md:-translate-x-1/2"
            >
              <motion.div
                style={{ scaleY: lineScale, transformOrigin: "50% 0%" }}
                className="h-full w-full rounded-full bg-gradient-to-b from-select via-lilac to-violet"
              />
            </div>

            <AnimatePresence mode="wait">
              {activeTab === "work" ? (
                <motion.div
                  key="tab-work"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: MOTION_EASE }}
                  className="space-y-3"
                >
                  {visibleItems.map((item, idx) => {
                    const isLeft = idx % 2 === 0;
                    const prevYear = visibleItems[idx - 1]?.period;
                    const showYearBadge = item.period !== prevYear;
                    const media = [
                      ...(item.docs ?? []),
                      ...(item.certificates ?? []),
                    ];
                    const hasMedia = media.length > 0;
                    const isHovered = hoveredId === item.id;

                    return (
                      <div key={item.id} className="relative">
                        {showYearBadge && (
                          <div className="mb-2 flex justify-start pl-10 md:justify-center md:pl-0">
                            <span className="relative z-10 inline-flex items-center rounded-full border border-lilac/40 bg-[#1B0D36] px-3.5 py-0.5 font-display text-xs font-bold text-lilac">
                              {item.period}
                            </span>
                          </div>
                        )}

                        <div className="relative grid grid-cols-1 items-center md:grid-cols-2 md:gap-9">
                          <span
                            aria-hidden="true"
                            className={cn(
                              "absolute top-5 left-[9px] z-10 h-3.5 w-3.5 rounded-full border-2 border-[#160A30] transition-transform duration-150 md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2",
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
                                  : "border-white/12 hover:border-select/80"
                              )}
                            >
                              <div className="flex items-start gap-3">
                                <OrgLogo
                                  src={item.logo}
                                  alt={item.organization}
                                  initials={item.initials}
                                  accent={item.accent}
                                  className="h-9 w-9 rounded-lg text-xs"
                                />
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center justify-between gap-2">
                                    <h3 className="truncate font-display text-sm font-bold text-white sm:text-base">
                                      {item.role[locale]}
                                    </h3>
                                    {hasMedia && (
                                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-select/35 bg-select/10 px-2 py-0.5 text-[10px] font-medium text-select">
                                        <Images
                                          className="h-3 w-3"
                                          aria-hidden="true"
                                        />
                                        <span>{media.length}</span>
                                      </span>
                                    )}
                                  </div>
                                  <p className="truncate text-xs font-medium text-lilac/85">
                                    {item.organization}
                                  </p>
                                  <ul className="mt-2 space-y-1 text-xs leading-snug text-white/75">
                                    {item.points[locale].map((pt, pIdx) => (
                                      <li key={pIdx} className="flex gap-1.5">
                                        <span
                                          aria-hidden="true"
                                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-lilac"
                                        />
                                        <span className="line-clamp-1">{pt}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </button>
                          </div>

                          {/* Stacked hover media on opposite side (desktop) */}
                          <div
                            className={cn(
                              "hidden md:row-start-1 md:flex",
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
                                  transition={{
                                    duration: 0.2,
                                    ease: MOTION_EASE,
                                  }}
                                >
                                  <StackedMediaPreview
                                    media={media}
                                    locale={locale}
                                  />
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              ) : (
                <motion.div
                  key="tab-education"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: MOTION_EASE }}
                  className="space-y-3"
                >
                  {EDUCATION_ITEMS.map((edu, idx) => {
                    const isLeft = idx % 2 === 0;
                    const isHovered = hoveredId === edu.id;

                    return (
                      <div key={edu.id} className="relative">
                        <div className="mb-2 flex justify-start pl-10 md:justify-center md:pl-0">
                          <span className="relative z-10 inline-flex items-center rounded-full border border-lilac/40 bg-[#1B0D36] px-3.5 py-0.5 font-display text-xs font-bold text-lilac">
                            {edu.period}
                          </span>
                        </div>

                        <div className="relative grid grid-cols-1 items-center md:grid-cols-2 md:gap-9">
                          <span
                            aria-hidden="true"
                            className={cn(
                              "absolute top-5 left-[9px] z-10 h-3.5 w-3.5 rounded-full border-2 border-[#160A30] transition-transform duration-150 md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2",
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
                                  className="h-9 w-9 rounded-lg text-xs"
                                />
                                <div className="min-w-0 flex-1">
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <h3 className="truncate font-display text-sm font-bold text-white sm:text-base">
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
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {activeTab === "work" && hasHiddenItems && !showAll && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 left-0 z-20 h-24 bg-gradient-to-t from-[#160A30] via-[#160A30]/85 to-transparent"
            />
          )}

          {activeTab === "work" && hasHiddenItems && (
            <div className="relative z-30 mt-5 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  playSound("primary");
                  setShowAll((prev) => !prev);
                }}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-lilac/40 bg-violet px-5 text-xs font-semibold text-white transition-all hover:bg-lilac hover:text-ink active:scale-[0.97] sm:text-sm"
              >
                <span>
                  {showAll
                    ? locale === "id"
                      ? "Tampilkan lebih sedikit"
                      : "Show less"
                    : locale === "id"
                      ? `Lihat selanjutnya (${filteredItems.length - INITIAL_VISIBLE_COUNT} lagi)`
                      : `Show more (${filteredItems.length - INITIAL_VISIBLE_COUNT} more)`}
                </span>
              </button>
            </div>
          )}
        </div>
      </Container>

      <ExperienceDetailModal
        entry={modalEntry}
        onClose={() => setModalEntry(null)}
      />
    </section>
  );
}
