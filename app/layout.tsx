import type { Metadata } from "next";
import { JetBrains_Mono, Outfit, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { PortfolioProvider } from "@/components/providers/PortfolioProvider";
import { FloatingNavOrb } from "@/components/interactive/FloatingNavOrb";
import { CustomCursor } from "@/components/interactive/CustomCursor";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: {
    default: "findesign.studios · Studio Desain & Website di Malang",
    template: "%s | findesign.studios",
  },
  description:
    "Studio kreatif milik Rizwanda Keysha di Malang. Jasa desain X-Banner sidang, foto wisuda, feed Instagram, dan landing page untuk mahasiswa, panitia event, dan UMKM.",
  openGraph: {
    title: "findesign.studios · Studio Desain & Website di Malang",
    description:
      "Pilih jasa, lihat contoh dan harga, lalu pesan langsung lewat WhatsApp.",
    type: "website",
    locale: "id_ID",
    alternateLocale: "en_US",
    siteName: "findesign.studios",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${outfit.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full bg-white text-ink">
        <PortfolioProvider>
          {children}
          <FloatingNavOrb />
          <CustomCursor />
        </PortfolioProvider>
      </body>
    </html>
  );
}
