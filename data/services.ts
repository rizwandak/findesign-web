import type { LocalizedText } from "./profile";

export interface ServiceFaq {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface ServiceImage {
  src: string;
  alt: LocalizedText;
  /** Temporary third-party sample image · MUST be replaced before launch */
  sample?: boolean;
}

export type ServiceLayout = "standard" | "banner-wisuda" | "foto-wisuda";

export interface ServiceItem {
  slug: string;
  layout?: ServiceLayout;
  chipLabel?: LocalizedText;
  showInChips?: boolean;
  hasPage: boolean;
  name: LocalizedText;
  shortDesc: LocalizedText;
  price: LocalizedText;
  priceNote?: LocalizedText;
  synonyms: string[];
  deliverables: {
    id: string[];
    en: string[];
  };
  revisions: LocalizedText;
  turnaround: LocalizedText;
  images: ServiceImage[];
  faq: ServiceFaq[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "banner-sidang-wisuda",
    layout: "banner-wisuda",
    chipLabel: { id: "Banner Sidang & Wisuda", en: "Defense & Graduation Banner" },
    showInChips: true,
    hasPage: true,
    name: {
      id: "Banner Sidang & Wisuda",
      en: "Defense & Graduation Banner",
    },
    shortDesc: {
      id: "Desain & cetak banner sidang skripsi, kompre, maupun wisuda. Cetak kilat 7 jam – 1 hari, free ongkir Malang Kota, dan stok stand darurat ready.",
      en: "Custom design & express print banner for thesis defense and graduation in Malang City, with free city delivery and ready-stock stands.",
    },
    price: {
      id: "Mulai dari Rp25.000",
      en: "Starting from Rp25,000",
    },
    priceNote: {
      id: "Jasa desain mulai Rp25.000 • Paket terima beres mulai Rp95.000",
      en: "Design from Rp25,000 • All-in package from Rp95,000",
    },
    synonyms: [
      "banner",
      "xbanner",
      "x-banner",
      "x banner",
      "y-banner",
      "y banner",
      "sidang",
      "skripsi",
      "kompre",
      "sempro",
      "semhas",
      "wisuda",
      "wisuda banner",
      "banner sidang",
      "banner wisuda",
      "banner sidang wisuda",
      "standing banner",
      "cetak banner",
      "stand",
      "malang",
      "free ongkir",
      "bundling foto",
      "defense",
      "spanduk",
    ],
    deliverables: {
      id: [
        "Opsi Paket Terima Beres (Desain + Cetak Flexi 290gr + Stand X-Banner + Free Antar Malang Kota)",
        "Opsi Jasa Desain Saja (softfile resolusi tinggi siap cetak)",
        "Opsi Cetak & Stand Saja dari file klien (tersedia PO H-3 dan Ready Stock H-1/Hari-H)",
        "Bebas pilih finishing: Mata ayam, Lebihan keliling, atau Kolong kayu",
      ],
      en: [
        "All-in package (Design + Flexi 290gr Print + X-Banner Stand + Free Malang City delivery)",
        "Design-only option (high-resolution print-ready softfile)",
        "Print & stand option from client files (PO H-3 and Ready Stock H-1/Same-day)",
        "Choice of finishing: Grommets, extra margin, or wooden pole pocket",
      ],
    },
    revisions: {
      id: "Preview & revisi sebelum naik cetak",
      en: "Preview & revision before printing",
    },
    turnaround: {
      id: "Cetak kilat 7 jam – 1 hari",
      en: "Express print 7 hours – 1 day",
    },
    images: [],
    faq: [
      {
        question: {
          id: "Apa saja yang termasuk di Paket Terima Beres?",
          en: "What is included in the All-in Package?",
        },
        answer: {
          id: "Sudah termasuk desain (Template Katalog atau Custom Request), cetak bahan Flexi 290gr ukuran 60×160 cm, 1 unit Stand X-Banner Fiber, serta gratis antar ke seluruh area Malang Kota.",
          en: "Includes design, 60×160 cm Flexi 290gr print, 1 X-Banner fiber stand, and free delivery across Malang City.",
        },
      },
      {
        question: {
          id: "Bisa pesan mendadak H-1 atau Hari-H sidang?",
          en: "Can I order last-minute on H-1 or the defense day?",
        },
        answer: {
          id: "Bisa! Kami menyediakan stok darurat rangka Stand X-Banner ready stock di Malang (+Rp5.000/stand dari harga PO H-3) dengan proses cetak kilat 7 jam – 1 hari.",
          en: "Yes! Ready-stock X-Banner stands are available in Malang with 7-hour to 1-day express printing.",
        },
      },
      {
        question: {
          id: "Area mana saja yang dapat Gratis Ongkir?",
          en: "Which areas qualify for free delivery?",
        },
        answer: {
          id: "Gratis ongkir berlaku untuk pengantaran langsung ke kampus atau kos di seluruh Malang Kota (Lowokwaru, Klojen, Blimbing, Sukun, dan Kedungkandang). Untuk luar Malang Kota ongkir menyesuaikan.",
          en: "Free delivery applies across Malang City (Lowokwaru, Klojen, Blimbing, Sukun, Kedungkandang).",
        },
      },
      {
        question: {
          id: "Data apa yang perlu dikirim saat memesan?",
          en: "What do I need to send when ordering?",
        },
        answer: {
          id: "Cukup kirim foto pilihan, nama lengkap & gelar, ucapan/judul, serta kode template dari katalog (atau referensi konsep bebas jika memilih Custom Request). Semua akan kami kirim preview-nya untuk revisi sebelum cetak.",
          en: "Send your chosen photos, full name and title, message, and catalog template code or custom concept reference.",
        },
      },
    ],
  },
  {
    slug: "foto-wisuda",
    layout: "foto-wisuda",
    chipLabel: { id: "Foto Wisuda", en: "Graduation Photo" },
    showInChips: true,
    hasPage: true,
    name: {
      id: "Foto Wisuda & Sidang",
      en: "Graduation & Defense Photo",
    },
    shortDesc: {
      id: "Sesi foto wisuda & sidang sekelas studio langsung di kampusmu. Kamera mirrorless + lighting strobist Godox, All Files Google Drive, dan free transport Malang Kota.",
      en: "Studio-grade graduation & defense photo session on campus in Malang. Mirrorless + Godox strobist lighting, All Files via Google Drive, and free Malang City transport.",
    },
    price: {
      id: "Mulai dari Rp85.000",
      en: "Starting from Rp85,000",
    },
    priceNote: {
      id: "Kilat On-The-Spot mulai Rp85.000 • Paket Sesi 1 Jam mulai Rp199.000",
      en: "On-The-Spot from Rp85,000 • 1-Hour Session from Rp199,000",
    },
    synonyms: [
      "foto",
      "wisuda",
      "sidang",
      "graduation",
      "grup",
      "group",
      "keluarga",
      "family",
      "potret",
      "photo",
      "dokumentasi",
      "strobist",
      "godox",
      "photobook",
      "on the spot",
      "ub",
      "um",
      "uin",
      "polinema",
      "unisma",
      "umm",
      "filkom",
    ],
    deliverables: {
      id: [
        "All Files beresolusi tinggi via Google Drive tanpa batas kuota",
        "20 hingga 50 foto pilihan Color Grading Lightroom (sesuai paket)",
        "Kamera mirrorless + opsi lighting strobist eksternal Godox",
        "Free transport untuk seluruh area kampus Malang Kota",
      ],
      en: [
        "All high-resolution files via Google Drive with no file cap",
        "20 to 50 Lightroom color-graded photos depending on package",
        "Mirrorless camera + optional Godox external strobist lighting",
        "Free transport across Malang City campuses",
      ],
    },
    revisions: {
      id: "1× penyesuaian warna / tone color grading",
      en: "1× color grading tone adjustment",
    },
    turnaround: {
      id: "Prioritas H+1 hingga H+2 via Google Drive",
      en: "Priority H+1 to H+2 via Google Drive",
    },
    images: [
      {
        src: "/layanan/foto-wisuda/contoh_foto/01-outdoor-bokeh.png",
        alt: {
          id: "Moodboard foto wisuda outdoor bokeh di area kampus",
          en: "Outdoor bokeh graduation photo moodboard on campus",
        },
      },
      {
        src: "/layanan/foto-wisuda/contoh_foto/02-strobist-rimlight.png",
        alt: {
          id: "Moodboard foto wisuda Pro Strobist rim light",
          en: "Pro Strobist rim light graduation photo moodboard",
        },
      },
      {
        src: "/layanan/foto-wisuda/contoh_foto/04-family-session.png",
        alt: {
          id: "Moodboard sesi foto wisuda bersama keluarga",
          en: "Family graduation photo session moodboard",
        },
      },
    ],
    faq: [
      {
        question: {
          id: "Kampus mana saja yang dapat Free Transport Malang Kota?",
          en: "Which campuses get free Malang City transport?",
        },
        answer: {
          id: "Gratis biaya transportasi berlaku untuk seluruh kampus di area Malang Kota, termasuk UB, UM, UIN, Polinema, UNISMA, dan UMM Kampus 2. Untuk luar Malang Kota (UMM Kampus 3, Batu, Kepanjen) biaya transport menyesuaikan jarak lokasi.",
          en: "Free transport covers all Malang City campuses including UB, UM, UIN, Polinema, UNISMA, and UMM Campus 2.",
        },
      },
      {
        question: {
          id: "Apa bedanya Paket Solo/Couple Natural Light dengan Paket Pro Strobist?",
          en: "What is the difference between Natural Light and Pro Strobist?",
        },
        answer: {
          id: "Natural Light mengandalkan cahaya matahari alami dan lensa bokeh, cocok untuk sesi pagi/sore santai (20 foto grading). Pro Strobist menggunakan 1 set lampu Godox eksternal agar wajah tetap cerah, tajam, dan anti-backlight meski siang terik—plus 30 foto grading dan prioritas kirim H+1.",
          en: "Natural Light uses ambient sunlight and bokeh lenses, while Pro Strobist adds external Godox lighting for studio-grade sharpness in harsh sun or backlight, plus 30 graded photos and H+1 priority delivery.",
        },
      },
      {
        question: {
          id: "Kapan semua file foto dikirimkan setelah sesi selesai?",
          en: "When will I receive the photo files?",
        },
        answer: {
          id: "Untuk Paket Pro Strobist dan Circle/Keluarga, link Google Drive berisi All Files + foto color grading dikirim prioritas H+1. Untuk Paket Solo/Couple maksimal H+1 hingga H+2. Khusus Paket Kilat On-The-Spot, semua file langsung ditransfer ke HP di tempat menggunakan Card Reader OTG.",
          en: "Priority H+1 for Pro Strobist and Circle/Family, H+1 to H+2 for Solo/Couple, and instant OTG transfer on the spot for the Express package.",
        },
      },
      {
        question: {
          id: "Bagaimana cara memesan Paket Kilat On-The-Spot di Hari-H Wisuda?",
          en: "How do I book the On-The-Spot Express package?",
        },
        answer: {
          id: "Tidak perlu booking jauh-jauh hari. Cukup klik tombol 'Tanya Lokasi Tim' lewat WhatsApp saat Hari-H wisuda untuk mengetahui kampus tempat tim kami sedang bertugas.",
          en: "Message us on WhatsApp on graduation day via 'Tanya Lokasi Tim' to check where our team is currently stationed.",
        },
      },
      {
        question: {
          id: "Apakah bisa sekalian promo bundling dengan X-Banner Sidang/Wisuda?",
          en: "Can I bundle this with a Defense/Graduation X-Banner?",
        },
        answer: {
          id: "Bisa! Pesan paket foto pre-order apa saja dan dapatkan diskon Rp20.000 untuk X-Banner Sidang/Wisuda, atau ambil paket bundling Banner Terima Beres + Sesi Foto 1 Jam hanya dengan menambah +Rp159.000 (hemat Rp40.000).",
          en: "Yes! Pre-order any photo package for Rp20,000 off X-Banner printing, or bundle Banner + 1-hour photo session for +Rp159,000.",
        },
      },
    ],
  },
  {
    slug: "landing-page",
    chipLabel: { id: "Website", en: "Website" },
    showInChips: true,
    hasPage: true,
    name: {
      id: "Landing Page / Website",
      en: "Landing Page / Website",
    },
    shortDesc: {
      id: "Website satu halaman responsif untuk usaha, event, kos, atau profil supaya lebih meyakinkan.",
      en: "Responsive one-page website for businesses, events, boarding houses, or profiles.",
    },
    price: {
      id: "Mulai dari Rp450.000",
      en: "Starting from Rp450,000",
    },
    priceNote: {
      id: "Tergantung kebutuhan fitur & jumlah bagian",
      en: "Depends on scope and sections",
    },
    synonyms: [
      "web",
      "website",
      "landing",
      "landing page",
      "situs",
      "portofolio",
      "kos",
      "event",
      "frontend",
      "fullstack",
      "katalog",
    ],
    deliverables: {
      id: [
        "Desain & implementasi responsif (HP & desktop)",
        "Integrasi tombol pesan WhatsApp",
        "Optimasi dasar kecepatan & SEO",
      ],
      en: [
        "Responsive design & build (mobile & desktop)",
        "WhatsApp order button integration",
        "Basic speed and SEO setup",
      ],
    },
    revisions: {
      id: "Hingga 2× revisi minor",
      en: "Up to 2 minor revisions",
    },
    turnaround: {
      id: "5–10 hari kerja",
      en: "5–10 business days",
    },
    images: [],
    faq: [],
  },
  {
    slug: "all-in-one-umkm",
    showInChips: false,
    hasPage: true,
    name: {
      id: "All-in-One UMKM",
      en: "All-in-One SME Package",
    },
    shortDesc: {
      id: "Paket lengkap branding visual, materi promosi, dan landing page siap pakai untuk UMKM.",
      en: "Complete visual branding, promotional assets, and a ready-to-launch landing page for small businesses.",
    },
    price: {
      id: "Mulai dari Rp1.100.000",
      en: "Starting from Rp1,100,000",
    },
    priceNote: {
      id: "Paket lengkap siap jalan",
      en: "Complete launch-ready bundle",
    },
    synonyms: [
      "umkm",
      "bisnis",
      "paket lengkap",
      "all in one",
      "branding",
      "usaha",
      "toko",
      "sme",
    ],
    deliverables: {
      id: [
        "Kebutuhan visual inti untuk promosi UMKM",
        "Landing page responsif dengan alur pesan ke WA",
        "Pendampingan penyiapan konten awal",
      ],
      en: [
        "Core promotional visual assets for your business",
        "Responsive landing page with WhatsApp inquiry flow",
        "Initial content setup guidance",
      ],
    },
    revisions: {
      id: "Disesuaikan di brief awal",
      en: "Confirmed during kickoff brief",
    },
    turnaround: {
      id: "10–14 hari kerja",
      en: "10–14 business days",
    },
    images: [],
    faq: [],
  },
  {
    slug: "feed-instagram",
    chipLabel: { id: "Feed IG", en: "IG Feed" },
    showInChips: true,
    hasPage: true,
    name: {
      id: "Desain Feed Instagram",
      en: "Instagram Feed Design",
    },
    shortDesc: {
      id: "Desain feed, carousel, atau story Instagram yang konsisten untuk UMKM, event, dan organisasi.",
      en: "Consistent Instagram feed, carousel, and story designs for businesses, events, and organizations.",
    },
    price: {
      id: "Mulai dari Rp40.000",
      en: "Starting from Rp40,000",
    },
    priceNote: {
      id: "Disesuaikan jumlah slide & kebutuhan",
      en: "Tailored to slide count and brief",
    },
    synonyms: [
      "ig",
      "instagram",
      "feed",
      "carousel",
      "story",
      "sosmed",
      "social media",
      "konten",
      "poster",
      "pamflet",
    ],
    deliverables: {
      id: [
        "Desain sesuai ukuran feed/carousel/story Instagram",
        "Konsisten dengan warna dan identitas brand/event",
        "File PNG siap unggah",
      ],
      en: [
        "Sized for Instagram feed, carousel, or story",
        "Consistent with brand or event visual identity",
        "Ready-to-post PNG files",
      ],
    },
    revisions: {
      id: "Disesuaikan di brief awal",
      en: "Confirmed during kickoff brief",
    },
    turnaround: {
      id: "1–3 hari kerja",
      en: "1–3 business days",
    },
    images: [],
    faq: [],
  },
  {
    slug: "ui-ux-design",
    chipLabel: { id: "UI/UX", en: "UI/UX" },
    showInChips: true,
    hasPage: true,
    name: {
      id: "Desain UI/UX",
      en: "UI/UX Design",
    },
    shortDesc: {
      id: "Spesialisasi utama kami: wireframe, design system, dan prototype interaktif untuk aplikasi web maupun mobile.",
      en: "Our core specialty: wireframes, design systems, and interactive prototypes for web and mobile apps.",
    },
    price: {
      id: "Mulai dari Rp40.000",
      en: "Starting from Rp40,000",
    },
    priceNote: {
      id: "Harga awal, disesuaikan jumlah screen & fitur",
      en: "Starting rate, tailored to screen count and scope",
    },
    synonyms: [
      "ui",
      "ux",
      "ui/ux",
      "uiux",
      "figma",
      "wireframe",
      "prototype",
      "design system",
      "app",
      "aplikasi",
      "interface",
      "antarmuka",
      "mobile",
    ],
    deliverables: {
      id: [
        "Riset ringan & user flow sesuai kebutuhan produk",
        "Wireframe hingga desain high-fidelity di Figma",
        "Komponen & prototype interaktif siap diserahkan ke developer",
      ],
      en: [
        "Light research & user flows aligned with product goals",
        "Wireframes to high-fidelity UI screens in Figma",
        "Reusable components & interactive prototype ready for dev handoff",
      ],
    },
    revisions: {
      id: "Hingga 2× revisi minor per tahap",
      en: "Up to 2 minor revisions per stage",
    },
    turnaround: {
      id: "3–10 hari kerja",
      en: "3–10 business days",
    },
    images: [],
    faq: [],
  },
  {
    slug: "pdh-pdl-merchandise",
    chipLabel: { id: "PDH/PDL & Merch", en: "PDH/PDL & Merch" },
    showInChips: true,
    hasPage: true,
    name: {
      id: "Desain PDH, PDL & Merchandise",
      en: "PDH, PDL & Merchandise Design",
    },
    shortDesc: {
      id: "Desain seragam organisasi (PDH/PDL), jaket varsity, kaos, hingga merchandise. Berpengalaman merancang jaket varsity FILKOM yang diproduksi dan terjual 30+ pcs.",
      en: "Organization uniform (PDH/PDL), varsity jacket, t-shirt, and merchandise design. Experienced in designing the FILKOM varsity jacket produced and sold 30+ pcs.",
    },
    price: {
      id: "Mulai dari Rp40.000",
      en: "Starting from Rp40,000",
    },
    priceNote: {
      id: "Harga awal, disesuaikan jenis apparel & detail",
      en: "Starting rate, tailored to apparel type and detail",
    },
    synonyms: [
      "pdh",
      "pdl",
      "seragam",
      "kemeja",
      "jaket",
      "varsity",
      "merch",
      "merchandise",
      "kaos",
      "hoodie",
      "apparel",
      "baju",
      "organisasi",
      "filkom",
    ],
    deliverables: {
      id: [
        "Desain depan, belakang, dan detail lengan/bordir",
        "Mockup realistis siap presentasi ke anggota atau vendor",
        "File produksi resolusi tinggi sesuai spesifikasi konveksi",
      ],
      en: [
        "Front, back, and sleeve/embroidery detail layout",
        "Realistic mockup ready for team approval or vendor quoting",
        "High-resolution production files for garment vendors",
      ],
    },
    revisions: {
      id: "Hingga 2× revisi minor",
      en: "Up to 2 minor revisions",
    },
    turnaround: {
      id: "2–5 hari kerja",
      en: "2–5 business days",
    },
    images: [],
    faq: [],
  },
  {
    slug: "poster-flyer",
    chipLabel: { id: "Poster & Flyer", en: "Poster & Flyer" },
    showInChips: true,
    hasPage: true,
    name: {
      id: "Desain Poster & Flyer",
      en: "Poster & Flyer Design",
    },
    shortDesc: {
      id: "Poster event, webinar, lomba, atau flyer promosi yang informatif dan enak dibaca di cetak maupun media sosial.",
      en: "Event, webinar, competition posters, and promotional flyers that read clearly in print and on social media.",
    },
    price: {
      id: "Mulai dari Rp40.000",
      en: "Starting from Rp40,000",
    },
    priceNote: {
      id: "Harga awal per desain",
      en: "Starting price per design",
    },
    synonyms: [
      "poster",
      "flyer",
      "pamflet",
      "selebaran",
      "event",
      "webinar",
      "lomba",
      "promosi",
      "cetak",
    ],
    deliverables: {
      id: [
        "1 desain poster atau flyer siap cetak/unggah",
        "File resolusi tinggi (PDF/PNG/JPG)",
        "Penyesuaian ukuran sesuai kebutuhan (A4/A3/story)",
      ],
      en: [
        "1 print/social-ready poster or flyer design",
        "High-resolution files (PDF/PNG/JPG)",
        "Sized to your needs (A4/A3/story)",
      ],
    },
    revisions: {
      id: "Hingga 2× revisi minor",
      en: "Up to 2 minor revisions",
    },
    turnaround: {
      id: "1–2 hari kerja",
      en: "1–2 business days",
    },
    images: [],
    faq: [],
  },
  {
    slug: "logo-brand",
    chipLabel: { id: "Logo", en: "Logo" },
    showInChips: true,
    hasPage: true,
    name: {
      id: "Desain Logo",
      en: "Logo Design",
    },
    shortDesc: {
      id: "Pembuatan logo orisinal untuk brand, UMKM, organisasi, atau event agar tampil khas dan mudah dikenali.",
      en: "Original logo design for brands, SMEs, student organizations, or events to stand out clearly.",
    },
    price: {
      id: "Mulai dari Rp40.000",
      en: "Starting from Rp40,000",
    },
    priceNote: {
      id: "Harga awal, disesuaikan konsep & paket file",
      en: "Starting rate, tailored to concept and file package",
    },
    synonyms: [
      "logo",
      "branding",
      "identitas",
      "brand",
      "maskot",
      "logotype",
      "emblem",
    ],
    deliverables: {
      id: [
        "Konsep logo sesuai karakter brand atau organisasi",
        "File PNG transparan dan vektor (SVG/PDF)",
        "Varian warna utama, hitam, dan putih",
      ],
      en: [
        "Logo concept tailored to your brand or organization",
        "Transparent PNG and vector files (SVG/PDF)",
        "Primary, dark, and light color variants",
      ],
    },
    revisions: {
      id: "Disesuaikan di brief awal",
      en: "Confirmed during kickoff brief",
    },
    turnaround: {
      id: "2–5 hari kerja",
      en: "2–5 business days",
    },
    images: [],
    faq: [],
  },
  {
    slug: "kartu-nama",
    chipLabel: { id: "Kartu Nama", en: "Business Card" },
    showInChips: true,
    hasPage: true,
    name: {
      id: "Desain Kartu Nama",
      en: "Business Card Design",
    },
    shortDesc: {
      id: "Desain kartu nama profesional yang bersih dan siap cetak untuk personal branding maupun tim usaha.",
      en: "Clean, print-ready business card design for personal branding and business teams.",
    },
    price: {
      id: "Mulai dari Rp40.000",
      en: "Starting from Rp40,000",
    },
    priceNote: {
      id: "Harga awal (file siap cetak)",
      en: "Starting price (print-ready file)",
    },
    synonyms: [
      "kartu nama",
      "business card",
      "name card",
      "id card",
      "kartu",
      "cetak",
    ],
    deliverables: {
      id: [
        "Desain satu sisi atau dua sisi siap cetak",
        "Pengaturan bleed dan ukuran standar percetakan",
        "File PDF resolusi tinggi siap cetak",
      ],
      en: [
        "Single or double-sided print-ready layout",
        "Standard print dimensions and bleed setup",
        "High-resolution print-ready PDF file",
      ],
    },
    revisions: {
      id: "Hingga 2× revisi minor",
      en: "Up to 2 minor revisions",
    },
    turnaround: {
      id: "1–2 hari kerja",
      en: "1–2 business days",
    },
    images: [],
    faq: [],
  },
  {
    slug: "packaging-produk",
    chipLabel: { id: "Packaging", en: "Packaging" },
    showInChips: true,
    hasPage: true,
    name: {
      id: "Desain Packaging Produk",
      en: "Product Packaging Design",
    },
    shortDesc: {
      id: "Desain kemasan, stiker, atau label produk agar terlihat profesional dan menarik perhatian pembeli.",
      en: "Packaging, sticker, and product label design that looks polished and stands out on shelves.",
    },
    price: {
      id: "Mulai dari Rp40.000",
      en: "Starting from Rp40,000",
    },
    priceNote: {
      id: "Harga awal, disesuaikan ukuran & jenis kemasan",
      en: "Starting rate, tailored to size and packaging type",
    },
    synonyms: [
      "packaging",
      "kemasan",
      "label",
      "stiker",
      "sticker",
      "box",
      "produk",
      "umkm",
      "pouch",
    ],
    deliverables: {
      id: [
        "Desain kemasan/label sesuai ukuran dieline",
        "Mockup pratinjau sebelum naik cetak",
        "File siap cetak resolusi tinggi",
      ],
      en: [
        "Packaging/label design matched to dieline size",
        "Preview mockup prior to printing",
        "High-resolution print-ready files",
      ],
    },
    revisions: {
      id: "Disesuaikan di brief awal",
      en: "Confirmed during kickoff brief",
    },
    turnaround: {
      id: "2–5 hari kerja",
      en: "2–5 business days",
    },
    images: [],
    faq: [],
  },
  {
    slug: "brosur",
    chipLabel: { id: "Brosur", en: "Brochure" },
    showInChips: true,
    hasPage: true,
    name: {
      id: "Desain Brosur",
      en: "Brochure Design",
    },
    shortDesc: {
      id: "Brosur lipat atau satu lembar untuk promosi usaha, sekolah, event, maupun informasi layanan.",
      en: "Single-sheet or folded brochures for business promotion, schools, events, and service guides.",
    },
    price: {
      id: "Mulai dari Rp40.000",
      en: "Starting from Rp40,000",
    },
    priceNote: {
      id: "Harga awal per desain",
      en: "Starting price per design",
    },
    synonyms: [
      "brosur",
      "brochure",
      "leaflet",
      "katalog",
      "lipat",
      "promosi",
      "cetak",
      "pamflet",
    ],
    deliverables: {
      id: [
        "Desain brosur satu sisi, bolak-balik, atau lipat",
        "Tata letak teks & visual mudah dibaca",
        "File PDF resolusi tinggi siap cetak",
      ],
      en: [
        "Single-sided, double-sided, or folded brochure layout",
        "Readable text hierarchy and clean visuals",
        "High-resolution print-ready PDF file",
      ],
    },
    revisions: {
      id: "Hingga 2× revisi minor",
      en: "Up to 2 minor revisions",
    },
    turnaround: {
      id: "1–3 hari kerja",
      en: "1–3 business days",
    },
    images: [],
    faq: [],
  },
];

export const CHIP_SERVICES = SERVICES.filter((s) => s.showInChips);
export const PAGE_SERVICES = SERVICES.filter((s) => s.hasPage);

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function searchServices(query: string, locale: "id" | "en"): ServiceItem[] {
  const normalized = query
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "");
  if (!normalized) return [];

  const tokens = normalized.split(/\s+/).filter(Boolean);

  return SERVICES.filter((service) => {
    const haystack = [
      service.slug,
      service.name[locale],
      service.name.id,
      service.name.en,
      service.shortDesc[locale],
      service.chipLabel?.id ?? "",
      service.chipLabel?.en ?? "",
      ...service.synonyms,
    ]
      .join(" ")
      .toLowerCase();

    return tokens.every((token) => haystack.includes(token));
  });
}
