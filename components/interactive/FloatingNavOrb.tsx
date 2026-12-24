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
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";
import { ORB_SPRING, SATELLITE_SPRING } from "@/lib/motion";
import { cn } from "@/lib/utils";

const POS_STORAGE_KEY = "findesign_orb_pos";
const HINT_STORAGE_KEY = "findesign_orb_hint_seen";

const EDGE_MARGIN = 16;
const RADIUS = 148;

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
    pos.side === "right"
      ? viewport.w - orbSize - EDGE_MARGIN
      : EDGE_MARGIN;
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
    const nextX = Math.min(
      viewport.w - orbSize - 8,
      Math.max(8, orbX + dx)
    );
    const nextY = Math.min(
      viewport.h - orbSize - 8,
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
    {
      id: "sound",
      label: soundEnabled ? "SFX On" : "SFX Off",
      icon: soundEnabled ? Volume2 : VolumeX,
      onClick: () => {
        toggleSound();
      },
      href: undefined as string | undefined,
    },
  ];

  // Compute safe arc angles depending on horizontal side & vertical space
  const isNearTop = orbY < 165;
  const isNearBottom = viewport.h - (orbY + orbSize) < 165;
  const effectiveRadius = viewport.w < 430 ? 136 : RADIUS;

  const getAngles = () => {
    // Angles in degrees: 0 = right, 90 = down, 180 = left, 270 = up
    if (pos.side === "right") {
      if (isNearTop) return [92, 114, 136, 158, 180, 200, 220];
      if (isNearBottom) return [166, 186, 206, 226, 246, 264, 282];
      return [102, 126, 150, 174, 198, 222, 246];
    } else {
      if (isNearTop) return [88, 66, 44, 22, 0, -20, -40];
      if (isNearBottom) return [14, -6, -26, -46, -66, -84, -102];
      return [78, 54, 30, 6, -18, -42, -66];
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
          width: orbSize,
          height: orbSize,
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

        {/* Click me floating badge when closed */}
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
                pos.side === "right" ? "right-[calc(100%+10px)]" : "left-[calc(100%+10px)]"
              )}
            >
              {showHint ? t.orb.dragHint : "Click me"}
            </motion.span>
          )}
        </AnimatePresence>

        {/* Main Orb Button */}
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
          style={{ touchAction: "none", width: orbSize, height: orbSize }}
          className={cn(
            "relative flex cursor-grab items-center justify-center rounded-full border-2 border-[#FACC15]/70 text-white shadow-[0_14px_34px_-10px_rgba(22,10,43,0.75),0_0_22px_rgba(250,204,21,0.32)] active:cursor-grabbing",
            "bg-gradient-to-br from-violet via-plum to-ink"
          )}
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
            animate={{ rotate: open ? 90 : 0, scale: open ? 0.92 : 1 }}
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
