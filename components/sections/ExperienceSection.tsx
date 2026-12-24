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

export function ExperienceSection() {
  const { locale, t, playSound } = usePortfolio();
  const [selectedYear, setSelectedYear] = useState<string>(ALL_YEAR);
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
      className="bg-dot-grid relative border-b border-ink/8 bg-white py-16 sm:py-24"
    >
      <Container>
        <ScrollReveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-violet">
              {t.experience.eyebrow}
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.experience.heading}
            </h2>
            <p className="mt-3 text-base text-slate">
              {t.experience.subtitle}
            </p>
          </div>

          {/* Interactive Year Filter Pills */}
          <div
            role="group"
            aria-label={locale === "id" ? "Filter tahun" : "Filter by year"}
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-ink/10 bg-mist/80 p-1.5"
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
                  }}
                  aria-pressed={active}
                  className={cn(
                    "relative min-h-[38px] cursor-pointer rounded-full px-4 text-sm font-semibold transition-colors",
                    active ? "text-white" : "text-slate hover:text-ink"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="exp-year-pill"
                      transition={{ duration: 0.28, ease: MOTION_EASE }}
                      className="absolute inset-0 rounded-full bg-violet shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Alternating Timeline */}
        <div ref={timelineRef} className="relative mt-14">
          {/* Background track rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-[3px] rounded-full bg-lilac/40 md:left-1/2 md:-translate-x-1/2"
          >
            {/* Scroll-linked animated progress fill */}
            <motion.div
              style={{ scaleY: lineScale, transformOrigin: "50% 0%" }}
              className="h-full w-full rounded-full bg-gradient-to-b from-select via-violet to-plum"
            />
          </div>

          <div className="space-y-8 md:space-y-10">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => {
                const isOpen = openId === item.id;
                const isLeft = idx % 2 === 0;
                const prevYear = filteredItems[idx - 1]?.period;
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
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.52, ease: MOTION_EASE }}
                    className="relative"
                  >
                    {/* Year Milestone Pill on the central rail */}
                    {showYearBadge && (
                      <div className="mb-5 flex justify-start pl-10 md:justify-center md:pl-0">
                        <span className="relative z-10 inline-flex items-center rounded-full border-2 border-white bg-ink px-5 py-1.5 font-display text-lg font-bold tracking-tight text-lilac shadow-md">
                          {item.period}
                        </span>
                      </div>
                    )}

                    <div className="relative grid grid-cols-1 items-start md:grid-cols-2 md:gap-12">
                      {/* Center glowing node dot */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute top-7 left-[7px] z-10 h-5 w-5 rounded-full border-4 border-white shadow-sm transition-all duration-200 md:left-1/2 md:-translate-x-1/2",
                          isOpen
                            ? "scale-125 bg-select ring-4 ring-select/25"
                            : "bg-violet"
                        )}
                      />

                      {/* Horizontal connector arm (desktop) */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "pointer-events-none absolute top-[37px] hidden h-[2px] w-6 bg-lilac/80 md:block",
                          isLeft ? "right-1/2 mr-2.5" : "left-1/2 ml-2.5"
                        )}
                      />

                      {/* Card container placed on left or right on desktop */}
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
                            "group rounded-[22px] border-2 bg-white p-5 transition-all duration-200 sm:p-6",
                            isOpen
                              ? "border-select shadow-[0_18px_40px_-24px_rgba(56,189,248,0.55)]"
                              : "border-ink/10 shadow-[0_10px_28px_-22px_rgba(22,10,43,0.4)] hover:-translate-y-0.5 hover:border-select"
                          )}
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="min-w-0">
                              <span className="inline-flex items-center rounded-full bg-mist px-3 py-1 text-xs font-semibold text-violet">
                                {item.period} · {item.tag[locale]}
                              </span>
                              <h3 className="mt-2.5 font-display text-xl font-bold leading-snug text-ink">
                                {item.role[locale]}
                              </h3>
                              <p className="mt-0.5 text-sm font-medium text-slate">
                                {item.organization}
                              </p>
                            </div>
                          </div>

                          <p className="mt-3 text-sm leading-relaxed text-slate sm:text-base">
                            {item.summary[locale]}
                          </p>

                          {item.subItems && item.subItems.length > 0 && (
                            <div className="mt-3.5 flex flex-wrap gap-1.5">
                              {item.subItems.map((sub) => (
                                <span
                                  key={sub}
                                  className="rounded-full border border-ink/10 bg-mist/60 px-2.5 py-0.5 text-xs font-medium text-ink"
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
                            className="mt-4 inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full border border-ink/12 bg-white px-4 text-sm font-medium text-ink transition-colors hover:border-violet hover:bg-mist"
                          >
                            <span>
                              {isOpen
                                ? t.experience.closeDetail
                                : t.experience.openDetail}
                            </span>
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 text-violet transition-transform duration-200",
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
                                <div className="mt-5 border-t border-ink/10 pt-4">
                                  <p className="text-sm font-semibold text-ink">
                                    {t.experience.pointsTitle}
                                  </p>
                                  <ul className="mt-2.5 space-y-2 text-sm text-slate">
                                    {item.points[locale].map((pt, pIdx) => (
                                      <li key={pIdx} className="flex gap-2.5">
                                        <span
                                          aria-hidden="true"
                                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet"
                                        />
                                        <span>{pt}</span>
                                      </li>
                                    ))}
                                  </ul>

                                  {hasMedia ? (
                                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                      {item.docs?.map((doc, dIdx) => (
                                        <AssetImage
                                          key={`doc-${dIdx}`}
                                          src={doc.src}
                                          alt={doc.alt[locale]}
                                          aspectClass="aspect-[16/10]"
                                          className="-rotate-1 transition-transform hover:rotate-0"
                                        />
                                      ))}
                                      {item.certificates?.map((cert, cIdx) => (
                                        <AssetImage
                                          key={`cert-${cIdx}`}
                                          src={cert.src}
                                          alt={cert.alt[locale]}
                                          aspectClass="aspect-[16/10]"
                                          className="rotate-1 transition-transform hover:rotate-0"
                                        />
                                      ))}
                                    </div>
                                  ) : (
                                    <p className="mt-3 text-xs text-slate/80">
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
      </Container>
    </section>
  );
}
