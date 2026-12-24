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
    "min-h-[48px] w-full rounded-[14px] border border-ink/15 bg-white px-4 text-base text-ink placeholder:text-slate/60 transition-colors focus:border-violet focus:outline-none focus:ring-2 focus:ring-select/40";

  return (
    <section
      id="pesan"
      className="bg-mist/80 py-16 sm:py-24"
    >
      <Container>
        <ScrollReveal>
        <div className="mx-auto max-w-[720px] rounded-[24px] border border-ink/10 bg-white p-6 shadow-[0_24px_60px_-30px_rgba(22,10,43,0.4)] sm:p-10">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.contact.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-[52ch] text-base text-slate">
              {t.contact.subtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="order-name"
                  className="mb-1.5 block text-sm font-medium text-ink"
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
                  className="mb-1.5 block text-sm font-medium text-ink"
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
                className="mb-1.5 block text-sm font-medium text-ink"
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
                  <option key={item.slug} value={item.name[locale]}>
                    {item.name[locale]} — {item.price[locale]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="order-story"
                className="mb-1.5 block text-sm font-medium text-ink"
              >
                {t.contact.story} *
              </label>
              <textarea
                id="order-story"
                rows={4}
                required
                value={story}
                onChange={(e) => setStory(e.target.value)}
                placeholder={t.contact.storyPlaceholder}
                className={`${inputClass} py-3 resize-y`}
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-2.5 text-sm text-rose-800"
              >
                {error}
              </p>
            )}

            {sent && (
              <p
                role="status"
                className="rounded-xl border border-violet/30 bg-mist px-4 py-2.5 text-sm text-plum"
              >
                {t.contact.sentHint}
              </p>
            )}

            <div className="pt-2 text-center">
              <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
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
