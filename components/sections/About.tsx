"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { DeveloperTerminal } from "@/components/interactive/DeveloperTerminal";

export function About() {
  const { locale, t } = usePortfolio();

  return (
    <section
      id="about"
      data-xray="AboutSection"
      className="relative border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow={t.about.eyebrow}
          title={t.about.heading}
        />

        {/* Editorial bento grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Personal Story */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <GlassCard
              xrayLabel="BentoCard:PersonalStory"
              className="h-full p-6 sm:p-8"
            >
              <div className="mb-5 flex items-center justify-between border-b border-white/[0.08] pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#3B82F6]">
                  STORY // 2019—2026
                </span>
                <span className="font-mono text-xs text-[#71717A]">
                  {PROFILE.location}
                </span>
              </div>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
                {t.about.story.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? "text-base sm:text-lg font-medium text-[#FAFAFA]"
                        : ""
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Core philosophy quote */}
              <div className="mt-7 rounded-xl border border-white/[0.08] bg-[#09090B]/70 p-4">
                <div className="flex items-start gap-3">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                  <p className="font-mono text-xs sm:text-[13px] leading-relaxed text-[#D4D4D8]">
                    &ldquo;{PROFILE.coreMessage[locale]}&rdquo;
                  </p>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Right side: Education + Stats */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            {/* Education card */}
            <GlassCard
              xrayLabel="BentoCard:Education"
              className="p-6 sm:p-7"
            >
              <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
                <GraduationCap className="h-4 w-4 text-[#3B82F6]" />
                <span>{t.about.educationTitle}</span>
              </div>

              <div className="space-y-5">
                {PROFILE.education.map((edu, idx) => (
                  <div
                    key={edu.institution}
                    className={
                      idx > 0 ? "border-t border-white/[0.08] pt-5" : ""
                    }
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-[#FAFAFA]">
                        {edu.institution}
                      </h3>
                      <span className="font-mono text-[11px] text-[#71717A]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#D4D4D8]">
                      {edu.degree[locale]}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-[#71717A]">
                      {edu.faculty[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Quick metrics bento */}
            <div
              data-xray="BentoGrid:Metrics"
              className="grid grid-cols-2 gap-4"
            >
              <GlassCard className="p-5">
                <p className="font-mono text-2xl font-semibold text-[#FAFAFA]">
                  7+
                </p>
                <p className="mt-1 font-mono text-xs text-[#A1A1AA]">
                  {PROFILE.heroAchievements[0].label[locale]}
                </p>
              </GlassCard>
              <GlassCard className="border-[#10B981]/25 p-5">
                <p className="font-mono text-2xl font-semibold text-[#6EE7B7]">
                  Rp50M+
                </p>
                <p className="mt-1 font-mono text-xs text-[#A1A1AA]">
                  {PROFILE.heroAchievements[1].label[locale]}
                </p>
              </GlassCard>
            </div>
          </motion.div>
        </div>

        {/* Creative Journey horizontal timeline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          data-xray="CreativeJourneyTimeline"
          className="mt-6 rounded-2xl border border-white/[0.08] bg-[#101014] p-6 sm:p-8"
        >
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
            {t.about.journeyTitle}
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILE.journeyMilestones.map((m) => (
              <div
                key={m.year}
                className="relative border-l border-white/[0.1] pl-4 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-4"
              >
                <span className="font-mono text-xs font-semibold text-[#3B82F6]">
                  {m.year}
                </span>
                <h4 className="mt-1.5 text-sm font-semibold text-[#FAFAFA]">
                  {m.title[locale]}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                  {m.detail[locale]}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Interactive Developer Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mt-14 grid grid-cols-1 items-start gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-4">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#10B981]">
              {t.about.terminalEyebrow}
            </span>
            <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#FAFAFA]">
              {t.about.terminalHeading}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              {t.about.terminalSub}
            </p>
          </div>
          <div className="lg:col-span-8">
            <DeveloperTerminal />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
