"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/ui/BrandIcons";
import { SOCIAL_LINKS } from "@/data/profile";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectInquiryForm } from "@/components/interactive/ProjectInquiryForm";

const CHANNELS = [
  {
    name: "WhatsApp",
    handle: "+62 851-5656-3724",
    href: SOCIAL_LINKS.whatsapp,
    icon: MessageCircle,
    accent: "text-[#10B981]",
  },
  {
    name: "LinkedIn",
    handle: "linkedin.com/in/rizwandakeysha",
    href: SOCIAL_LINKS.linkedin,
    icon: LinkedInIcon,
    accent: "text-[#3B82F6]",
  },
  {
    name: "GitHub",
    handle: "github.com/rizwandakeysha",
    href: SOCIAL_LINKS.github,
    icon: GitHubIcon,
    accent: "text-[#FAFAFA]",
  },
  {
    name: "Instagram",
    handle: "@findesign.studios",
    href: SOCIAL_LINKS.instagram,
    icon: InstagramIcon,
    accent: "text-[#A1A1AA]",
  },
] as const;

export function Contact() {
  const { t } = usePortfolio();

  return (
    <section
      id="contact"
      data-xray="ContactSection"
      className="relative bg-[#09090B] bg-studio-grid-fine py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Closing headline & direct links */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <SectionHeading
              index="07"
              eyebrow={t.contact.eyebrow}
              title={t.contact.heading}
              subtitle={t.contact.subtitle}
              className="mb-8"
            />

            <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-[#71717A]">
              {t.contact.directChannels}
            </p>

            <div className="space-y-3">
              {CHANNELS.map((ch) => {
                const Icon = ch.icon;
                return (
                  <a
                    key={ch.name}
                    href={ch.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-xray={`SocialLink:${ch.name}`}
                    className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#101014] px-4 py-3.5 transition-all duration-200 hover:border-white/[0.18] hover:bg-[#15151A]"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#15151A]">
                        <Icon className={`h-4 w-4 ${ch.accent}`} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#FAFAFA]">
                          {ch.name}
                        </p>
                        <p className="truncate font-mono text-xs text-[#71717A]">
                          {ch.handle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#71717A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FAFAFA]" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right: WhatsApp Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <ProjectInquiryForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
