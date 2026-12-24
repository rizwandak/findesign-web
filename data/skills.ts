import type { LocalizedText } from "./profile";

export interface SkillCategory {
  id: string;
  index: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  accent: "blue" | "emerald" | "neutral";
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "graphic-design",
    index: "01",
    title: {
      en: "Graphic Design & Visual Communication",
      id: "Desain Grafis & Komunikasi Visual",
    },
    subtitle: {
      en: "Visual storytelling, brand systems, and campaign assets crafted over 7 years of creative exploration.",
      id: "Penceritaan visual, sistem identitas merek, dan aset kampanye yang diasah selama 7 tahun eksplorasi kreatif.",
    },
    accent: "blue",
    skills: [
      "Graphic Design",
      "Social Media Design",
      "Branding & Visual Identity",
      "Event & Campaign Design",
      "Promotional Materials",
      "Typography",
      "Visual Communication",
      "Adobe Creative Suite",
      "Figma",
    ],
  },
  {
    id: "ui-ux",
    index: "02",
    title: {
      en: "UI/UX & Product Design",
      id: "Desain UI/UX & Produk Digital",
    },
    subtitle: {
      en: "Structured interfaces, component systems, and human-centered flows designed for clarity and usability.",
      id: "Antarmuka terstruktur, sistem komponen, dan alur berpusat pada pengguna yang dirancang untuk kejelasan dan kenyamanan.",
    },
    accent: "emerald",
    skills: [
      "User Interface Design",
      "User Experience Design",
      "Wireframing",
      "Prototyping",
      "Design Systems",
      "Responsive Interface Design",
      "Figma",
      "User-Centered Design",
    ],
  },
  {
    id: "web-dev",
    index: "03",
    title: {
      en: "Web Development",
      id: "Pengembangan Web",
    },
    subtitle: {
      en: "Full-stack engineering focused on maintainable architecture, responsive interfaces, and practical business tools.",
      id: "Pengembangan full-stack yang berfokus pada arsitektur terukur, antarmuka responsif, dan solusi bisnis nyata.",
    },
    accent: "blue",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "PHP",
      "Supabase",
      "Git & GitHub",
      "Full-Stack Web Development",
    ],
  },
];
