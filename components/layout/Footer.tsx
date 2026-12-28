"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { ASSETS, SOCIAL_LINKS, STUDIO } from "@/data/profile";
import { SERVICES } from "@/data/services";
import { TRANSLATIONS } from "@/data/translations";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { ViewportScrub } from "@/components/ui/ScrollChoreography";
import { LanguageToggle } from "@/components/interactive/LanguageToggle";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const { locale, playSound } = usePortfolio();
  const pathname = usePathname();
  const supportsEnglish = pathname === "/" || pathname.startsWith("/karya/");
  const activeLocale = supportsEnglish ? locale : "id";
  const t = TRANSLATIONS[activeLocale];

  return (
    <footer className="bg-ink text-white">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand Column — visible base */}
          <ViewportScrub
            y={22}
            scale={0.96}
            fromOpacity={0.55}
            offset={["start 96%", "start 72%"]}
          >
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
                  href={buildQuickWhatsAppUrl(undefined, activeLocale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound("primary")}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-violet px-5 text-sm font-semibold text-white transition-colors hover:bg-lilac hover:text-ink"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.common.contact}</span>
                </a>
                {supportsEnglish && <LanguageToggle tone="dark" />}
              </div>
            </div>
          </ViewportScrub>

          {/* Services Column */}
          <ViewportScrub
            y={26}
            scale={0.96}
            fromOpacity={0.2}
            offset={["start 96%", "start 70%"]}
          >
            <div>
              <h3 className="font-display text-base font-bold text-white">
                {t.footer.servicesCol}
              </h3>
              <ul className="mt-4 space-y-1.5 text-[13px] text-white/75">
                {SERVICES.filter((s) => s.hasPage || s.showInChips).map((s) => (
                  <li key={s.slug}>
                    {s.hasPage ? (
                      <Link
                        href={`/layanan/${s.slug}`}
                        className="transition-colors hover:text-lilac"
                      >
                        {s.name[activeLocale]}
                      </Link>
                    ) : (
                      <Link
                        href="/#pesan"
                        className="transition-colors hover:text-lilac"
                      >
                        {s.name[activeLocale]}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </ViewportScrub>

          {/* Explore Column */}
          <ViewportScrub
            y={26}
            scale={0.96}
            fromOpacity={0.2}
            offset={["start 96%", "start 70%"]}
          >
            <div>
              <h3 className="font-display text-base font-bold text-white">
                {t.footer.exploreCol}
              </h3>
              <ul className="mt-4 space-y-1.5 text-[13px] text-white/75">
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
                    {activeLocale === "id" ? "Studi kasus" : "Case study"}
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
          </ViewportScrub>

          {/* Contact Column */}
          <ViewportScrub
            y={26}
            scale={0.96}
            fromOpacity={0.2}
            offset={["start 96%", "start 70%"]}
          >
            <div>
              <h3 className="font-display text-base font-bold text-white">
                {t.footer.contactCol}
              </h3>
              <ul className="mt-4 space-y-1.5 text-[13px] text-white/75">
                <li>
                  <a
                    href={SOCIAL_LINKS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-lilac"
                  >
                    WhatsApp: +62 851-7439-4713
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
                <li className="flex items-start gap-2 text-white/75">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-lilac"
                    aria-hidden="true"
                  />
                  <span>{STUDIO.address}</span>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-lilac underline decoration-lilac/40 underline-offset-4 hover:decoration-lilac"
                  >
                    <span>
                      {activeLocale === "id"
                        ? "Buka di Google Maps"
                        : "Open in Google Maps"}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>

              <div className="mt-4 overflow-hidden rounded-2xl border border-white/15 bg-plum/50">
                <iframe
                  title={
                    activeLocale === "id"
                      ? "Peta lokasi findesign.studios"
                      : "findesign.studios location map"
                  }
                  src={`https://www.google.com/maps?q=${encodeURIComponent(STUDIO.mapsEmbedQuery)}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-32 w-full border-0"
                />
              </div>
            </div>
          </ViewportScrub>
        </div>

        <ViewportScrub
          y={14}
          scale={1}
          fromOpacity={0.25}
          offset={["start 98%", "end 100%"]}
        >
          <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-white/70">
            {t.footer.madeWith}
          </div>
        </ViewportScrub>
      </Container>
    </footer>
  );
}
