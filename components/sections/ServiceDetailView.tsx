"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  MessageCircle,
  RefreshCw,
} from "lucide-react";
import { ASSETS, STUDIO } from "@/data/profile";
import { PAGE_SERVICES, type ServiceItem } from "@/data/services";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { AssetImage } from "@/components/ui/AssetImage";
import { LanguageToggle } from "@/components/interactive/LanguageToggle";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export function ServiceDetailView({ service }: { service: ServiceItem }) {
  const { locale, t, playSound } = usePortfolio();
  const others = PAGE_SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      {/* Hero Header */}
      <section className="bg-hero-gradient relative overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="hero-grain pointer-events-none absolute inset-0 z-0"
        />
        <Container className="relative z-10 pt-7 pb-14 sm:pt-9 sm:pb-20">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full pr-2 text-white hover:opacity-90"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ASSETS.logo}
                alt="Logo findesign.studios"
                width={30}
                height={30}
                className="h-7 w-7 shrink-0"
              />
              <span className="font-display text-lg font-bold tracking-tight">
                {STUDIO.name}
              </span>
            </Link>

            <div className="flex items-center gap-2">
              <LanguageToggle tone="glass" />
              <Link
                href="/"
                className="liquid-glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-medium text-white hover:bg-white/20"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{t.common.backHome}</span>
              </Link>
            </div>
          </div>

          <div className="mt-10 max-w-3xl">
            <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.1] font-bold tracking-tight text-white">
              {service.name[locale]}
            </h1>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-white/85 sm:text-lg">
              {service.shortDesc[locale]}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <div className="liquid-glass rounded-full px-5 py-2.5">
                <span className="text-sm text-white/80">
                  {t.servicePage.pricelist}:{" "}
                </span>
                <span className="font-display text-lg font-bold text-white">
                  {service.price[locale]}
                </span>
              </div>

              <a
                href={buildQuickWhatsAppUrl(service.name[locale], locale)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound("primary")}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-ink shadow-lg transition-all hover:bg-mist active:scale-[0.97]"
              >
                <MessageCircle
                  className="h-4 w-4 text-violet"
                  aria-hidden="true"
                />
                <span>{t.common.orderWa}</span>
              </a>
            </div>

            {service.priceNote && (
              <p className="mt-3 text-sm text-white/80">
                {service.priceNote[locale]}
              </p>
            )}
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="bg-dot-grid bg-white py-14 sm:py-20">
        <Container className="space-y-14">
          {/* Gallery */}
          <div>
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              {t.servicePage.gallery}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {service.images.length > 0 ? (
                service.images.map((img, idx) => (
                  <AssetImage
                    key={idx}
                    src={img.src}
                    alt={img.alt[locale]}
                    sample={img.sample}
                    aspectClass="aspect-square"
                  />
                ))
              ) : (
                <AssetImage
                  src={null}
                  alt={service.name[locale]}
                  aspectClass="aspect-square"
                />
              )}
            </div>
          </div>

          {/* Deliverables, Revisions, Turnaround */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-[1.4fr_1fr]">
            <div className="rounded-[20px] border border-ink/10 bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-ink">
                {t.servicePage.deliverables}
              </h2>
              <ul className="mt-5 space-y-3 text-base text-slate">
                {service.deliverables[locale].map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mist text-violet">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <div className="rounded-[20px] border border-ink/10 bg-mist/60 p-6">
                <div className="flex items-center gap-2.5 text-violet">
                  <RefreshCw className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-ink">
                    {t.servicePage.revisions}
                  </h3>
                </div>
                <p className="mt-2 text-base text-slate">
                  {service.revisions[locale]}
                </p>
              </div>

              <div className="rounded-[20px] border border-ink/10 bg-mist/60 p-6">
                <div className="flex items-center gap-2.5 text-violet">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-ink">
                    {t.servicePage.turnaround}
                  </h3>
                </div>
                <p className="mt-2 text-base text-slate">
                  {service.turnaround[locale]}
                </p>
              </div>
            </div>
          </div>

          {/* FAQ */}
          {service.faq.length > 0 && (
            <div className="max-w-3xl">
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                {t.servicePage.faq}
              </h2>
              <div className="mt-5 space-y-3">
                {service.faq.map((faq, idx) => (
                  <details
                    key={idx}
                    className="group rounded-[18px] border border-ink/10 bg-white px-5 py-4 open:border-violet/40"
                  >
                    <summary className="flex min-h-[36px] cursor-pointer list-none items-center justify-between gap-3 font-medium text-ink">
                      <span>{faq.question[locale]}</span>
                      <ChevronDown
                        className="h-4 w-4 shrink-0 text-violet transition-transform group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-slate sm:text-base">
                      {faq.answer[locale]}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          )}

          {/* CTA Box */}
          <div className="rounded-[24px] bg-mist p-7 text-center sm:p-10">
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              {t.servicePage.orderTitle}
            </h2>
            <p className="mx-auto mt-2 max-w-[52ch] text-base text-slate">
              {t.servicePage.orderDesc}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={buildQuickWhatsAppUrl(service.name[locale], locale)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound("primary")}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-violet px-7 text-sm font-semibold text-white shadow-md transition-colors hover:bg-plum"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.common.orderWa}</span>
              </a>

              {others.map((other) => (
                <Link
                  key={other.slug}
                  href={`/layanan/${other.slug}`}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-ink/15 bg-white px-6 text-sm font-medium text-ink transition-colors hover:border-violet"
                >
                  <span>{other.name[locale]}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
