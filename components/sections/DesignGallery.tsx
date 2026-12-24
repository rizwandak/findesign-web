"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Expand } from "lucide-react";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import {
  DESIGN_CATEGORIES,
  DESIGN_WORKS,
  type DesignCategoryId,
} from "@/data/designs";
import { SOCIAL_LINKS } from "@/data/profile";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DesignLightbox } from "@/components/interactive/DesignLightbox";
import { cn } from "@/lib/utils";

export function DesignGallery() {
  const { locale, t } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState<DesignCategoryId>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredWorks = useMemo(() => {
    if (activeCategory === "all") return DESIGN_WORKS;
    return DESIGN_WORKS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="design"
      data-xray="DesignGallerySection"
      className="relative border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="05"
            eyebrow={t.designs.eyebrow}
            title={t.designs.heading}
            subtitle={t.designs.subtitle}
            className="mb-0"
          />

          <a
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-white/[0.12] bg-[#15151A] px-4 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-white/[0.24] hover:bg-[#1C1C22] lg:self-auto"
          >
            <InstagramIcon className="h-4 w-4 text-[#A1A1AA]" />
            <span>{t.designs.instagramCta}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#71717A]" />
          </a>
        </div>

        {/* Filter bar */}
        <div
          role="tablist"
          aria-label="Design categories"
          className="mt-10 flex flex-wrap gap-2"
        >
          {DESIGN_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setLightboxIndex(null);
                }}
                className={cn(
                  "rounded-lg border px-3.5 py-2 font-mono text-xs transition-all cursor-pointer",
                  isActive
                    ? "border-[#3B82F6] bg-[#3B82F6]/15 text-[#FAFAFA]"
                    : "border-white/[0.08] bg-[#101014] text-[#A1A1AA] hover:border-white/[0.18] hover:text-[#FAFAFA]"
                )}
              >
                {cat.label[locale]}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredWorks.map((item, idx) => {
              const categoryLabel =
                DESIGN_CATEGORIES.find((c) => c.id === item.category)?.label[
                  locale
                ] ?? item.category;

              return (
                <motion.button
                  key={item.id}
                  layout
                  type="button"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setLightboxIndex(idx)}
                  data-xray={`GalleryItem:${item.id}`}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101014] text-left transition-colors hover:border-white/[0.18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] cursor-pointer"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#15151A]">
                    <Image
                      src={item.image}
                      alt={item.title[locale]}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-[#09090B]/15 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />

                    <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.12] bg-[#09090B]/75 text-[#FAFAFA] opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" />
                    </span>

                    <div className="absolute inset-x-4 bottom-4">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#93C5FD]">
                        {categoryLabel} • {item.year}
                      </span>
                      <h3 className="mt-1 text-base font-semibold text-[#FAFAFA]">
                        {item.title[locale]}
                      </h3>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <p className="mt-6 font-mono text-[11px] text-[#71717A]">
          * {t.designs.placeholderDisclaimer}
        </p>
      </div>

      <DesignLightbox
        items={filteredWorks}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(next) => setLightboxIndex(next)}
      />
    </section>
  );
}
