"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Locale } from "@/data/profile";
import { TRANSLATIONS } from "@/data/translations";

gsap.registerPlugin(ScrollTrigger);

interface PortfolioContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  t: (typeof TRANSLATIONS)[Locale];
  xrayMode: boolean;
  setXrayMode: (enabled: boolean) => void;
  toggleXrayMode: () => void;
  scrollToSection: (targetId: string) => void;
  selectedServiceCategory: string | null;
  setSelectedServiceCategory: (cat: string | null) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

const LOCALE_STORAGE_KEY = "rizwanda_portfolio_locale";

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [xrayMode, setXrayModeState] = useState(false);
  const [selectedServiceCategory, setSelectedServiceCategory] = useState<
    string | null
  >(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Hydrate persisted locale
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === "id" || saved === "en") {
        setLocaleState(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Sync HTML lang attribute
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Sync body class for X-Ray Mode
  useEffect(() => {
    document.body.classList.toggle("xray-active", xrayMode);
    return () => {
      document.body.classList.remove("xray-active");
    };
  }, [xrayMode]);

  // Lenis smooth scroll + GSAP ScrollTrigger synchronization
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "en" ? "id" : "en");
  }, [locale, setLocale]);

  const setXrayMode = useCallback((enabled: boolean) => {
    setXrayModeState(enabled);
  }, []);

  const toggleXrayMode = useCallback(() => {
    setXrayModeState((prev) => !prev);
  }, []);

  const scrollToSection = useCallback((targetId: string) => {
    const cleanId = targetId.replace(/^#/, "");
    if (cleanId === "top") {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.0 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const el = document.getElementById(cleanId);
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -76, duration: 1.0 });
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }, []);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      t: TRANSLATIONS[locale],
      xrayMode,
      setXrayMode,
      toggleXrayMode,
      scrollToSection,
      selectedServiceCategory,
      setSelectedServiceCategory,
    }),
    [
      locale,
      setLocale,
      toggleLocale,
      xrayMode,
      setXrayMode,
      toggleXrayMode,
      scrollToSection,
      selectedServiceCategory,
    ]
  );

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used within PortfolioProvider");
  }
  return ctx;
}
