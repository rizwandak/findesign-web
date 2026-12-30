import fs from "node:fs";
import path from "node:path";
import {
  FOTO_GALLERY_ITEMS,
  type PhotoGalleryCategory,
  type PhotoGalleryItem,
} from "@/data/foto-wisuda";

const GALLERY_DIR = path.join(
  process.cwd(),
  "public",
  "layanan",
  "foto-wisuda",
  "contoh_foto"
);

const ALLOWED_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif"]);

const CATEGORY_LABELS: Record<PhotoGalleryCategory, string> = {
  "outdoor-bokeh": "Outdoor Bokeh",
  "strobist-rimlight": "Pro Strobist Rim Light",
  "group-family": "Group & Family Session",
};

const DEFAULT_CAPTIONS: Record<PhotoGalleryCategory, string> = {
  "outdoor-bokeh":
    "Potret wisuda natural light dengan lensa bokeh lembut di area kampus.",
  "strobist-rimlight":
    "Pencahayaan strobist eksternal untuk hasil tajam dan anti-backlight.",
  "group-family":
    "Momen kebersamaan bersama keluarga dan sahabat dengan arahan pose santai.",
};

function inferCategoryFromFilename(filename: string): PhotoGalleryCategory {
  const lower = filename.toLowerCase();
  if (
    lower.includes("strobist") ||
    lower.includes("rim") ||
    lower.includes("flash") ||
    lower.includes("godox") ||
    lower.includes("golden")
  ) {
    return "strobist-rimlight";
  }
  if (
    lower.includes("family") ||
    lower.includes("keluarga") ||
    lower.includes("group") ||
    lower.includes("grup") ||
    lower.includes("circle")
  ) {
    return "group-family";
  }
  return "outdoor-bokeh";
}

/**
 * Membaca seluruh file foto di public/layanan/foto-wisuda/contoh_foto/ secara otomatis.
 * Cukup tambahkan/hapus file gambar di folder tersebut — slideshow Hero dan
 * carousel galeri akan otomatis menyesuaikan jumlah foto yang tersedia.
 */
export function getDynamicFotoWisudaGallery(): PhotoGalleryItem[] {
  try {
    if (!fs.existsSync(GALLERY_DIR)) {
      return FOTO_GALLERY_ITEMS;
    }

    const metaBySrc = new Map(
      FOTO_GALLERY_ITEMS.map((item) => [item.src.toLowerCase(), item])
    );

    const files = fs
      .readdirSync(GALLERY_DIR, { withFileTypes: true })
      .filter(
        (entry) =>
          entry.isFile() &&
          ALLOWED_EXTENSIONS.has(path.extname(entry.name).toLowerCase())
      )
      .map((entry) => entry.name)
      .sort((a, b) =>
        a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
      );

    if (files.length === 0) {
      return FOTO_GALLERY_ITEMS;
    }

    return files.map((filename, idx) => {
      const src = `/layanan/foto-wisuda/contoh_foto/${filename}`;
      const existing = metaBySrc.get(src.toLowerCase());
      if (existing) {
        return existing;
      }

      const category = inferCategoryFromFilename(filename);
      const cleanName = path
        .basename(filename, path.extname(filename))
        .replace(/[-_]+/g, " ")
        .trim();

      return {
        id: `gal-auto-${idx + 1}`,
        src,
        alt: `Hasil & moodboard foto wisuda — ${cleanName || CATEGORY_LABELS[category]}`,
        category,
        categoryLabel: CATEGORY_LABELS[category],
        caption: DEFAULT_CAPTIONS[category],
      };
    });
  } catch {
    return FOTO_GALLERY_ITEMS;
  }
}
