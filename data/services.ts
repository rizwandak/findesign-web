import type { LocalizedText } from "./profile";

export interface ServicePackage {
  id: string;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  priceLabel: LocalizedText;
  priceValue: LocalizedText;
  highlighted?: boolean;
  badge?: LocalizedText;
  features: {
    en: string[];
    id: string[];
  };
  cta: LocalizedText;
  inquiryCategory: {
    en: string;
    id: string;
  };
}

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "graphic-design",
    number: "01",
    title: {
      en: "Graphic Design",
      id: "Desain Grafis",
    },
    subtitle: {
      en: "Polished visual communication assets tailored for UMKM, organizations, events, and personal brands.",
      id: "Aset komunikasi visual yang rapi dan menarik untuk UMKM, organisasi, acara, maupun personal brand.",
    },
    priceLabel: {
      en: "Starting from",
      id: "Mulai dari",
    },
    priceValue: {
      en: "Rp10.000",
      id: "Rp10.000",
    },
    features: {
      en: [
        "Posters & Event Key Visuals",
        "Pamphlets & Flyers",
        "Instagram Feeds & Carousels",
        "Instagram Stories",
        "Price Lists & Catalog Cards",
        "Banners & Backdrops",
        "Promotional Materials",
      ],
      id: [
        "Poster & Visual Utama Acara",
        "Pamflet & Selebaran",
        "Feed & Carousel Instagram",
        "Instagram Story",
        "Daftar Harga & Katalog Produk",
        "Banner & Spanduk",
        "Materi Promosi Digital & Cetak",
      ],
    },
    cta: {
      en: "Discuss a Design Project",
      id: "Diskusikan Proyek Desain",
    },
    inquiryCategory: {
      en: "Graphic Design",
      id: "Desain Grafis",
    },
  },
  {
    id: "uiux-landing",
    number: "02",
    title: {
      en: "UI/UX & Landing Page",
      id: "UI/UX & Landing Page",
    },
    subtitle: {
      en: "Modern, responsive interfaces and high-converting landing pages crafted in Figma and ready for the web.",
      id: "Antarmuka modern yang responsif dan landing page profesional yang dirancang di Figma serta siap tayang di web.",
    },
    priceLabel: {
      en: "Starting from",
      id: "Mulai dari",
    },
    priceValue: {
      en: "Rp150.000",
      id: "Rp150.000",
    },
    features: {
      en: [
        "Figma UI/UX Design",
        "Landing Page Design & Build",
        "Product Catalog Website",
        "Responsive Website Design",
        "Optional complete implementation with domain & hosting assistance",
      ],
      id: [
        "Desain UI/UX di Figma",
        "Landing Page Profesional",
        "Website Katalog Produk",
        "Desain Website Responsif",
        "Opsi implementasi lengkap dengan bantuan domain & hosting",
      ],
    },
    cta: {
      en: "Discuss a Website Project",
      id: "Diskusikan Proyek Website",
    },
    inquiryCategory: {
      en: "Landing Page",
      id: "Landing Page",
    },
  },
  {
    id: "fullstack-dev",
    number: "03",
    title: {
      en: "Full-Stack Development",
      id: "Pengembangan Full-Stack",
    },
    subtitle: {
      en: "End-to-end digital products engineered for real-world business operations, scale, and reliability.",
      id: "Produk digital menyeluruh yang dirancang untuk operasional bisnis nyata, skalabilitas, dan keandalan sistem.",
    },
    priceLabel: {
      en: "Pricing Model",
      id: "Skema Harga",
    },
    priceValue: {
      en: "Custom / Negotiable",
      id: "Kustom / Negosiasi",
    },
    highlighted: true,
    badge: {
      en: "Recommended for Businesses",
      id: "Rekomendasi untuk Bisnis",
    },
    features: {
      en: [
        "Custom Web Applications",
        "E-Commerce Systems",
        "Inventory Management Systems",
        "Administrative Dashboards",
        "Business Digitalization",
        "Custom Full-Stack Web Development",
      ],
      id: [
        "Aplikasi Web Kustom",
        "Sistem E-Commerce Mandiri",
        "Sistem Manajemen Inventaris",
        "Dashboard Administrasi",
        "Digitalisasi Proses Bisnis",
        "Pengembangan Web Full-Stack Kustom",
      ],
    },
    cta: {
      en: "Build My Project",
      id: "Bangun Proyek Saya",
    },
    inquiryCategory: {
      en: "Full-Stack Web Development",
      id: "Pengembangan Web Full-Stack",
    },
  },
];
