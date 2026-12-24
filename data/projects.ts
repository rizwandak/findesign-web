import { SOCIAL_LINKS, type LocalizedText } from "./profile";

export interface ProjectCaseStudy {
  overview: LocalizedText;
  businessContext: LocalizedText;
  technicalContribution: LocalizedText;
  interfaceDesign: LocalizedText;
  features: { en: string[]; id: string[] };
  impact: { en: string[]; id: string[] };
}

export interface ProjectItem {
  id: string;
  number: string;
  featured?: boolean;
  title: LocalizedText;
  category: LocalizedText;
  badge?: LocalizedText;
  description: LocalizedText;
  role: LocalizedText;
  tags: string[];
  /**
   * TODO: Replace temporary Unsplash placeholders with real project screenshots
   * in `/public/projects/` (e.g. `/projects/filkom-merch.webp`).
   */
  image: string;
  imageTodo: string;
  liveUrl?: string;
  /**
   * TODO: Replace general GitHub profile URL with specific repository URLs once public.
   */
  githubUrl: string;
  caseStudy: ProjectCaseStudy;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "filkom-merchandise",
    number: "01",
    featured: true,
    title: {
      en: "FILKOM Merchandise",
      id: "FILKOM Merchandise",
    },
    category: {
      en: "Single-Store E-Commerce Platform",
      id: "Platform E-Commerce Single-Store",
    },
    badge: {
      en: "Rp50.000.000+ Revenue Milestone",
      id: "Tonggak Omzet Rp50.000.000+",
    },
    description: {
      en: "An independent e-commerce platform developed for FILKOM Merchandise, enabling customers to explore products, manage shopping carts, place orders, and interact with an integrated administration system.",
      id: "Website toko online mandiri untuk FILKOM Merchandise yang mencakup katalog produk, keranjang belanja, checkout, serta halaman administrasi terintegrasi.",
    },
    role: {
      en: "Technical Director — FILKOM Merchandise 2026",
      id: "Technical Director — FILKOM Merchandise 2026",
    },
    tags: [
      "Full-Stack Development",
      "E-Commerce",
      "Admin Dashboard",
      "Database Integration",
    ],
    // TODO: Replace with actual screenshot at `/public/projects/filkom-merchandise.webp`
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85",
    imageTodo: "/public/projects/filkom-merchandise.webp",
    liveUrl: SOCIAL_LINKS.filkomMerch,
    githubUrl: SOCIAL_LINKS.github,
    caseStudy: {
      overview: {
        en: "FILKOM Merchandise needed an independent, dedicated online storefront to handle official faculty apparel and merchandise sales with a cohesive brand identity and structured order workflow.",
        id: "FILKOM Merchandise membutuhkan toko online mandiri yang terdedikasi untuk menangani penjualan apparel dan merchandise resmi fakultas dengan identitas merek yang konsisten serta alur pemesanan terstruktur.",
      },
      businessContext: {
        en: "Operating as a student-led merchandise unit at FILKOM Universitas Brawijaya, the business required reliable digital channels to support growing customer demand. The overall FILKOM Merchandise business has reached a total revenue milestone of over Rp50 million.",
        id: "Beroperasi sebagai unit bisnis merchandise di FILKOM Universitas Brawijaya, bisnis ini membutuhkan kanal digital yang andal untuk mendukung permintaan pelanggan yang terus bertumbuh. Secara keseluruhan, bisnis FILKOM Merchandise telah mencapai tonggak omzet lebih dari Rp50 juta.",
      },
      technicalContribution: {
        en: "As Technical Director of FILKOM Merchandise 2026, Rizwanda led the architecture and full-stack implementation of the storefront, shopping cart state, checkout flow, database integration, and integrated administrative dashboard.",
        id: "Sebagai Technical Director FILKOM Merchandise 2026, Rizwanda memimpin arsitektur dan implementasi full-stack mulai dari katalog toko, manajemen keranjang belanja, alur checkout, integrasi basis data, hingga dashboard administrasi terintegrasi.",
      },
      interfaceDesign: {
        en: "Designed for straightforward browsing and conversion—balancing clear product photography, clean typography, mobile-friendly navigation, and friction-free checkout steps.",
        id: "Dirancang untuk kemudahan eksplorasi produk dan konversi—menyeimbangkan tampilan produk yang jelas, tipografi rapi, navigasi ramah perangkat seluler, serta tahapan checkout yang ringkas.",
      },
      features: {
        en: [
          "Product catalog with structured categories and variant details",
          "Interactive shopping cart and streamlined checkout flow",
          "Integrated administration dashboard for order and inventory handling",
          "Database-backed order tracking and product management",
        ],
        id: [
          "Katalog produk dengan kategori dan detail varian yang terstruktur",
          "Keranjang belanja interaktif dan alur checkout yang ringkas",
          "Dashboard administrasi terintegrasi untuk pengelolaan pesanan dan produk",
          "Pengelolaan produk dan pencatatan pesanan berbasis basis data",
        ],
      },
      impact: {
        en: [
          "Real-world business implementation supporting official merchandise operations",
          "Streamlined customer ordering and internal order administration",
          "Contributed to a business that generated more than Rp50 million in total revenue",
        ],
        id: [
          "Implementasi bisnis nyata yang mendukung operasional penjualan merchandise resmi",
          "Mempermudah proses pemesanan pelanggan dan administrasi pesanan internal",
          "Berkontribusi pada bisnis yang telah menghasilkan total omzet lebih dari Rp50 juta",
        ],
      },
    },
  },
  {
    id: "barcode-inventory",
    number: "02",
    title: {
      en: "Barcode-Based Inventory Management System",
      id: "Sistem Manajemen Inventaris Berbasis Barcode",
    },
    category: {
      en: "Asset & Inventory Web Application",
      id: "Aplikasi Web Aset & Inventaris",
    },
    description: {
      en: "A web-based asset and inventory management application with unique item tracking integrated with barcode scanner devices to streamline stock monitoring and auditing processes.",
      id: "Aplikasi web manajemen aset dan inventaris dengan identifikasi unik per barang melalui integrasi barcode scanner untuk mempermudah pencatatan, pemantauan stok, dan proses audit.",
    },
    role: {
      en: "Full-Stack Developer & UI Designer",
      id: "Full-Stack Developer & UI Designer",
    },
    tags: ["Web Application", "Barcode Scanner", "Inventory Management"],
    // TODO: Replace with actual screenshot at `/public/projects/barcode-inventory.webp`
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85",
    imageTodo: "/public/projects/barcode-inventory.webp",
    githubUrl: SOCIAL_LINKS.github,
    caseStudy: {
      overview: {
        en: "Built to replace manual spreadsheet tracking with an accurate, barcode-driven workflow where each physical asset carries a unique identifier.",
        id: "Dibangun untuk menggantikan pencatatan manual dengan alur kerja berbasis barcode yang akurat, di mana setiap aset fisik memiliki identitas unik.",
      },
      businessContext: {
        en: "Organizations managing physical equipment often face discrepancies during periodic stock-taking and asset lending.",
        id: "Organisasi yang mengelola peralatan fisik sering menghadapi selisih data saat proses pendataan berkala dan peminjaman aset.",
      },
      technicalContribution: {
        en: "Developed the web interface, unique item code workflow, hardware barcode scanner input handling, and structured stock audit views.",
        id: "Mengembangkan antarmuka web, alur kode barang unik, integrasi input perangkat barcode scanner, serta tampilan audit stok terstruktur.",
      },
      interfaceDesign: {
        en: "Focused on high-contrast data tables, quick scan-ready input focus, and clear item status indicators for fast operational use.",
        id: "Berfokus pada tabel data berdaya baca tinggi, fokus input siap pindai, dan indikator status barang yang jelas untuk penggunaan operasional.",
      },
      features: {
        en: [
          "Unique barcode identification per inventory item",
          "Direct integration with external barcode scanner devices",
          "Structured stock monitoring and audit log records",
        ],
        id: [
          "Identifikasi barcode unik untuk setiap unit inventaris",
          "Integrasi langsung dengan perangkat barcode scanner eksternal",
          "Pemantauan stok terstruktur dan pencatatan proses audit",
        ],
      },
      impact: {
        en: [
          "Reduces manual entry errors during asset registration and stock checking",
          "Simplifies periodic inventory auditing workflows",
        ],
        id: [
          "Mengurangi kesalahan input manual saat registrasi aset dan pengecekan stok",
          "Menyederhanakan alur kerja audit inventaris berkala",
        ],
      },
    },
  },
  {
    id: "bem-filkom-monev",
    number: "03",
    title: {
      en: "Monitoring & Evaluation System",
      id: "Sistem Monitoring & Evaluasi",
    },
    category: {
      en: "Organizational Management Platform",
      id: "Platform Manajemen Organisasi",
    },
    description: {
      en: "A digital platform designed to streamline organizational performance monitoring and evaluation through a centralized web-based system.",
      id: "Platform digital untuk membantu proses monitoring dan evaluasi kinerja organisasi melalui sistem web terpusat.",
    },
    role: {
      en: "Full-Stack Developer",
      id: "Full-Stack Developer",
    },
    tags: ["Next.js", "Supabase", "Vercel", "Full-Stack Development"],
    // TODO: Replace with actual screenshot at `/public/projects/bem-monev.webp`
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
    imageTodo: "/public/projects/bem-monev.webp",
    githubUrl: SOCIAL_LINKS.github,
    caseStudy: {
      overview: {
        en: "A centralized digital workspace created for BEM FILKOM to organize program evaluation criteria, reporting workflows, and performance tracking.",
        id: "Ruang kerja digital terpusat untuk BEM FILKOM guna menata kriteria evaluasi program, alur pelaporan, serta pemantauan kinerja.",
      },
      businessContext: {
        en: "Large student executive boards manage multiple ministries and work programs that require consistent evaluation standards across periods.",
        id: "Organisasi eksekutif mahasiswa mengelola banyak kementerian dan program kerja yang membutuhkan standar evaluasi konsisten di setiap periode.",
      },
      technicalContribution: {
        en: "Built using Next.js and Supabase with a structured relational schema and clean dashboard views tailored for organizational evaluators.",
        id: "Dibangun menggunakan Next.js dan Supabase dengan skema relasional terstruktur serta tampilan dashboard yang rapi untuk tim evaluator organisasi.",
      },
      interfaceDesign: {
        en: "Clean editorial dashboard layout prioritizing clarity of evaluation indicators, structured forms, and readable summary cards.",
        id: "Tata letak dashboard bersih yang mengutamakan kejelasan indikator evaluasi, formulir terstruktur, dan ringkasan yang mudah dipahami.",
      },
      features: {
        en: [
          "Centralized program and ministry evaluation records",
          "Structured evaluation indicators and reporting forms",
          "Modern Next.js & Supabase full-stack architecture",
        ],
        id: [
          "Pencatatan evaluasi program kerja dan kementerian secara terpusat",
          "Indikator evaluasi terstruktur dan formulir pelaporan",
          "Arsitektur full-stack modern berbasis Next.js & Supabase",
        ],
      },
      impact: {
        en: [
          "Centralizes organizational monitoring documentation in a single web system",
          "Improves consistency in reviewing work program outcomes",
        ],
        id: [
          "Memusatkan dokumentasi monitoring organisasi dalam satu sistem web",
          "Meningkatkan konsistensi dalam peninjauan capaian program kerja",
        ],
      },
    },
  },
  {
    id: "sports-broadcast-overlay",
    number: "04",
    title: {
      en: "Sports Broadcast Graphics Overlay",
      id: "Overlay Grafis Siaran Olahraga",
    },
    category: {
      en: "Broadcast Graphics Tool",
      id: "Alat Grafis Siaran Langsung",
    },
    description: {
      en: "A lightweight web-based graphics tool for generating live sports broadcast overlays, including scoreboards and lower-thirds, designed for integration with OBS and vMix.",
      id: "Alat grafis berbasis web yang ringan untuk menghasilkan overlay siaran olahraga langsung, termasuk papan skor dan lower-thirds, dirancang untuk integrasi dengan OBS dan vMix.",
    },
    role: {
      en: "Frontend Developer & Motion Designer",
      id: "Frontend Developer & Motion Designer",
    },
    tags: ["Frontend", "OBS", "vMix", "Broadcast Graphics"],
    // TODO: Replace with actual screenshot at `/public/projects/broadcast-overlay.webp`
    image:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=85",
    imageTodo: "/public/projects/broadcast-overlay.webp",
    githubUrl: SOCIAL_LINKS.github,
    caseStudy: {
      overview: {
        en: "A browser-source-ready graphics system allowing live production operators to display crisp scoreboards and lower-third titles during sports broadcasts.",
        id: "Sistem grafis berbasis browser source yang memudahkan operator siaran langsung menampilkan papan skor dan lower-third yang tajam selama pertandingan olahraga.",
      },
      businessContext: {
        en: "Campus and community sports livestreams need broadcast-grade on-screen graphics without expensive dedicated broadcast hardware.",
        id: "Siaran langsung olahraga kampus dan komunitas membutuhkan grafis layar berkualitas siaran tanpa perangkat keras broadcast yang mahal.",
      },
      technicalContribution: {
        en: "Engineered lightweight HTML/CSS/JS overlay layers with transparent backgrounds and clean control workflows for OBS Studio and vMix browser inputs.",
        id: "Merancang lapisan overlay HTML/CSS/JS ringan berlatar transparan serta alur kontrol yang praktis untuk browser input OBS Studio dan vMix.",
      },
      interfaceDesign: {
        en: "High-legibility broadcast typography, safe-zone positioning, and smooth entrance/exit transitions suited for live video feeds.",
        id: "Tipografi siaran berdaya baca tinggi, penempatan area aman layar, dan transisi masuk/keluar halus yang cocok untuk siaran video langsung.",
      },
      features: {
        en: [
          "Live scoreboard display with quick score updates",
          "Customizable lower-third graphics for players and match info",
          "Direct compatibility with OBS Studio and vMix browser sources",
        ],
        id: [
          "Tampilan papan skor langsung dengan pembaruan skor cepat",
          "Grafis lower-third yang dapat disesuaikan untuk pemain dan info pertandingan",
          "Kompatibilitas langsung dengan browser source OBS Studio dan vMix",
        ],
      },
      impact: {
        en: [
          "Elevates visual production quality of student and community sports streams",
          "Lightweight footprint ensures reliable performance alongside streaming software",
        ],
        id: [
          "Meningkatkan kualitas produksi visual siaran olahraga mahasiswa dan komunitas",
          "Performa ringan sehingga tetap stabil berjalan bersama perangkat lunak streaming",
        ],
      },
    },
  },
  {
    id: "aesthetic-digital-notebook",
    number: "05",
    title: {
      en: "Aesthetic Digital Notebook",
      id: "Buku Catatan Digital Estetis",
    },
    category: {
      en: "Minimalist Web Experience",
      id: "Pengalaman Web Minimalis",
    },
    description: {
      en: "A minimalist digital note-taking experience inspired by the appearance of physical notebooks, combining aesthetic interface design with a distraction-free writing environment.",
      id: "Pengalaman mencatat digital minimalis yang terinspirasi dari tampilan buku catatan fisik, menggabungkan desain antarmuka estetis dengan ruang menulis bebas distraksi.",
    },
    role: {
      en: "UI/UX Designer & Frontend Developer",
      id: "UI/UX Designer & Frontend Developer",
    },
    tags: ["UI/UX Design", "Static Web", "Minimalist Interface"],
    // TODO: Replace with actual screenshot at `/public/projects/digital-notebook.webp`
    image:
      "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1200&q=85",
    imageTodo: "/public/projects/digital-notebook.webp",
    githubUrl: SOCIAL_LINKS.github,
    caseStudy: {
      overview: {
        en: "An exploration of tactile minimalism on the web—translating the calm feel of paper notebooks into a clean, fast static web interface.",
        id: "Eksplorasi minimalisme taktil di web—menerjemahkan ketenangan buku catatan kertas ke dalam antarmuka web statis yang bersih dan cepat.",
      },
      businessContext: {
        en: "Created as an independent UI/UX and frontend craft piece exploring typography, spacing, and distraction-free digital writing.",
        id: "Dibuat sebagai karya eksplorasi UI/UX dan frontend mandiri yang mendalami tipografi, ruang kosong, dan pengalaman menulis bebas distraksi.",
      },
      technicalContribution: {
        en: "Built as a lightweight static web experience with careful attention to layout rhythm, keyboard ergonomics, and responsive reading widths.",
        id: "Dibangun sebagai pengalaman web statis ringan dengan perhatian detail pada ritme tata letak, kenyamanan papan ketik, dan lebar baca responsif.",
      },
      interfaceDesign: {
        en: "Paper-inspired proportions, restrained color accents, and calm typographic hierarchy designed to keep focus entirely on the written words.",
        id: "Proporsi terinspirasi kertas, aksen warna terkendali, dan hierarki tipografi tenang agar fokus tetap sepenuhnya pada tulisan.",
      },
      features: {
        en: [
          "Physical notebook-inspired minimalist visual aesthetic",
          "Distraction-free writing and reading layout",
          "Fast, lightweight static web execution",
        ],
        id: [
          "Estetika visual minimalis terinspirasi buku catatan fisik",
          "Tata letak menulis dan membaca bebas distraksi",
          "Eksekusi web statis yang cepat dan ringan",
        ],
      },
      impact: {
        en: [
          "Demonstrates attention to typographic craft and calm interface design",
        ],
        id: [
          "Menunjukkan ketelitian dalam perancangan tipografi dan desain antarmuka yang tenang",
        ],
      },
    },
  },
];
