export type Locale = "en" | "id";

export interface LocalizedText {
  en: string;
  id: string;
}

export const SOCIAL_LINKS = {
  whatsappNumber: "6285156563724",
  whatsapp: "https://wa.me/6285156563724",
  linkedin: "https://linkedin.com/in/rizwandakeysha",
  github: "https://github.com/rizwandakeysha",
  instagram: "https://instagram.com/findesign.studios",
  filkomMerch: "https://filkommerch.com",
} as const;

export const ASSETS = {
  // TODO: Replace temporary Unsplash portrait with local file `/profile.webp` (placed in `/public/profile.webp`)
  portrait:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85",
  // TODO: Place actual CV PDF at `/public/cv-rizwanda.pdf`
  cvPath: "/cv-rizwanda.pdf",
} as const;

export const PROFILE = {
  name: "Rizwanda Keysha",
  wordmark: "rizwanda.dev",
  brand: "FinDesign Studios",
  role: {
    en: "Graphic Designer & Full-Stack Web Developer",
    id: "Graphic Designer & Full-Stack Web Developer",
  },
  coreMessage: {
    en: "Bridging visual creativity and technology to create meaningful digital experiences.",
    id: "Menjembatani kreativitas visual dan teknologi untuk menciptakan pengalaman digital yang bermakna.",
  },
  availability: {
    en: "Available for Projects",
    id: "Tersedia untuk Proyek",
  },
  location: "Malang, Indonesia",
  credentials: [
    {
      en: "Founder of FinDesign Studios",
      id: "Founder FinDesign Studios",
    },
    {
      en: "Information Technology Education, Universitas Brawijaya",
      id: "Pendidikan Teknologi Informasi, Universitas Brawijaya",
    },
    {
      en: "Software Engineering, Telkom Malang Vocational High School",
      id: "Rekayasa Perangkat Lunak, SMK Telkom Malang",
    },
  ],
  heroAchievements: [
    {
      id: "years",
      value: "7+ Years",
      label: { en: "Design Journey", id: "Perjalanan Desain" },
      accent: "blue" as const,
    },
    {
      id: "revenue",
      value: "Rp50M+",
      label: { en: "FILKOM Merch Revenue", id: "Omzet FILKOM Merch" },
      accent: "emerald" as const,
    },
    {
      id: "projects",
      value: "50+ Projects",
      label: { en: "Creative Works", id: "Karya Kreatif" },
      accent: "neutral" as const,
    },
    {
      id: "hybrid",
      value: "Design × Dev",
      label: { en: "Design × Development", id: "Desain × Pengembangan" },
      accent: "blue" as const,
    },
  ],
  education: [
    {
      institution: "Universitas Brawijaya",
      faculty: {
        en: "Faculty of Computer Science (FILKOM)",
        id: "Fakultas Ilmu Komputer (FILKOM)",
      },
      degree: {
        en: "Information Technology Education — Final Year",
        id: "Pendidikan Teknologi Informasi — Tingkat Akhir",
      },
      period: "2022 — Present",
    },
    {
      institution: "SMK Telkom Malang",
      faculty: {
        en: "Telkom Malang Vocational High School",
        id: "SMK Telkom Malang",
      },
      degree: {
        en: "Software Engineering (RPL)",
        id: "Rekayasa Perangkat Lunak (RPL)",
      },
      period: "2019 — 2022",
    },
  ],
  journeyMilestones: [
    {
      year: "2019",
      title: {
        en: "First Steps in Visual Design & Code",
        id: "Langkah Awal di Desain Visual & Pemrograman",
      },
      detail: {
        en: "Began exploring graphic design alongside Software Engineering studies at Telkom Malang Vocational High School.",
        id: "Mulai mengeksplorasi desain grafis bersamaan dengan studi Rekayasa Perangkat Lunak di SMK Telkom Malang.",
      },
    },
    {
      year: "2022",
      title: {
        en: "Entering FILKOM Universitas Brawijaya",
        id: "Memasuki FILKOM Universitas Brawijaya",
      },
      detail: {
        en: "Expanded visual communication skills into campus organizations, major events, and freelance creative work.",
        id: "Mengembangkan keterampilan komunikasi visual di organisasi kampus, acara besar, dan proyek kreatif freelance.",
      },
    },
    {
      year: "2024",
      title: {
        en: "Creative Direction & Full-Stack Systems",
        id: "Arahan Kreatif & Sistem Full-Stack",
      },
      detail: {
        en: "Combined UI/UX design with frontend and backend web engineering while leading design and multimedia teams.",
        id: "Menggabungkan desain UI/UX dengan pengembangan web frontend dan backend sembari memimpin tim desain dan multimedia.",
      },
    },
    {
      year: "2026",
      title: {
        en: "Leadership, Digital Products & FinDesign Studios",
        id: "Kepemimpinan, Produk Digital & FinDesign Studios",
      },
      detail: {
        en: "Serving as Director of Development (BoD) at BEM FILKOM UB, Technical Director of FILKOM Merchandise 2026, and growing FinDesign Studios.",
        id: "Menjabat sebagai Director of Development (BoD) BEM FILKOM UB, Technical Director FILKOM Merchandise 2026, serta mengembangkan FinDesign Studios.",
      },
    },
  ],
} as const;
