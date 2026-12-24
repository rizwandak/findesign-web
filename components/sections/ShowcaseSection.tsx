"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CASE_STUDIES } from "@/data/case-studies";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { AssetImage } from "@/components/ui/AssetImage";

export function ShowcaseSection() {
  const { locale, playSound } = usePortfolio();

  return (
    <section id="showcase" className="py-10 text-white sm:py-14">
      <Container>
        <div className="mb-7 max-w-xl">
          <p className="text-xs font-medium text-lilac sm:text-sm">
            {locale === "id" ? "Highlight Showcase" : "Highlight Showcase"}
          </p>
          <h2 className="heading-glow mt-0.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {locale === "id"
              ? "Proyek & karya yang diunggulkan"
              : "Featured projects & selected work"}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CASE_STUDIES.map((study) => (
            <Link
              key={study.slug}
              href={`/karya/${study.slug}`}
              onClick={() => playSound("primary")}
              className="group relative flex flex-col overflow-hidden rounded-[20px] border border-white/12 bg-[#160A2B]/85 transition-all duration-200 hover:-translate-y-1 hover:border-select/80"
            >
              {/* Image area with hover CTA overlay */}
              <div className="relative overflow-hidden">
                <AssetImage
                  src={study.image}
                  alt={study.title[locale]}
                  aspectClass="aspect-[16/10]"
                  sizes="(max-width: 768px) 100vw, 340px"
                  className="rounded-none bg-[#1B0D36]"
                  imgClassName="transition-transform duration-300 group-hover:scale-105"
                />

                {/* Hover overlay pill ("Lihat selengkapnya") */}
                <div className="absolute inset-0 flex items-center justify-center bg-[#0D061B]/60 opacity-100 transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100">
                  <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-white px-5 text-xs font-semibold text-ink shadow-lg transition-transform duration-200 md:translate-y-2 md:group-hover:translate-y-0">
                    <span>
                      {locale === "id" ? "Lihat selengkapnya" : "View case study"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-violet" aria-hidden="true" />
                  </span>
                </div>
              </div>

              {/* Card caption */}
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-lilac/30 bg-violet/25 px-2.5 py-0.5 text-[11px] font-medium text-lilac">
                    {study.category[locale]}
                  </span>
                  <span className="text-[11px] text-white/60">{study.year}</span>
                </div>

                <h3 className="mt-2.5 font-display text-lg font-bold text-white">
                  {study.title[locale]}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                  {study.summary[locale]}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
