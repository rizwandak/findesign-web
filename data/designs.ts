import type { LocalizedText } from "./profile";

export type DesignCategoryId =
  | "all"
  | "social-media"
  | "branding"
  | "poster-event"
  | "merchandise"
  | "promotional"
  | "ui-ux";

export interface DesignCategory {
  id: DesignCategoryId;
  label: LocalizedText;
}

export interface DesignWorkItem {
  id: string;
  title: LocalizedText;
  category: Exclude<DesignCategoryId, "all">;
  year: string;
  context: LocalizedText;
  /**
   * Temporary placeholder image from Unsplash.
   * TODO: Replace with actual artwork in `/public/designs/` (see `targetPath`).
   */
  image: string;
  targetPath: string;
  aspect: "square" | "portrait" | "landscape";
}

export const DESIGN_CATEGORIES: DesignCategory[] = [
  { id: "all", label: { en: "All Works", id: "Semua Karya" } },
  {
    id: "social-media",
    label: { en: "Social Media Design", id: "Desain Media Sosial" },
  },
  {
    id: "branding",
    label: { en: "Branding & Visual Identity", id: "Branding & Identitas Visual" },
  },
  { id: "poster-event", label: { en: "Poster & Event", id: "Poster & Acara" } },
  { id: "merchandise", label: { en: "Merchandise", id: "Merchandise" } },
  {
    id: "promotional",
    label: { en: "Promotional Design", id: "Desain Promosi" },
  },
  { id: "ui-ux", label: { en: "UI/UX", id: "UI/UX" } },
];

export const DESIGN_WORKS: DesignWorkItem[] = [
  {
    id: "design-01",
    title: {
      en: "PKKMB FILKOM 2025 — Visual Direction Concept",
      id: "PKKMB FILKOM 2025 — Konsep Arahan Visual",
    },
    category: "poster-event",
    year: "2025",
    context: {
      en: "Placeholder gallery slot — Event visual system & key art exploration.",
      id: "Slot galeri sementara — Eksplorasi sistem visual & key art acara.",
    },
    // TODO: Replace with `/designs/design-01.webp`
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=85",
    targetPath: "/public/designs/design-01.webp",
    aspect: "portrait",
  },
  {
    id: "design-02",
    title: {
      en: "FinDesign Studios — Brand Identity System",
      id: "FinDesign Studios — Sistem Identitas Merek",
    },
    category: "branding",
    year: "2025",
    context: {
      en: "Placeholder gallery slot — Studio typography, logomark, and visual guidelines.",
      id: "Slot galeri sementara — Tipografi studio, logomark, dan panduan visual.",
    },
    // TODO: Replace with `/designs/design-02.webp`
    image:
      "https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1000&q=85",
    targetPath: "/public/designs/design-02.webp",
    aspect: "square",
  },
  {
    id: "design-03",
    title: {
      en: "HOLOGY 8.0 & Artropolis — Campaign Series",
      id: "HOLOGY 8.0 & Artropolis — Seri Kampanye",
    },
    category: "social-media",
    year: "2025",
    context: {
      en: "Placeholder gallery slot — Social media feed grid and digital campaign templates.",
      id: "Slot galeri sementara — Grid feed media sosial dan templat kampanye digital.",
    },
    // TODO: Replace with `/designs/design-03.webp`
    image:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1000&q=85",
    targetPath: "/public/designs/design-03.webp",
    aspect: "square",
  },
  {
    id: "design-04",
    title: {
      en: "Apparel & Campus Merchandise Collection",
      id: "Koleksi Apparel & Merchandise Kampus",
    },
    category: "merchandise",
    year: "2026",
    context: {
      en: "Placeholder gallery slot — Graphic apparel and print-ready merchandise direction.",
      id: "Slot galeri sementara — Arahan grafis apparel dan merchandise siap cetak.",
    },
    // TODO: Replace with `/designs/design-04.webp`
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1000&q=85",
    targetPath: "/public/designs/design-04.webp",
    aspect: "portrait",
  },
  {
    id: "design-05",
    title: {
      en: "UMKM Promotional & Product Visuals",
      id: "Visual Promosi & Produk UMKM",
    },
    category: "promotional",
    year: "2024",
    context: {
      en: "Placeholder gallery slot — Promotional banners, price lists, and UMKM marketing kits.",
      id: "Slot galeri sementara — Banner promosi, daftar harga, dan materi pemasaran UMKM.",
    },
    // TODO: Replace with `/designs/design-05.webp`
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1000&q=85",
    targetPath: "/public/designs/design-05.webp",
    aspect: "landscape",
  },
  {
    id: "design-06",
    title: {
      en: "Digital Product & Interface Exploration",
      id: "Eksplorasi Antarmuka & Produk Digital",
    },
    category: "ui-ux",
    year: "2026",
    context: {
      en: "Placeholder gallery slot — Figma component library and responsive interface frames.",
      id: "Slot galeri sementara — Pustaka komponen Figma dan tampilan antarmuka responsif.",
    },
    // TODO: Replace with `/designs/design-06.webp`
    image:
      "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=1000&q=85",
    targetPath: "/public/designs/design-06.webp",
    aspect: "landscape",
  },
];
