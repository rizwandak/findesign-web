"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  X,
} from "lucide-react";
import {
  FOTO_GALLERY_ITEMS,
  GALLERY_CATEGORIES,
  type PhotoGalleryCategory,
  type PhotoGalleryItem,
} from "@/data/foto-wisuda";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type GalleryFilter = "all" | PhotoGalleryCategory;

function getCircularOffset(index: number, active: number, total: number): number {
  let diff = index - active;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export function PortfolioGallery({
  items = FOTO_GALLERY_ITEMS,
}: {
  items?: PhotoGalleryItem[];
}) {
  const { playSound } = usePortfolio();
  const prefersReducedMotion = useReducedMotion();

  const [activeFilter, setActiveFilter] = useState<GalleryFilter>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const filteredItems =
    activeFilter === "all"
      ? items
      : items.filter((item) => item.category === activeFilter);

  const total = filteredItems.length;
  const safeIndex = total > 0 ? ((activeIndex % total) + total) % total : 0;
  const activeItem = filteredItems[safeIndex];

  const step = useCallback(
    (dir: -1 | 1) => {
      if (total <= 1) return;
      setActiveIndex((prev) => (prev + dir + total) % total);
    },
    [total]
  );

  // Auto-play every 4.2s unless paused, reduced-motion, or lightbox open
  useEffect(() => {
    if (prefersReducedMotion || isPaused || lightboxOpen || total <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, lightboxOpen, total]);

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, step]);

  const countFor = (id: GalleryFilter) =>
    id === "all"
      ? items.length
      : items.filter((item) => item.category === id).length;

  const visibleCategories = GALLERY_CATEGORIES.filter(
    (cat) => cat.id === "all" || countFor(cat.id) > 0
  );

  if (total === 0) return null;

  return (
    <section
      id="galeri"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="bg-elegant-alt relative scroll-mt-6 overflow-hidden border-t border-white/10 py-12 text-white sm:py-16"
    >
      {/* Dynamic Ambient Backdrop synced to active photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={`ambient-${activeItem.src}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.22 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            className="absolute inset-0 scale-110 blur-3xl"
          >
            <Image
              src={activeItem.src}
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-[#1D0E40]/85 via-[#160A30]/75 to-[#160A30]/95" />
      </div>

      <div className="relative z-10 space-y-7">
        {/* Header + Filter Pills */}
        <Container>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl space-y-1">
              <h2 className="heading-glow font-display text-xl leading-tight font-bold tracking-tight text-white sm:text-2xl">
                Hasil Karya & Moodboard Pemotretan
              </h2>
              <p className="text-sm leading-relaxed text-white/80">
                Geser, klik foto di samping untuk berpindah, atau ketuk foto
                utama untuk melihat ukuran penuh.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter kategori galeri foto wisuda"
              className="flex flex-wrap gap-1.5"
            >
              {visibleCategories.map((cat) => {
                const isActive = activeFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveFilter(cat.id);
                      setActiveIndex(0);
                      playSound("service");
                    }}
                    className={cn(
                      "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors",
                      isActive
                        ? "border-white bg-white text-ink"
                        : "border-white/15 bg-[#1B0D36]/90 text-white/85 hover:border-select/80 hover:text-white"
                    )}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={cn(
                        "text-[11px] font-semibold tabular-nums",
                        isActive ? "text-violet" : "text-lilac"
                      )}
                    >
                      {countFor(cat.id)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Container>

        {/* Full-Bleed Edge-to-Edge Interactive Coverflow Stage */}
        <div className="relative w-full overflow-hidden">
          <div className="relative mx-auto flex h-[380px] w-full items-center justify-center sm:h-[450px] lg:h-[480px]">
            {filteredItems.map((item, idx) => {
              const offset =
                total >= 3
                  ? getCircularOffset(idx, safeIndex, total)
                  : idx - safeIndex;
              const absOffset = Math.abs(offset);

              if (absOffset > 2) return null;

              const isCenter = offset === 0;
              const xShift =
                offset === 0
                  ? 0
                  : offset > 0
                    ? absOffset === 1
                      ? 250
                      : 465
                    : absOffset === 1
                      ? -250
                      : -465;

              const scale = isCenter ? 1 : absOffset === 1 ? 0.85 : 0.72;
              const rotate = offset * 5;
              const opacity = isCenter ? 1 : absOffset === 1 ? 0.72 : 0.35;
              const zIndex = 30 - absOffset * 10;

              return (
                <motion.div
                  key={`${activeFilter}-${item.id}`}
                  initial={false}
                  animate={{
                    x: xShift,
                    scale,
                    rotate,
                    opacity,
                    zIndex,
                  }}
                  whileHover={
                    isCenter
                      ? { scale: 1.02 }
                      : { scale: scale + 0.04, opacity: Math.min(1, opacity + 0.2) }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.15 }
                      : { type: "spring", stiffness: 240, damping: 26 }
                  }
                  drag={isCenter && total > 1 ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.24}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -50) {
                      step(1);
                      playSound("primary");
                    } else if (info.offset.x > 50) {
                      step(-1);
                      playSound("primary");
                    }
                  }}
                  onClick={() => {
                    if (isCenter) {
                      setLightboxOpen(true);
                      playSound("primary");
                    } else {
                      setActiveIndex(idx);
                      playSound("primary");
                    }
                  }}
                  style={{ zIndex }}
                  className={cn(
                    "group absolute w-[260px] cursor-grab select-none overflow-hidden rounded-[22px] border bg-[#1B0D36] shadow-2xl active:cursor-grabbing sm:w-[310px] lg:w-[335px]",
                    isCenter
                      ? "border-lilac/75 shadow-[0_28px_65px_-16px_rgba(139,92,246,0.65)]"
                      : "cursor-pointer border-white/15"
                  )}
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      draggable={false}
                      sizes="(max-width: 640px) 260px, 335px"
                      className={cn(
                        "object-cover object-top transition-transform duration-300",
                        isCenter && "group-hover:scale-[1.03]"
                      )}
                    />

                    {/* Subtle Category Tag */}
                    <span className="absolute top-3 left-3 rounded-full bg-black/65 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                      {item.categoryLabel}
                    </span>

                    {/* Expand hint on active card */}
                    {isCenter && (
                      <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white opacity-90 backdrop-blur-sm transition-transform group-hover:scale-110">
                        <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}

            {/* Edge Prev / Next Controls */}
            {total > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Foto sebelumnya"
                  onClick={() => {
                    step(-1);
                    playSound("primary");
                  }}
                  className="absolute left-3 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#160A2B]/90 text-white shadow-xl backdrop-blur-sm transition-colors hover:border-select/80 hover:text-lilac active:scale-95 sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Foto berikutnya"
                  onClick={() => {
                    step(1);
                    playSound("primary");
                  }}
                  className="absolute right-3 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#160A2B]/90 text-white shadow-xl backdrop-blur-sm transition-colors hover:border-select/80 hover:text-lilac active:scale-95 sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Bottom Caption, Interactive Controls & Thumbnail Filmstrip */}
        <Container>
          <div className="flex flex-col items-center gap-3.5">
            <div className="flex flex-wrap items-center justify-center gap-2.5 text-center">
              <p className="max-w-[60ch] text-xs leading-relaxed text-white/90 sm:text-sm">
                {activeItem.caption}
              </p>
              <span className="text-xs font-semibold tabular-nums text-lilac">
                {String(safeIndex + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
              {total > 1 && !prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? "Lanjutkan slideshow" : "Jeda slideshow"}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#1B0D36]/90 text-white/85 transition-colors hover:border-select/80 hover:text-white"
                >
                  {isPaused ? (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              )}
            </div>

            {total > 1 && (
              <div className="flex max-w-full items-center gap-2.5 overflow-x-auto px-1 py-1">
                {filteredItems.map((item, idx) => {
                  const isSelected = idx === safeIndex;
                  return (
                    <button
                      key={`thumb-${item.id}`}
                      type="button"
                      aria-label={`Pilih foto ${idx + 1}: ${item.categoryLabel}`}
                      aria-current={isSelected ? "true" : undefined}
                      onClick={() => {
                        setActiveIndex(idx);
                        playSound("primary");
                      }}
                      className={cn(
                        "relative h-14 w-11 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all",
                        isSelected
                          ? "scale-105 border-lilac shadow-[0_0_18px_rgba(196,181,253,0.55)]"
                          : "border-white/15 opacity-55 hover:opacity-95"
                      )}
                    >
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="44px"
                        className="object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </Container>
      </div>

      {/* Full-Size Lightbox Preview */}
      <AnimatePresence>
        {lightboxOpen && activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/92 p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-[20px] border border-white/15 bg-zinc-950 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-zinc-900 px-4 py-2.5">
                <span className="text-xs font-medium text-zinc-200">
                  {activeItem.categoryLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Tutup pratinjau foto"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative aspect-[4/5] w-full bg-black">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  sizes="(max-width: 640px) 92vw, 448px"
                  className="object-contain"
                />
                {total > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Foto sebelumnya"
                      onClick={() => step(-1)}
                      className="absolute top-1/2 left-2.5 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/80 text-white hover:border-white/50"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Foto berikutnya"
                      onClick={() => step(1)}
                      className="absolute top-1/2 right-2.5 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/80 text-white hover:border-white/50"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex items-center justify-between gap-3 px-4 py-3 text-xs text-zinc-300">
                <p>{activeItem.caption}</p>
                <span className="shrink-0 font-semibold tabular-nums text-zinc-500">
                  {safeIndex + 1}/{total}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
