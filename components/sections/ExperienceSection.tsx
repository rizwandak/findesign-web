"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ChevronDown } from "lucide-react";
import { EXPERIENCE_ITEMS } from "@/data/experience";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { AssetImage } from "@/components/ui/AssetImage";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MOTION_EASE, REVEAL_TRANSITION } from "@/lib/motion";
import { cn } from "@/lib/utils";

const ALL_YEAR = "all";
const INITIAL_VISIBLE_COUNT = 3;

export function ExperienceSection() {
  const { locale, t, playSound } = usePortfolio();
  const [selectedYear, setSelectedYear] = useState<string>(ALL_YEAR);
  const [showAll, setShowAll] = useState(false);
  const [openId, setOpenId] = useState<string | null>(
    EXPERIENCE_ITEMS[0]?.id ?? null
  );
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
    offset: ["start 78%", "end 68%"],
  });

  const lineScale = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const toggleItem = (id: string) => {
    playSound("primary");
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="pengalaman"
      className="bg-elegant-dark relative border-b border-white/10 py-16 text-white sm:py-24"
    >
      <Container>
        <ScrollReveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-lilac">
              {t.experience.eyebrow}
            </p>
            <h2 className="heading-glow mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.experience.heading}
            </h2>
            <p className="mt-3 text-base text-white/75">
              {t.experience.subtitle}
            </p>
          </div>

          {/* Interactive Year Filter Pills */}
          <div
            role="group"
            aria-label={locale === "id" ? "Filter tahun" : "Filter by year"}
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-white/15 bg-white/5 p-1.5 backdrop-blur-sm"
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
                    "relative min-h-[38px] cursor-pointer rounded-full px-4 text-sm font-semibold transition-colors",
                    active ? "text-white" : "text-white/70 hover:text-white"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="exp-year-pill"
                      transition={{ duration: 0.28, ease: MOTION_EASE }}
                      className="absolute inset-0 rounded-full bg-violet shadow-[0_0_18px_rgba(167,139,250,0.45)]"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Alternating Timeline */}
        <div className="relative mt-14">
          <div ref={timelineRef} className="relative">
            {/* Background track rail */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-4 w-[3px] rounded-full bg-white/15 md:left-1/2 md:-translate-x-1/2"
            >
              <motion.div
                style={{ scaleY: lineScale, transformOrigin: "50% 0%" }}
                className="h-full w-full rounded-full bg-gradient-to-b from-select via-lilac to-violet"
              />
            </div>

            <div className="space-y-8 md:space-y-10">
              <AnimatePresence mode="popLayout">
                {visibleItems.map((item, idx) => {
                  const isOpen = openId === item.id;
                  const isLeft = idx % 2 === 0;
                  const prevYear = visibleItems[idx - 1]?.period;
                  const showYearBadge = item.period !== prevYear;
                  const hasMedia =
                    (item.docs && item.docs.length > 0) ||
                    (item.certificates && item.certificates.length > 0);

                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: isLeft ? -34 : 34, y: 12 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      viewport={{ once: false, amount: 0.15 }}
                      transition={{ duration: 0.52, ease: MOTION_EASE }}
                      className="relative"
                    >
                      {showYearBadge && (
                        <div className="mb-5 flex justify-start pl-10 md:justify-center md:pl-0">
                          <span className="relative z-10 inline-flex items-center rounded-full border border-lilac/40 bg-[#1B0D36] px-5 py-1.5 font-display text-lg font-bold tracking-tight text-lilac shadow-[0_0_24px_rgba(109,40,217,0.4)]">
                            {item.period}
                          </span>
                        </div>
                      )}

                      <div className="relative grid grid-cols-1 items-start md:grid-cols-2 md:gap-12">
                        {/* Center glowing node dot */}
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute top-7 left-[7px] z-10 h-5 w-5 rounded-full border-4 border-[#0D061B] transition-all duration-200 md:left-1/2 md:-translate-x-1/2",
                            isOpen
                              ? "scale-125 bg-select shadow-[0_0_16px_rgba(56,189,248,0.8)]"
                              : "bg-lilac"
                          )}
                        />

                        {/* Horizontal connector arm (desktop) */}
                        <span
                          aria-hidden="true"
                          className={cn(
                            "pointer-events-none absolute top-[37px] hidden h-[2px] w-6 bg-lilac/40 md:block",
                            isLeft ? "right-1/2 mr-2.5" : "left-1/2 ml-2.5"
                          )}
                        />

                        {/* Card */}
                        <div
                          className={cn(
                            "pl-11 md:pl-0",
                            isLeft
                              ? "md:col-start-1 md:pr-2"
                              : "md:col-start-2 md:pl-2"
                          )}
                        >
                          <article
                            className={cn(
                              "group rounded-[22px] border bg-[#160A2B]/80 p-5 backdrop-blur-sm transition-all duration-200 sm:p-6",
                              isOpen
                                ? "border-select shadow-[0_18px_44px_-22px_rgba(56,189,248,0.45)]"
                                : "border-white/12 hover:-translate-y-0.5 hover:border-select/80"
                            )}
                          >
                            <span className="inline-flex items-center rounded-full border border-lilac/25 bg-violet/25 px-3 py-1 text-xs font-semibold text-lilac">
                              {item.period} · {item.tag[locale]}
                            </span>
                            <h3 className="mt-2.5 font-display text-xl font-bold leading-snug text-white">
                              {item.role[locale]}
                            </h3>
                            <p className="mt-0.5 text-sm font-medium text-lilac/85">
                              {item.organization}
                            </p>

                            <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                              {item.summary[locale]}
                            </p>

                            {item.subItems && item.subItems.length > 0 && (
                              <div className="mt-3.5 flex flex-wrap gap-1.5">
                                {item.subItems.map((sub) => (
                                  <span
                                    key={sub}
                                    className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-white/85"
                                  >
                                    {sub}
                                  </span>
                                ))}
                              </div>
                            )}

                            <button
                              type="button"
                              onClick={() => toggleItem(item.id)}
                              aria-expanded={isOpen}
                              className="mt-4 inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 text-sm font-medium text-white transition-colors hover:border-lilac hover:bg-white/10"
                            >
                              <span>
                                {isOpen
                                  ? t.experience.closeDetail
                                  : t.experience.openDetail}
                              </span>
                              <ChevronDown
                                className={cn(
                                  "h-4 w-4 text-lilac transition-transform duration-200",
                                  isOpen && "rotate-180"
                                )}
                                aria-hidden="true"
                              />
                            </button>

                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={REVEAL_TRANSITION}
                                  className="overflow-hidden"
                                >
                                  <div className="mt-5 border-t border-white/10 pt-4">
                                    <p className="text-sm font-semibold text-white">
                                      {t.experience.pointsTitle}
                                    </p>
                                    <ul className="mt-2.5 space-y-2 text-sm text-white/75">
                                      {item.points[locale].map((pt, pIdx) => (
                                        <li key={pIdx} className="flex gap-2.5">
                                          <span
                                            aria-hidden="true"
                                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lilac"
                                          />
                                          <span>{pt}</span>
                                        </li>
                                      ))}
                                    </ul>

                                    {hasMedia ? (
                                      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        {item.docs?.map((doc, dIdx) => (
                                          <AssetImage
                                            key={`doc-${dIdx}`}
                                            src={doc.src}
                                            alt={doc.alt[locale]}
                                            sample={doc.sample}
                                            aspectClass="aspect-[16/10]"
                                            className="-rotate-1 border border-white/15 bg-[#1B0D36] transition-transform hover:rotate-0"
                                          />
                                        ))}
                                        {item.certificates?.map((cert, cIdx) => (
                                          <AssetImage
                                            key={`cert-${cIdx}`}
                                            src={cert.src}
                                            alt={cert.alt[locale]}
                                            sample={cert.sample}
                                            aspectClass="aspect-[16/10]"
                                            className="rotate-1 border border-white/15 bg-[#1B0D36] transition-transform hover:rotate-0"
                                          />
                                        ))}
                                      </div>
                                    ) : (
                                      <p className="mt-3 text-xs text-white/50">
                                        {t.experience.noMedia}
                                      </p>
                                    )}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </article>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom gradient fade overlay + "Lihat selanjutnya" CTA */}
          {hasHiddenItems && !showAll && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 left-0 z-20 h-44 bg-gradient-to-t from-[#0D061B] via-[#0D061B]/85 to-transparent"
            />
          )}

          {hasHiddenItems && (
            <div className="relative z-30 mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  playSound("primary");
                  setShowAll((prev) => !prev);
                }}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-lilac/40 bg-violet px-7 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(109,40,217,0.75)] transition-all hover:bg-lilac hover:text-ink active:scale-[0.97]"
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
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform duration-200",
                    showAll && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
