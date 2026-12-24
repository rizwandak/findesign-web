import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { PortfolioProvider } from "@/components/providers/PortfolioProvider";
import { XRayMode } from "@/components/interactive/XRayMode";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rizwanda Keysha — Graphic Designer & Full-Stack Web Developer",
  description:
    "Explore the creative portfolio of Rizwanda Keysha, Graphic Designer, Full-Stack Web Developer, and Founder of FinDesign Studios.",
  keywords: [
    "Rizwanda Keysha",
    "Graphic Designer",
    "Full-Stack Web Developer",
    "FinDesign Studios",
    "UI/UX Designer",
    "Universitas Brawijaya",
    "FILKOM Merchandise",
  ],
  authors: [{ name: "Rizwanda Keysha" }],
  openGraph: {
    title: "Rizwanda Keysha — Graphic Designer & Full-Stack Web Developer",
    description:
      "Bridging visual creativity and technology to create meaningful digital experiences. Founder of FinDesign Studios.",
    type: "website",
    locale: "en_US",
    alternateLocale: "id_ID",
    siteName: "rizwanda.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rizwanda Keysha — Graphic Designer & Full-Stack Web Developer",
    description:
      "Explore the creative portfolio of Rizwanda Keysha, Graphic Designer, Full-Stack Web Developer, and Founder of FinDesign Studios.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#09090B] text-[#FAFAFA] selection:bg-[#3B82F6]/30 selection:text-white">
        <PortfolioProvider>
          {children}
          <XRayMode />
        </PortfolioProvider>
      </body>
    </html>
  );
}
