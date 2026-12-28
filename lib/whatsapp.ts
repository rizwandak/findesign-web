import { SOCIAL_LINKS } from "@/data/profile";

export interface InquiryPayload {
  name: string;
  service: string;
  deadline: string;
  story: string;
}

export function buildWhatsAppInquiryUrl(
  payload: InquiryPayload,
  locale: "id" | "en" = "id"
): string {
  const { name, service, deadline, story } = payload;

  const message =
    locale === "id"
      ? [
          "Halo findesign.studios!",
          "",
          `Nama: ${name.trim()}`,
          `Jasa: ${service}`,
          `Tenggat: ${deadline.trim() || "Fleksibel"}`,
          "",
          "Cerita singkat:",
          story.trim(),
        ].join("\n")
      : [
          "Hello findesign.studios!",
          "",
          `Name: ${name.trim()}`,
          `Service: ${service}`,
          `Deadline: ${deadline.trim() || "Flexible"}`,
          "",
          "Short brief:",
          story.trim(),
        ].join("\n");

  return `${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function buildQuickWhatsAppUrl(
  context?: string,
  locale: "id" | "en" = "id"
): string {
  if (!context) {
    const defaultMsg =
      locale === "id"
        ? "Halo findesign.studios! Aku mau tanya-tanya soal jasa desain atau website."
        : "Hello findesign.studios! I would like to ask about your design or website services.";
    return `${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(defaultMsg)}`;
  }

  const msg =
    locale === "id"
      ? `Halo findesign.studios! Aku tertarik dengan ${context}. Bisa info lebih lanjut?`
      : `Hello findesign.studios! I'm interested in ${context}. Could you share more details?`;

  return `${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(msg)}`;
}

export interface PackageWhatsAppPayload {
  kategori: string;
  paket: string;
  ukuran?: string;
  opsi?: string;
  harga: string;
  catatan?: string;
}

export function buildPackageWhatsAppUrl(
  payload: PackageWhatsAppPayload
): string {
  const lines = [
    "Halo findesign.studios! Aku mau pesan Banner Sidang & Wisuda:",
    `• Kategori: ${payload.kategori}`,
    `• Paket: ${payload.paket}${payload.opsi ? ` (${payload.opsi})` : ""}`,
  ];

  if (payload.ukuran) {
    lines.push(`• Ukuran: ${payload.ukuran}`);
  }

  lines.push(`• Harga: ${payload.harga}`);

  if (payload.catatan) {
    lines.push(`• Catatan: ${payload.catatan}`);
  }

  lines.push("", "Boleh dibantu info jadwal & langkah selanjutnya?");

  return `${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}
