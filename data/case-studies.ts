import type { LocalizedText } from "./profile";
import { SOCIAL_LINKS } from "./profile";

export type CaseStudyLayout = "filkom-merchandise" | "standard";

export interface CaseStudyItem {
  slug: string;
  layout?: CaseStudyLayout;
  category: LocalizedText;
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
    layout: "filkom-merchandise",
    category: { id: "Web Development", en: "Web Development" },
    image: "/study-case/filkommerch/cover.webp",
    title: {
      id: "FILKOM Merchandise",
      en: "FILKOM Merchandise",
    },
    year: "2026",
    client: "FILKOM Merchandise (SGE FILKOM UB)",
    liveUrl: SOCIAL_LINKS.filkomMerch,
    role: {
      id: "Technical Director",
      en: "Technical Director",
    },
    summary: {
      id: "Platform e-commerce & POS filkommerch.com — pendapatan kotor Rp55 juta+ dan 1.200+ produk terjual.",
      en: "E-commerce & POS platform filkommerch.com — Rp55M+ gross revenue and 1,200+ products sold.",
    },
    problem: {
      id: "Sebelumnya pre-order mengandalkan Google Form dengan pengisian textarea manual, sehingga penulisan nama barang tidak seragam dan menyulitkan pembeli maupun admin saat rekap.",
      en: "Previously, pre-orders relied on Google Forms with manual textarea input, causing inconsistent item names and slowing down both buyers and admins during recaps.",
    },
    process: {
      id: [
        "Merampungkan perencanaan daftar produk pre-order dan seluruh desain per produk.",
        "Membangun website filkommerch.com dari nol sebelum PO Batch 2 dengan katalog terstruktur, harga UB vs umum, dan QRIS statis.",
        "Menghubungkan e-commerce online dengan mode kasir POS untuk produk ready stock dan panel admin terpusat.",
      ],
      en: [
        "Completed the pre-order product lineup plan and finished every product design.",
        "Built filkommerch.com from scratch before PO Batch 2 with a structured catalog, UB vs general pricing, and static QRIS checkout.",
        "Unified the online storefront with an in-store POS cashier mode and centralized admin panel.",
      ],
    },
    results: {
      id: [
        "Pendapatan kotor Rp55 juta+ (rekor terbaik sepanjang sejarah FM).",
        "1.200+ produk terjual.",
        "Hasil usaha Rp25 juta+.",
        "Hampir 75% transaksi pre-order berjalan melalui website di Batch 2.",
      ],
      en: [
        "Rp55M+ gross revenue (best record in FM history).",
        "1,200+ products sold.",
        "Rp25M+ operating profit.",
        "Nearly 75% of pre-order transactions ran through the website in Batch 2.",
      ],
    },
    usage: {
      id: "Dipakai langsung oleh mahasiswa dan sivitas akademika FILKOM Universitas Brawijaya untuk pre-order online, serta oleh tim toko sebagai kasir POS ready stock.",
      en: "Used directly by students and the FILKOM Universitas Brawijaya community for online pre-orders, and by the store team as a ready-stock POS cashier.",
    },
  },
  {
    slug: "desain-pkkmb-2025",
    category: { id: "Desain Grafis", en: "Graphic Design" },
    title: {
      id: "Desain PKKMB 2025",
      en: "PKKMB 2025 Design",
    },
    year: "2025",
    client: "PKKMB & Startup Academy FILKOM UB 2025",
    role: {
      id: "Wakil Ketua Divisi Desain, Dokumentasi, dan Multimedia",
      en: "Vice Head of Design, Documentation, and Multimedia",
    },
    summary: {
      id: "Arahan visual, aset publikasi, dan sistem desain multimedia untuk orientasi mahasiswa baru tingkat fakultas.",
      en: "Visual direction, publication assets, and multimedia design system for faculty-level freshman orientation.",
    },
    problem: {
      id: "Kegiatan berskala fakultas membutuhkan identitas visual yang konsisten di banyak media publikasi dan kanal digital.",
      en: "A faculty-scale orientation required consistent visual identity across diverse publication and digital channels.",
    },
    process: {
      id: [
        "Turut merancang arahan visual dan menjaga konsistensi warna serta tipografi.",
        "Mendampingi koordinasi alur produksi desain, dokumentasi, dan multimedia.",
        "Memastikan seluruh materi publikasi siap tayang tepat waktu.",
      ],
      en: [
        "Co-directed visual guidelines, colors, and typography consistency.",
        "Supported production workflow coordination across design, photo, and multimedia.",
        "Ensured publication deliverables shipped on schedule.",
      ],
    },
    results: {
      id: [
        "Aset visual dan publikasi PKKMB & Startup Academy 2025 berjalan konsisten sepanjang rangkaian acara.",
      ],
      en: [
        "Consistent visual and publication rollout throughout PKKMB & Startup Academy 2025.",
      ],
    },
    usage: {
      id: "Digunakan pada rangkaian publikasi resmi dan media acara PKKMB & Startup Academy FILKOM UB 2025.",
      en: "Used across official event communications and media for PKKMB & Startup Academy FILKOM UB 2025.",
    },
  },
  {
    slug: "dokumentasi-fotografi",
    category: { id: "Fotografi", en: "Photography" },
    title: {
      id: "Dokumentasi & Fotografi",
      en: "Documentation & Photography",
    },
    year: "2024 · 2026",
    client: "Acara Kampus, Wisuda & Klien Personal",
    role: {
      id: "Fotografer & Koordinator Dokumentasi",
      en: "Photographer & Documentation Lead",
    },
    summary: {
      id: "Kumpulan karya dokumentasi acara, momen wisuda, dan pemotretan grup yang rapi serta siap publikasi.",
      en: "Selected event coverage, graduation moments, and group photography ready to share and publish.",
    },
    problem: {
      id: "Momen penting seperti wisuda, sidang, dan acara organisasi butuh hasil dokumentasi yang tajam, terarah, dan cepat dikirim.",
      en: "Key milestones like graduations, thesis defenses, and campus events need sharp, well-directed coverage delivered quickly.",
    },
    process: {
      id: [
        "Merencanakan kebutuhan shot list dan alur pemotretan di lokasi.",
        "Melakukan seleksi serta penyuntingan warna dasar agar hasil konsisten.",
        "Menyiapkan file rapi siap unggah ke media sosial maupun cetak.",
      ],
      en: [
        "Planned shot lists and on-location shooting flow.",
        "Selected and color-balanced photos for cohesive visual tone.",
        "Delivered clean files ready for social posting or print.",
      ],
    },
    results: {
      id: [
        "Melayani kebutuhan dokumentasi organisasi kampus serta sesi foto wisuda dan grup di Malang.",
      ],
      en: [
        "Delivered documentation for campus events as well as graduation and group sessions in Malang.",
      ],
    },
    usage: {
      id: "Dipakai untuk arsip publikasi acara, portofolio kegiatan, dan kenang-kenangan personal klien.",
      en: "Used for official event archives, publication feeds, and personal keepsakes.",
    },
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudyItem | undefined {
  return CASE_STUDIES.find((item) => item.slug === slug);
}
