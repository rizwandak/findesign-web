"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Layout, Palette } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/skills";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const ICONS = {
  "graphic-design": Palette,
  "ui-ux": Layout,
  "web-dev": Code2,
} as const;

export function Skills() {
  const { locale, t } = usePortfolio();

  return (
    <section
      id="skills"
      data-xray="SkillsSection"
      className="relative border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow={t.skills.eyebrow}
          title={t.skills.heading}
          subtitle={t.skills.subtitle}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon =
              ICONS[category.id as keyof typeof ICONS] ?? Code2;
            return (
              <motion.div
                key={category.id}
                data-xray={`SkillCategory:${category.id}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#101014] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#15151A]/80"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-xl border",
                        category.accent === "emerald"
                          ? "border-[#10B981]/30 bg-[#10B981]/10 text-[#6EE7B7]"
                          : "border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#93C5FD]"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-[#71717A]">
                      CAT_{category.index}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                    {category.title[locale]}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {category.subtitle[locale]}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.08] pt-5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/[0.08] bg-[#15151A] px-3 py-1.5 font-mono text-xs text-[#D4D4D8] transition-colors hover:border-white/[0.18] hover:text-[#FAFAFA]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
