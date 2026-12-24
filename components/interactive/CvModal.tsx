"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, FileText, X } from "lucide-react";
import { ASSETS, STUDIO } from "@/data/profile";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface CvPreviewButtonProps {
  className?: string;
  variant?: "primary" | "light";
}

export function CvPreviewButton({
  className,
  variant = "primary",
}: CvPreviewButtonProps) {
  const { locale, t, playSound } = usePortfolio();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          playSound("primary");
          setOpen(true);
        }}
        className={cn(
          "inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full px-6 text-sm font-semibold transition-all duration-150 active:scale-[0.97]",
          variant === "primary"
            ? "bg-violet text-white shadow-[0_12px_28px_-10px_rgba(167,139,250,0.5)] hover:bg-lilac hover:text-ink"
            : "bg-white text-ink shadow-md hover:bg-mist",
          className
        )}
      >
        <FileText
          className={cn(
            "h-4 w-4",
            variant === "light" ? "text-violet" : undefined
          )}
          aria-hidden="true"
        />
        <span>{t.founder.viewCv}</span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Dark backdrop */}
            <motion.div
              key="cv-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
              style={{
                backgroundColor: "rgba(8, 3, 18, 0.78)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
              }}
              className="fixed inset-0 z-[90]"
            />

            {/* PDF Preview Modal */}
            <motion.div
              key="cv-modal"
              role="dialog"
              aria-modal="true"
              aria-label={`Preview CV ${STUDIO.founderName}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.22, ease: MOTION_EASE }}
              style={{
                backgroundColor: "rgba(22, 10, 43, 0.92)",
                backdropFilter: "blur(24px) saturate(145%)",
                WebkitBackdropFilter: "blur(24px) saturate(145%)",
                width: "min(920px, calc(100vw - 24px))",
                height: "min(86vh, 860px)",
                left: "50%",
                top: "50%",
                x: "-50%",
                y: "-50%",
              }}
              className="fixed z-[95] flex flex-col overflow-hidden rounded-[24px] border border-white/20 text-white shadow-[0_32px_90px_-14px_rgba(0,0,0,0.9)]"
            >
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 px-5 py-3.5">
                <div className="min-w-0">
                  <p className="truncate font-display text-base font-bold text-white sm:text-lg">
                    CV — {STUDIO.founderName}
                  </p>
                  <p className="text-xs text-lilac/80">
                    {locale === "id"
                      ? "Pratinjau dokumen PDF"
                      : "PDF document preview"}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={ASSETS.cvPath}
                    download="CV-Rizwanda-Keysha.pdf"
                    onClick={() => playSound("primary")}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-violet px-4 text-xs font-semibold text-white transition-colors hover:bg-lilac hover:text-ink sm:px-5 sm:text-sm"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{locale === "id" ? "Unduh PDF" : "Download PDF"}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label={locale === "id" ? "Tutup pratinjau CV" : "Close CV preview"}
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Embedded PDF Viewer */}
              <div className="relative flex-1 bg-[#0D061B]">
                <iframe
                  title={`CV ${STUDIO.founderName}`}
                  src={`${ASSETS.cvPath}#toolbar=0&navpanes=0`}
                  className="h-full w-full border-0"
                />
              </div>

              {/* Small fallback footer for mobile browsers without inline PDF viewer */}
              <div className="flex items-center justify-between gap-2 border-t border-white/10 px-5 py-2.5 text-xs text-white/65 sm:hidden">
                <span>
                  {locale === "id"
                    ? "PDF tidak tampil di browser ini?"
                    : "PDF not showing in this browser?"}
                </span>
                <a
                  href={ASSETS.cvPath}
                  download="CV-Rizwanda-Keysha.pdf"
                  className="font-semibold text-lilac underline underline-offset-4"
                >
                  {locale === "id" ? "Unduh langsung" : "Download directly"}
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
