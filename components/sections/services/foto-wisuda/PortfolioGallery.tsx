"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Camera } from "lucide-react";
import {
  FOTO_GALLERY_ITEMS,
  GALLERY_CATEGORIES,
  type PhotoGalleryCategory,
} from "@/data/foto-wisuda";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type GalleryFilter = "all" | PhotoGalleryCategory;

export function PortfolioGallery() {
  const { playSound } = usePortfolio();
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>("all");

  const filteredItems =
    activeFilter === "all"
      ? FOTO_GALLERY_ITEMS
      : FOTO_GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const countFor = (id: GalleryFilter) =>
    id === "all"
      ? FOTO_GALLERY_ITEMS.length
      : FOTO_GALLERY_ITEMS.filter((item) => item.category === id).length;

  return (
    <section
      id="galeri"
      className="bg-elegant-alt scroll-mt-6 border-t border-white/10 py-14 text-white sm:py-20"
    >
      <Container className="space-y-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-lilac">
              02 · Galeri & Moodboard
            </p>
            <h2 className="heading-glow font-display text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl">
              Hasil Karya & Moodboard Pemotretan
            </h2>
            <p className="max-w-[65ch] text-base leading-relaxed text-white/85">
              Pilih referensi gaya pencahayaan dan komposisi yang paling cocok
              dengan suasana wisuda atau sidangmu—dari bokeh natural hingga
              lighting strobist rim light.
            </p>
          </div>

          {/* Filter Pills (matching FilkomMerchandiseView) */}
          <div
            role="tablist"
            aria-label="Filter kategori galeri foto wisuda"
            className="flex flex-wrap gap-2"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const isActive = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(cat.id);
                    playSound("service");
                  }}
                  className={cn(
                    "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-4 text-xs font-medium transition-colors sm:text-sm",
                    isActive
                      ? "border-white bg-white text-ink"
                      : "border-white/15 bg-[#1B0D36] text-white/85 hover:border-select/80 hover:text-white"
                  )}
                >
                  <span>{cat.label}</span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums",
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

        {/* Mobile Horizontal Swipe Carousel / Desktop 3-Column Grid */}
        <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
          {filteredItems.map((item) => (
            <figure
              key={item.id}
              className="group w-[78vw] max-w-[340px] shrink-0 snap-center overflow-hidden rounded-[22px] border border-white/12 bg-[#160A2B]/90 transition-all duration-200 hover:-translate-y-1 hover:border-select/75 md:w-auto md:max-w-none"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1B0D36]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 78vw, 340px"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
                {/* Category Badge */}
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#160A2B]/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  <Camera className="h-3 w-3 text-lilac" aria-hidden="true" />
                  <span>{item.categoryLabel}</span>
                </span>
              </div>

              <figcaption className="p-4 sm:p-5">
                <p className="text-sm leading-relaxed text-white/85">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Mobile Swipe Hint */}
        <p className="text-center text-xs text-white/60 md:hidden">
          Geser ke samping untuk melihat referensi foto lainnya ({filteredItems.length} foto)
        </p>
      </Container>
    </section>
  );
}
