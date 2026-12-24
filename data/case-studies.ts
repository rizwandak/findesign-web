import type { LocalizedText } from "./profile";
import { SOCIAL_LINKS } from "./profile";

export interface CaseStudyItem {
  slug: string;
  title: LocalizedText;
  year: string;
  client: string;
  liveUrl?: string;
  role: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  process: {
    id: string[];
    en: string[];
  };
  results: {
    id: string[];
    en: string[];
  };
  usage: LocalizedText;
  image?: string;
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: "filkom-merchandise",
    title: {
      id: "FILKOM Merchandise · filkommerch.com",
      en: "FILKOM Merchandise · filkommerch.com",
    },
    year: "2026",
    client: "FILKOM Merchandise (BEM FILKOM UB)",
    liveUrl: SOCIAL_LINKS.filkomMerch,
    role: {
      id: "Technical Director",
      en: "Technical Director",
    },
    summary: {
      id: "Platform digital commerce dan alur operasional penjualan merchandise resmi tingkat fakultas.",
      en: "Digital commerce platform and operational workflow for the faculty's official merchandise store.",
    },
    problem: {
      id: "Penjualan merchandise kampus membutuhkan alur katalog dan pencatatan pesanan yang rapi agar mampu menangani volume transaksi besar dengan minim kesalahan.",
      en: "Campus merchandise sales needed a structured catalog and order workflow capable of handling high transaction volume reliably.",
    },
    process: {
      id: [
        "Mengarahkan kebutuhan teknis platform web dan alur pemesanan.",
        "Menyelaraskan tampilan katalog agar mudah dipakai mahasiswa melalui HP.",
        "Mendukung koordinasi operasional antara tim teknis dan tim produksi/distribusi.",
      ],
      en: [
        "Directed web platform technical requirements and ordering flow.",
        "Aligned catalog presentation for smooth mobile browsing by students.",
        "Supported operational coordination between technical and fulfillment teams.",
      ],
    },
    results: {
      id: [
        "Rp50 juta+ transaksi dikelola melalui filkommerch.com.",
        "1.200+ produk terjual.",
      ],
      en: [
        "Rp50M+ in transactions handled through filkommerch.com.",
        "1,200+ products sold.",
      ],
    },
    usage: {
      id: "Dipakai langsung oleh mahasiswa dan sivitas akademika FILKOM Universitas Brawijaya untuk memesan merchandise resmi.",
      en: "Used directly by students and the FILKOM Universitas Brawijaya community to order official merchandise.",
    },
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudyItem | undefined {
  return CASE_STUDIES.find((item) => item.slug === slug);
}
