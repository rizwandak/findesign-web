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
  layanan?: string;
  kategori?: string;
  paket: string;
  ukuran?: string;
  durasi?: string;
  opsi?: string;
  harga: string;
  catatan?: string;
  formIsian?: string[];
  closingLine?: string;
}

export function buildPackageWhatsAppUrl(
  payload: PackageWhatsAppPayload
): string {
  const serviceTitle = payload.layanan ?? "Banner Sidang & Wisuda";
  const lines = [`Halo findesign.studios! Aku mau pesan ${serviceTitle}:`];

  if (payload.kategori) {
    lines.push(`• Kategori: ${payload.kategori}`);
  }

  lines.push(
    `• Paket: ${payload.paket}${payload.opsi ? ` (${payload.opsi})` : ""}`
  );

  if (payload.ukuran) {
    lines.push(`• Ukuran: ${payload.ukuran}`);
  }

  if (payload.durasi) {
    lines.push(`• Durasi: ${payload.durasi}`);
  }

  lines.push(`• Harga: ${payload.harga}`);

  if (payload.catatan) {
    lines.push(`• Catatan: ${payload.catatan}`);
  }

  if (payload.formIsian && payload.formIsian.length > 0) {
    lines.push("", "Data sesi:");
    for (const field of payload.formIsian) {
      lines.push(`• ${field}: `);
    }
  }

  lines.push(
    "",
    payload.closingLine ?? "Boleh dibantu info jadwal & langkah selanjutnya?"
  );

  return `${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildRawWhatsAppUrl(message: string): string {
  return `${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(message)}`;
}
