export interface SkillMarqueeItem {
  id: string;
  name: string;
  accent: string;
  row: 1 | 2;
}

export const SKILL_ITEMS: SkillMarqueeItem[] = [
  // Row 1 (moves RIGHT)
  { id: "react", name: "React", accent: "#61DAFB", row: 1 },
  { id: "vite", name: "Vite", accent: "#646CFF", row: 1 },
  { id: "tailwind", name: "Tailwind CSS", accent: "#38BDF8", row: 1 },
  { id: "javascript", name: "JavaScript", accent: "#F7DF1E", row: 1 },
  { id: "nodejs", name: "Node.js", accent: "#539E43", row: 1 },
  { id: "antigravity", name: "Antigravity", accent: "#C4B5FD", row: 1 },
  { id: "sony", name: "Sony", accent: "#FFFFFF", row: 1 },
  { id: "canon", name: "Canon", accent: "#CC0000", row: 1 },
  { id: "godox", name: "Godox", accent: "#F97316", row: 1 },

  // Row 2 (moves LEFT)
  { id: "typescript", name: "TypeScript", accent: "#3178C6", row: 2 },
  { id: "nextjs", name: "Next.js", accent: "#160A2B", row: 2 },
  { id: "figma", name: "Figma", accent: "#A259FF", row: 2 },
  { id: "lightroom", name: "Adobe Lightroom", accent: "#31A8FF", row: 2 },
  { id: "affinity", name: "Affinity", accent: "#7E4DD2", row: 2 },
  { id: "supabase", name: "Supabase", accent: "#3ECF8E", row: 2 },
  { id: "html", name: "HTML5", accent: "#E34F26", row: 2 },
  { id: "css", name: "CSS3", accent: "#1572B6", row: 2 },
  { id: "git", name: "Git", accent: "#F05032", row: 2 },
];
