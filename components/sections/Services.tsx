"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { SERVICE_PACKAGES } from "@/data/services";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function Services() {
  const { locale, t, setSelectedServiceCategory, scrollToSection } =
    usePortfolio();

  const handleSelectPackage = (categoryLabel: string) => {
    setSelectedServiceCategory(categoryLabel);
    scrollToSection("contact");
  };

  return (
    <section
      id="services"
      data-xray="ServicesSection"
      className="relative border-b border-white/[0.08] bg-[#101014]/50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow={t.services.eyebrow}
          title={t.services.heading}
          subtitle={t.services.subtitle}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {SERVICE_PACKAGES.map((pkg, idx) => {
            const isHighlighted = Boolean(pkg.highlighted);
            return (
              <motion.div
                key={pkg.id}
                data-xray={`ServiceCard:${pkg.id}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "relative flex flex-col justify-between rounded-2xl border p-6 sm:p-8 transition-all duration-200",
                  isHighlighted
                    ? "border-[#3B82F6]/45 bg-gradient-to-b from-[#161B26] via-[#12141B] to-[#101014] shadow-[0_20px_60px_-24px_rgba(59,130,246,0.28)]"
                    : "border-white/[0.08] bg-[#101014] hover:border-white/[0.16] hover:bg-[#15151A]/85"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#71717A]">
                      SVC_{pkg.number}
                    </span>
                    {pkg.badge && (
                      <span className="inline-flex items-center gap-1 rounded-md border border-[#3B82F6]/35 bg-[#3B82F6]/12 px-2.5 py-1 font-mono text-[10px] font-medium text-[#93C5FD]">
                        <Sparkles className="h-3 w-3" />
                        {pkg.badge[locale]}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                    {pkg.title[locale]}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {pkg.subtitle[locale]}
                  </p>

                  {/* Pricing block */}
                  <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#09090B]/70 px-4 py-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                      {pkg.priceLabel[locale]}
                    </p>
                    <p
                      className={cn(
                        "mt-1 font-mono text-2xl font-semibold tracking-tight",
                        isHighlighted ? "text-[#93C5FD]" : "text-[#FAFAFA]"
                      )}
                    >
                      {pkg.priceValue[locale]}
                    </p>
                  </div>

                  {/* Feature list */}
                  <ul className="mt-6 space-y-3">
                    {pkg.features[locale].map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-[#D4D4D8]"
                      >
                        <Check
                          className={cn(
                            "mt-0.5 h-4 w-4 shrink-0",
                            isHighlighted
                              ? "text-[#3B82F6]"
                              : "text-[#10B981]"
                          )}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-white/[0.08]">
                  <button
                    type="button"
                    onClick={() =>
                      handleSelectPackage(pkg.inquiryCategory[locale])
                    }
                    className={cn(
                      "flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-all cursor-pointer active:scale-[0.98]",
                      isHighlighted
                        ? "bg-[#3B82F6] text-white hover:bg-[#2563EB]"
                        : "bg-[#FAFAFA] text-[#09090B] hover:bg-[#E4E4E7]"
                    )}
                  >
                    <span>{pkg.cta[locale]}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
