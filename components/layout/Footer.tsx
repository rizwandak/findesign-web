"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { ASSETS, SOCIAL_LINKS, STUDIO } from "@/data/profile";
import { SERVICES } from "@/data/services";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { LanguageToggle } from "@/components/interactive/LanguageToggle";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const { locale, t, playSound } = usePortfolio();

  return (
    <footer className="bg-ink text-white">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ASSETS.logo}
                alt="Logo findesign.studios"
                width={32}
                height={32}
                className="h-8 w-8 shrink-0"
              />
              <span className="font-display text-xl font-bold tracking-tight">
                {STUDIO.name}
              </span>
            </Link>

            <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-white/75">
              {t.footer.tagline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={buildQuickWhatsAppUrl(undefined, locale)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound("primary")}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-violet px-5 text-sm font-semibold text-white transition-colors hover:bg-lilac hover:text-ink"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.common.contact}</span>
              </a>
              <LanguageToggle tone="dark" />
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-display text-base font-bold text-white">
              {t.footer.servicesCol}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {SERVICES.filter((s) => s.hasPage || s.showInChips).map((s) => (
                <li key={s.slug}>
                  {s.hasPage ? (
                    <Link
                      href={`/layanan/${s.slug}`}
                      className="transition-colors hover:text-lilac"
                    >
                      {s.name[locale]}
                    </Link>
                  ) : (
                    <Link
                      href="/#pesan"
                      className="transition-colors hover:text-lilac"
                    >
                      {s.name[locale]}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Column */}
          <div>
            <h3 className="font-display text-base font-bold text-white">
              {t.footer.exploreCol}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/#layanan" className="hover:text-lilac">
                  {t.footer.links.home}
                </Link>
              </li>
              <li>
                <Link href="/founder" className="hover:text-lilac">
                  {t.footer.links.founder}
                </Link>
              </li>
              <li>
                <Link href="/karya/filkom-merchandise" className="hover:text-lilac">
                  {locale === "id" ? "Studi kasus" : "Case study"}
                </Link>
              </li>
              <li>
                <Link href="/#pengalaman" className="hover:text-lilac">
                  {t.footer.links.experience}
                </Link>
              </li>
              <li>
                <Link href="/#cara-pesan" className="hover:text-lilac">
                  {t.footer.links.process}
                </Link>
              </li>
              <li>
                <Link href="/#pesan" className="hover:text-lilac">
                  {t.footer.links.order}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-display text-base font-bold text-white">
              {t.footer.contactCol}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-lilac"
                >
                  WhatsApp: +62 851-5656-3724
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-lilac"
                >
                  @findesign.studios
                </a>
              </li>
              <li>{STUDIO.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-white/70">
          {t.footer.madeWith}
        </div>
      </Container>
    </footer>
  );
}
