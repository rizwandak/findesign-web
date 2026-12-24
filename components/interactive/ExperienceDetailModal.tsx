"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { EducationItem, ExperienceItem } from "@/data/experience";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { OrgLogo } from "@/components/ui/OrgLogo";
import { AssetImage } from "@/components/ui/AssetImage";
import { MOTION_EASE } from "@/lib/motion";

export type DetailModalEntry =
  | { kind: "work"; item: ExperienceItem }
  | { kind: "education"; item: EducationItem };

interface ExperienceDetailModalProps {
  entry: DetailModalEntry | null;
  onClose: () => void;
}

export function ExperienceDetailModal({
  entry,
  onClose,
}: ExperienceDetailModalProps) {
  const { locale } = usePortfolio();

  useEffect(() => {
    if (!entry) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [entry, onClose]);

  const docs = entry?.item.docs ?? [];
  const certs = entry?.item.certificates ?? [];

  return (
    <AnimatePresence>
      {entry && (
        <>
          {/* Single lightweight backdrop (no double blur with dialog) */}
          <motion.div
            key="exp-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            aria-hidden="true"
            style={{ backgroundColor: "rgba(8, 3, 18, 0.8)" }}
            className="fixed inset-0 z-[90]"
          />

          <motion.div
            key="exp-modal-dialog"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2, ease: MOTION_EASE }}
            style={{
              backgroundColor: "#160A2B",
              width: "min(680px, calc(100vw - 24px))",
              maxHeight: "86vh",
              left: "50%",
              top: "50%",
              x: "-50%",
              y: "-50%",
            }}
            className="fixed z-[95] flex flex-col overflow-hidden rounded-[24px] border border-white/20 text-white shadow-[0_28px_80px_-14px_rgba(0,0,0,0.9)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-white/15 px-5 py-4">
              <div className="flex min-w-0 items-start gap-3">
                <OrgLogo
                  src={entry.item.logo}
                  alt={
                    entry.kind === "work"
                      ? entry.item.organization
                      : entry.item.institution
                  }
                  initials={entry.item.initials}
                  accent={entry.item.accent}
                  className="h-12 w-12"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-lilac/30 bg-violet/25 px-2.5 py-0.5 text-[11px] font-semibold text-lilac">
                      {entry.item.period}
                    </span>
                    {entry.kind === "education" && (
                      <span className="rounded-full border border-select/40 bg-select/15 px-2.5 py-0.5 text-[11px] font-bold text-select">
                        GPA {entry.item.gpa}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-white sm:text-xl">
                    {entry.kind === "work"
                      ? entry.item.role[locale]
                      : entry.item.institution}
                  </h3>
                  <p className="text-xs font-medium text-lilac/85 sm:text-sm">
                    {entry.kind === "work"
                      ? entry.item.organization
                      : entry.item.major[locale]}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={locale === "id" ? "Tutup detail" : "Close details"}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-5 overflow-y-auto px-5 py-5">
              <div>
                <p className="text-xs font-semibold tracking-wide text-lilac uppercase">
                  {entry.kind === "work"
                    ? locale === "id"
                      ? "Kontribusi"
                      : "Contributions"
                    : locale === "id"
                      ? "Ringkasan"
                      : "Highlights"}
                </p>
                <ul className="mt-2.5 space-y-2 text-sm text-white/85">
                  {entry.item.points[locale].map((pt, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-select"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Documentation & Certificate Preview Slots (always shown as clean sample slots) */}
              <div className="space-y-4 border-t border-white/10 pt-4">
                <div>
                  <p className="mb-2 text-xs font-semibold text-lilac">
                    {locale === "id" ? "Dokumentasi" : "Documentation"}
                  </p>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {docs.length > 0 ? (
                      docs.map((doc, idx) => (
                        <AssetImage
                          key={idx}
                          src={doc.src}
                          alt={doc.alt[locale]}
                          aspectClass="aspect-[16/10]"
                          sizes="200px"
                          className="rounded-xl border border-white/15 bg-[#1B0D36]"
                        />
                      ))
                    ) : (
                      <AssetImage
                        src="/pengalaman/contoh-dok.svg"
                        alt={
                          locale === "id"
                            ? "Contoh slot dokumentasi"
                            : "Sample documentation slot"
                        }
                        aspectClass="aspect-[16/10]"
                        sizes="200px"
                        className="rounded-xl border border-white/15 bg-[#1B0D36]"
                      />
                    )}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-semibold text-lilac">
                    {locale === "id" ? "Sertifikat" : "Certificates"}
                  </p>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {certs.length > 0 ? (
                      certs.map((cert, idx) => (
                        <AssetImage
                          key={idx}
                          src={cert.src}
                          alt={cert.alt[locale]}
                          aspectClass="aspect-[16/10]"
                          sizes="200px"
                          className="rounded-xl border border-white/15 bg-[#1B0D36]"
                        />
                      ))
                    ) : (
                      <AssetImage
                        src="/pengalaman/contoh-sertifikat.svg"
                        alt={
                          locale === "id"
                            ? "Contoh slot sertifikat"
                            : "Sample certificate slot"
                        }
                        aspectClass="aspect-[16/10]"
                        sizes="200px"
                        className="rounded-xl border border-white/15 bg-[#1B0D36]"
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
