import { SOCIAL_LINKS } from "@/data/profile";

export interface InquiryPayload {
  fullName: string;
  whatsapp: string;
  category: string;
  budget: string;
  description: string;
}

export function buildWhatsAppInquiryUrl(
  payload: InquiryPayload,
  locale: "en" | "id" = "en"
): string {
  const { fullName, whatsapp, category, budget, description } = payload;

  const message =
    locale === "id"
      ? [
          "Halo Rizwanda!",
          "",
          "Saya ingin mendiskusikan sebuah proyek.",
          "",
          `Nama: ${fullName.trim()}`,
          `WhatsApp: ${whatsapp.trim()}`,
          `Kategori: ${category}`,
          `Estimasi Budget: ${budget}`,
          "",
          "Detail Proyek:",
          description.trim(),
          "",
          "Saya tunggu diskusinya lebih lanjut!",
        ].join("\n")
      : [
          "Hello Rizwanda!",
          "",
          "I would like to discuss a project.",
          "",
          `Name: ${fullName.trim()}`,
          `WhatsApp: ${whatsapp.trim()}`,
          `Category: ${category}`,
          `Budget: ${budget}`,
          "",
          "Project Details:",
          description.trim(),
          "",
          "Looking forward to discussing this further!",
        ].join("\n");

  return `${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function buildQuickWhatsAppUrl(
  serviceName?: string,
  locale: "en" | "id" = "en"
): string {
  if (!serviceName) {
    const defaultMsg =
      locale === "id"
        ? "Halo Rizwanda! Saya tertarik untuk berkolaborasi atau mendiskusikan sebuah proyek."
        : "Hello Rizwanda! I would like to collaborate or discuss a project.";
    return `${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(defaultMsg)}`;
  }

  const msg =
    locale === "id"
      ? `Halo Rizwanda! Saya tertarik dengan layanan *${serviceName}* dan ingin berdiskusi lebih lanjut mengenai kebutuhan proyek saya.`
      : `Hello Rizwanda! I am interested in your *${serviceName}* service and would love to discuss my project requirements.`;

  return `${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(msg)}`;
}
