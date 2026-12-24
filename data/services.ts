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

export interface ServiceItem {
  slug: string;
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
    slug: "x-banner-sidang",
    chipLabel: { id: "Banner Sidang", en: "Defense Banner" },
    showInChips: true,
    hasPage: true,
    name: {
      id: "Desain X-Banner Sidang",
      en: "Thesis Defense X-Banner Design",
    },
    shortDesc: {
      id: "Desain X-Banner 60×160 cm yang rapi, siap cetak, dan cocok untuk suasana sidang atau wisuda.",
      en: "Clean 60×160 cm print-ready X-Banner design crafted for thesis defense and graduation.",
    },
    price: {
      id: "Mulai dari Rp45.000",
      en: "Starting from Rp45,000",
    },
    priceNote: {
      id: "Harga awal (file desain siap cetak)",
      en: "Starting price (print-ready design file)",
    },
    synonyms: [
      "banner",
      "xbanner",
      "x-banner",
      "x banner",
      "sidang",
      "skripsi",
      "sempro",
      "semhas",
      "wisuda banner",
      "standing banner",
      "defense",
      "spanduk",
    ],
    deliverables: {
      id: [
        "1 desain X-Banner ukuran 60×160 cm siap cetak",
        "File akhir resolusi tinggi (PDF/PNG/JPG)",
        "Penyesuaian warna dan foto supaya rapi saat dicetak",
      ],
      en: [
        "1 print-ready 60×160 cm X-Banner design",
        "High-resolution final files (PDF/PNG/JPG)",
        "Color and photo balancing for clean print results",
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
    images: [
      {
        src: "/layanan/x-banner-sidang/01.png",
        alt: {
          id: "Contoh sementara desain X-Banner sidang dan wisuda",
          en: "Temporary sample of defense and graduation X-Banner design",
        },
        sample: true,
      },
    ],
    faq: [
      {
        question: {
          id: "Apakah harga sudah termasuk cetak?",
          en: "Does the price include printing?",
        },
        answer: {
          id: "Harga mulai dari Rp45.000 khusus untuk file desain siap cetak. Kami bisa bantu cek ukuran agar aman di percetakan pilihanmu.",
          en: "Pricing starts from Rp45,000 for the print-ready design file only. We make sure dimensions and resolution are safe for any print shop.",
        },
      },
      {
        question: {
          id: "Bisa pesan mepet jadwal sidang?",
          en: "Can I order close to my defense date?",
        },
        answer: {
          id: "Bisa, silakan chat lewat WhatsApp dulu untuk memastikan antrean pengerjaan kami.",
          en: "Yes, message us on WhatsApp first so we can check our current queue.",
        },
      },
      {
        question: {
          id: "Data apa yang perlu dikirim?",
          en: "What do I need to send?",
        },
        answer: {
          id: "Nama lengkap dan gelar, foto pilihan, judul atau ucapan, serta referensi warna/gaya jika ada.",
          en: "Full name and title, chosen photos, headline or message, and any color or style references.",
        },
      },
    ],
  },
  {
    slug: "banner-foto-sidang-trial",
    showInChips: false,
    hasPage: true,
    name: {
      id: "Banner + Foto Sidang Trial",
      en: "Banner + Defense Photo Trial",
    },
    shortDesc: {
      id: "Paket hemat desain X-Banner sidang plus dokumentasi foto sidang untuk 5 klien pertama.",
      en: "Bundle of X-Banner design plus thesis defense photography for the first 5 clients.",
    },
    price: {
      id: "Mulai dari Rp125.000",
      en: "Starting from Rp125,000",
    },
    priceNote: {
      id: "Harga trial (5 klien pertama)",
      en: "Trial rate (first 5 clients)",
    },
    synonyms: [
      "paket sidang",
      "bundle sidang",
      "banner foto",
      "foto sidang",
      "trial",
      "hemat sidang",
    ],
    deliverables: {
      id: [
        "1 desain X-Banner sidang siap cetak",
        "Dokumentasi foto sidang di area Malang",
        "Seleksi dan edit foto dasar siap unggah",
      ],
      en: [
        "1 print-ready defense X-Banner design",
        "Defense day photo coverage in Malang",
        "Curated and edited photos ready to post",
      ],
    },
    revisions: {
      id: "Revisi minor desain hingga 2×",
      en: "Up to 2 minor design revisions",
    },
    turnaround: {
      id: "Banner 1–2 hari, foto 2–3 hari",
      en: "Banner 1–2 days, photos 2–3 days",
    },
    images: [
      {
        src: "/layanan/x-banner-sidang/01.png",
        alt: {
          id: "Contoh sementara paket banner dan foto sidang",
          en: "Temporary sample for banner and defense photo bundle",
        },
        sample: true,
      },
    ],
    faq: [],
  },
  {
    slug: "foto-wisuda",
    chipLabel: { id: "Foto Wisuda", en: "Graduation Photo" },
    showInChips: true,
    hasPage: true,
    name: {
      id: "Foto Wisuda / Grup Sidang",
      en: "Graduation / Group Defense Photo",
    },
    shortDesc: {
      id: "Sesi foto santai 60 menit untuk wisuda atau grup sidang: 25 foto pilihan plus desain IG Story.",
      en: "Relaxed 60-minute photo session for graduation or defense groups: 25 edited photos plus IG Story design.",
    },
    price: {
      id: "Mulai dari Rp199.000",
      en: "Starting from Rp199,000",
    },
    priceNote: {
      id: "60 menit • 25 foto • desain IG Story",
      en: "60 minutes • 25 photos • IG Story design",
    },
    synonyms: [
      "foto",
      "wisuda",
      "graduation",
      "grup",
      "group",
      "potret",
      "photo",
      "dokumentasi",
      "ub",
      "filkom",
    ],
    deliverables: {
      id: [
        "Sesi pemotretan 60 menit di lokasi pilihan area Malang",
        "25 foto pilihan sudah diedit rapi",
        "Bonus desain IG Story siap posting",
        "Semua file dikirim lewat tautan cloud",
      ],
      en: [
        "60-minute photo session at a Malang location of your choice",
        "25 curated and neatly edited photos",
        "Bonus ready-to-post IG Story design",
        "All files delivered via cloud link",
      ],
    },
    revisions: {
      id: "1× penyesuaian warna foto / desain story",
      en: "1× photo color / story design adjustment",
    },
    turnaround: {
      id: "2–4 hari kerja setelah sesi",
      en: "2–4 business days after session",
    },
    images: [
      {
        src: "/layanan/foto-wisuda/01.png",
        alt: {
          id: "Contoh sementara paket foto wisuda",
          en: "Temporary sample for graduation photo package",
        },
        sample: true,
      },
    ],
    faq: [
      {
        question: {
          id: "Lokasi fotonya di mana saja?",
          en: "Where can the session take place?",
        },
        answer: {
          id: "Area Universitas Brawijaya dan sekitarnya di Kota Malang. Jika di luar area itu, kita diskusikan lewat WhatsApp.",
          en: "Around Universitas Brawijaya and Malang City. For locations outside that area, we can discuss via WhatsApp.",
        },
      },
      {
        question: {
          id: "Bisa bareng teman atau keluarga?",
          en: "Can friends or family join?",
        },
        answer: {
          id: "Bisa banget, paket ini memang pas untuk foto wisuda maupun grup sidang.",
          en: "Yes, this package is designed for both individual graduation and defense groups.",
        },
      },
      {
        question: {
          id: "Kapan file foto dikirim?",
          en: "When will I receive the photos?",
        },
        answer: {
          id: "Estimasi 2–4 hari kerja setelah sesi selesai, dikirim lewat tautan yang mudah diunduh.",
          en: "Around 2–4 business days after the session, delivered through an easy download link.",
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
