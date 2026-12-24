import type { LocalizedText } from "./profile";

export interface ExperienceMedia {
  src: string;
  alt: LocalizedText;
  sample?: boolean;
}

export interface ExperienceSubItem {
  id: string;
  role: LocalizedText;
  organization: string;
  logo?: string;
  initials: string;
  accent: string;
  points: {
    id: string[];
    en: string[];
  };
  docs?: ExperienceMedia[];
  certificates?: ExperienceMedia[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: LocalizedText;
  organization: string;
  cabinet?: string;
  logo?: string;
  initials: string;
  accent: string;
  summary: LocalizedText;
  points: {
    id: string[];
    en: string[];
  };
  children?: ExperienceSubItem[];
  docs?: ExperienceMedia[];
  certificates?: ExperienceMedia[];
  tag: LocalizedText;
}

export interface EducationItem {
  id: string;
  period: string;
  institution: string;
  major: LocalizedText;
  gpa: string;
  logo?: string;
  initials: string;
  accent: string;
  points: {
    id: string[];
    en: string[];
  };
  docs?: ExperienceMedia[];
  certificates?: ExperienceMedia[];
}

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: "ub-filkom",
    period: "2023 – Sekarang",
    institution: "Universitas Brawijaya · FILKOM",
    major: {
      id: "S1 Pendidikan Teknologi Informasi",
      en: "B.Ed. Information Technology Education",
    },
    gpa: "3.73 / 4.00",
    logo: "/logos/ub.png",
    initials: "UB",
    accent: "#2563EB",
    points: {
      id: [
        "Saat ini menempuh semester 7 dan akan melanjutkan ke semester 8.",
        "IPK / GPA: 3.73 / 4.00.",
        "Awardee Beasiswa Pendidikan Indonesia (BPI) Kemendikbud RI 2023 Skema Calon Guru SMK.",
      ],
      en: [
        "Currently in semester 7, advancing into semester 8.",
        "GPA: 3.73 / 4.00.",
        "2023 Awardee of the BPI LPDP Kemendikbud RI Scholarship (Vocational Teacher Scheme).",
      ],
    },
  },
  {
    id: "smk-telkom-malang",
    period: "2020 – 2023",
    institution: "SMK Telkom Malang",
    major: {
      id: "Rekayasa Perangkat Lunak (RPL)",
      en: "Software Engineering (RPL)",
    },
    gpa: "91 / 100",
    logo: "/logos/smk-telkom.png",
    initials: "TS",
    accent: "#DC2626",
    points: {
      id: [
        "Spesialisasi Node.js & React.js.",
        "Nilai / GPA: 91 / 100.",
      ],
      en: [
        "Specialized in Node.js & React.js.",
        "GPA: 91 / 100.",
      ],
    },
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "sge-2026",
    period: "2026",
    role: {
      id: "Director of Development (Menteri Koordinator Pengembangan)",
      en: "Director of Development",
    },
    organization: "SGE FILKOM UB 2026",
    cabinet: "Kabinet Bumi Cakrawala",
    logo: "/logos/sge.png",
    initials: "BC",
    accent: "#6D28D9",
    summary: {
      id: "Membawahi 3 kementerian: Human Capital (PSDM), Talent Growth (MINBAK), dan Creative Enterprise (EKRAF).",
      en: "Overseeing 3 ministries: Human Capital, Talent Growth, and Creative Enterprise.",
    },
    points: {
      id: [
        "Membawahi 3 kementerian: Human Capital Ministry (PSDM), Talent Growth Ministry (MINBAK), dan Creative Enterprise Ministry (EKRAF).",
        "Mengarahkan pengembangan program dan koordinasi lintas kementerian.",
      ],
      en: [
        "Oversee 3 ministries: Human Capital, Talent Growth, and Creative Enterprise.",
        "Align strategic development programs across ministries.",
      ],
    },
    docs: [
      {
        src: "/pengalaman/contoh-dok.svg",
        alt: {
          id: "Contoh slot dokumentasi SGE 2026 1",
          en: "Sample SGE 2026 documentation 1",
        },
        sample: true,
      },
      {
        src: "/pengalaman/contoh-dok.svg",
        alt: {
          id: "Contoh slot dokumentasi SGE 2026 2",
          en: "Sample SGE 2026 documentation 2",
        },
        sample: true,
      },
    ],
    certificates: [
      {
        src: "/pengalaman/contoh-sertifikat.svg",
        alt: {
          id: "Contoh slot sertifikat SGE 2026",
          en: "Sample SGE 2026 certificate",
        },
        sample: true,
      },
    ],
    children: [
      {
        id: "filkom-merch-2026",
        role: {
          id: "Direktur Teknis",
          en: "Technical Director",
        },
        organization: "FILKOM Merchandise (Creative Enterprise Ministry)",
        logo: "/logos/fm.jpg",
        initials: "FM",
        accent: "#0891B2",
        points: {
          id: [
            "Turun langsung menangani sisi teknis platform filkommerch.com.",
            "Mendukung operasional dengan transaksi Rp50 juta+ dan 1.200+ produk terjual.",
          ],
          en: [
            "Hands-on technical direction for filkommerch.com.",
            "Supporting operations handling Rp50M+ in transactions and 1,200+ products sold.",
          ],
        },
      },
    ],
    tag: { id: "Kabinet", en: "Cabinet" },
  },
  {
    id: "sge-2025",
    period: "2025",
    role: {
      id: "Chief of Talent Growth Ministry",
      en: "Chief of Talent Growth Ministry",
    },
    organization: "SGE FILKOM UB 2025",
    cabinet: "Kabinet Vox Aeterna",
    logo: "/logos/voxa.png",
    initials: "VA",
    accent: "#7C3AED",
    summary: {
      id: "Memimpin Kementerian Pengembangan Talenta pada era perubahan nama dari BEM menjadi SGE.",
      en: "Led the Talent Growth Ministry during the transition from BEM to SGE.",
    },
    points: {
      id: [
        "Memimpin Kementerian Talent Growth di SGE (Student Government Executive) FILKOM UB.",
        "Mengawal 4 program kerja utama sebagai Steering Committee.",
      ],
      en: [
        "Led the Talent Growth Ministry at SGE FILKOM UB.",
        "Guided 4 core ministry programs as Steering Committee.",
      ],
    },
    children: [
      {
        id: "sc-2025",
        role: {
          id: "Steering Committee (4 Proker)",
          en: "Steering Committee (4 Programs)",
        },
        organization:
          "Artropolis 2025, House of Technology 8.0, MAWAPRES FILKOM UB 2026, Seeker Corner",
        logo: "/logos/tg.png",
        initials: "TG",
        accent: "#4F46E5",
        points: {
          id: [
            "Artropolis 2025",
            "House of Technology 8.0",
            "MAWAPRES FILKOM UB 2026",
            "Seeker Corner",
          ],
          en: [
            "Artropolis 2025",
            "House of Technology 8.0",
            "MAWAPRES FILKOM UB 2026",
            "Seeker Corner",
          ],
        },
      },
      {
        id: "pkkmb-2025",
        role: {
          id: "Wakil Ketua Divisi Desain, Dokumentasi, dan Multimedia",
          en: "Vice Head of Design, Documentation, and Multimedia",
        },
        organization: "PKKMB & Startup Academy 2025",
        logo: "/logos/pkkmb-2025.png",
        initials: "PK",
        accent: "#6D28D9",
        points: {
          id: [
            "Turut mengarahkan desain, dokumentasi, dan multimedia orientasi fakultas.",
          ],
          en: [
            "Co-led design, documentation, and multimedia for faculty orientation.",
          ],
        },
      },
    ],
    tag: { id: "Kabinet", en: "Cabinet" },
  },
  {
    id: "inescom-2025",
    period: "2025",
    role: {
      id: "Panitia Divisi Acara",
      en: "Event Division Committee",
    },
    organization: "INESCOM · International Essay Competition (FILKOM UB)",
    logo: "/logos/inescom.png",
    initials: "IN",
    accent: "#0284C7",
    summary: {
      id: "Kompetisi esai internasional di FILKOM UB dengan peserta dari 20+ negara.",
      en: "International essay competition at FILKOM UB with participants from 20+ countries.",
    },
    points: {
      id: [
        "Terlibat dalam perencanaan dan pelaksanaan divisi acara.",
        "Diikuti peserta dari 20+ negara (di luar struktur SGE).",
      ],
      en: [
        "Contributed to event planning and execution.",
        "Welcomed participants from 20+ countries (outside SGE).",
      ],
    },
    tag: { id: "Event", en: "Event" },
  },
  {
    id: "bem-2024",
    period: "2024",
    role: {
      id: "Staff Kementerian Minat Bakat",
      en: "Staff of Talent & Interest Ministry",
    },
    organization: "BEM FILKOM UB 2024",
    cabinet: "Kabinet Arthakara",
    logo: "/logos/arthakara.png",
    initials: "AK",
    accent: "#9333EA",
    summary: {
      id: "Berperan aktif dalam desain, dokumentasi, multimedia, event planning, dan mentoring.",
      en: "Active across design, documentation, multimedia, event planning, and mentoring.",
    },
    points: {
      id: [
        "Staff Kementerian Minat Bakat BEM FILKOM UB Kabinet Arthakara.",
        "Aktif di berbagai kepanitiaan proker kementerian & fakultas.",
      ],
      en: [
        "Staff of Talent & Interest Ministry, BEM FILKOM UB Arthakara Cabinet.",
        "Active across ministry and faculty-wide event committees.",
      ],
    },
    children: [
      {
        id: "ddm-artropolis-2024",
        role: {
          id: "Ketua Divisi Desain, Dokumentasi, dan Multimedia",
          en: "Head of Design, Documentation, and Multimedia",
        },
        organization: "Artropolis 2024",
        initials: "AR",
        accent: "#7E22CE",
        points: {
          id: ["Memimpin tim Desain, Dokumentasi, dan Multimedia Artropolis 2024."],
          en: ["Led Design, Documentation, and Multimedia for Artropolis 2024."],
        },
      },
      {
        id: "ddm-wecup-2024",
        role: {
          id: "Ketua Divisi Desain, Dokumentasi, dan Multimedia",
          en: "Head of Design, Documentation, and Multimedia",
        },
        organization: "WE CUP 2024",
        initials: "WC",
        accent: "#7C3AED",
        points: {
          id: ["Memimpin tim Desain, Dokumentasi, dan Multimedia WE CUP 2024."],
          en: ["Led Design, Documentation, and Multimedia for WE CUP 2024."],
        },
      },
      {
        id: "ddm-mawapres-2025",
        role: {
          id: "Ketua Divisi Desain, Dokumentasi, dan Multimedia",
          en: "Head of Design, Documentation, and Multimedia",
        },
        organization: "Mawapres FILKOM UB 2025 (diselenggarakan 2024)",
        initials: "MW",
        accent: "#6D28D9",
        points: {
          id: ["Memimpin tim Desain, Dokumentasi, dan Multimedia Mawapres FILKOM UB 2025."],
          en: ["Led Design, Documentation, and Multimedia for Mawapres FILKOM UB 2025."],
        },
      },
      {
        id: "ddm-championstalk-2024",
        role: {
          id: "Ketua Divisi Desain, Dokumentasi, dan Multimedia",
          en: "Head of Design, Documentation, and Multimedia",
        },
        organization: "Champions Talk 2024",
        initials: "CT",
        accent: "#9333EA",
        points: {
          id: ["Memimpin tim Desain, Dokumentasi, dan Multimedia Champions Talk 2024."],
          en: ["Led Design, Documentation, and Multimedia for Champions Talk 2024."],
        },
      },
      {
        id: "pkkmb-2024",
        role: {
          id: "Staf Fasilitator",
          en: "Facilitator Staff",
        },
        organization: "PKKMB & Startup Academy 2024",
        logo: "/logos/pkkmb-2024.png",
        initials: "PK",
        accent: "#6D28D9",
        points: {
          id: ["Mendampingi mahasiswa baru selama rangkaian orientasi."],
          en: ["Guided incoming students through orientation programs."],
        },
      },
      {
        id: "schotival-2024",
        role: {
          id: "Staf Event Planner",
          en: "Event Planner Staff",
        },
        organization: "SCHOTIVAL 2024",
        initials: "SC",
        accent: "#4F46E5",
        points: {
          id: ["Menyusun konsep dan alur kegiatan SCHOTIVAL 2024."],
          en: ["Planned event concept and rundowns for SCHOTIVAL 2024."],
        },
      },
      {
        id: "mentor-2024",
        role: {
          id: "Mentor Staf Muda",
          en: "Junior Staff Mentor",
        },
        organization: "Kementerian Minat Bakat 2024",
        initials: "MN",
        accent: "#A855F7",
        points: {
          id: ["Membimbing staf muda Kementerian Minat Bakat 2024."],
          en: ["Mentored junior staff of the Talent & Interest Ministry."],
        },
      },
    ],
    tag: { id: "Kabinet", en: "Cabinet" },
  },
];
