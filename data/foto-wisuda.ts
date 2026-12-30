/**
 * Sumber data tunggal untuk halaman detail layanan "Foto Wisuda & Sidang"
 * (/layanan/foto-wisuda) — 100% Bahasa Indonesia.
 */

import type { OrderStepItem } from "./banner-wisuda";

export type PhotoUspIconKey = "drive" | "strobist" | "map" | "pose";

export interface PhotoUspItem {
  id: string;
  icon: PhotoUspIconKey;
  title: string;
  description: string;
}

export type PhotoGalleryCategory =
  | "outdoor-bokeh"
  | "strobist-rimlight"
  | "group-family";

export interface PhotoGalleryItem {
  id: string;
  src: string;
  alt: string;
  category: PhotoGalleryCategory;
  categoryLabel: string;
  caption: string;
}

export interface PhotoPackageItem {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  priceDisplay: string;
  priceSubnote?: string;
  duration: string;
  gear: string;
  deliverables: string[];
  bestFor: string;
  ctaLabel: string;
  badge?: string;
  highlight?: boolean;
  onTheSpot?: boolean;
  customWaMessage?: string;
}

export interface PhotoAddonItem {
  id: string;
  title: string;
  priceText: string;
  description: string;
}

export const FOTO_HERO = {
  badge: "FREE TRANSPORT MALANG KOTA • ALL FILES GOOGLE DRIVE",
  title: "Layanan Foto Wisuda & Sidang",
  subtitle:
    "Abadikan momen kelulusan, sidang skripsi, hingga perayaan bersama keluarga dan sahabat dengan kualitas foto tajam sekelas studio langsung di lingkungan kampusmu. Didukung kamera mirrorless dan pencahayaan strobist eksternal agar hasil tetap cerah dan berdimensi di segala cuaca.",
  startingPrice: "Mulai dari Rp85.000",
  stageTag: "Mirrorless + Lighting Strobist Godox",
  stagePhotos: [
    {
      src: "/layanan/foto-wisuda/contoh_foto/02-strobist-rimlight.png",
      alt: "Moodboard pemotretan Pro Strobist Rim Light saat wisuda",
      label: "Pro Strobist",
    },
    {
      src: "/layanan/foto-wisuda/contoh_foto/04-family-session.png",
      alt: "Moodboard sesi foto wisuda bersama keluarga",
      label: "Family & Group",
    },
    {
      src: "/layanan/foto-wisuda/contoh_foto/01-outdoor-bokeh.png",
      alt: "Moodboard foto wisuda outdoor bokeh di area kampus",
      label: "Outdoor Bokeh",
    },
  ],
  chapters: [
    { id: "keunggulan", label: "Keunggulan" },
    { id: "galeri", label: "Galeri & Moodboard" },
    { id: "paket", label: "Pilihan Paket" },
    { id: "addons-promo", label: "Add-ons & Promo" },
    { id: "alur-booking", label: "Alur Booking" },
    { id: "faq", label: "FAQ" },
  ],
};

export const FOTO_USP_ITEMS: PhotoUspItem[] = [
  {
    id: "all-files",
    icon: "drive",
    title: "All Files via Google Drive",
    description:
      "Seluruh hasil jepretan beresolusi tinggi diberikan penuh melalui tautan Google Drive pribadi tanpa dibatasi kuota.",
  },
  {
    id: "strobist",
    icon: "strobist",
    title: "Lighting Strobist Eksternal",
    description:
      "Menggunakan lampu Godox eksternal untuk efek rim light dramatis, warna kulit tetap bersih, anti-gelap dan bebas backlight di siang terik.",
  },
  {
    id: "free-transport",
    icon: "map",
    title: "Free Transport Malang Kota",
    description:
      "Bebas ongkos transportasi untuk seluruh kampus Malang Kota (UB, UM, UIN, Polinema, UNISMA, dan UMM Kampus 2).",
  },
  {
    id: "directing-pose",
    icon: "pose",
    title: "Directing Pose Anti-Kaku",
    description:
      "Tidak perlu bingung bergaya—kami siap mengarahkan variasi pose formal, candid, hingga formasi grup yang dinamis.",
  },
];

export const GALLERY_CATEGORIES: {
  id: "all" | PhotoGalleryCategory;
  label: string;
}[] = [
  { id: "all", label: "Semua" },
  { id: "outdoor-bokeh", label: "Outdoor Bokeh" },
  { id: "strobist-rimlight", label: "Pro Strobist Rim Light" },
  { id: "group-family", label: "Group & Family Session" },
];

/**
 * Daftar foto moodboard & hasil pemotretan (rasio 4:5).
 * Untuk mengganti atau menambah foto, cukup taruh file di
 * public/layanan/foto-wisuda/contoh_foto/ lalu perbarui path src di bawah.
 */
export const FOTO_GALLERY_ITEMS: PhotoGalleryItem[] = [
  {
    id: "gal-01",
    src: "/layanan/foto-wisuda/contoh_foto/01-outdoor-bokeh.png",
    alt: "Moodboard potret wisuda solo dengan latar kampus bokeh lembut",
    category: "outdoor-bokeh",
    categoryLabel: "Outdoor Bokeh",
    caption: "Potret solo natural light dengan bukaan lensa lebar & bokeh kampus.",
  },
  {
    id: "gal-02",
    src: "/layanan/foto-wisuda/contoh_foto/02-strobist-rimlight.png",
    alt: "Moodboard foto wisuda Pro Strobist melawan cahaya langit sore",
    category: "strobist-rimlight",
    categoryLabel: "Pro Strobist Rim Light",
    caption: "Lighting strobist eksternal menjaga wajah tetap cerah meski backlight.",
  },
  {
    id: "gal-03",
    src: "/layanan/foto-wisuda/contoh_foto/04-family-session.png",
    alt: "Moodboard sesi foto wisuda hangat bersama orang tua dan keluarga",
    category: "group-family",
    categoryLabel: "Group & Family Session",
    caption: "Momen hangat candid bersama orang tua & keluarga dengan arahan pose santai.",
  },
  {
    id: "gal-04",
    src: "/layanan/foto-wisuda/contoh_foto/03-strobist-golden.png",
    alt: "Moodboard foto wisuda golden hour dengan dimensi cahaya tajam",
    category: "strobist-rimlight",
    categoryLabel: "Pro Strobist Rim Light",
    caption: "Karakter cahaya tajam ala studio outdoor saat golden hour di kampus.",
  },
  {
    id: "gal-05",
    src: "/layanan/foto-wisuda/contoh_foto/05-outdoor-campus.png",
    alt: "Moodboard foto wisuda duduk santai di tangga gedung kampus",
    category: "outdoor-bokeh",
    categoryLabel: "Outdoor Bokeh",
    caption: "Arahan pose duduk formal-kasual di spot arsitektur gedung kampus.",
  },
];

export const PHOTO_PACKAGES: PhotoPackageItem[] = [
  {
    id: "solo-couple",
    number: "01",
    name: "Paket Solo / Couple",
    subtitle: "Natural Light",
    priceDisplay: "Rp199.000",
    duration: "60 Menit (1 Jam)",
    gear: "Kamera Mirrorless + Lensa Bokeh Bukaan Lebar",
    deliverables: [
      "All Files via Google Drive",
      "20 Foto Color Grading Lightroom",
      "Cocok untuk sesi pagi/sore di area kampus",
    ],
    bestFor: "Sesi santai dengan cahaya alami dan efek bokeh lembut.",
    ctaLabel: "Booking Paket Ini",
  },
  {
    id: "pro-strobist",
    number: "02",
    name: "Paket Pro Strobist",
    subtitle: "Full Lighting",
    badge: "BEST VALUE",
    highlight: true,
    priceDisplay: "Rp229.000",
    duration: "60 Menit (1 Jam)",
    gear: "Kamera Mirrorless + 1 Set Lighting Strobist Godox (Anti-Gelap / Backlight)",
    deliverables: [
      "All Files via Google Drive",
      "30 Foto Color Grading Lightroom",
      "Prioritas Pengiriman H+1",
    ],
    bestFor: "Recommended untuk hasil tajam sekelas studio di luar ruangan.",
    ctaLabel: "Booking Best Value",
  },
  {
    id: "circle-keluarga",
    number: "03",
    name: "Paket Circle / Keluarga",
    subtitle: "Strobist + Grup (Maks. 6 Orang)",
    priceDisplay: "Rp349.000",
    duration: "90 Menit (1,5 Jam) • Maks. 6 Orang",
    gear: "Kamera Mirrorless + 1 Set Lighting Strobist Godox",
    deliverables: [
      "All Files via Google Drive",
      "50 Foto Color Grading Lightroom",
      "Prioritas Pengiriman H+1",
    ],
    bestFor: "Solusi hemat patungan geng sahabat atau sesi lengkap keluarga besar.",
    ctaLabel: "Booking Paket Grup",
  },
  {
    id: "kilat-ots",
    number: "04",
    name: "Paket Kilat On-The-Spot",
    subtitle: "Khusus Hari-H Wisuda",
    badge: "Hari-H Wisuda",
    onTheSpot: true,
    priceDisplay: "Rp85.000",
    priceSubnote: "Keluarga Rp85.000 | Grup (4–5 Orang) Rp100.000",
    duration: "15–20 Menit (Langsung di lokasi wisuda)",
    gear: "Kamera Mirrorless + Transfer Cepat Card Reader OTG",
    deliverables: [
      "All Files langsung transfer ke HP di tempat via OTG",
      "Tanpa perlu pre-order jauh hari",
      "Tersedia sesuai lokasi tim kami di kampus saat Hari-H",
    ],
    bestFor: "Foto cepat langsung di area kampus saat hari wisuda.",
    ctaLabel: "Tanya Lokasi Tim",
    customWaMessage:
      "Halo findesign.studios! Aku mau tanya lokasi tim untuk Paket Kilat On-The-Spot Foto Wisuda hari ini (Keluarga Rp85.000 / Grup 4–5 Orang Rp100.000).\n\n• Kampus: \n• Lokasi sekarang: \n• Pilihan sesi (Keluarga / Grup): ",
  },
];

export const FOTO_ADDONS_AND_TERMS: PhotoAddonItem[] = [
  {
    id: "photobook-a5",
    title: "Cetak Photobook A5 Eksklusif",
    priceText: "+Rp95.000",
    description: "Cetak album fisik ukuran A5 rapi siap simpan untuk kenang-kenangan.",
  },
  {
    id: "overtime",
    title: "Perpanjangan Waktu (Overtime)",
    priceText: "+Rp50.000 / 30 Menit",
    description: "Tambahan durasi sesi foto apabila ingin eksplor lebih banyak spot.",
  },
  {
    id: "outside-malang",
    title: "Transport Luar Malang Kota",
    priceText: "Menyesuaikan jarak",
    description: "Untuk area UMM Kampus 3, Kota Batu, atau Kepanjen.",
  },
  {
    id: "booking-dp",
    title: "Ketentuan Booking Slot",
    priceText: "DP min. Rp50.000",
    description: "Jadwal resmi dikunci setelah konfirmasi transfer DP minimal Rp50.000.",
  },
];

export const FOTO_BANNER_PROMO = {
  badge: "Promo Bundling • Hemat hingga Rp40.000",
  title: "Promo Bundling Hemat: Foto + X-Banner Sidang/Wisuda",
  description:
    "Pesan paket foto pre-order apa saja dan dapatkan diskon Rp20.000 untuk cetak X-Banner di FinDesign Studios—atau ambil paket bundling Banner Terima Beres + Sesi Foto 1 Jam hanya +Rp159.000 (hemat Rp40.000 dari harga normal Rp199.000)!",
  highlights: [
    "Diskon langsung Rp20.000 untuk X-Banner Sidang/Wisuda (Paket Terima Beres / Cetak + Stand)",
    "Atau bundling Banner Terima Beres + Sesi Foto 1 Jam cukup tambah +Rp159.000",
    "Praktis satu vendor: banner diantar gratis ke kampus, sesi foto langsung jalan",
  ],
};

export const FOTO_BOOKING_STEPS: OrderStepItem[] = [
  {
    number: "01",
    title: "Pilih Paket & Cek Jadwal",
    description:
      "Hubungi admin via WhatsApp dengan menginfokan paket pilihan, tanggal, kampus, dan jam sesi yang diinginkan.",
  },
  {
    number: "02",
    title: "Transfer DP Minimal Rp50.000",
    description:
      "Jadwal resmi langsung dikunci setelah konfirmasi pembayaran DP minimal Rp50.000.",
  },
  {
    number: "03",
    title: "Sesi Foto di Kampus",
    description:
      "Tim kami tiba di titik temu kampus 15 menit lebih awal lengkap dengan gear mirrorless & lighting.",
  },
  {
    number: "04",
    title: "Pelunasan & Link Google Drive",
    description:
      "Pelunasan dilakukan setelah sesi selesai; tautan Google Drive berisi seluruh foto dikirimkan H+1 hingga H+2.",
  },
];
