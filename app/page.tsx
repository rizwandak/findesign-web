import { HeroSection } from "@/components/sections/HeroSection";
import { FounderSection } from "@/components/sections/FounderSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProofSection } from "@/components/sections/ProofSection";
import { SkillsMarquee } from "@/components/sections/SkillsMarquee";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/interactive/ScrollProgress";
import { SectionFocus } from "@/components/ui/SectionFocus";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#0B0516] text-white">
      <ScrollProgress />
      <main id="main-content" className="flex-1">
        <SectionFocus isHero fullFocus bgClassName="bg-hero-gradient">
          <HeroSection />
        </SectionFocus>
        <SectionFocus fullFocus bgClassName="bg-elegant-alt">
          <FounderSection />
        </SectionFocus>
        <SectionFocus bgClassName="bg-elegant-dark">
          <ExperienceSection />
        </SectionFocus>
        <SectionFocus fullFocus bgClassName="bg-elegant-alt">
          <ProofSection />
        </SectionFocus>
        <SectionFocus fullFocus bgClassName="bg-elegant-dark">
          <SkillsMarquee />
        </SectionFocus>
        <SectionFocus fullFocus bgClassName="bg-elegant-alt">
          <ProcessSection />
        </SectionFocus>
        <SectionFocus fullFocus bgClassName="bg-elegant-dark">
          <ContactSection />
        </SectionFocus>
      </main>
      <Footer />
    </div>
  );
}
