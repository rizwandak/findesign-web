import type { LocalizedText } from "./profile";

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  organization: string;
  subItems?: string[];
  focus: LocalizedText;
  tag: LocalizedText;
}

export interface ExperienceYearGroup {
  year: string;
  items: ExperienceItem[];
}

export const EXPERIENCE_GROUPS: ExperienceYearGroup[] = [
  {
    year: "2026",
    items: [
      {
        id: "bod-bem-2026",
        role: {
          en: "Director of Development (BoD)",
          id: "Director of Development (BoD)",
        },
        organization: "BEM FILKOM Universitas Brawijaya",
        focus: {
          en: "Strategic organizational direction, cross-ministry coordination, and program development oversight within the Board of Directors.",
          id: "Arahan strategis organisasi, koordinasi lintas kementerian, dan pengawasan pengembangan program dalam jajaran Board of Directors.",
        },
        tag: { en: "Leadership", id: "Kepemimpinan" },
      },
      {
        id: "tech-dir-merch-2026",
        role: {
          en: "Technical Director",
          id: "Technical Director",
        },
        organization: "FILKOM Merchandise 2026",
        focus: {
          en: "Technical direction and digital commerce execution supporting FILKOM Merchandise operations and online platform workflows.",
          id: "Arahan teknis dan eksekusi platform digital yang mendukung operasional serta alur penjualan FILKOM Merchandise.",
        },
        tag: { en: "Technical Direction", id: "Arahan Teknis" },
      },
    ],
  },
  {
    year: "2025",
    items: [
      {
        id: "chief-tg-2025",
        role: {
          en: "Chief of Talent Growth Ministry",
          id: "Chief of Talent Growth Ministry",
        },
        organization: "BEM FILKOM Universitas Brawijaya",
        focus: {
          en: "Led ministry initiatives, team coordination, and student talent development programs across the faculty.",
          id: "Memimpin inisiatif kementerian, koordinasi tim, dan program pengembangan talenta mahasiswa di tingkat fakultas.",
        },
        tag: { en: "Leadership", id: "Kepemimpinan" },
      },
      {
        id: "vice-coord-pkkmb-2025",
        role: {
          en: "Vice Coordinator of Design, Documentation, and Multimedia",
          id: "Vice Coordinator of Design, Documentation, and Multimedia",
        },
        organization: "PKKMB FILKOM 2025",
        focus: {
          en: "Co-led visual direction, multimedia production workflows, and creative coordination for the faculty orientation program.",
          id: "Turut memimpin arahan visual, alur produksi multimedia, dan koordinasi kreatif untuk kegiatan pengenalan kehidupan kampus fakultas.",
        },
        tag: { en: "Visual Direction", id: "Arahan Visual" },
      },
      {
        id: "sc-2025",
        role: {
          en: "Steering Committee",
          id: "Steering Committee",
        },
        organization: "Faculty Events & Competitions",
        subItems: ["HOLOGY 8.0", "Artropolis 2025", "Mawapres FILKOM UB 2026"],
        focus: {
          en: "Provided strategic guidance, organizational collaboration, and operational alignment for major faculty-level initiatives.",
          id: "Memberikan arahan strategis, kolaborasi organisasi, dan penyelarasan operasional untuk kegiatan besar tingkat fakultas.",
        },
        tag: { en: "Advisory", id: "Pengarah" },
      },
    ],
  },
  {
    year: "2024",
    items: [
      {
        id: "expert-staff-tg-2024",
        role: {
          en: "Expert Staff of Talent Growth Ministry",
          id: "Expert Staff of Talent Growth Ministry",
        },
        organization: "BEM FILKOM Universitas Brawijaya",
        focus: {
          en: "Supported ministry execution, cross-division collaboration, and student growth initiatives.",
          id: "Mendukung eksekusi program kementerian, kolaborasi lintas divisi, dan inisiatif pengembangan mahasiswa.",
        },
        tag: { en: "Organization", id: "Organisasi" },
      },
      {
        id: "coord-ddm-artropolis-2024",
        role: {
          en: "Coordinator of Design, Documentation, and Multimedia",
          id: "Coordinator of Design, Documentation, and Multimedia",
        },
        organization: "Artropolis 2024",
        focus: {
          en: "Directed creative output, visual identity consistency, and multimedia production workflows for the event.",
          id: "Mengarahkan hasil karya kreatif, konsistensi identitas visual, dan alur produksi multimedia acara.",
        },
        tag: { en: "Visual Direction", id: "Arahan Visual" },
      },
      {
        id: "staff-ddm-2024",
        role: {
          en: "Staff of Design, Documentation, and Multimedia",
          id: "Staff of Design, Documentation, and Multimedia",
        },
        organization: "Campus Events & Programs",
        subItems: ["WE CUP", "Champions Talk", "MAWAPRES FILKOM UB 2025"],
        focus: {
          en: "Produced visual assets, event documentation, and multimedia deliverables in collaboration with event committees.",
          id: "Memproduksi aset visual, dokumentasi acara, dan materi multimedia bersama panitia penyelenggara.",
        },
        tag: { en: "Production", id: "Produksi" },
      },
      {
        id: "event-planner-schotival-2025",
        role: {
          en: "Staff of Event Planner",
          id: "Staff of Event Planner",
        },
        organization: "Schotival 2025",
        focus: {
          en: "Collaborated on event concept planning, rundowns, and operational execution.",
          id: "Berkolaborasi dalam perencanaan konsep acara, susunan kegiatan, dan eksekusi operasional.",
        },
        tag: { en: "Operations", id: "Operasional" },
      },
      {
        id: "facilitator-pkkmb-2024",
        role: {
          en: "Staff of Facilitator",
          id: "Staff of Facilitator",
        },
        organization: "PKKMB FILKOM 2024",
        focus: {
          en: "Guided and mentored incoming students through orientation sessions and collaborative activities.",
          id: "Mendampingi dan membimbing mahasiswa baru selama rangkaian sesi orientasi dan kegiatan kolaboratif.",
        },
        tag: { en: "Mentorship", id: "Pendampingan" },
      },
    ],
  },
];
