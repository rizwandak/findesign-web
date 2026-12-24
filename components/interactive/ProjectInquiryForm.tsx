"use client";

import React, { useEffect, useState } from "react";
import { Send } from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { buildWhatsAppInquiryUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";

export function ProjectInquiryForm() {
  const { locale, t, selectedServiceCategory, setSelectedServiceCategory } =
    usePortfolio();

  const [fullName, setFullName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [category, setCategory] = useState<string>(t.contact.categories[0]);
  const [budget, setBudget] = useState<string>(t.contact.budgets[5]);
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sentNotice, setSentNotice] = useState(false);

  // Sync defaults when language changes or user clicks a service CTA
  useEffect(() => {
    if (selectedServiceCategory) {
      setCategory(selectedServiceCategory);
      setSelectedServiceCategory(null);
      return;
    }
    if (!t.contact.categories.includes(category as never)) {
      setCategory(t.contact.categories[0]);
    }
    if (!t.contact.budgets.includes(budget as never)) {
      setBudget(t.contact.budgets[5]);
    }
  }, [
    locale,
    t.contact.categories,
    t.contact.budgets,
    selectedServiceCategory,
    setSelectedServiceCategory,
    category,
    budget,
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim()) {
      setError(t.contact.validation.fullName);
      return;
    }

    const digits = whatsapp.replace(/\D/g, "");
    if (digits.length < 8) {
      setError(t.contact.validation.whatsapp);
      return;
    }

    if (description.trim().length < 8) {
      setError(t.contact.validation.description);
      return;
    }

    const url = buildWhatsAppInquiryUrl(
      {
        fullName,
        whatsapp,
        category,
        budget,
        description,
      },
      locale
    );

    setSentNotice(true);
    window.open(url, "_blank", "noopener,noreferrer");
    setTimeout(() => setSentNotice(false), 4000);
  };

  const inputBase =
    "w-full rounded-lg border border-white/[0.1] bg-[#09090B] px-3.5 py-2.5 text-sm text-[#FAFAFA] placeholder:text-[#52525B] transition-colors focus:border-[#3B82F6] focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      data-xray="ProjectInquiryForm"
      className="rounded-2xl border border-white/[0.08] bg-[#101014] p-6 sm:p-8"
    >
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-[#FAFAFA]">
          {t.contact.formTitle}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
          {t.contact.formSubtitle}
        </p>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="inquiry-name"
              className="mb-1.5 block font-mono text-xs text-[#A1A1AA]"
            >
              {t.contact.fullName} *
            </label>
            <input
              id="inquiry-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={t.contact.fullNamePlaceholder}
              className={inputBase}
            />
          </div>

          <div>
            <label
              htmlFor="inquiry-wa"
              className="mb-1.5 block font-mono text-xs text-[#A1A1AA]"
            >
              {t.contact.whatsapp} *
            </label>
            <input
              id="inquiry-wa"
              type="tel"
              required
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder={t.contact.whatsappPlaceholder}
              className={inputBase}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="inquiry-category"
              className="mb-1.5 block font-mono text-xs text-[#A1A1AA]"
            >
              {t.contact.category}
            </label>
            <select
              id="inquiry-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={inputBase}
            >
              {t.contact.categories.map((item) => (
                <option key={item} value={item} className="bg-[#101014]">
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="inquiry-budget"
              className="mb-1.5 block font-mono text-xs text-[#A1A1AA]"
            >
              {t.contact.budget}
            </label>
            <select
              id="inquiry-budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className={inputBase}
            >
              {t.contact.budgets.map((item) => (
                <option key={item} value={item} className="bg-[#101014]">
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="inquiry-desc"
            className="mb-1.5 block font-mono text-xs text-[#A1A1AA]"
          >
            {t.contact.description} *
          </label>
          <textarea
            id="inquiry-desc"
            rows={4}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={t.contact.descriptionPlaceholder}
            className={`${inputBase} resize-y`}
          />
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300"
          >
            {error}
          </p>
        )}

        {sentNotice && (
          <p
            role="status"
            className="rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 px-3.5 py-2.5 text-xs text-[#6EE7B7]"
          >
            {t.contact.sentHint}
          </p>
        )}

        <Button
          type="submit"
          variant="emerald"
          size="lg"
          className="w-full sm:w-auto"
        >
          <Send className="h-4 w-4" />
          <span>{t.contact.submit}</span>
        </Button>
      </div>
    </form>
  );
}
