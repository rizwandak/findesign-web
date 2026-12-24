"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Sparkles } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import type { ProjectItem } from "@/data/projects";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  index: number;
}

export function ProjectCard({ project, onSelect, index }: ProjectCardProps) {
  const { locale, t } = usePortfolio();
  const isFeatured = Boolean(project.featured);

  return (
    <motion.article
      data-xray={`ProjectCard:${project.id}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.08, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border transition-all duration-300",
        isFeatured
          ? "lg:col-span-2 border-[#10B981]/25 bg-gradient-to-br from-[#15151A] via-[#101014] to-[#0D1311] hover:border-[#10B981]/45"
          : "border-white/[0.08] bg-[#101014] hover:border-white/[0.16] hover:bg-[#15151A]/90"
      )}
    >
      <div
        className={cn(
          "grid h-full",
          isFeatured ? "grid-cols-1 lg:grid-cols-12" : "grid-cols-1"
        )}
      >
        {/* Image preview */}
        <div
          className={cn(
            "relative overflow-hidden bg-[#15151A]",
            isFeatured
              ? "lg:col-span-6 min-h-[260px] sm:min-h-[320px] lg:min-h-[420px]"
              : "aspect-[16/10] w-full"
          )}
        >
          <Image
            src={project.image}
            alt={project.title[locale]}
            fill
            sizes={
              isFeatured
                ? "(max-width: 1024px) 100vw, 50vw"
                : "(max-width: 768px) 100vw, 50vw"
            }
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/20 to-transparent" />

          {/* Top overlay labels */}
          <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
            <span className="rounded-md border border-white/[0.12] bg-[#09090B]/80 px-2.5 py-1 font-mono text-[11px] font-medium text-[#FAFAFA] backdrop-blur-md">
              PRJ_{project.number}
            </span>
            {project.badge && (
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#10B981]/40 bg-[#09090B]/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#6EE7B7] backdrop-blur-md">
                <Sparkles className="h-3 w-3 text-[#10B981]" />
                {project.badge[locale]}
              </span>
            )}
          </div>

          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-wide text-[#A1A1AA]/90 bg-[#09090B]/70 px-2 py-0.5 rounded backdrop-blur-sm">
              {t.projects.placeholderNote}
            </span>
          </div>
        </div>

        {/* Content */}
        <div
          className={cn(
            "flex flex-col justify-between p-6 sm:p-7",
            isFeatured && "lg:col-span-6 lg:p-8"
          )}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {isFeatured && (
                <Badge variant="emerald">{t.projects.featuredLabel}</Badge>
              )}
              <span className="font-mono text-xs text-[#A1A1AA]">
                {project.category[locale]}
              </span>
            </div>

            <h3
              className={cn(
                "mt-3 font-semibold tracking-[-0.02em] text-[#FAFAFA]",
                isFeatured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
              )}
            >
              {project.title[locale]}
            </h3>

            <p className="mt-1.5 font-mono text-xs text-[#3B82F6]">
              {project.role[locale]}
            </p>

            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#A1A1AA]">
              {project.description[locale]}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-white/[0.08] pt-5">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#FAFAFA] px-4 py-2 text-xs font-semibold text-[#09090B] transition-colors hover:bg-[#E4E4E7] cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>{t.projects.viewCaseStudy}</span>
            </button>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#10B981]/35 bg-[#10B981]/10 px-3.5 py-2 text-xs font-medium text-[#6EE7B7] transition-colors hover:bg-[#10B981]/20"
              >
                <span>{t.projects.liveSite}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#15151A] px-3.5 py-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-white/[0.2] hover:text-[#FAFAFA]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>{t.projects.github}</span>
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
