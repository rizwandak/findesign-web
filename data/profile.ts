export type Locale = "id" | "en";

export interface LocalizedText {
  id: string;
  en: string;
}

export const SOCIAL_LINKS = {
  whatsappNumber: "6285174394713",
  whatsapp: "https://wa.me/6285174394713",
  instagram: "https://instagram.com/findesign.studios",
  linkedin: "https://linkedin.com/in/rizwandakeysha",
  github: "https://github.com/rizwandakeysha",
  filkomMerch: "https://filkommerch.com",
  maps: "https://maps.app.goo.gl/k33mDJ77XqdqRii38",
} as const;

export const ASSETS = {
  logo: "/brand/logo.svg",
  founder1: "/founder/founder-bem.webp",
  founder2: "/founder/founder-ddm.webp",
  founderCutout: "/founder/founder-bem.webp",
  founderCutout2: "/founder/founder-ddm.webp",
  cvPath: "/cv/cv-rizwanda-keysha.pdf",
} as const;

export const STUDIO = {
  name: "FinDesign Studios",
  founderName: "Rizwanda Keysha",
  location: "Malang, Jawa Timur",
  address:
    "Jl. Gadang Gg. VIII, Kav. Sawah, Blok Melati C-18, Kel. Gadang, Kec. Sukun, Kota Malang",
  mapsEmbedQuery:
    "Jl. Gadang Gg. VIII, Kav. Sawah, Blok Melati C-18, Kel. Gadang, Kec. Sukun, Kota Malang",
  email: "findesign.studios@gmail.com",
  founderRole: {
    id: "Founder, Graphic Designer & Full-Stack Web Developer",
    en: "Founder, Graphic Designer & Full-Stack Web Developer",
  },
  founderAward: {
    id: "Awardee Beasiswa Pendidikan Indonesia (BPI) Kemendikbud RI 2023 · Skema Calon Guru SMK",
    en: "2023 BPI LPDP Kemendikbud RI Scholarship Awardee · Vocational Teacher Scheme",
  },
  founderBio: {
    id: "Mahasiswa PTI FILKOM UB, alumni RPL SMK Telkom Malang, & Awardee BPI 2023. Berpengalaman 4+ tahun di desain grafis, web development, dan fotografi; ex-Director of Development BEM/SGE FILKOM UB & Technical Director FILKOM Merchandise (Rp50 juta+, 1.200+ produk terjual).",
    en: "IT Education student at FILKOM UB, SMK Telkom Malang RPL alumnus, & 2023 BPI Scholarship Awardee. 4+ years in graphic design, web development, and photography; former Director of Development at BEM/SGE FILKOM UB & Technical Director of FILKOM Merchandise (Rp50M+, 1,200+ sold).",
  },
} as const;

export const PROOF_STATS = [
  {
    id: "transaksi",
    value: { id: "Rp50 juta+", en: "Rp50M+" },
    label: { id: "Transaksi dikelola", en: "Transactions handled" },
    source: { id: "filkommerch.com", en: "filkommerch.com" },
    href: SOCIAL_LINKS.filkomMerch,
  },
  {
    id: "produk",
    value: { id: "1.200+", en: "1,200+" },
    label: { id: "Produk terjual", en: "Products sold" },
    source: { id: "filkommerch.com", en: "filkommerch.com" },
    href: SOCIAL_LINKS.filkomMerch,
  },
  {
    id: "pengalaman",
    value: { id: "±4 tahun", en: "±4 years" },
    label: { id: "Pengalaman desain", en: "Design experience" },
    source: { id: "Malang, UB/FILKOM", en: "Malang, UB/FILKOM" },
    href: undefined,
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    id: "chat",
    title: { id: "Chat", en: "Chat" },
    desc: {
      id: "Ceritakan kebutuhanmu lewat WhatsApp, kapan pun kamu siap.",
      en: "Tell us what you need via WhatsApp whenever you are ready.",
    },
  },
  {
    step: "02",
    id: "brief",
    title: { id: "Brief & DP", en: "Brief & DP" },
    desc: {
      id: "Sepakati konsep, tenggat, harga, lalu DP untuk mulai pengerjaan.",
      en: "Align on concept, deadline, and pricing, then pay DP to kick off.",
    },
  },
  {
    step: "03",
    id: "revisi",
    title: { id: "Revisi", en: "Revision" },
    desc: {
      id: "Cek draf pertama dan sampaikan bagian yang ingin disesuaikan.",
      en: "Review the first draft and share anything you want refined.",
    },
  },
  {
    step: "04",
    id: "jadi",
    title: { id: "File jadi", en: "Final files" },
    desc: {
      id: "Pelunasan dan file siap cetak atau tayang langsung kami kirim.",
      en: "Complete payment and receive print-ready or live files right away.",
    },
  },
] as const;
