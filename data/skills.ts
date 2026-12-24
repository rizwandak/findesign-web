export interface SkillMarqueeItem {
  id: string;
  name: string;
  iconPath?: string;
  accent: string;
}

export const SKILL_ITEMS: SkillMarqueeItem[] = [
  { id: "react", name: "React", accent: "#61DAFB" },
  { id: "vite", name: "Vite", accent: "#646CFF" },
  { id: "tailwind", name: "Tailwind CSS", accent: "#38BDF8" },
  { id: "javascript", name: "JavaScript", accent: "#F7DF1E" },
  { id: "nodejs", name: "Node.js", accent: "#68A063" },
  { id: "antigravity", name: "Antigravity", accent: "#C4B5FD" },
  { id: "typescript", name: "TypeScript", accent: "#3178C6" },
  { id: "nextjs", name: "Next.js", accent: "#FFFFFF" },
  { id: "figma", name: "Figma", accent: "#A259FF" },
  { id: "supabase", name: "Supabase", accent: "#3ECF8E" },
];
