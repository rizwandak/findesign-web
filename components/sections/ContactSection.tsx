"use client";

import React, { useState } from "react";
import { MessageCircle } from "lucide-react";
import { SERVICES } from "@/data/services";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { buildWhatsAppInquiryUrl } from "@/lib/whatsapp";

export function ContactSection() {
  const { locale, t, playSound } = usePortfolio();

  const [name, setName] = useState("");
  const [service, setService] = useState(SERVICES[0].name[locale]);
  const [deadline, setDeadline] = useState("");
  const [story, setStory] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError(t.contact.validation.name);
      return;
    }
    if (story.trim().length < 8) {
      setError(t.contact.validation.story);
      return;
    }

    const url = buildWhatsAppInquiryUrl(
      { name, service, deadline, story },
      locale
    );
    playSound("submit");
    setSent(true);
    window.open(url, "_blank", "noopener,noreferrer");
    window.setTimeout(() => setSent(false), 4000);
  };

  const inputClass =
    "min-h-[42px] w-full rounded-[12px] border border-white/15 bg-[#0D061B] px-3.5 text-sm text-white placeholder:text-white/40 transition-colors focus:border-lilac focus:outline-none focus:ring-2 focus:ring-select/40";

  return (
    <section
      id="pesan"
      className="py-10 text-white sm:py-12"
    >
      <Container>
        <ScrollReveal>
          <div className="mx-auto max-w-[640px] rounded-[22px] border border-white/15 bg-[#160A2B]/85 p-5 shadow-[0_24px_56px_-26px_rgba(109,40,217,0.55)] sm:p-7">
            <div className="text-center">
              <h2 className="heading-glow font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {t.contact.heading}
              </h2>
              <p className="mx-auto mt-1.5 max-w-[48ch] text-xs text-white/75 sm:text-sm">
                {t.contact.subtitle}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="order-name"
                    className="mb-1 block text-xs font-medium text-white/90"
                  >
                    {t.contact.name} *
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contact.namePlaceholder}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="order-deadline"
                    className="mb-1 block text-xs font-medium text-white/90"
                  >
                    {t.contact.deadline}
                  </label>
                  <input
                    id="order-deadline"
                    type="text"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    placeholder={t.contact.deadlinePlaceholder}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="order-service"
                  className="mb-1 block text-xs font-medium text-white/90"
                >
                  {t.contact.service}
                </label>
                <select
                  id="order-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className={inputClass}
                >
                  {SERVICES.map((item) => (
                    <option
                      key={item.slug}
                      value={item.name[locale]}
                      className="bg-[#160A2B] text-white"
                    >
                      {item.name[locale]} · {item.price[locale]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="order-story"
                  className="mb-1 block text-xs font-medium text-white/90"
                >
                  {t.contact.story} *
                </label>
                <textarea
                  id="order-story"
                  rows={2}
                  required
                  value={story}
                  onChange={(e) => setStory(e.target.value)}
                  placeholder={t.contact.storyPlaceholder}
                  className={`${inputClass} py-2.5 resize-y`}
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-rose-400/40 bg-rose-500/15 px-4 py-2.5 text-sm text-rose-200"
                >
                  {error}
                </p>
              )}

              {sent && (
                <p
                  role="status"
                  className="rounded-xl border border-lilac/40 bg-violet/25 px-4 py-2.5 text-sm text-lilac"
                >
                  {t.contact.sentHint}
                </p>
              )}

              <div className="pt-2 text-center">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>{t.contact.submit}</span>
                </Button>
              </div>
            </form>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
