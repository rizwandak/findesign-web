/**
 * Sumber data tunggal untuk halaman detail layanan "Banner Sidang & Wisuda"
 * (/layanan/banner-sidang-wisuda) — 100% Bahasa Indonesia.
 */

/**
 * Ganti URL di bawah ini dengan link embed flipbook Heyzine yang sudah aktif.
 * Contoh: "https://heyzine.com/flip-book/abc123def4.html"
 * Setelah PLACEHOLDER_ID diganti, iframe flipbook otomatis aktif di halaman.
 */
export const HEYZINE_EMBED_URL =
  "https://heyzine.com/flip-book/PLACEHOLDER_ID.html";

export function isHeyzinePlaceholder(url: string = HEYZINE_EMBED_URL): boolean {
  return url.includes("PLACEHOLDER_ID") || !url.trim();
}

export function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString("id-ID")}`;
}

export type UspIconKey = "truck" | "zap" | "palette" | "shield";

export interface BannerUspItem {
  id: string;
  icon: UspIconKey;
  title: string;
  description: string;
}

export interface BannerChapterLink {
  id: string;
  label: string;
}

export interface TierPriceRow {
  id: string;
  tier: string;
  people: string;
  templatePrice: number;
  customPrice: number;
  defaultSize: string;
  recommended?: boolean;
}

export interface PrintStandRow {
  id: string;
  size: string;
  detail: string;
  poPrice: number;
  readyPrice: number;
}

export interface PrintOnlyRow {
  id: string;
  size: string;
  price: number;
}

export interface StandOnlyTier {
  qtyLabel: string;
  qtyDetail: string;
  price: number;
  priceDisplay: string;
}

export interface StandOnlyGroup {
  id: string;
  title: string;
  badge: string;
  description: string;
  tiers: StandOnlyTier[];
}

export interface AddonItem {
  id: string;
  title: string;
  badge?: string;
  description: string;
  prices: {
    label: string;
    priceText: string;
    size?: string;
  }[];
}

export interface OrderStepItem {
  number: string;
  title: string;
  description: string;
}

export const BANNER_HERO = {
  badge: "FREE ONGKIR MALANG KOTA • PROSES CETAK KILAT 7 JAM – 1 HARI",
  title: "Layanan Banner Sidang & Wisuda",
  subtitle:
    "Bikin momen sidang skripsi, kompre, maupun wisudamu makin berkesan dengan desain banner yang unik, berkarakter, dan siap pajang. Cukup kirim foto dan konsep dari rumah, pesanan akan kami kerjakan hingga diantar gratis ke seluruh area Malang Kota.",
  startingPrice: "Mulai dari Rp25.000",
  chapters: [
    { id: "keunggulan", label: "Keunggulan" },
    { id: "katalog", label: "Katalog Flipbook" },
    { id: "pricelist", label: "Pricelist Lengkap" },
    { id: "cara-pesan", label: "Cara Pesan" },
    { id: "faq", label: "FAQ" },
  ] satisfies BannerChapterLink[],
};

export const BANNER_USP_ITEMS: BannerUspItem[] = [
  {
    id: "free-ongkir",
    icon: "truck",
    title: "Gratis Ongkir Se-Malang Kota",
    description:
      "Diantar langsung ke kampus/kos (Lowokwaru, Klojen, Blimbing, Sukun, Kedungkandang). Luar Malang Kota ongkir menyesuaikan.",
  },
  {
    id: "cetak-kilat",
    icon: "zap",
    title: "Cetak Kilat 7 Jam – 1 Hari",
    description:
      "Resolusi tajam dengan bebas pilih finishing (Mata ayam, Lebihan keliling, atau Kolong kayu).",
  },
  {
    id: "desain-fleksibel",
    icon: "palette",
    title: "Opsi Desain Fleksibel",
    description:
      "Pilih template siap pakai dari katalog agar hemat, atau custom request konsep bebas dari nol (kartun, parodi, poster film, dll).",
  },
  {
    id: "stok-darurat",
    icon: "shield",
    title: "Stok Stand Darurat (H-1 / Hari-H)",
    description:
      "Tersedia rangka Stand X-Banner ready stock di Malang untuk pesanan mendadak.",
  },
];

export type PricelistTabId =
  | "terima-beres"
  | "desain-saja"
  | "cetak-stand"
  | "addons";

export interface PricelistTabMeta {
  id: PricelistTabId;
  shortLabel: string;
  label: string;
  badge?: string;
  description: string;
}

export const PRICELIST_TABS: PricelistTabMeta[] = [
  {
    id: "terima-beres",
    shortLabel: "Paket Terima Beres",
    label: "Paket Terima Beres",
    badge: "BEST VALUE",
    description:
      "Desain + Cetak Bahan Flexi 290gr (60×160 cm) + 1 Unit Stand X-Banner Fiber + Free Antar Malang Kota.",
  },
  {
    id: "desain-saja",
    shortLabel: "Jasa Desain Saja",
    label: "Jasa Desain Saja (Softfile Siap Cetak)",
    description:
      "Cocok untuk kamu yang berada di luar kota atau ingin mencetak mandiri. Mendapatkan file resolusi tinggi siap cetak.",
  },
  {
    id: "cetak-stand",
    shortLabel: "Cetak & Stand Saja",
    label: "Cetak Banner & Stand Saja (File dari Klien)",
    description:
      "Sudah punya desain sendiri? Kami bantu cetak dengan Bahan Flexi 290gr + Free Ongkir Malang Kota.",
  },
  {
    id: "addons",
    shortLabel: "Add-ons & Promo",
    label: "Add-ons & Upgrade Opsional",
    description:
      "Sesuaikan ketebalan bahan, jenis rangka, jadwal pengerjaan kilat, atau sekalian bundling sesi foto sidang & grup.",
  },
];

export const TERIMA_BERES_ROWS: TierPriceRow[] = [
  {
    id: "tb-solo-duo",
    tier: "Solo / Duo",
    people: "1–2 Orang",
    templatePrice: 95000,
    customPrice: 110000,
    defaultSize: "60×160 cm (1 Banner + 1 Stand)",
  },
  {
    id: "tb-geng",
    tier: "Paket Geng",
    people: "3–7 Orang",
    templatePrice: 115000,
    customPrice: 135000,
    defaultSize: "60×160 cm (1 Banner + 1 Stand)",
    recommended: true,
  },
  {
    id: "tb-kelas",
    tier: "Paket Satu Kelas",
    people: "8–15 Orang",
    templatePrice: 135000,
    customPrice: 160000,
    defaultSize: "60×160 cm (1 Banner + 1 Stand)",
  },
];

export const TERIMA_BERES_NOTES: { title: string; detail: string }[] = [
  {
    title: "Ukuran Lebar 120 × 160 cm (+ 2 Unit Stand X-Banner)",
    detail: "Tambah +Rp55.000 dari harga paket.",
  },
  {
    title: "Ukuran Ekstra Lebar 180 × 160 cm (+ 3 Unit Stand X-Banner)",
    detail: "Tambah +Rp110.000 dari harga paket.",
  },
  {
    title: "Keterangan Stand",
    detail:
      "Harga paket menggunakan Stand Pre-Order (min. H-3). Untuk pesanan mendadak H-1 / Hari-H (Ready Stock Stand Malang) tambah +Rp5.000 / stand.",
  },
];

export const DESAIN_SAJA_ROWS: TierPriceRow[] = [
  {
    id: "ds-solo-duo",
    tier: "Solo / Duo",
    people: "1–2 Orang",
    templatePrice: 25000,
    customPrice: 40000,
    defaultSize: "60×160 cm (Softfile Siap Cetak)",
  },
  {
    id: "ds-geng",
    tier: "Paket Geng",
    people: "3–7 Orang",
    templatePrice: 45000,
    customPrice: 65000,
    defaultSize: "60×160 cm (Softfile Siap Cetak)",
    recommended: true,
  },
  {
    id: "ds-kelas",
    tier: "Paket Satu Kelas",
    people: "8–15 Orang",
    templatePrice: 65000,
    customPrice: 90000,
    defaultSize: "60×160 cm (Softfile Siap Cetak)",
  },
];

export const DESAIN_SAJA_NOTES: { title: string; detail: string }[] = [
  {
    title: "Upgrade Ukuran Layout Lebar",
    detail: "120 × 160 cm (+Rp10.000) | 180 × 160 cm (+Rp15.000).",
  },
];

export const PRINT_AND_STAND_ROWS: PrintStandRow[] = [
  {
    id: "ps-60",
    size: "60 × 160 cm",
    detail: "1 Banner + 1 Stand",
    poPrice: 75000,
    readyPrice: 80000,
  },
  {
    id: "ps-120",
    size: "120 × 160 cm",
    detail: "1 Banner + 2 Stand",
    poPrice: 120000,
    readyPrice: 130000,
  },
  {
    id: "ps-180",
    size: "180 × 160 cm",
    detail: "1 Banner + 3 Stand",
    poPrice: 165000,
    readyPrice: 180000,
  },
];

export const PRINT_ONLY_ROWS: PrintOnlyRow[] = [
  { id: "po-60", size: "60 × 160 cm", price: 40000 },
  { id: "po-120", size: "120 × 160 cm", price: 52000 },
  { id: "po-180", size: "180 × 160 cm", price: 70000 },
];

export const STAND_ONLY_GROUPS: StandOnlyGroup[] = [
  {
    id: "stand-po",
    title: "Stand Pre-Order (Min. H-3)",
    badge: "Hemat • PO H-3",
    description: "Rangka Stand X-Banner ukuran 60 × 160 cm untuk pemesanan terjadwal.",
    tiers: [
      {
        qtyLabel: "Beli 1 pcs",
        qtyDetail: "1 Unit Stand X-Banner",
        price: 40000,
        priceDisplay: "Rp40.000 / pcs",
      },
      {
        qtyLabel: "Beli 2 pcs",
        qtyDetail: "2 Unit Stand X-Banner",
        price: 78000,
        priceDisplay: "Rp78.000",
      },
      {
        qtyLabel: "Beli 3 pcs",
        qtyDetail: "3 Unit Stand X-Banner",
        price: 115000,
        priceDisplay: "Rp115.000",
      },
    ],
  },
  {
    id: "stand-ready",
    title: "Stand Ready Stock Malang (H-1 / Hari-H)",
    badge: "Siap Kirim Cepat",
    description: "Stok darurat rangka Stand X-Banner 60 × 160 cm ready di Malang.",
    tiers: [
      {
        qtyLabel: "Beli 1 pcs",
        qtyDetail: "1 Unit Stand X-Banner Ready",
        price: 45000,
        priceDisplay: "Rp45.000 / pcs",
      },
      {
        qtyLabel: "Beli 2 pcs",
        qtyDetail: "2 Unit Stand X-Banner Ready",
        price: 88000,
        priceDisplay: "Rp88.000",
      },
      {
        qtyLabel: "Beli 3 pcs",
        qtyDetail: "3 Unit Stand X-Banner Ready",
        price: 130000,
        priceDisplay: "Rp130.000",
      },
    ],
  },
];

export const ADDON_ITEMS: AddonItem[] = [
  {
    id: "flexi-380",
    title: "Upgrade Bahan Tebal Flexi 380gr",
    badge: "Recommended",
    description: "Warna tajam, tidak nerawang, minim pantulan flash saat difoto.",
    prices: [
      { label: "60×160 cm", priceText: "+Rp15.000", size: "60×160 cm" },
      { label: "120×160 cm", priceText: "+Rp25.000", size: "120×160 cm" },
      { label: "180×160 cm", priceText: "+Rp35.000", size: "180×160 cm" },
    ],
  },
  {
    id: "korea-440",
    title: "Upgrade Bahan Premium Korea 440gr",
    description: "Tekstur halus dan lebih tebal untuk tampilan premium.",
    prices: [{ label: "Per meter persegi", priceText: "+Rp30.000 / m²" }],
  },
  {
    id: "y-banner",
    title: "Upgrade Stand Y-Banner",
    description: "Rangka kaki lebih kokoh dan stabil untuk area outdoor/berangin.",
    prices: [{ label: "Per unit stand", priceText: "+Rp15.000 / stand" }],
  },
  {
    id: "extra-member",
    title: "Tambahan Anggota Grup (> 15 Orang)",
    description: "Tambahan biaya olah foto & tata letak di atas 15 orang.",
    prices: [{ label: "Per tambahan orang", priceText: "+Rp5.000 / orang" }],
  },
  {
    id: "express-design",
    title: "Layanan Desain Kilat (Express < 2 Hari)",
    description: "Prioritas antrean desain untuk jadwal sidang atau wisuda mendesak.",
    prices: [{ label: "Biaya prioritas", priceText: "+Rp15.000" }],
  },
];

export const BUNDLING_PHOTO_PROMO = {
  badge: "Promo Bundling • Hemat Rp40.000",
  title: "Promo Bundling Foto Sidang / Grup",
  normalPrice: "Rp199.000",
  promoPrice: "+Rp159.000",
  description:
    "Tambah +Rp159.000 untuk sesi foto bersama 1 jam di lokasi + semua file via Google Drive (Hemat Rp40.000 dari harga normal Rp199.000!).",
  highlights: [
    "Sesi foto bersama 1 jam langsung di lokasi sidang / kampus",
    "Semua file foto dikirim rapi lewat Google Drive",
    "Berlaku sebagai tambahan paket Banner Sidang & Wisuda",
  ],
};

export const ORDER_STEPS: OrderStepItem[] = [
  {
    number: "01",
    title: "Konsultasi & Pilih Paket",
    description:
      "Konsultasi & pilih paket via WhatsApp sesuai ukuran, jumlah orang, dan jadwal sidang atau wisudamu.",
  },
  {
    number: "02",
    title: "Pembayaran DP 50%",
    description:
      "Pembayaran DP 50% untuk memulai proses desain sekaligus mengamankan pemesanan rangka stand.",
  },
  {
    number: "03",
    title: "Kirim Foto & Data Nama",
    description:
      "Kirim foto, nama lengkap, gelar, dan ucapan. Kami kirim preview dan revisi terlebih dahulu sebelum naik cetak.",
  },
  {
    number: "04",
    title: "Pelunasan & Antar Gratis",
    description:
      "Pelunasan setelah hasil siap, lalu banner diantar gratis langsung ke lokasi kampus atau kos di Malang Kota.",
  },
];
