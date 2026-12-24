"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCE_GROUPS } from "@/data/experience";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const { locale, t } = usePortfolio();
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !timelineRef.current || !progressLineRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 75%",
            end: "bottom 70%",
            scrub: 0.4,
          },
        }
      );

      gsap.from(".exp-card", {
        opacity: 0,
        y: 22,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      data-xray="ExperienceSection"
      className="relative border-b border-white/[0.08] bg-[#101014]/50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow={t.experience.eyebrow}
          title={t.experience.heading}
          subtitle={t.experience.subtitle}
        />

        <div ref={timelineRef} className="relative">
          {/* Vertical timeline rail (desktop) */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[11px] w-px bg-white/[0.08] md:left-[124px]"
          >
            <div
              ref={progressLineRef}
              className="h-full w-full origin-top bg-gradient-to-b from-[#3B82F6] via-[#3B82F6] to-[#10B981]"
            />
          </div>

          <div className="space-y-12">
            {EXPERIENCE_GROUPS.map((group) => (
              <div
                key={group.year}
                data-xray={`ExperienceYear:${group.year}`}
                className="relative grid grid-cols-1 gap-5 md:grid-cols-[124px_1fr] md:gap-10"
              >
                {/* Year marker */}
                <div className="flex items-center gap-3 pl-8 md:block md:pl-0 md:pt-1">
                  <span
                    aria-hidden="true"
                    className="absolute left-[7px] top-2.5 h-2.5 w-2.5 rounded-full border-2 border-[#3B82F6] bg-[#09090B] md:left-[120px]"
                  />
                  <span className="font-mono text-2xl font-semibold tracking-tight text-[#FAFAFA] md:text-3xl">
                    {group.year}
                  </span>
                </div>

                {/* Role cards for this year */}
                <div className="space-y-4 pl-8 md:pl-4">
                  {group.items.map((item) => (
                    <article
                      key={item.id}
                      data-xray={`ExperienceCard:${item.id}`}
                      className="exp-card group rounded-2xl border border-white/[0.08] bg-[#101014] p-5 sm:p-6 transition-all duration-200 hover:border-white/[0.16] hover:bg-[#15151A]"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="text-base sm:text-lg font-semibold text-[#FAFAFA]">
                            {item.role[locale]}
                          </h3>
                          <p className="mt-1 font-mono text-xs text-[#3B82F6]">
                            {item.organization}
                          </p>
                        </div>
                        <Badge variant="outline">{item.tag[locale]}</Badge>
                      </div>

                      {item.subItems && item.subItems.length > 0 && (
                        <div className="mt-3.5 flex flex-wrap gap-2">
                          {item.subItems.map((sub) => (
                            <Badge key={sub} variant="default">
                              {sub}
                            </Badge>
                          ))}
                        </div>
                      )}

                      <p className="mt-3.5 text-sm leading-relaxed text-[#A1A1AA]">
                        {item.focus[locale]}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
