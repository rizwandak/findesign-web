import type { LocalizedText } from "./profile";

export interface ExperienceMedia {
  src: string;
  alt: LocalizedText;
  sample?: boolean;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: LocalizedText;
  organization: string;
  subItems?: string[];
  summary: LocalizedText;
  points: {
    id: string[];
    en: string[];
  };
  docs?: ExperienceMedia[];
  certificates?: ExperienceMedia[];
  tag: LocalizedText;
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "bod-bem-2026",
    period: "2026",
    role: {
      id: "Director of Development (BoD)",
      en: "Director of Development (BoD)",
    },
    organization: "BEM FILKOM Universitas Brawijaya",
    summary: {
      id: "Mengarahkan strategi pengembangan dan koordinasi lintas kementerian di jajaran BoD.",
      en: "Leading strategic development direction and cross-ministry coordination within the Board of Directors.",
    },
    points: {
      id: [
        "Mengawasi arah strategis pengembangan program organisasi.",
        "Berkoordinasi lintas kementerian untuk keselarasan eksekusi.",
      ],
      en: [
        "Oversee strategic direction for organizational development programs.",
        "Coordinate across ministries to keep execution aligned.",
      ],
    },
    docs: [
      {
        src: "/pengalaman/contoh-dok.svg",
        alt: {
          id: "Contoh slot foto dokumentasi kegiatan BEM FILKOM UB",
          en: "Sample slot for BEM FILKOM UB event documentation photo",
        },
        sample: true,
      },
    ],
    certificates: [
      {
        src: "/pengalaman/contoh-sertifikat.svg",
        alt: {
          id: "Contoh slot sertifikat pengalaman BEM FILKOM UB",
          en: "Sample slot for BEM FILKOM UB experience certificate",
        },
        sample: true,
      },
    ],
    tag: { id: "Kepemimpinan", en: "Leadership" },
  },
  {
    id: "tech-dir-merch-2026",
    period: "2026",
    role: {
      id: "Technical Director",
      en: "Technical Director",
    },
    organization: "FILKOM Merchandise 2026",
    summary: {
      id: "Memimpin sisi teknis dan platform digital penjualan filkommerch.com.",
      en: "Leading technical execution and the digital commerce platform behind filkommerch.com.",
    },
    points: {
      id: [
        "Mendukung operasional digital dengan transaksi Rp50 juta+ dan 1.200+ produk terjual.",
        "Mengelola alur teknis website dan kebutuhan katalog daring.",
      ],
      en: [
        "Support digital operations handling Rp50M+ in transactions and 1,200+ products sold.",
        "Manage website technical workflows and online catalog needs.",
      ],
    },
    tag: { id: "Teknis", en: "Technical" },
  },
  {
    id: "chief-tg-2025",
    period: "2025",
    role: {
      id: "Chief of Talent Growth Ministry",
      en: "Chief of Talent Growth Ministry",
    },
    organization: "BEM FILKOM Universitas Brawijaya",
    summary: {
      id: "Memimpin inisiatif kementerian dan program pengembangan talenta mahasiswa fakultas.",
      en: "Led ministry initiatives and faculty-wide student talent growth programs.",
    },
    points: {
      id: [
        "Mengkoordinasikan tim dalam pelaksanaan program pengembangan mahasiswa.",
        "Menjaga ritme kerja dan kolaborasi antar anggota kementerian.",
      ],
      en: [
        "Coordinated the team across student development programs.",
        "Maintained workflow rhythm and collaboration across ministry members.",
      ],
    },
    tag: { id: "Kepemimpinan", en: "Leadership" },
  },
  {
    id: "vice-coord-pkkmb-2025",
    period: "2025",
    role: {
      id: "Vice Coordinator of DDM",
      en: "Vice Coordinator of DDM",
    },
    organization: "PKKMB FILKOM 2025",
    summary: {
      id: "Turut mengarahkan desain, dokumentasi, dan multimedia untuk orientasi fakultas.",
      en: "Co-led design, documentation, and multimedia for faculty orientation.",
    },
    points: {
      id: [
        "Menjaga konsistensi arahan visual dan alur produksi multimedia.",
        "Mendampingi koordinasi kreatif bersama panitia lintas divisi.",
      ],
      en: [
        "Maintained visual consistency and multimedia production workflows.",
        "Supported creative coordination across event divisions.",
      ],
    },
    tag: { id: "DDM", en: "DDM" },
  },
  {
    id: "sc-2025",
    period: "2025",
    role: {
      id: "Steering Committee",
      en: "Steering Committee",
    },
    organization: "HOLOGY 8.0, Artropolis 2025, Mawapres FILKOM UB 2026",
    subItems: ["HOLOGY 8.0", "Artropolis 2025", "Mawapres FILKOM UB 2026"],
    summary: {
      id: "Memberikan arahan strategis dan penyelarasan operasional untuk kegiatan besar fakultas.",
      en: "Provided strategic guidance and operational alignment for major faculty events.",
    },
    points: {
      id: [
        "Mendampingi pengambilan keputusan strategis panitia.",
        "Membantu penyelarasan kebutuhan visual, teknis, dan operasional.",
      ],
      en: [
        "Advised committees on key strategic decisions.",
        "Helped align visual, technical, and operational needs.",
      ],
    },
    tag: { id: "Pengarah", en: "Advisory" },
  },
  {
    id: "coord-ddm-artropolis-2024",
    period: "2024",
    role: {
      id: "Coordinator of DDM",
      en: "Coordinator of DDM",
    },
    organization: "Artropolis 2024",
    summary: {
      id: "Mengarahkan identitas visual, produksi desain, dan dokumentasi acara.",
      en: "Directed visual identity, design production, and event documentation.",
    },
    points: {
      id: [
        "Memimpin tim desain, dokumentasi, dan multimedia.",
        "Menjaga kualitas dan konsistensi seluruh aset publikasi.",
      ],
      en: [
        "Led the design, documentation, and multimedia team.",
        "Ensured quality and consistency across publication assets.",
      ],
    },
    tag: { id: "DDM", en: "DDM" },
  },
  {
    id: "staff-ddm-2024",
    period: "2024",
    role: {
      id: "Staff of Design, Documentation, and Multimedia",
      en: "Staff of Design, Documentation, and Multimedia",
    },
    organization: "WE CUP, Champions Talk, Mawapres FILKOM UB 2025",
    subItems: ["WE CUP", "Champions Talk", "Mawapres FILKOM UB 2025"],
    summary: {
      id: "Memproduksi aset visual, dokumentasi, dan materi multimedia bersama panitia acara.",
      en: "Produced visual assets, event coverage, and multimedia deliverables with committees.",
    },
    points: {
      id: [
        "Mengerjakan desain publikasi dan materi promosi acara.",
        "Mendokumentasikan rangkaian kegiatan secara rapi.",
      ],
      en: [
        "Created event publication graphics and promotional materials.",
        "Documented event activities cleanly.",
      ],
    },
    tag: { id: "Produksi", en: "Production" },
  },
];
