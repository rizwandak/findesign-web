"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { PROFILE, SOCIAL_LINKS } from "@/data/profile";

export function Footer() {
  const { locale, t, scrollToSection } = usePortfolio();
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const navLinks = [
    { id: "about", label: t.nav.about },
    { id: "experience", label: t.nav.experience },
    { id: "projects", label: t.nav.projects },
    { id: "design", label: t.nav.design },
    { id: "services", label: t.nav.services },
    { id: "contact", label: t.nav.letsTalk },
  ];

  const socialLinks = [
    { label: "WhatsApp", href: SOCIAL_LINKS.whatsapp },
    { label: "LinkedIn", href: SOCIAL_LINKS.linkedin },
    { label: "GitHub", href: SOCIAL_LINKS.github },
    { label: "Instagram (FinDesign)", href: SOCIAL_LINKS.instagram },
  ];

  return (
    <footer
      data-xray="Footer"
      className="border-t border-white/[0.08] bg-[#09090B] pt-16 pb-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => scrollToSection("top")}
              className="font-mono text-base font-semibold tracking-tight text-[#FAFAFA] hover:text-white cursor-pointer"
            >
              {PROFILE.wordmark}
            </button>
            <p className="mt-3 text-lg font-medium text-[#FAFAFA]">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-sm text-[#A1A1AA]">{PROFILE.role[locale]}</p>
            <p className="mt-1 font-mono text-xs text-[#71717A]">
              Founder of {PROFILE.brand}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#71717A]">
              &ldquo;{PROFILE.coreMessage[locale]}&rdquo;
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#71717A]">
              {t.footer.navigation}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className="text-sm text-[#A1A1AA] transition-colors hover:text-[#FAFAFA] cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#71717A]">
              {t.footer.connect}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#71717A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FAFAFA]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-[#71717A]">
            © {currentYear} {PROFILE.name}. {t.footer.rights}
          </p>

          <button
            type="button"
            onClick={() => scrollToSection("top")}
            className="group inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#101014] px-3 py-1.5 font-mono text-xs text-[#A1A1AA] transition-colors hover:border-white/[0.16] hover:text-[#FAFAFA] cursor-pointer"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
