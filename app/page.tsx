import { HeroSection } from "@/components/sections/HeroSection";
import { ProofSection } from "@/components/sections/ProofSection";
import { FounderSection } from "@/components/sections/FounderSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SkillsMarquee } from "@/components/sections/SkillsMarquee";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/interactive/ScrollProgress";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-white">
      <ScrollProgress />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <ProofSection />
        <FounderSection />
        <ExperienceSection />
        <SkillsMarquee />
        <ProcessSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
