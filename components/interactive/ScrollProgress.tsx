"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { usePortfolio } from "@/components/providers/PortfolioProvider";

const SECTIONS = [
  { id: "layanan", label: "Hero" },
  { id: "founder", label: "Founder" },
  { id: "pengalaman", label: "Riwayat" },
  { id: "showcase", label: "Karya" },
  { id: "skill", label: "Skill" },
  { id: "cara-pesan", label: "Alur" },
  { id: "pesan", label: "Pesan" },
];

export function ScrollProgress() {
  const { scrollToSection } = usePortfolio();
  const { scrollYProgress } = useScroll();
  const percentRef = useRef<HTMLSpanElement>(null);
  const [activeId, setActiveId] = useState("layanan");

  // Direct DOM text update: zero React re-renders during scroll!
  useEffect(() => {
    const update = (v: number) => {
      if (percentRef.current) {
        percentRef.current.textContent = `${Math.round(v * 100)}%`;
      }
    };
    update(scrollYProgress.get());
    return scrollYProgress.on("change", update);
  }, [scrollYProgress]);

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Top hairline progress beam on mobile & desktop */}
      <motion.div
        aria-hidden="true"
        style={{
          scaleX: scrollYProgress,
          transformOrigin: "0% 50%",
          willChange: "transform",
        }}
        className="pointer-events-none fixed top-0 right-0 left-0 z-[55] h-[3px] bg-gradient-to-r from-select via-lilac to-violet"
      />

      {/* Unusual Figma-ruler vertical scroll gauge (desktop) */}
      <aside
        aria-label="Progres scroll halaman"
        className="fixed top-1/2 left-4 z-30 hidden -translate-y-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span
          ref={percentRef}
          className="rounded-full bg-ink/85 px-2 py-0.5 text-[10px] font-semibold tabular-nums text-lilac shadow backdrop-blur-sm"
        >
          0%
        </span>

        <div className="relative flex h-44 w-7 flex-col items-center justify-between rounded-full border border-white/15 bg-[#160A2B]/80 py-2.5 shadow-lg backdrop-blur-md">
          {/* Ruler rail */}
          <div
            aria-hidden="true"
            className="absolute top-2.5 bottom-2.5 left-1/2 w-[2px] -translate-x-1/2 rounded-full bg-white/15"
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

          {SECTIONS.map((sec) => {
            const isActive = activeId === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                title={sec.label}
                aria-label={`Ke bagian ${sec.label}`}
                className="group relative z-10 flex h-3.5 w-3.5 cursor-pointer items-center justify-center rounded-full"
              >
                <span
                  className={
                    isActive
                      ? "scale-110 h-2.5 w-2.5 rounded-full bg-select ring-2 ring-lilac/60 transition-transform"
                      : "h-1.5 w-1.5 rounded-full bg-white/40 transition-transform group-hover:scale-125 group-hover:bg-lilac"
                  }
                />
                <span className="pointer-events-none absolute left-5 rounded-full bg-ink px-2 py-0.5 text-[10px] font-medium whitespace-nowrap text-white opacity-0 shadow transition-opacity group-hover:opacity-100">
                  {sec.label}
                </span>
              </button>
            );
          })}
        </div>
      </aside>
    </>
  );
}
