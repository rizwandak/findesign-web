"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Scan, X } from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { LanguageToggle } from "@/components/interactive/LanguageToggle";
import { PROFILE } from "@/data/profile";

interface NavItem {
  id: string;
  label: string;
}

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
}

export function MobileMenu({ open, onClose, items }: MobileMenuProps) {
  const { locale, t, xrayMode, toggleXrayMode, scrollToSection } =
    usePortfolio();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const handleNavigate = (id: string) => {
    onClose();
    scrollToSection(id);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
            aria-hidden="true"
          />
          <motion.aside
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-x-3 top-3 z-50 rounded-2xl border border-white/[0.1] bg-[#101014]/95 p-5 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-sm font-semibold tracking-tight text-[#FAFAFA]">
                  {PROFILE.wordmark}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[#10B981]/25 bg-[#10B981]/10 px-2 py-0.5 font-mono text-[10px] text-[#6EE7B7]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                  {PROFILE.availability[locale]}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.nav.close}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#15151A] text-[#A1A1AA] hover:text-[#FAFAFA] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="mt-4 flex flex-col gap-1" aria-label="Mobile sections">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className="flex items-center justify-between rounded-lg px-3 py-3 text-left text-base font-medium text-[#FAFAFA] transition-colors hover:bg-white/[0.05] cursor-pointer"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] text-[#71717A]">
                    0{idx + 1}
                  </span>
                </button>
              ))}
            </nav>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
              <LanguageToggle />

              <button
                type="button"
                onClick={toggleXrayMode}
                aria-pressed={xrayMode}
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 font-mono text-xs transition-colors cursor-pointer ${
                  xrayMode
                    ? "border-[#3B82F6]/60 bg-[#3B82F6]/15 text-[#93C5FD]"
                    : "border-white/[0.1] bg-[#15151A] text-[#A1A1AA] hover:text-[#FAFAFA]"
                }`}
              >
                <Scan className="h-3.5 w-3.5" />
                <span>{xrayMode ? t.nav.xray : t.nav.preview}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleNavigate("contact")}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#FAFAFA] px-4 py-3 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#E4E4E7] cursor-pointer"
            >
              <span>{t.nav.letsTalk}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
