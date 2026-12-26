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
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import type { Locale } from "@/data/profile";
import { TRANSLATIONS } from "@/data/translations";
import { playUiSound, unlockAudio, type SoundKind } from "@/lib/sound";

interface PortfolioContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  t: (typeof TRANSLATIONS)[Locale];
  soundEnabled: boolean;
  toggleSound: () => void;
  playSound: (kind: SoundKind) => void;
  selectedServiceSlug: string | null;
  setSelectedServiceSlug: (slug: string | null) => void;
  xrayMode: boolean;
  setXrayMode: (enabled: boolean) => void;
  toggleXrayMode: () => void;
  scrollToSection: (sectionId: string) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

const LOCALE_STORAGE_KEY = "findesign_locale";
const SOUND_STORAGE_KEY = "findesign_sound_enabled";

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("id");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string | null>(
    null
  );
  const [xrayMode, setXrayModeState] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Hydrate persisted preferences (default ID)
  useEffect(() => {
    try {
      const savedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (savedLocale === "id" || savedLocale === "en") {
        setLocaleState(savedLocale);
      }
      const savedSound = window.localStorage.getItem(SOUND_STORAGE_KEY);
      if (savedSound === "true" || savedSound === "false") {
        setSoundEnabled(savedSound === "true");
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Sync HTML lang attribute
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Weightless, high-responsiveness Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.095,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.35,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;

    // For Apple-style sticky stages, land smoothly at the fully-revealed frame
    let targetY = el.getBoundingClientRect().top + window.scrollY;
    const stickyFocusAttr = el.getAttribute("data-sticky-focus");
    if (stickyFocusAttr) {
      const ratio = Number(stickyFocusAttr);
      const extraRunway = Math.max(0, el.offsetHeight - window.innerHeight);
      if (Number.isFinite(ratio) && extraRunway > 0) {
        targetY += extraRunway * ratio;
      }
    }

    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(targetY, {
        duration: 1.05,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  }, []);

  // Global soft click SFX on interactive elements when sound is enabled
  useEffect(() => {
    if (!soundEnabled) return;
    const onGlobalClick = (e: MouseEvent) => {
      unlockAudio();
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("[data-sound-custom='true']")) return;
      if (target.closest("button, a, summary, [role='option']")) {
        playUiSound("primary");
      }
    };
    window.addEventListener("click", onGlobalClick, { capture: true });
    return () => {
      window.removeEventListener("click", onGlobalClick, { capture: true });
    };
  }, [soundEnabled]);

  const setLocale = useCallback(
    (next: Locale) => {
      setLocaleState(next);
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }
      if (soundEnabled) {
        playUiSound("language");
      }
    },
    [soundEnabled]
  );

  const toggleLocale = useCallback(() => {
    setLocale(locale === "id" ? "en" : "id");
  }, [locale, setLocale]);

  const toggleSound = useCallback(() => {
    unlockAudio();
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SOUND_STORAGE_KEY, String(next));
      } catch {
        // ignore storage errors
      }
      if (next) {
        playUiSound("service");
      }
      return next;
    });
  }, []);

  const playSound = useCallback(
    (kind: SoundKind) => {
      if (soundEnabled) {
        playUiSound(kind);
      }
    },
    [soundEnabled]
  );

  const setXrayMode = useCallback((enabled: boolean) => {
    setXrayModeState(enabled);
  }, []);

  const toggleXrayMode = useCallback(() => {
    setXrayModeState((prev) => !prev);
  }, []);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      t: TRANSLATIONS[locale],
      soundEnabled,
      toggleSound,
      playSound,
      selectedServiceSlug,
      setSelectedServiceSlug,
      xrayMode,
      setXrayMode,
      toggleXrayMode,
      scrollToSection,
    }),
    [
      locale,
      setLocale,
      toggleLocale,
      soundEnabled,
      toggleSound,
      playSound,
      selectedServiceSlug,
      xrayMode,
      setXrayMode,
      toggleXrayMode,
      scrollToSection,
    ]
  );

  return (
    <MotionConfig reducedMotion="never">
      <PortfolioContext.Provider value={value}>
        {children}
      </PortfolioContext.Provider>
    </MotionConfig>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used within PortfolioProvider");
  }
  return ctx;
}
