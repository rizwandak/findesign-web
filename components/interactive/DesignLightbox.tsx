"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { DesignWorkItem } from "@/data/designs";
import { DESIGN_CATEGORIES } from "@/data/designs";
import { usePortfolio } from "@/components/providers/PortfolioProvider";

interface DesignLightboxProps {
  items: DesignWorkItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function DesignLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: DesignLightboxProps) {
  const { locale, t } = usePortfolio();
  const current = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
      if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  const categoryLabel = current
    ? DESIGN_CATEGORIES.find((c) => c.id === current.category)?.label[locale] ??
      current.category
    : "";

  return (
    <AnimatePresence>
      {current && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title[locale]}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/88 backdrop-blur-md"
          />

          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#101014] shadow-2xl"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-mono text-xs text-[#3B82F6]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </span>
                <span className="truncate text-sm font-medium text-[#FAFAFA]">
                  {current.title[locale]}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.designs.lightboxClose}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#15151A] text-[#A1A1AA] hover:text-[#FAFAFA] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image viewport */}
            <div className="relative h-[52vh] sm:h-[64vh] w-full bg-[#09090B]">
              <Image
                src={current.image}
                alt={current.title[locale]}
                fill
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-contain p-3 sm:p-6"
              />

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex(
                        (activeIndex - 1 + items.length) % items.length
                      )
                    }
                    aria-label={t.designs.lightboxPrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.14] bg-[#09090B]/85 text-[#FAFAFA] backdrop-blur-md transition-colors hover:bg-[#15151A] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((activeIndex + 1) % items.length)
                    }
                    aria-label={t.designs.lightboxNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.14] bg-[#09090B]/85 text-[#FAFAFA] backdrop-blur-md transition-colors hover:bg-[#15151A] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption footer */}
            <div className="flex flex-col gap-2 border-t border-white/[0.08] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div>
                <p className="text-sm text-[#A1A1AA]">
                  {current.context[locale]}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#71717A]">
                  {categoryLabel} • {current.year} • Asset path:{" "}
                  {current.targetPath}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
