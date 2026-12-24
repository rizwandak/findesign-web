"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Sparkles, X } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import type { ProjectItem } from "@/data/projects";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Badge } from "@/components/ui/Badge";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { locale, t } = usePortfolio();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#101014] shadow-2xl"
          >
            {/* Header sticky bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[#101014]/95 px-5 py-4 backdrop-blur-xl sm:px-7">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-mono text-xs text-[#3B82F6]">
                  PRJ_{project.number}
                </span>
                <span className="text-white/20">/</span>
                <h3
                  id="project-modal-title"
                  className="truncate text-sm sm:text-base font-semibold text-[#FAFAFA]"
                >
                  {project.title[locale]}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.projects.modalClose}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#15151A] text-[#A1A1AA] hover:text-[#FAFAFA] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Banner image */}
            <div className="relative aspect-[16/8] w-full overflow-hidden bg-[#15151A]">
              <Image
                src={project.image}
                alt={project.title[locale]}
                fill
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-transparent to-transparent" />
              {project.badge && (
                <div className="absolute bottom-4 left-5 sm:left-7">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#10B981]/40 bg-[#09090B]/85 px-3 py-1.5 font-mono text-xs font-semibold text-[#6EE7B7] backdrop-blur-md">
                    <Sparkles className="h-3.5 w-3.5 text-[#10B981]" />
                    {project.badge[locale]}
                  </span>
                </div>
              )}
            </div>

            {/* Case study body */}
            <div className="space-y-8 p-5 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                    {project.category[locale]}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#3B82F6]">
                    {project.role[locale]}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#10B981] px-4 py-2 text-xs font-semibold text-[#052E16] hover:bg-[#34D399]"
                    >
                      <span>{t.projects.liveSite}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#15151A] px-4 py-2 text-xs font-medium text-[#FAFAFA] hover:border-white/[0.24]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>{t.projects.github}</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-white/[0.08] bg-[#15151A]/70 p-5">
                  <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-[#3B82F6]">
                    {t.projects.modalOverview}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {project.caseStudy.overview[locale]}
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#15151A]/70 p-5">
                  <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-[#3B82F6]">
                    {t.projects.modalBusiness}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {project.caseStudy.businessContext[locale]}
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#15151A]/70 p-5">
                  <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-[#3B82F6]">
                    {t.projects.modalTech}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {project.caseStudy.technicalContribution[locale]}
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#15151A]/70 p-5">
                  <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-[#3B82F6]">
                    {t.projects.modalDesign}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {project.caseStudy.interfaceDesign[locale]}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-[#FAFAFA]">
                    {t.projects.modalFeatures}
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.caseStudy.features[locale].map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-[#A1A1AA]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-[#FAFAFA]">
                    {t.projects.modalImpact}
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.caseStudy.impact[locale].map((imp) => (
                      <li
                        key={imp}
                        className="flex items-start gap-2.5 text-sm text-[#A1A1AA]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                        <span>{imp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
