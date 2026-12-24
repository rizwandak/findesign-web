"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Globe,
  History,
  MessageCircle,
  Send,
  User,
  X,
} from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";
import { ORB_SPRING, SATELLITE_SPRING } from "@/lib/motion";
import { cn } from "@/lib/utils";

const POS_STORAGE_KEY = "findesign_orb_pos";
const HINT_STORAGE_KEY = "findesign_orb_hint_seen";

const ORB_SIZE = 68;
const EDGE_MARGIN = 18;
const RADIUS = 152;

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
  const { locale, t, toggleLocale, playSound } = usePortfolio();
  const pathname = usePathname();
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [viewport, setViewport] = useState({ w: 1200, h: 800 });
  const [pos, setPos] = useState<OrbPosition>({ side: "right", yRatio: 0.72 });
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

  const orbX =
    pos.side === "right"
      ? viewport.w - ORB_SIZE - EDGE_MARGIN
      : EDGE_MARGIN;
  const maxOrbY = Math.max(EDGE_MARGIN, viewport.h - ORB_SIZE - EDGE_MARGIN);
  const orbY = Math.min(
    maxOrbY,
    Math.max(EDGE_MARGIN, pos.yRatio * viewport.h - ORB_SIZE / 2)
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
    const nextX = Math.min(
      viewport.w - ORB_SIZE - 8,
      Math.max(8, orbX + dx)
    );
    const nextY = Math.min(
      viewport.h - ORB_SIZE - 8,
      Math.max(8, orbY + dy)
    );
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
      const centerX = dragOffset.x + ORB_SIZE / 2;
      const centerY = dragOffset.y + ORB_SIZE / 2;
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

  const satellites = [
    {
      id: "services",
      label: t.orb.items.services,
      icon: Briefcase,
      onClick: () => navigateToSection("layanan"),
      href: undefined as string | undefined,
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
      href: undefined as string | undefined,
    },
    {
      id: "experience",
      label: t.orb.items.experience,
      icon: History,
      onClick: () => navigateToSection("pengalaman"),
      href: undefined as string | undefined,
    },
    {
      id: "order",
      label: t.orb.items.order,
      icon: Send,
      onClick: () => navigateToSection("pesan"),
      href: undefined as string | undefined,
    },
    {
      id: "wa",
      label: t.orb.items.wa,
      icon: MessageCircle,
      onClick: () => {
        playSound("primary");
        setOpen(false);
      },
      href: buildQuickWhatsAppUrl(undefined, locale),
    },
    {
      id: "lang",
      label: locale === "id" ? "EN" : "ID",
      icon: Globe,
      onClick: () => {
        toggleLocale();
      },
      href: undefined as string | undefined,
    },
  ];

  // Compute safe arc angles depending on horizontal side & vertical space
  const isNearTop = orbY < 165;
  const isNearBottom = viewport.h - (orbY + ORB_SIZE) < 165;
  const effectiveRadius = viewport.w < 430 ? 132 : RADIUS;

  const getAngles = () => {
    // Angles in degrees: 0 = right, 90 = down, 180 = left, 270 = up
    if (pos.side === "right") {
      if (isNearTop) return [96, 118, 140, 162, 184, 204];
      if (isNearBottom) return [172, 194, 216, 238, 258, 276];
      return [112, 138, 164, 190, 216, 244];
    } else {
      if (isNearTop) return [84, 62, 40, 18, -4, -24];
      if (isNearBottom) return [8, -14, -36, -58, -78, -96];
      return [68, 42, 16, -10, -36, -64];
    }
  };

  const angles = getAngles();

  if (!mounted) return null;

  return (
    <>
      {/* Backdrop fade when open */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="orb-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => {
              setOpen(false);
              orbButtonRef.current?.focus();
            }}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-ink/45 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>

      {/* Fixed Orb Container */}
      <div
        className="fixed z-50"
        style={{
          left: displayX,
          top: displayY,
          width: ORB_SIZE,
          height: ORB_SIZE,
          willChange: "transform",
          transition: isDragging
            ? "none"
            : "left 340ms cubic-bezier(0.22, 1, 0.36, 1), top 340ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {/* Satellite buttons */}
        <AnimatePresence>
          {open &&
            satellites.map((item, idx) => {
              const Icon = item.icon;
              const rad = (angles[idx] * Math.PI) / 180;
              const rawX = Math.cos(rad) * effectiveRadius;
              const rawY = Math.sin(rad) * effectiveRadius;

              // Clamp softly inside viewport so satellites never clip off-screen
              const clampedX = Math.max(
                -(orbX - 10),
                Math.min(viewport.w - orbX - 66, rawX)
              );
              const clampedY = Math.max(
                -(orbY - 12),
                Math.min(viewport.h - orbY - 76, rawY)
              );

              const sharedClass =
                "group flex h-14 w-14 flex-col items-center justify-center rounded-full border border-white/25 bg-plum text-white shadow-[0_14px_30px_-8px_rgba(22,10,43,0.65)] transition-colors hover:bg-violet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-select cursor-pointer";

              return (
                <motion.div
                  key={item.id}
                  style={{ willChange: "transform, opacity" }}
                  initial={{ opacity: 0, x: 0, y: 0, scale: 0.45 }}
                  animate={{
                    opacity: 1,
                    x: clampedX,
                    y: clampedY,
                    scale: 1,
                    transition: {
                      ...SATELLITE_SPRING,
                      opacity: { duration: 0.18, delay: idx * 0.025 },
                      delay: idx * 0.025,
                    },
                  }}
                  exit={{
                    opacity: 0,
                    x: 0,
                    y: 0,
                    scale: 0.45,
                    transition: {
                      duration: 0.2,
                      ease: [0.4, 0, 0.2, 1],
                      delay: (satellites.length - 1 - idx) * 0.018,
                    },
                  }}
                  className="absolute top-1.5 left-1.5 flex flex-col items-center"
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={item.onClick}
                      aria-label={item.label}
                      className={sharedClass}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={item.onClick}
                      aria-label={item.label}
                      className={sharedClass}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </button>
                  )}
                  <motion.span
                    initial={{ opacity: 0, y: -4 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.15, delay: idx * 0.03 + 0.08 },
                    }}
                    exit={{ opacity: 0, transition: { duration: 0.08 } }}
                    className="pointer-events-none mt-1.5 rounded-full bg-ink/90 px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap text-white shadow"
                  >
                    {item.label}
                  </motion.span>
                </motion.div>
              );
            })}
        </AnimatePresence>

        {/* First-visit "geser aku" tooltip */}
        <AnimatePresence>
          {showHint && !open && (
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.22 }}
              className={cn(
                "pointer-events-none absolute top-1/2 -translate-y-1/2 rounded-full bg-ink px-3 py-1 text-xs font-medium whitespace-nowrap text-white shadow-lg",
                pos.side === "right" ? "right-[78px]" : "left-[78px]"
              )}
            >
              {t.orb.dragHint}
            </motion.span>
          )}
        </AnimatePresence>

        {/* Main 68px Orb Button */}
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
          animate={{
            scale: open ? 1.06 : isDragging ? 1.08 : 1,
          }}
          whileTap={{ scale: 0.94 }}
          transition={ORB_SPRING}
          style={{ touchAction: "none" }}
          className={cn(
            "relative flex h-[68px] w-[68px] cursor-grab items-center justify-center rounded-full border-2 border-lilac/60 text-white shadow-[0_18px_38px_-10px_rgba(22,10,43,0.7)] active:cursor-grabbing",
            "bg-gradient-to-br from-violet via-plum to-ink"
          )}
        >
          <motion.span
            animate={{ rotate: open ? 90 : 0, scale: open ? 0.92 : 1 }}
            transition={ORB_SPRING}
            className="flex items-center justify-center"
          >
            {open ? (
              <X className="h-7 w-7 text-lilac" aria-hidden="true" />
            ) : (
              <FourPointStar className="h-8 w-8 text-lilac" />
            )}
          </motion.span>
        </motion.button>
      </div>
    </>
  );
}
