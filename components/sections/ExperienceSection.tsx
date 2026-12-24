"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { GraduationCap, Image as ImageIcon } from "lucide-react";
import { EDUCATION_ITEMS, EXPERIENCE_ITEMS } from "@/data/experience";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { AssetImage } from "@/components/ui/AssetImage";
import { OrgLogo } from "@/components/ui/OrgLogo";
import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

type TabId = "work" | "education";
const ALL_YEAR = "all";
const INITIAL_VISIBLE_COUNT = 3;

export function ExperienceSection() {
  const { locale, t, playSound } = usePortfolio();
  const [activeTab, setActiveTab] = useState<TabId>("work");
  const [selectedYear, setSelectedYear] = useState<string>(ALL_YEAR);
  const [showAll, setShowAll] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [tappedId, setTappedId] = useState<string | null>(null);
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
    <section id="pengalaman" className="relative py-14 text-white sm:py-18">
      <Container>
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-lilac">
              {t.experience.eyebrow}
            </p>
            <h2 className="heading-glow mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.experience.heading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Primary Tabs: Pekerjaan | Pendidikan */}
            <div
              role="tablist"
              aria-label={
                locale === "id"
                  ? "Kategori riwayat"
                  : "Experience category"
              }
              className="inline-flex gap-1 rounded-full border border-white/15 bg-white/5 p-1 backdrop-blur-sm"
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
                      "relative min-h-[38px] cursor-pointer rounded-full px-4 text-sm font-semibold transition-colors",
                      active ? "text-ink" : "text-white/75 hover:text-white"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="exp-main-tab"
                        transition={{ duration: 0.28, ease: MOTION_EASE }}
                        className="absolute inset-0 rounded-full bg-white shadow"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Year Filter Pills (only shown on Pekerjaan tab) */}
            {activeTab === "work" && (
              <div
                role="group"
                aria-label={locale === "id" ? "Filter tahun" : "Filter by year"}
                className="inline-flex flex-wrap gap-1 rounded-full border border-white/15 bg-white/5 p-1 backdrop-blur-sm"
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
                        "relative min-h-[34px] cursor-pointer rounded-full px-3.5 text-xs font-semibold transition-colors sm:text-sm",
                        active ? "text-white" : "text-white/70 hover:text-white"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="exp-year-pill"
                          transition={{ duration: 0.28, ease: MOTION_EASE }}
                          className="absolute inset-0 rounded-full bg-violet shadow-[0_0_16px_rgba(167,139,250,0.45)]"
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

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === "work" ? (
            <motion.div
              key="tab-work"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: MOTION_EASE }}
              className="relative mt-10"
            >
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

                <div className="space-y-4 md:space-y-5">
                  <AnimatePresence mode="popLayout">
                    {visibleItems.map((item, idx) => {
                      const isLeft = idx % 2 === 0;
                      const prevYear = visibleItems[idx - 1]?.period;
                      const showYearBadge = item.period !== prevYear;
                      const media = [
                        ...(item.docs ?? []),
                        ...(item.certificates ?? []),
                      ];
                      const hasMedia = media.length > 0;
                      const isActive =
                        hoveredId === item.id || tappedId === item.id;

                      return (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.3, ease: MOTION_EASE }}
                          className="relative"
                        >
                          {showYearBadge && (
                            <div className="mb-3 flex justify-start pl-10 md:justify-center md:pl-0">
                              <span className="relative z-10 inline-flex items-center rounded-full border border-lilac/40 bg-[#1B0D36] px-4 py-1 font-display text-sm font-bold tracking-tight text-lilac shadow-[0_0_20px_rgba(109,40,217,0.4)]">
                                {item.period}
                              </span>
                            </div>
                          )}

                          <div className="relative grid grid-cols-1 items-center md:grid-cols-2 md:gap-10">
                            <span
                              aria-hidden="true"
                              className={cn(
                                "absolute top-6 left-[8px] z-10 h-4 w-4 rounded-full border-[3px] border-[#160A30] transition-all duration-200 md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2",
                                isActive
                                  ? "scale-125 bg-select shadow-[0_0_14px_rgba(56,189,248,0.85)]"
                                  : "bg-lilac"
                              )}
                            />

                            <span
                              aria-hidden="true"
                              className={cn(
                                "pointer-events-none absolute top-1/2 hidden h-[2px] w-5 -translate-y-1/2 bg-lilac/40 md:block",
                                isLeft ? "right-1/2 mr-2" : "left-1/2 ml-2"
                              )}
                            />

                            <div
                              className={cn(
                                "pl-11 md:pl-0",
                                isLeft
                                  ? "md:col-start-1 md:row-start-1 md:pr-2"
                                  : "md:col-start-2 md:row-start-1 md:pl-2"
                              )}
                            >
                              <article
                                onMouseEnter={() =>
                                  hasMedia && setHoveredId(item.id)
                                }
                                onMouseLeave={() => setHoveredId(null)}
                                onClick={() => {
                                  if (!hasMedia) return;
                                  setTappedId((prev) =>
                                    prev === item.id ? null : item.id
                                  );
                                }}
                                className={cn(
                                  "group rounded-[18px] border bg-[#160A2B]/85 p-4 backdrop-blur-sm transition-all duration-200 sm:px-5 sm:py-4",
                                  hasMedia && "cursor-pointer",
                                  isActive
                                    ? "border-select shadow-[0_14px_34px_-18px_rgba(56,189,248,0.5)]"
                                    : "border-white/12 hover:border-select/75"
                                )}
                              >
                                <div className="flex items-start gap-3">
                                  <OrgLogo
                                    src={item.logo}
                                    alt={item.organization}
                                    initials={item.initials}
                                    accent={item.accent}
                                  />
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-start justify-between gap-2">
                                      <h3 className="font-display text-base font-bold leading-snug text-white sm:text-lg">
                                        {item.role[locale]}
                                      </h3>
                                      {hasMedia && (
                                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-select/35 bg-select/10 px-2.5 py-0.5 text-[11px] font-medium text-select">
                                          <ImageIcon
                                            className="h-3 w-3"
                                            aria-hidden="true"
                                          />
                                          <span className="hidden sm:inline">
                                            Hover
                                          </span>
                                        </span>
                                      )}
                                    </div>
                                    <p className="mt-0.5 text-xs font-medium text-lilac/85 sm:text-sm">
                                      {item.organization}
                                    </p>
                                  </div>
                                </div>

                                <ul className="mt-3 space-y-1.5 text-sm leading-snug text-white/78">
                                  {item.points[locale].map((pt, pIdx) => (
                                    <li key={pIdx} className="flex gap-2">
                                      <span
                                        aria-hidden="true"
                                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lilac"
                                      />
                                      <span>{pt}</span>
                                    </li>
                                  ))}
                                </ul>

                                {hasMedia && tappedId === item.id && (
                                  <div className="mt-4 grid grid-cols-2 gap-2.5 md:hidden">
                                    {media.map((m, mIdx) => (
                                      <AssetImage
                                        key={mIdx}
                                        src={m.src}
                                        alt={m.alt[locale]}
                                        sample={m.sample}
                                        aspectClass="aspect-[16/10]"
                                        className="border border-white/15 bg-[#1B0D36]"
                                      />
                                    ))}
                                  </div>
                                )}
                              </article>
                            </div>

                            {/* Desktop Hover Preview Stack */}
                            <div
                              className={cn(
                                "hidden md:row-start-1 md:flex",
                                isLeft
                                  ? "md:col-start-2 md:justify-start md:pl-2"
                                  : "md:col-start-1 md:justify-end md:pr-2"
                              )}
                            >
                              <AnimatePresence>
                                {hasMedia && isActive && (
                                  <motion.div
                                    initial={{
                                      opacity: 0,
                                      x: isLeft ? -14 : 14,
                                      scale: 0.94,
                                    }}
                                    animate={{ opacity: 1, x: 0, scale: 1 }}
                                    exit={{
                                      opacity: 0,
                                      x: isLeft ? -10 : 10,
                                      scale: 0.94,
                                    }}
                                    transition={{
                                      duration: 0.24,
                                      ease: MOTION_EASE,
                                    }}
                                    className="flex items-center gap-3"
                                  >
                                    {media.map((m, mIdx) => (
                                      <div
                                        key={mIdx}
                                        className={cn(
                                          "w-[205px] overflow-hidden rounded-[14px] border border-white/25 bg-[#1B0D36] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.8)]",
                                          mIdx === 0 ? "-rotate-2" : "rotate-2"
                                        )}
                                      >
                                        <AssetImage
                                          src={m.src}
                                          alt={m.alt[locale]}
                                          sample={m.sample}
                                          aspectClass="aspect-[16/10]"
                                          sizes="220px"
                                        />
                                      </div>
                                    ))}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </div>

              {hasHiddenItems && !showAll && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 bottom-0 left-0 z-20 h-32 bg-gradient-to-t from-[#160A30] via-[#160A30]/85 to-transparent"
                />
              )}

              {hasHiddenItems && (
                <div className="relative z-30 mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      playSound("primary");
                      setShowAll((prev) => !prev);
                    }}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-lilac/40 bg-violet px-6 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(109,40,217,0.75)] transition-all hover:bg-lilac hover:text-ink active:scale-[0.97]"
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
            </motion.div>
          ) : (
            <motion.div
              key="tab-education"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: MOTION_EASE }}
              className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2"
            >
              {EDUCATION_ITEMS.map((edu) => (
                <article
                  key={edu.id}
                  className="rounded-[20px] border border-white/15 bg-[#160A2B]/85 p-5 backdrop-blur-sm transition-colors hover:border-select/80"
                >
                  <div className="flex items-start gap-3.5">
                    <OrgLogo
                      src={edu.logo}
                      alt={edu.institution}
                      initials={edu.initials}
                      accent={edu.accent}
                      className="h-12 w-12"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full border border-lilac/30 bg-violet/25 px-3 py-0.5 text-xs font-semibold text-lilac">
                          <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{edu.period}</span>
                        </span>
                        <span className="rounded-full border border-select/40 bg-select/10 px-3 py-0.5 text-xs font-bold text-select">
                          GPA {edu.gpa}
                        </span>
                      </div>
                      <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-white">
                        {edu.institution}
                      </h3>
                      <p className="text-sm font-medium text-lilac/90">
                        {edu.major[locale]}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3.5 text-sm text-white/80">
                    {edu.points[locale].map((pt, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lilac"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </section>
  );
}
