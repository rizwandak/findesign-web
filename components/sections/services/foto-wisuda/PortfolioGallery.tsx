"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Camera,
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
      className="bg-elegant-alt scroll-mt-6 border-t border-white/10 py-10 text-white sm:py-12"
    >
      <Container className="space-y-6">
        {/* Compact Header + Filter Pills */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl space-y-1.5">
            <p className="text-xs font-medium text-lilac sm:text-sm">
              02 · Galeri & Moodboard ({items.length} Foto)
            </p>
            <h2 className="heading-glow font-display text-xl leading-tight font-bold tracking-tight text-white sm:text-2xl">
              Hasil Karya & Moodboard Pemotretan
            </h2>
            <p className="text-sm leading-relaxed text-white/80">
              Geser, klik foto di samping, atau ketuk foto utama untuk
              memperbesar.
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
                    "inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors",
                    isActive
                      ? "border-white bg-white text-ink"
                      : "border-white/15 bg-[#1B0D36] text-white/85 hover:border-select/80 hover:text-white"
                  )}
                >
                  <span>{cat.label}</span>
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums",
                      isActive
                        ? "bg-mist text-violet"
                        : "bg-white/10 text-lilac"
                    )}
                  >
                    {countFor(cat.id)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive 3D Coverflow Stage (compact height so it never hogs the viewport) */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative overflow-hidden rounded-[22px] border border-white/12 bg-[#140826]/85 px-4 pt-5 pb-4 sm:px-6 sm:pt-6 sm:pb-5"
        >
          {/* Ambient glow behind center card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/25 blur-3xl"
          />

          <div className="relative mx-auto flex h-[300px] w-full items-center justify-center sm:h-[340px]">
            {filteredItems.map((item, idx) => {
              const offset =
                total >= 3
                  ? getCircularOffset(idx, safeIndex, total)
                  : idx - safeIndex;
              const absOffset = Math.abs(offset);

              // Render only active card and up to 2 neighbors on each side
              if (absOffset > 2) return null;

              const isCenter = offset === 0;
              const xShift =
                offset === 0
                  ? 0
                  : offset > 0
                    ? absOffset === 1
                      ? 175
                      : 305
                    : absOffset === 1
                      ? -175
                      : -305;

              const scale = isCenter ? 1 : absOffset === 1 ? 0.84 : 0.7;
              const rotate = offset * 6;
              const opacity = isCenter ? 1 : absOffset === 1 ? 0.65 : 0.28;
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
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.15 }
                      : { type: "spring", stiffness: 260, damping: 28 }
                  }
                  drag={isCenter && total > 1 ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.22}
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
                    "group absolute w-[205px] cursor-pointer select-none overflow-hidden rounded-[20px] border bg-[#1B0D36] shadow-2xl sm:w-[235px]",
                    isCenter
                      ? "border-lilac/65 shadow-[0_20px_50px_-14px_rgba(139,92,246,0.55)]"
                      : "border-white/15"
                  )}
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      draggable={false}
                      sizes="(max-width: 640px) 205px, 235px"
                      className={cn(
                        "object-cover object-top transition-transform duration-300",
                        isCenter && "group-hover:scale-[1.04]"
                      )}
                    />

                    {/* Category Badge */}
                    <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full border border-white/25 bg-[#140826]/80 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                      <Camera
                        className="h-2.5 w-2.5 text-lilac"
                        aria-hidden="true"
                      />
                      <span>{item.categoryLabel}</span>
                    </span>

                    {/* Expand hint on active card */}
                    {isCenter && (
                      <span className="absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#140826]/80 text-white opacity-90 transition-transform group-hover:scale-110">
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}

            {/* Left / Right Floating Arrows */}
            {total > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Foto sebelumnya"
                  onClick={() => {
                    step(-1);
                    playSound("primary");
                  }}
                  className="absolute left-0 z-40 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#160A2B]/90 text-white shadow-lg transition-colors hover:border-select/80 hover:text-lilac active:scale-95 sm:left-2"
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
                  className="absolute right-0 z-40 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#160A2B]/90 text-white shadow-lg transition-colors hover:border-select/80 hover:text-lilac active:scale-95 sm:right-2"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {/* Caption + Counter + Play/Pause + Thumbnail Strip */}
          <div className="mt-4 flex flex-col items-center gap-3 border-t border-white/10 pt-4">
            <div className="flex flex-wrap items-center justify-center gap-2 text-center">
              <p className="max-w-[60ch] text-xs leading-relaxed text-white/85 sm:text-sm">
                {activeItem.caption}
              </p>
              <span className="rounded-full border border-white/15 bg-[#1B0D36] px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-lilac">
                {String(safeIndex + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
              {total > 1 && !prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? "Lanjutkan slideshow" : "Jeda slideshow"}
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#1B0D36] text-white/80 transition-colors hover:border-select/80 hover:text-white"
                >
                  {isPaused ? (
                    <Play className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <Pause className="h-3 w-3" aria-hidden="true" />
                  )}
                </button>
              )}
            </div>

            {/* Thumbnail Strip (auto-scales smoothly for any number of photos in folder) */}
            {total > 1 && (
              <div className="flex max-w-full items-center gap-2 overflow-x-auto px-1 py-0.5">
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
                        "relative h-12 w-10 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all",
                        isSelected
                          ? "scale-105 border-lilac shadow-[0_0_16px_rgba(196,181,253,0.45)]"
                          : "border-white/15 opacity-55 hover:opacity-90"
                      )}
                    >
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="40px"
                        className="object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </Container>

      {/* Full-Size Lightbox Preview */}
      <AnimatePresence>
        {lightboxOpen && activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#090314]/92 p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-[22px] border border-white/20 bg-[#160A2B] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#1B0D36] px-4 py-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-lilac">
                  <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{activeItem.categoryLabel}</span>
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

              <div className="relative aspect-[4/5] w-full bg-[#120825]">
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
                      className="absolute top-1/2 left-2.5 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#160A2B]/85 text-white hover:border-select/80"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Foto berikutnya"
                      onClick={() => step(1)}
                      className="absolute top-1/2 right-2.5 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#160A2B]/85 text-white hover:border-select/80"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex items-center justify-between gap-3 px-4 py-3 text-xs text-white/85">
                <p>{activeItem.caption}</p>
                <span className="shrink-0 font-semibold tabular-nums text-lilac">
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
