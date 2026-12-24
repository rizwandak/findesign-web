import type { Metadata } from "next";
import { FounderPageView } from "@/components/sections/FounderPageView";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Founder — Rizwanda Keysha",
  description:
    "Profil lengkap Rizwanda Keysha, founder findesign.studios. Dilengkapi Developer Terminal dan X-Ray mode.",
};

export default function FounderPage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-white">
      <main id="main-content" className="flex-1">
        <FounderPageView />
      </main>
      <Footer />
    </div>
  );
}
