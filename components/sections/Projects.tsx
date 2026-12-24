"use client";

import React, { useState } from "react";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectModal } from "@/components/ui/ProjectModal";

export function Projects() {
  const { t } = usePortfolio();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id="projects"
      data-xray="ProjectsSection"
      className="relative border-b border-white/[0.08] bg-[#101014]/50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow={t.projects.eyebrow}
          title={t.projects.heading}
          subtitle={t.projects.subtitle}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
