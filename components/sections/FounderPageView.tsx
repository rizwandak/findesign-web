"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, FileText, MessageCircle } from "lucide-react";
import { ASSETS, SOCIAL_LINKS, STUDIO } from "@/data/profile";
import { EXPERIENCE_ITEMS } from "@/data/experience";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { LanguageToggle } from "@/components/interactive/LanguageToggle";
import { FounderTerminal } from "@/components/interactive/FounderTerminal";
import {
  FounderXRayOverlay,
  FounderXRayToggle,
} from "@/components/interactive/FounderXRayOverlay";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export function FounderPageView() {
  const { locale, t, playSound } = usePortfolio();

  return (
    <>
      <FounderXRayOverlay />

      {/* Header */}
      <section
        data-xray="FounderHero"
        className="bg-hero-gradient relative overflow-hidden text-white"
      >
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

            <div className="flex flex-wrap items-center gap-2">
              <FounderXRayToggle />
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

          <div
            data-xray="FounderProfileGrid"
            className="mt-10 grid grid-cols-1 items-center gap-8 md:grid-cols-[240px_1fr] md:gap-12"
          >
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[240px] overflow-hidden rounded-[22px] border border-white/25 bg-plum shadow-2xl">
              <Image
                src={ASSETS.founder1}
                alt={STUDIO.founderName}
                fill
                priority
                sizes="240px"
                className="object-cover"
              />
            </div>

            <div>
              <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.1] font-bold tracking-tight text-white">
                {STUDIO.founderName}
              </h1>
              <p className="mt-2 text-lg font-medium text-lilac">
                {STUDIO.founderRole[locale]}
              </p>
              <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-white/85">
                {STUDIO.founderBio[locale]}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={ASSETS.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound("primary")}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-ink hover:bg-mist"
                >
                  <FileText className="h-4 w-4 text-violet" aria-hidden="true" />
                  <span>{t.founder.viewCv}</span>
                </a>
                <a
                  href={buildQuickWhatsAppUrl(undefined, locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 text-sm font-medium text-white hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.common.contact}</span>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Terminal + Full Experience */}
      <section className="bg-dot-grid bg-white py-14 sm:py-20">
        <Container className="space-y-14">
          <div data-xray="TerminalSection">
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              Developer Terminal
            </h2>
            <p className="mt-2 max-w-[60ch] text-base text-slate">
              {locale === "id"
                ? "Ketik perintah atau klik chip cepat untuk melihat ringkasan profil, pengalaman, dan tautan."
                : "Type a command or tap a quick chip to inspect profile, experience, and links."}
            </p>
            <div className="mt-6">
              <FounderTerminal />
            </div>
          </div>

          <div data-xray="FounderExperience">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                {t.experience.heading}
              </h2>
              <Link
                href="/karya/filkom-merchandise"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-ink/15 bg-white px-5 text-sm font-medium text-violet hover:border-violet"
              >
                <span>
                  {locale === "id"
                    ? "Lihat studi kasus filkommerch.com"
                    : "View filkommerch.com case study"}
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {EXPERIENCE_ITEMS.map((item) => (
                <article
                  key={item.id}
                  data-xray={`ExpCard:${item.id}`}
                  className="rounded-[20px] border border-ink/10 bg-white p-5 transition-colors hover:border-select"
                >
                  <span className="inline-block rounded-full bg-mist px-3 py-1 text-xs font-semibold text-violet">
                    {item.period} · {item.tag[locale]}
                  </span>
                  <h3 className="mt-2.5 font-display text-lg font-bold text-ink">
                    {item.role[locale]}
                  </h3>
                  <p className="text-sm font-medium text-slate">
                    {item.organization}
                  </p>
                  <p className="mt-2 text-sm text-slate">
                    {item.summary[locale]}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div
            data-xray="FounderLinks"
            className="flex flex-wrap items-center gap-3 border-t border-ink/10 pt-8"
          >
            {[
              { label: "LinkedIn", href: SOCIAL_LINKS.linkedin },
              { label: "GitHub", href: SOCIAL_LINKS.github },
              { label: "Instagram", href: SOCIAL_LINKS.instagram },
              { label: "filkommerch.com", href: SOCIAL_LINKS.filkomMerch },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-ink/15 bg-mist/60 px-5 text-sm font-medium text-ink transition-colors hover:border-violet hover:bg-mist"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
