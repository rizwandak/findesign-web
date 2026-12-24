"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ASSETS, PROFILE } from "@/data/profile";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { cn } from "@/lib/utils";

export function InteractivePortrait() {
  const { locale } = usePortfolio();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 180, damping: 24, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);

  const cardShiftX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const cardShiftY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const cardShiftNegX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const cardShiftNegY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const achievements = PROFILE.heroAchievements;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      data-xray="PortraitComposition"
      className="relative mx-auto w-full max-w-[460px] lg:max-w-[500px] [perspective:1100px]"
    >
      {/* Subtle geometric corner ticks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 hidden sm:block"
      >
        <span className="absolute top-0 left-0 h-4 w-4 border-t border-l border-white/20" />
        <span className="absolute top-0 right-0 h-4 w-4 border-t border-r border-white/20" />
        <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-white/20" />
        <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-white/20" />
      </div>

      {/* Main 3D tilted portrait frame */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        data-xray="PortraitFrame"
        className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#101014] p-2.5 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.85)]"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#15151A]">
          <Image
            src={ASSETS.portrait}
            alt={`${PROFILE.name} — ${PROFILE.role[locale]}`}
            fill
            priority
            sizes="(max-width: 768px) 92vw, 480px"
            className={cn(
              "object-cover object-center transition-transform duration-700 ease-out",
              isHovered ? "scale-[1.03]" : "scale-100"
            )}
          />

          {/* Controlled dark vignette & studio gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/15 to-transparent" />

          {/* Top studio metadata bar */}
          <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between">
            <span className="rounded-md border border-white/[0.12] bg-[#09090B]/75 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#FAFAFA] backdrop-blur-md">
              PORTRAIT // 01
            </span>
            <span className="rounded-md border border-white/[0.12] bg-[#09090B]/75 px-2.5 py-1 font-mono text-[10px] text-[#A1A1AA] backdrop-blur-md">
              MLG — ID
            </span>
          </div>

          {/* Bottom identity strip inside frame */}
          <div className="absolute inset-x-3.5 bottom-3.5 flex items-end justify-between gap-2 rounded-xl border border-white/[0.1] bg-[#09090B]/80 px-3.5 py-2.5 backdrop-blur-md">
            <div>
              <p className="text-xs font-semibold text-[#FAFAFA]">
                {PROFILE.name}
              </p>
              <p className="font-mono text-[10px] text-[#A1A1AA]">
                {PROFILE.brand}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#6EE7B7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              2026
            </span>
          </div>
        </div>
      </motion.div>

      {/* Desktop floating achievement cards with gentle parallax */}
      <div className="hidden sm:block">
        {/* Top-left: 7+ Years */}
        <motion.div
          style={{ x: cardShiftNegX, y: cardShiftNegY }}
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          data-xray="AchievementCard:years"
          className="glass-surface-elevated absolute -left-6 top-10 z-20 rounded-xl px-3.5 py-2.5 shadow-xl"
        >
          <p className="font-mono text-sm font-semibold text-[#FAFAFA]">
            {achievements[0].value}
          </p>
          <p className="font-mono text-[10px] text-[#A1A1AA]">
            {achievements[0].label[locale]}
          </p>
        </motion.div>

        {/* Top-right: Rp50M+ */}
        <motion.div
          style={{ x: cardShiftX, y: cardShiftNegY }}
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          data-xray="AchievementCard:revenue"
          className="glass-surface-elevated absolute -right-5 top-24 z-20 rounded-xl border-[#10B981]/30 px-3.5 py-2.5 shadow-xl"
        >
          <p className="font-mono text-sm font-semibold text-[#6EE7B7]">
            {achievements[1].value}
          </p>
          <p className="font-mono text-[10px] text-[#A1A1AA]">
            {achievements[1].label[locale]}
          </p>
        </motion.div>

        {/* Bottom-left: 50+ Projects */}
        <motion.div
          style={{ x: cardShiftNegX, y: cardShiftY }}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          data-xray="AchievementCard:projects"
          className="glass-surface-elevated absolute -left-4 bottom-20 z-20 rounded-xl px-3.5 py-2.5 shadow-xl"
        >
          <p className="font-mono text-sm font-semibold text-[#FAFAFA]">
            {achievements[2].value}
          </p>
          <p className="font-mono text-[10px] text-[#A1A1AA]">
            {achievements[2].label[locale]}
          </p>
        </motion.div>

        {/* Bottom-right: Design x Development */}
        <motion.div
          style={{ x: cardShiftX, y: cardShiftY }}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          data-xray="AchievementCard:hybrid"
          className="glass-surface-elevated absolute -right-4 -bottom-4 z-20 rounded-xl border-[#3B82F6]/30 px-3.5 py-2.5 shadow-xl"
        >
          <p className="font-mono text-xs font-semibold text-[#93C5FD]">
            {achievements[3].label[locale]}
          </p>
        </motion.div>
      </div>

      {/* Mobile compact achievement grid (no overlap, clean readability) */}
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:hidden">
        {achievements.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-white/[0.08] bg-[#15151A]/90 px-3 py-2.5"
          >
            <p
              className={cn(
                "font-mono text-sm font-semibold",
                item.accent === "emerald"
                  ? "text-[#6EE7B7]"
                  : item.accent === "blue"
                    ? "text-[#93C5FD]"
                    : "text-[#FAFAFA]"
              )}
            >
              {item.value}
            </p>
            <p className="mt-0.5 font-mono text-[10px] text-[#A1A1AA]">
              {item.label[locale]}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
