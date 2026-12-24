"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Globe,
  History,
  MessageCircle,
  Send,
  User,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { STUDIO } from "@/data/profile";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";
import { MOTION_EASE, ORB_SPRING } from "@/lib/motion";
import { cn } from "@/lib/utils";

const POS_STORAGE_KEY = "findesign_orb_pos";
const HINT_STORAGE_KEY = "findesign_orb_hint_seen";
const EDGE_MARGIN = 16;

type OrbSide = "left" | "right";

interface OrbPosition {
  side: OrbSide;
  yRatio: number;
}

function FourPointStar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 1.5C12.8 7.5 16.5 11.2 22.5 12C16.5 12.8 12.8 16.5 12 22.5C11.2 16.5 7.5 12.8 1.5 12C7.5 11.2 11.2 7.5 12 1.5Z" />
    </svg>
  );
}

export function FloatingNavOrb() {
  const { locale, t, toggleLocale, soundEnabled, toggleSound, playSound } =
    usePortfolio();
  const pathname = usePathname();
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [viewport, setViewport] = useState({ w: 1200, h: 800 });
  const [pos, setPos] = useState<OrbPosition>({ side: "right", yRatio: 0.84 });
  const [showHint, setShowHint] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const orbButtonRef = useRef<HTMLButtonElement>(null);
  const dragMovedRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number } | null>(
    null
  );

  useEffect(() => {
    setMounted(true);
    const updateVp = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    updateVp();
    window.addEventListener("resize", updateVp);

    try {
      const saved = window.localStorage.getItem(POS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<OrbPosition>;
        if (
          (parsed.side === "left" || parsed.side === "right") &&
          typeof parsed.yRatio === "number"
        ) {
          setPos({
            side: parsed.side,
            yRatio: Math.min(0.88, Math.max(0.14, parsed.yRatio)),
          });
        }
      }
      if (!window.localStorage.getItem(HINT_STORAGE_KEY)) {
        setShowHint(true);
      }
    } catch {
      // ignore storage errors
    }

    return () => window.removeEventListener("resize", updateVp);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        orbButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const dismissHint = () => {
    if (showHint) {
      setShowHint(false);
      try {
        window.localStorage.setItem(HINT_STORAGE_KEY, "1");
      } catch {
        // ignore
      }
    }
  };

  const orbSize = viewport.w < 640 ? 54 : 62;
  const orbX =
    pos.side === "right" ? viewport.w - orbSize - EDGE_MARGIN : EDGE_MARGIN;
  const maxOrbY = Math.max(EDGE_MARGIN, viewport.h - orbSize - EDGE_MARGIN);
  const orbY = Math.min(
    maxOrbY,
    Math.max(EDGE_MARGIN, pos.yRatio * viewport.h - orbSize / 2)
  );

  const displayX = dragOffset ? dragOffset.x : orbX;
  const displayY = dragOffset ? dragOffset.y : orbY;

  const navigateToSection = (sectionId: string) => {
    playSound("primary");
    setOpen(false);
    if (pathname !== "/") {
      router.push(`/#${sectionId}`);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    dismissHint();
    dragMovedRef.current = false;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragOffset({ x: orbX, y: orbY });
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.hypot(dx, dy) > 6) {
      dragMovedRef.current = true;
      if (open) setOpen(false);
    }
    const nextX = Math.min(viewport.w - orbSize - 8, Math.max(8, orbX + dx));
    const nextY = Math.min(viewport.h - orbSize - 8, Math.max(8, orbY + dy));
    setDragOffset({ x: nextX, y: nextY });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    if (dragMovedRef.current && dragOffset) {
      const centerX = dragOffset.x + orbSize / 2;
      const centerY = dragOffset.y + orbSize / 2;
      const nextSide: OrbSide = centerX >= viewport.w / 2 ? "right" : "left";
      const nextYRatio = Math.min(
        0.88,
        Math.max(0.14, centerY / Math.max(1, viewport.h))
      );
      const nextPos: OrbPosition = { side: nextSide, yRatio: nextYRatio };
      setPos(nextPos);
      try {
        window.localStorage.setItem(POS_STORAGE_KEY, JSON.stringify(nextPos));
      } catch {
        // ignore
      }
    } else {
      playSound("primary");
      setOpen((prev) => !prev);
    }
    setDragOffset(null);
  };

  const navLinks = [
    {
      id: "services",
      label: t.orb.items.services,
      icon: Briefcase,
      onClick: () => navigateToSection("layanan"),
    },
    {
      id: "founder",
      label: t.orb.items.founder,
      icon: User,
      onClick: () => {
        playSound("primary");
        setOpen(false);
        router.push("/founder");
      },
    },
    {
      id: "experience",
      label: t.orb.items.experience,
      icon: History,
      onClick: () => navigateToSection("pengalaman"),
    },
    {
      id: "order",
      label: t.orb.items.order,
      icon: Send,
      onClick: () => navigateToSection("pesan"),
    },
  ];

  if (!mounted) return null;

  return (
    <>
      {/* Fullscreen dark overlay + clean navbar-style drawer panel */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="orb-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => {
                setOpen(false);
                orbButtonRef.current?.focus();
              }}
              aria-hidden="true"
              style={{
                backgroundColor: "rgba(8, 3, 18, 0.86)",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
              }}
              className="fixed inset-0 z-[75]"
            />

            <motion.nav
              key="orb-panel"
              aria-label={t.orb.label}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.22, ease: MOTION_EASE }}
              style={{
                backgroundColor: "#160A2B",
                width: "min(360px, calc(100vw - 32px))",
                left: "50%",
                top: "50%",
                x: "-50%",
                y: "-50%",
              }}
              className="fixed z-[80] overflow-hidden rounded-[26px] border border-white/20 p-5 text-white shadow-[0_30px_90px_-10px_rgba(0,0,0,0.95)]"
            >
              {/* Panel header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <span className="font-display text-lg font-bold tracking-tight text-white">
                  {STUDIO.name}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    orbButtonRef.current?.focus();
                  }}
                  aria-label="Tutup menu"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Navigation links */}
              <div className="mt-3 space-y-1.5">
                {navLinks.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.035, duration: 0.2 }}
                      onClick={item.onClick}
                      className="flex min-h-[50px] w-full cursor-pointer items-center justify-between rounded-2xl px-4 text-left text-base font-medium text-white transition-colors hover:bg-white/10"
                    >
                      <span className="flex items-center gap-3">
                        <Icon
                          className="h-5 w-5 text-lilac"
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-white/40"
                        aria-hidden="true"
                      />
                    </motion.button>
                  );
                })}
              </div>

              {/* WhatsApp primary button */}
              <a
                href={buildQuickWhatsAppUrl(undefined, locale)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  playSound("primary");
                  setOpen(false);
                }}
                className="mt-4 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-violet px-5 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(167,139,250,0.6)] transition-colors hover:bg-lilac hover:text-ink"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.common.contact} (WhatsApp)</span>
              </a>

              {/* Bottom Controls: Language & Sound */}
              <div className="mt-3.5 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-3.5">
                <button
                  type="button"
                  onClick={() => toggleLocale()}
                  className="flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 text-sm font-medium text-white transition-colors hover:bg-white/12"
                >
                  <Globe className="h-4 w-4 text-lilac" aria-hidden="true" />
                  <span>{locale === "id" ? "Bahasa: ID" : "Lang: EN"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleSound()}
                  aria-pressed={soundEnabled}
                  className={cn(
                    "flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border px-3 text-sm font-medium transition-colors",
                    soundEnabled
                      ? "border-[#FACC15]/50 bg-[#FACC15]/15 text-[#FDE047]"
                      : "border-white/15 bg-white/5 text-white/85 hover:bg-white/12"
                  )}
                >
                  {soundEnabled ? (
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <VolumeX className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{soundEnabled ? "SFX On" : "SFX Off"}</span>
                </button>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      {/* Fixed Draggable Orb Trigger */}
      <div
        className="fixed z-[85]"
        style={{
          left: displayX,
          top: displayY,
          width: orbSize,
          height: orbSize,
          willChange: "transform",
          transition: isDragging
            ? "none"
            : "left 340ms cubic-bezier(0.22, 1, 0.36, 1), top 340ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <AnimatePresence>
          {!open && !isDragging && (
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -3, 0],
              }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{
                y: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
                opacity: { duration: 0.2 },
              }}
              className={cn(
                "pointer-events-none absolute top-1/2 -translate-y-1/2 rounded-full border border-[#FACC15]/60 bg-ink/90 px-3 py-1 text-[11px] font-semibold whitespace-nowrap text-[#FDE047] shadow-[0_0_16px_rgba(250,204,21,0.35)]",
                pos.side === "right"
                  ? "right-[calc(100%+10px)]"
                  : "left-[calc(100%+10px)]"
              )}
            >
              {showHint ? t.orb.dragHint : "Click me"}
            </motion.span>
          )}
        </AnimatePresence>

        <motion.button
          ref={orbButtonRef}
          type="button"
          aria-label={t.orb.label}
          aria-expanded={open}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              dismissHint();
              playSound("primary");
              setOpen((prev) => !prev);
            }
          }}
          animate={{ scale: open ? 1.05 : isDragging ? 1.08 : 1 }}
          whileTap={{ scale: 0.94 }}
          transition={ORB_SPRING}
          style={{ touchAction: "none", width: orbSize, height: orbSize }}
          className="relative flex cursor-grab items-center justify-center rounded-full border-2 border-[#FACC15]/70 bg-gradient-to-br from-violet via-plum to-ink text-white shadow-[0_14px_34px_-10px_rgba(22,10,43,0.75),0_0_22px_rgba(250,204,21,0.32)] active:cursor-grabbing"
        >
          {!open && (
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.38], opacity: [0.55, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#FACC15]/70"
            />
          )}
          <motion.span
            animate={{ rotate: open ? 90 : 0 }}
            transition={ORB_SPRING}
            className="flex items-center justify-center"
          >
            {open ? (
              <X className="h-6 w-6 text-[#FDE047]" aria-hidden="true" />
            ) : (
              <FourPointStar className="h-7 w-7 text-[#FDE047]" />
            )}
          </motion.span>
        </motion.button>
      </div>
    </>
  );
}
