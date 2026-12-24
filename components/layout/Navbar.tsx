"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Scan } from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { LanguageToggle } from "@/components/interactive/LanguageToggle";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { locale, t, xrayMode, toggleXrayMode, scrollToSection } =
    usePortfolio();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const navItems = [
    { id: "about", label: t.nav.about },
    { id: "experience", label: t.nav.experience },
    { id: "projects", label: t.nav.projects },
    { id: "design", label: t.nav.design },
    { id: "services", label: t.nav.services },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["about", "experience", "projects", "design", "services", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        data-xray="Navbar"
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300",
          scrolled
            ? "border-b border-white/[0.08] bg-[#09090B]/80 backdrop-blur-xl"
            : "border-b border-transparent bg-[#09090B]/50 backdrop-blur-md"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Wordmark + Availability */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => scrollToSection("top")}
              className="group inline-flex items-center gap-2 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-md"
            >
              <span className="font-mono text-sm sm:text-[15px] font-semibold tracking-tight text-[#FAFAFA] group-hover:text-white transition-colors">
                {PROFILE.wordmark}
              </span>
            </button>

            <span className="hidden sm:inline-flex items-center gap-2 rounded-md border border-white/[0.08] bg-[#15151A]/80 px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              <span className="truncate">{PROFILE.availability[locale]}</span>
            </span>
          </div>

          {/* Center: Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer",
                    isActive
                      ? "bg-white/[0.07] text-[#FAFAFA]"
                      : "text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-white/[0.04]"
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Language + X-Ray Toggle + CTA */}
          <div className="flex items-center gap-2">
            <LanguageToggle className="hidden sm:inline-flex" />

            {/* Figma X-Ray Toggle */}
            <button
              type="button"
              onClick={toggleXrayMode}
              aria-pressed={xrayMode}
              title="Toggle Figma X-Ray inspection overlay"
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-all cursor-pointer",
                xrayMode
                  ? "border-[#3B82F6] bg-[#3B82F6]/15 text-[#93C5FD] shadow-[0_0_0_1px_rgba(59,130,246,0.25)]"
                  : "border-white/[0.08] bg-[#15151A] text-[#A1A1AA] hover:border-white/[0.16] hover:text-[#FAFAFA]"
              )}
            >
              <Scan className="h-3.5 w-3.5" />
              <span className="hidden md:inline">
                {xrayMode ? t.nav.xray : t.nav.preview}
              </span>
              <span className="md:hidden">X-Ray</span>
            </button>

            {/* Primary CTA */}
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#FAFAFA] px-3.5 py-1.5 text-xs font-semibold text-[#09090B] transition-colors hover:bg-[#E4E4E7] cursor-pointer"
            >
              <span>{t.nav.letsTalk}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t.nav.menu}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#15151A] text-[#FAFAFA] hover:border-white/[0.16] cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        items={navItems}
      />
    </>
  );
}
