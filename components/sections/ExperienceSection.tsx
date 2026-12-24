"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { EXPERIENCE_ITEMS } from "@/data/experience";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { AssetImage } from "@/components/ui/AssetImage";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { REVEAL_TRANSITION } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  const { locale, t } = usePortfolio();
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="pengalaman"
      className="bg-dot-grid border-b border-ink/8 bg-white py-16 sm:py-24"
    >
      <Container>
        <ScrollReveal className="mb-12 max-w-2xl">
          <p className="text-sm font-medium text-violet">
            {t.experience.eyebrow}
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t.experience.heading}
          </h2>
          <p className="mt-3 text-base text-slate">{t.experience.subtitle}</p>
        </ScrollReveal>

        <div className="relative pl-7 sm:pl-9">
          {/* Vertical timeline line */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[9px] w-0.5 bg-lilac/70 sm:left-[11px]"
          />

          <div className="space-y-5">
            {EXPERIENCE_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const hasMedia =
                (item.docs && item.docs.length > 0) ||
                (item.certificates && item.certificates.length > 0);

              return (
                <div key={item.id} className="relative">
                  {/* Dot marker */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-6 -left-7 h-5 w-5 rounded-full border-4 border-white transition-colors sm:-left-9",
                      isOpen ? "bg-select" : "bg-violet"
                    )}
                  />

                  <article
                    className={cn(
                      "rounded-[20px] border bg-white p-5 transition-all duration-150 sm:p-6",
                      isOpen
                        ? "border-select shadow-[0_14px_34px_-22px_rgba(56,189,248,0.6)]"
                        : "border-ink/10 hover:border-select"
                    )}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="inline-block rounded-full bg-mist px-3 py-1 text-xs font-semibold text-violet">
                          {item.period} · {item.tag[locale]}
                        </span>
                        <h3 className="mt-2.5 font-display text-xl font-bold text-ink">
                          {item.role[locale]}
                        </h3>
                        <p className="text-sm font-medium text-slate">
                          {item.organization}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isOpen}
                        className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-ink/12 px-4 text-sm font-medium text-ink transition-colors hover:border-violet hover:bg-mist"
                      >
                        <span>
                          {isOpen
                            ? t.experience.closeDetail
                            : t.experience.openDetail}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform duration-200",
                            isOpen && "rotate-180"
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-slate sm:text-base">
                      {item.summary[locale]}
                    </p>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={REVEAL_TRANSITION}
                          className="overflow-hidden"
                        >
                          <div className="mt-5 border-t border-ink/8 pt-5">
                            <p className="text-sm font-semibold text-ink">
                              {t.experience.pointsTitle}
                            </p>
                            <ul className="mt-2.5 space-y-2 text-sm text-slate">
                              {item.points[locale].map((pt, idx) => (
                                <li key={idx} className="flex gap-2.5">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet"
                                  />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>

                            {hasMedia ? (
                              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {item.docs?.map((doc, idx) => (
                                  <AssetImage
                                    key={`doc-${idx}`}
                                    src={doc.src}
                                    alt={doc.alt[locale]}
                                    aspectClass="aspect-[16/10]"
                                    className="-rotate-1 transition-transform hover:rotate-0"
                                  />
                                ))}
                                {item.certificates?.map((cert, idx) => (
                                  <AssetImage
                                    key={`cert-${idx}`}
                                    src={cert.src}
                                    alt={cert.alt[locale]}
                                    aspectClass="aspect-[16/10]"
                                    className="rotate-1 transition-transform hover:rotate-0"
                                  />
                                ))}
                              </div>
                            ) : (
                              <p className="mt-4 text-xs text-slate/80">
                                {t.experience.noMedia}
                              </p>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
