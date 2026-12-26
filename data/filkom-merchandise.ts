import type { LocalizedText } from "./profile";

export interface FilkomChapterLink {
  id: string;
  label: LocalizedText;
}

export interface FilkomMetricItem {
  id: string;
  value: LocalizedText;
  label: LocalizedText;
  detail: LocalizedText;
}

export interface FilkomMetaFact {
  id: string;
  label: LocalizedText;
  value: LocalizedText;
}

export interface FilkomSkillPillar {
  id: string;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface FilkomBatchComparisonItem {
  id: "batch1" | "batch2";
  badge: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  points: {
    id: string[];
    en: string[];
  };
}

export interface FilkomSystemMode {
  id: "ecommerce" | "pos";
  label: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  capabilities: {
    id: string[];
    en: string[];
  };
}

export type FilkomScreenGroup = "storefront" | "admin";

export interface FilkomScreenItem {
  id: string;
  number: string;
  group: FilkomScreenGroup;
  moduleLabel: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  highlights: {
    id: string[];
    en: string[];
  };
  /** Isi setelah screenshot asli tersedia di public/study-case/filkommerch/screens/ */
  image?: string;
  plannedAssetPath: string;
}

export interface FilkomMerchStory {
  heroCategory: LocalizedText;
  heroHook: LocalizedText;
  chapters: FilkomChapterLink[];
  metrics: FilkomMetricItem[];
  metaFacts: FilkomMetaFact[];
  originStory: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
    paragraphs: {
      id: string[];
      en: string[];
    };
    pillarsTitle: LocalizedText;
    pillarsSubtitle: LocalizedText;
    skillPillars: FilkomSkillPillar[];
  };
  transformation: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
    intro: LocalizedText;
    batch1: FilkomBatchComparisonItem;
    batch2: FilkomBatchComparisonItem;
    comparisonBar: {
      title: LocalizedText;
      webPercent: number;
      nonWebPercent: number;
      webLabel: LocalizedText;
      nonWebLabel: LocalizedText;
      caption: LocalizedText;
    };
  };
  dualMode: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
    intro: LocalizedText;
    modes: FilkomSystemMode[];
  };
  explorer: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
    intro: LocalizedText;
    moreModulesNote: LocalizedText;
  };
  screens: FilkomScreenItem[];
  legacyTakeaway: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
    paragraphs: {
      id: string[];
      en: string[];
    };
    highlights: {
      id: string[];
      en: string[];
    };
  };
}

export const FILKOM_MERCH_STORY: FilkomMerchStory = {
  heroCategory: {
    id: "Web Development · E-Commerce & POS",
    en: "Web Development · E-Commerce & POS",
  },
  heroHook: {
    id: "Dari peran sebagai Director of Development di SGE (BEM) FILKOM, aku turun langsung sebagai Technical Director untuk membangun website filkommerch.com dari nol — menyulap proses pre-order dan kasir toko menjadi rekor terbaik sepanjang sejarah FILKOM Merchandise.",
    en: "Stepping in from my role as Director of Development at SGE (BEM) FILKOM to serve as Technical Director, I built filkommerch.com from scratch — turning pre-orders and in-store sales into the strongest record in FILKOM Merchandise history.",
  },
  chapters: [
    {
      id: "ringkasan",
      label: { id: "Ringkasan & Rekor", en: "Overview & Record" },
    },
    {
      id: "latar-belakang",
      label: { id: "Latar Belakang", en: "Background" },
    },
    {
      id: "transformasi",
      label: { id: "GForm ke Website", en: "GForm to Web" },
    },
    {
      id: "ekosistem",
      label: { id: "E-Commerce & POS", en: "E-Commerce & POS" },
    },
    {
      id: "halaman-website",
      label: { id: "10 Halaman Utama", en: "10 Core Pages" },
    },
    {
      id: "legacy",
      label: { id: "Dampak & Legacy", en: "Impact & Legacy" },
    },
  ],
  metrics: [
    {
      id: "gross-revenue",
      value: { id: "Rp55 juta+", en: "Rp55M+" },
      label: { id: "Pendapatan kotor", en: "Gross revenue" },
      detail: {
        id: "Rekor tertinggi sepanjang sejarah FM",
        en: "Highest record in FM history",
      },
    },
    {
      id: "products-sold",
      value: { id: "1.200+", en: "1,200+" },
      label: { id: "Produk terjual", en: "Products sold" },
      detail: {
        id: "Gabungan pre-order & ready stock",
        en: "Combined pre-orders & ready stock",
      },
    },
    {
      id: "operating-profit",
      value: { id: "Rp25 juta+", en: "Rp25M+" },
      label: { id: "Hasil usaha", en: "Operating profit" },
      detail: {
        id: "Capaian finansial terbaik FM",
        en: "Best business return in FM history",
      },
    },
    {
      id: "web-share",
      value: { id: "~75%", en: "~75%" },
      label: { id: "Transaksi PO via website", en: "Pre-order share via web" },
      detail: {
        id: "Batch 2 web vs ~25% non-web Batch 1",
        en: "Batch 2 web vs ~25% non-web Batch 1",
      },
    },
  ],
  metaFacts: [
    {
      id: "sge-role",
      label: { id: "Peran di SGE", en: "Role at SGE" },
      value: {
        id: "Director of Development (membawahi 3 kementerian termasuk Creative Enterprise)",
        en: "Director of Development (overseeing 3 ministries including Creative Enterprise)",
      },
    },
    {
      id: "fm-role",
      label: { id: "Peran di FM", en: "Role at FM" },
      value: {
        id: "Technical Director",
        en: "Technical Director",
      },
    },
    {
      id: "system-mode",
      label: { id: "Mode sistem", en: "System mode" },
      value: {
        id: "E-Commerce & Point of Sales (POS)",
        en: "E-Commerce & Point of Sales (POS)",
      },
    },
    {
      id: "period",
      label: { id: "Periode & instansi", en: "Period & organization" },
      value: {
        id: "2026 · FILKOM Merchandise (SGE FILKOM UB)",
        en: "2026 · FILKOM Merchandise (SGE FILKOM UB)",
      },
    },
  ],
  originStory: {
    eyebrow: { id: "Latar Belakang", en: "Background" },
    heading: {
      id: "Kenapa aku turun langsung di FILKOM Merchandise?",
      en: "Why I stepped in hands-on for FILKOM Merchandise",
    },
    paragraphs: {
      id: [
        "Di SGE (BEM) FILKOM, aku menjabat sebagai Director of Development yang membawahi tiga kementerian — salah satunya adalah Creative Enterprise, tempat FILKOM Merchandise (FM) berada.",
        "Secara struktural, tugas seorang director tentu bukan menjadi planner atau bahkan eksekutor langsung dalam sebuah program kerja. Namun sejak lama aku sudah mengincar FM karena melihat potensi besar yang belum tergarap maksimal di dalamnya.",
        "Berbekal kombinasi latar belakang di desain produk merch, pengalaman bisnis, pengembangan website, sampai pemahaman bahan dan supply chain vendor, aku merasa FM adalah ruang yang paling tepat untuk kubawa terbang tinggi — sekaligus meninggalkan legacy nyata untuk kepengurusan tahun-tahun berikutnya.",
      ],
      en: [
        "At SGE (BEM) FILKOM, I serve as Director of Development overseeing three ministries — one of which is Creative Enterprise, home to FILKOM Merchandise (FM).",
        "Structurally, a director is not usually expected to plan or directly execute a single work program. Yet I had kept my eye on FM for a long time because I saw huge untapped potential in it.",
        "With my background across merchandise product design, business operations, web development, materials, and vendor supply chains, FM felt like the right program to elevate — and to leave behind a real legacy for future cohorts.",
      ],
    },
    pillarsTitle: {
      id: "Modal lintas bidang yang kuturunkan",
      en: "Cross-disciplinary foundation I brought in",
    },
    pillarsSubtitle: {
      id: "Lima irisan pengalaman yang menyatu saat membangun FM dari hulu ke hilir.",
      en: "Five overlapping areas that came together while building FM end-to-end.",
    },
    skillPillars: [
      {
        id: "merch-design",
        number: "01",
        title: { id: "Desainer produk merch", en: "Merchandise product designer" },
        description: {
          id: "Merampungkan seluruh desain per produk yang siap diproduksi untuk lini pre-order.",
          en: "Completed every product design in the lineup so they were ready for pre-order production.",
        },
      },
      {
        id: "business-exp",
        number: "02",
        title: { id: "Pengalaman bisnis", en: "Business experience" },
        description: {
          id: "Mengatur arah penjualan, skema harga UB dan umum, hingga target hasil usaha.",
          en: "Shaped the sales strategy, UB vs general pricing tiers, and operating profit focus.",
        },
      },
      {
        id: "web-dev",
        number: "03",
        title: { id: "Developer website", en: "Web developer" },
        description: {
          id: "Membangun platform e-commerce dan kasir POS mandiri agar penjualan tidak lagi bergantung pada form manual.",
          en: "Built the custom e-commerce and POS platform so sales no longer relied on manual forms.",
        },
      },
      {
        id: "material-knowledge",
        number: "04",
        title: { id: "Paham bahan & material", en: "Material understanding" },
        description: {
          id: "Memastikan spesifikasi material sejalan dengan standar kualitas produk dan ekspektasi pembeli.",
          en: "Aligned material specifications with quality standards and student expectations.",
        },
      },
      {
        id: "supply-chain",
        number: "05",
        title: { id: "Paham supply chain vendor", en: "Vendor supply chain" },
        description: {
          id: "Menghubungkan perencanaan daftar produk dengan alur produksi dan ketersediaan vendor.",
          en: "Connected product planning directly with vendor production timelines and readiness.",
        },
      },
    ],
  },
  transformation: {
    eyebrow: { id: "Titik Balik", en: "Turning Point" },
    heading: {
      id: "Dari Google Form manual ke website sendiri",
      en: "From manual Google Forms to a custom storefront",
    },
    intro: {
      id: "Setelah perencanaan daftar produk pre-order selesai dan semua desain per produk rampung, tantangan berikutnya adalah cara menjualnya. Sebelumnya, belum ada yang terpikir memakai website buatan sendiri karena tahun-tahun sebelumnya FM selalu mengandalkan Google Form.",
      en: "Once the pre-order lineup was planned and every product design was finished, the next challenge was how to sell it. No one had previously thought of building a custom website because past cohorts had always relied on Google Forms.",
    },
    batch1: {
      id: "batch1",
      badge: { id: "PO Batch 1 · Google Form", en: "PO Batch 1 · Google Form" },
      title: { id: "Input manual yang bikin pusing", en: "Friction-heavy manual input" },
      subtitle: {
        id: "Karena waktu persiapan mepet, PO Batch 1 tetap dibuka menggunakan Google Form — dan kendala lamanya langsung terasa.",
        en: "Due to tight launch timing, PO Batch 1 still opened with Google Forms — confirming every old bottleneck firsthand.",
      },
      points: {
        id: [
          "Pembeli harus membuka katalog terpisah lalu mengetik nama barang secara manual di textarea, bukan memilih dari dropdown atau opsi terstruktur.",
          "Nama barang yang sama sering ditulis berbeda-beda oleh pemesan.",
          "Menyulitkan pembeli saat checkout sekaligus membuat proses rekap admin pengurus FM jauh lebih berat dan rawan salah.",
        ],
        en: [
          "Buyers had to open a separate catalog and manually type item names into a textarea instead of choosing structured options.",
          "The exact same product was often written differently across orders.",
          "Slowed down buyers during ordering and made admin recaps far harder and error-prone.",
        ],
      },
    },
    batch2: {
      id: "batch2",
      badge: { id: "PO Batch 2 · Website FM", en: "PO Batch 2 · FM Website" },
      title: { id: "Katalog & transaksi terstruktur", en: "Structured catalog & orders" },
      subtitle: {
        id: "Sebelum PO Batch 2 dibuka, seluruh fungsi utama website berhasil dirampungkan dan langsung dipakai penuh oleh pembeli serta admin.",
        en: "Before PO Batch 2 opened, all core website features were finished and put directly into daily use by buyers and admins.",
      },
      points: {
        id: [
          "Pembeli memilih produk, varian, dan melihat harga khusus email UB atau harga umum langsung dari katalog web.",
          "Checkout pemesanan dilengkapi pembayaran QRIS statis dan langsung tercatat rapi di sistem admin.",
          "Hampir 75% transaksi pre-order tercatat melalui website pada Batch 2, berbanding 25% transaksi non-website dari Batch 1.",
        ],
        en: [
          "Buyers picked products, variants, and saw UB or general pricing straight inside the web catalog.",
          "Order checkout supported static QRIS payments and flowed neatly into admin transaction records.",
          "Nearly 75% of pre-order transactions ran through the website in Batch 2, versus 25% non-website in Batch 1.",
        ],
      },
    },
    comparisonBar: {
      title: {
        id: "Proporsi transaksi pre-order",
        en: "Pre-order transaction share",
      },
      webPercent: 75,
      nonWebPercent: 25,
      webLabel: {
        id: "Hampir 75% via website (PO Batch 2)",
        en: "Nearly 75% via website (PO Batch 2)",
      },
      nonWebLabel: {
        id: "~25% non-website (PO Batch 1)",
        en: "~25% non-website (PO Batch 1)",
      },
      caption: {
        id: "Perbandingan ini menunjukkan bagaimana pemindahan alur dari Google Form ke katalog web langsung diadopsi mayoritas transaksi pre-order FM.",
        en: "This shift shows how moving from Google Forms to a dedicated web catalog was immediately adopted by the majority of FM pre-order transactions.",
      },
    },
  },
  dualMode: {
    eyebrow: { id: "Dua Fungsi, Satu Sistem", en: "Two Modes, One System" },
    heading: {
      id: "Bukan cuma e-commerce, tapi juga kasir POS di toko",
      en: "Not just e-commerce, but also an in-store POS",
    },
    intro: {
      id: "Supaya pencatatan penjualan online dan offline tidak terpisah, website ini dirancang untuk melayani dua alur operasional utama sekaligus dalam satu platform.",
      en: "To avoid splitting online and offline sales records, the website was designed to handle both core sales channels inside a single platform.",
    },
    modes: [
      {
        id: "ecommerce",
        label: { id: "Kanal online", en: "Online channel" },
        title: { id: "E-Commerce Publik", en: "Public E-Commerce" },
        summary: {
          id: "Menampilkan katalog produk resmi FILKOM Merchandise dan menangani alur pre-order maupun pemesanan online oleh pembeli.",
          en: "Showcases the official FILKOM Merchandise catalog and handles online pre-orders and direct customer purchases.",
        },
        capabilities: {
          id: [
            "Login dengan email UB untuk harga khusus, atau email bebas apa pun untuk harga umum.",
            "Eksplorasi katalog, detail produk per slug, dan pilihan varian yang terstruktur.",
            "Checkout pemesanan dengan dukungan kode voucher dan pembayaran QRIS statis.",
          ],
          en: [
            "Sign in with a UB email for special pricing, or any email for general pricing.",
            "Browse the catalog, per-slug product pages, and structured variant selections.",
            "Order checkout supporting voucher codes and static QRIS payments.",
          ],
        },
      },
      {
        id: "pos",
        label: { id: "Kanal offline", en: "In-store channel" },
        title: { id: "Point of Sales (POS)", en: "Point of Sales (POS)" },
        summary: {
          id: "Berfungsi sebagai alat kasir di toko FM untuk melayani penjualan produk ready stock secara langsung.",
          en: "Acts as the FM store cashier tool to handle direct walk-in sales for ready-stock merchandise.",
        },
        capabilities: {
          id: [
            "Mempercepat pencatatan pembelian ready stock oleh tim penjaga toko.",
            "Transaksi offline masuk ke ekosistem pengelolaan transaksi admin yang sama.",
            "Membantu rekap pendapatan dan neraca keuangan agar tetap utuh tanpa hitung manual berulang.",
          ],
          en: [
            "Speeds up ready-stock checkout logging for store operators.",
            "Offline orders flow into the same admin transaction management system.",
            "Keeps revenue recaps and the financial balance sheet unified without duplicate counting.",
          ],
        },
      },
    ],
  },
  explorer: {
    eyebrow: { id: "Eksplorasi Halaman", en: "Page Walkthrough" },
    heading: {
      id: "10 halaman utama di dalam sistem FM",
      en: "10 core pages inside the FM system",
    },
    intro: {
      id: "Klik setiap halaman untuk melihat perannya bagi pembeli maupun tim admin FM. Area pratinjau sudah disiapkan untuk slot screenshot asli dari masing-masing halaman.",
      en: "Select any page to inspect its role for buyers and FM admins. Each preview stage is already prepared for the real screenshot slot of that page.",
    },
    moreModulesNote: {
      id: "Di luar 10 halaman utama ini, sistem juga memuat berbagai alur pendukung operasional lainnya — dokumentasi detailnya bisa terus ditambahkan bertahap di halaman karya ini.",
      en: "Beyond these 10 core pages, the system also includes additional operational workflows — detailed notes and screenshots can continue to be added over time.",
    },
  },
  screens: [
    {
      id: "login",
      number: "01",
      group: "storefront",
      moduleLabel: { id: "Autentikasi", en: "Authentication" },
      title: {
        id: "Login & Harga Khusus UB",
        en: "Login & UB Special Pricing",
      },
      summary: {
        id: "Bedakan harga khusus email UB dan harga umum secara otomatis.",
        en: "Automatic UB special pricing vs general pricing.",
      },
      description: {
        id: "Halaman masuk menjadi gerbang awal penentuan skema harga. Pengguna yang login memakai akun email UB langsung mendapatkan harga khusus, sementara pengguna dengan akun email lainnya tetap bebas membeli dengan harga umum.",
        en: "The login page acts as the entry point for pricing tiers. Shoppers signing in with a UB email automatically unlock special pricing, while any other email account can still order at general pricing.",
      },
      highlights: {
        id: [
          "Mendukung akun email UB untuk membuka harga khusus sivitas UB.",
          "Terbuka untuk email bebas apa pun dengan penyesuaian ke harga umum.",
          "Menghilangkan pengecekan manual status pembeli saat admin merekap pesanan.",
        ],
        en: [
          "Supports UB email accounts to unlock special campus pricing.",
          "Open to any email account with automatic general pricing.",
          "Removes manual buyer-status checks during admin order recaps.",
        ],
      },
      plannedAssetPath: "/study-case/filkommerch/screens/01-login.webp",
    },
    {
      id: "homepage",
      number: "02",
      group: "storefront",
      moduleLabel: { id: "Halaman Utama", en: "Homepage" },
      title: {
        id: "Homepage FILKOM Merch",
        en: "FILKOM Merch Homepage",
      },
      summary: {
        id: "CTA, banner utama, katalog pilihan, dan informasi FM.",
        en: "CTAs, banners, featured catalog, and FM info.",
      },
      description: {
        id: "Beranda menjadi wajah utama FILKOM Merchandise saat pembeli membuka filkommerch.com — menggabungkan banner informasi, ajakan bertindak (CTA), sorotan katalog produk, serta pengenalan singkat mengenai FM.",
        en: "The homepage serves as the main storefront face of filkommerch.com — bringing together promotional banners, clear calls to action, featured products, and core information about FM.",
      },
      highlights: {
        id: [
          "Banner utama dan CTA yang langsung mengarahkan pembeli ke katalog atau pesanan.",
          "Menampilkan pratinjau katalog produk yang sedang ditawarkan.",
          "Memuat informasi resmi seputar FILKOM Merchandise.",
        ],
        en: [
          "Primary banner and CTAs guiding shoppers directly to catalog or orders.",
          "Displays a preview of currently offered merchandise.",
          "Presents official information about FILKOM Merchandise.",
        ],
      },
      plannedAssetPath: "/study-case/filkommerch/screens/02-homepage.webp",
    },
    {
      id: "catalog",
      number: "03",
      group: "storefront",
      moduleLabel: { id: "Katalog", en: "Catalog" },
      title: {
        id: "Katalog Produk",
        en: "Product Catalog",
      },
      summary: {
        id: "Seluruh barang yang sedang dijual dalam satu tampilan rapi.",
        en: "All active merchandise in one clean listing.",
      },
      description: {
        id: "Menggantikan kebiasaan lama membuka file katalog terpisah sebelum mengisi Google Form, halaman ini menampilkan seluruh barang yang sedang dijual secara langsung sehingga pembeli tinggal memilih produk yang diinginkan.",
        en: "Replacing the old habit of opening a separate catalog file before typing into a Google Form, this page displays every item currently on sale so buyers can browse and select directly.",
      },
      highlights: {
        id: [
          "Memperlihatkan seluruh daftar produk yang sedang aktif dijual.",
          "Memudahkan pembeli membandingkan item tanpa pindah-pindah dokumen.",
          "Terhubung langsung ke halaman detail produk per slug.",
        ],
        en: [
          "Lists every merchandise item currently available for purchase.",
          "Lets buyers browse items without switching between separate documents.",
          "Links directly into each product's dedicated slug detail page.",
        ],
      },
      plannedAssetPath: "/study-case/filkommerch/screens/03-katalog.webp",
    },
    {
      id: "product-detail",
      number: "04",
      group: "storefront",
      moduleLabel: { id: "Halaman Produk", en: "Product Page" },
      title: {
        id: "Detail Produk per Slug",
        en: "Per-Slug Product Detail",
      },
      summary: {
        id: "Informasi lengkap tiap produk beserta pilihan variannya.",
        en: "Full product breakdown and selectable variants.",
      },
      description: {
        id: "Setiap produk punya halaman slug tersendiri untuk menyajikan detail barang dan pilihan variannya secara jelas. Data produk yang masuk ke keranjang pun seragam, tidak lagi berbeda-beda seperti ketikan bebas di textarea.",
        en: "Each product gets its own slug page showcasing item details and selectable variants clearly. Every item added to an order stays standardized instead of relying on free-text form entries.",
      },
      highlights: {
        id: [
          "URL per slug untuk masing-masing produk sehingga mudah dibagikan.",
          "Menampilkan detail informasi barang dan opsi varian secara terstruktur.",
          "Meminimalisir kesalahan pemilihan jenis atau varian barang.",
        ],
        en: [
          "Dedicated slug page per product for easy sharing.",
          "Presents item specifications and variant options clearly.",
          "Reduces mistakes when choosing product types or variants.",
        ],
      },
      plannedAssetPath: "/study-case/filkommerch/screens/04-produk-detail.webp",
    },
    {
      id: "checkout",
      number: "05",
      group: "storefront",
      moduleLabel: { id: "Checkout", en: "Checkout" },
      title: {
        id: "Checkout & QRIS Statis",
        en: "Checkout & Static QRIS",
      },
      summary: {
        id: "Alur pemesanan rapi dengan pembayaran QRIS statis.",
        en: "Clean order checkout powered by static QRIS.",
      },
      description: {
        id: "Halaman checkout menyatukan ringkasan pesanan dari katalog dan memandu pembeli menyelesaikan pembayaran menggunakan QRIS statis — menjaga alur pesan tetap ringkas tanpa harus menyalin nama produk secara manual.",
        en: "The checkout page brings together the order summary from the catalog and guides shoppers through paying via static QRIS — keeping checkout straightforward without manually rewriting product names.",
      },
      highlights: {
        id: [
          "Menampilkan alur pemesanan terstruktur dari pilihan katalog dan varian.",
          "Pembayaran dilakukan dengan QRIS statis yang akrab bagi mahasiswa.",
          "Data pesanan langsung masuk ke daftar transaksi panel admin.",
        ],
        en: [
          "Structured checkout flow fed straight from catalog and variant picks.",
          "Supports static QRIS payments already familiar to students.",
          "Order entries flow directly into the admin transaction list.",
        ],
      },
      plannedAssetPath: "/study-case/filkommerch/screens/05-checkout-qris.webp",
    },
    {
      id: "admin-dashboard",
      number: "06",
      group: "admin",
      moduleLabel: { id: "Panel Admin", en: "Admin Panel" },
      title: {
        id: "Admin Dashboard",
        en: "Admin Dashboard",
      },
      summary: {
        id: "Pusat pantau ringkasan operasional dan penjualan FM.",
        en: "Central overview of FM operations and sales.",
      },
      description: {
        id: "Panel utama bagi tim pengurus FM untuk memantau kondisi penjualan dan operasional toko secara cepat dari satu layar ringkas.",
        en: "The primary admin hub allowing FM organizers to check sales activity and store operations quickly from a single overview screen.",
      },
      highlights: {
        id: [
          "Memberikan gambaran ringkas performa operasional berjalan.",
          "Menjadi titik navigasi ke transaksi, produk, voucher, dan neraca keuangan.",
          "Membantu pengurus mengambil keputusan lebih cepat saat masa pre-order.",
        ],
        en: [
          "Gives a quick snapshot of ongoing operational performance.",
          "Connects directly to transactions, products, vouchers, and financial balance.",
          "Helps the team respond faster during busy pre-order windows.",
        ],
      },
      plannedAssetPath: "/study-case/filkommerch/screens/06-admin-dashboard.webp",
    },
    {
      id: "admin-transactions",
      number: "07",
      group: "admin",
      moduleLabel: { id: "Panel Admin", en: "Admin Panel" },
      title: {
        id: "Admin Transaksi",
        en: "Admin Transactions",
      },
      summary: {
        id: "Kelola dan rekap pesanan online maupun POS toko.",
        en: "Manage and recap both online and in-store orders.",
      },
      description: {
        id: "Mengakhiri proses rekap manual dari jawaban Google Form yang penulisan barangnya tidak seragam. Semua pesanan masuk secara terstruktur untuk memudahkan verifikasi dan tindak lanjut admin.",
        en: "Replaces painful manual recaps from inconsistent Google Form responses. Every incoming order is logged in a structured table so admins can review and process orders smoothly.",
      },
      highlights: {
        id: [
          "Menghimpun data transaksi secara seragam tanpa masalah salah ketik nama produk.",
          "Menyatukan pengelolaan transaksi pre-order website dan penjualan toko.",
          "Mempermudah kerja admin pengurus FM saat verifikasi dan rekap batch.",
        ],
        en: [
          "Stores transaction records uniformly without free-text naming mismatches.",
          "Unifies online pre-order records and in-store sales handling.",
          "Streamlines verification and batch recaps for FM admins.",
        ],
      },
      plannedAssetPath: "/study-case/filkommerch/screens/07-admin-transaksi.webp",
    },
    {
      id: "admin-products",
      number: "08",
      group: "admin",
      moduleLabel: { id: "Panel Admin", en: "Admin Panel" },
      title: {
        id: "Admin Produk",
        en: "Admin Products",
      },
      summary: {
        id: "Pengelolaan katalog barang, varian, dan penawaran FM.",
        en: "Manage product catalog, variants, and active listings.",
      },
      description: {
        id: "Halaman untuk mengatur seluruh produk yang tampil di katalog publik maupun digunakan pada transaksi kasir toko, termasuk penataan varian dan informasi penawaran.",
        en: "Dedicated screen for managing every product displayed in the public catalog and used at the in-store cashier, keeping product details and variants organized.",
      },
      highlights: {
        id: [
          "Menambah dan memperbarui data produk yang tampil di katalog pembeli.",
          "Menjaga konsistensi varian barang antara storefront dan pencatatan admin.",
          "Mendukung fleksibilitas pembaruan produk antar batch penjualan.",
        ],
        en: [
          "Adds and updates merchandise shown across the buyer storefront.",
          "Keeps product variants consistent between storefront and admin logs.",
          "Supports fast catalog updates across different sales batches.",
        ],
      },
      plannedAssetPath: "/study-case/filkommerch/screens/08-admin-produk.webp",
    },
    {
      id: "admin-vouchers",
      number: "09",
      group: "admin",
      moduleLabel: { id: "Panel Admin", en: "Admin Panel" },
      title: {
        id: "Admin Kode Voucher",
        en: "Admin Voucher Codes",
      },
      summary: {
        id: "Pengaturan kode promo dan potongan harga langsung di web.",
        en: "Manage promo codes and discounts inside the web app.",
      },
      description: {
        id: "Memungkinkan tim FM mengelola kode voucher untuk mendukung strategi promosi penjualan tanpa harus menghitung potongan harga secara manual saat rekap.",
        en: "Enables the FM team to manage voucher codes directly to support sales promotions without manually recalculating discounts during order recaps.",
      },
      highlights: {
        id: [
          "Mengelola kode voucher promosi langsung dari panel admin.",
          "Membantu kampanye penjualan selama periode pre-order maupun toko.",
          "Menjaga perhitungan potongan harga tetap konsisten di transaksi.",
        ],
        en: [
          "Manages promotional voucher codes directly inside the admin panel.",
          "Supports sales campaigns during both pre-order and store periods.",
          "Keeps discount calculations consistent across transactions.",
        ],
      },
      plannedAssetPath: "/study-case/filkommerch/screens/09-admin-voucher.webp",
    },
    {
      id: "admin-finance",
      number: "10",
      group: "admin",
      moduleLabel: { id: "Panel Admin", en: "Admin Panel" },
      title: {
        id: "Admin Neraca Keuangan",
        en: "Admin Financial Balance Sheet",
      },
      summary: {
        id: "Pemantauan neraca untuk mengawal pendapatan hingga hasil usaha.",
        en: "Track financial balance from gross revenue to profit.",
      },
      description: {
        id: "Modul krusial agar FM tidak hanya mengejar jumlah transaksi, tetapi juga mengawal kesehatan finansial bisnis secara transparan — mulai dari pendapatan kotor Rp55 juta+ hingga hasil usaha Rp25 juta+.",
        en: "A vital module ensuring FM does not merely track order counts, but oversees real financial health transparently — from Rp55M+ gross revenue through Rp25M+ in operating profit.",
      },
      highlights: {
        id: [
          "Menyediakan pencatatan neraca keuangan terpusat di dalam sistem.",
          "Membantu tim memantau posisi arus keuangan secara lebih rapi.",
          "Mendukung pelaporan akhir atas capaian Rp55 juta+ pendapatan kotor dan Rp25 juta+ hasil usaha.",
        ],
        en: [
          "Centralizes financial balance tracking inside the same web platform.",
          "Helps the team monitor cash flow positions neatly.",
          "Supports clear reporting behind the Rp55M+ gross revenue and Rp25M+ profit milestone.",
        ],
      },
      plannedAssetPath: "/study-case/filkommerch/screens/10-admin-neraca.webp",
    },
  ],
  legacyTakeaway: {
    eyebrow: { id: "Dampak & Legacy", en: "Impact & Legacy" },
    heading: {
      id: "Prestasi terbaik sepanjang sejarah FM, sekaligus fondasi tahun-tahun mendatang",
      en: "The strongest record in FM history, built as a foundation for future cohorts",
    },
    paragraphs: {
      id: [
        "Buatku, proyek ini membuktikan bahwa inovasi teknis yang berangkat dari masalah operasional nyata di lapangan bisa mengubah skala bisnis mahasiswa secara signifikan.",
        "Dengan pendapatan kotor lebih dari Rp55 juta, 1.200+ produk terjual, dan hasil usaha senilai Rp25 juta+, FILKOM Merchandise bukan hanya mencatat rekor terbaik sepanjang sejarahnya — tapi juga meninggalkan sistem e-commerce dan POS yang bisa terus dilanjutkan kepengurusan berikutnya.",
      ],
      en: [
        "To me, this project shows that technical innovation grounded in real operational friction can significantly transform the scale of a student-run business.",
        "With over Rp55M in gross revenue, 1,200+ products sold, and Rp25M+ in operating profit, FILKOM Merchandise didn't just set its all-time record — it left behind a lasting e-commerce and POS foundation that future cohorts can keep building on.",
      ],
    },
    highlights: {
      id: [
        "Pendapatan kotor Rp55 juta+ — rekor tertinggi sepanjang sejarah FM",
        "1.200+ produk terjual dari alur pre-order dan ready stock toko",
        "Hasil usaha Rp25 juta+ yang dikawal lewat modul neraca keuangan",
        "Hampir 75% transaksi pre-order Batch 2 beralih ke website mandiri",
      ],
      en: [
        "Rp55M+ gross revenue — highest record in FM history",
        "1,200+ products sold across pre-orders and in-store ready stock",
        "Rp25M+ operating profit tracked through the balance sheet module",
        "Nearly 75% of Batch 2 pre-order transactions moved onto the custom website",
      ],
    },
  },
};
