# DESIGN.md: findesign.studios

## Arah
Studio ungu berbutir dengan rasa kanvas Figma: fun, nyaman di mata, fokus ke isi. Gerak ramai di hero, tenang di bagian bacaan.

## Warna
| Token | Hex | Pakai |
|---|---|---|
| `ink` | `#160A2B` | Latar gelap, teks |
| `plum` | `#2E1065` | Tengah gradasi |
| `violet` | `#6D28D9` | Tombol, link |
| `lilac` | `#C4B5FD` | Aksen |
| `mist` | `#F5F3FF` | Latar lembut |
| `white` | `#FFFFFF` | Latar utama |
| `slate` | `#574B70` | Teks sekunder |
| `select` | `#38BDF8` | Kotak seleksi ala Figma |

```css
background:
  radial-gradient(90% 70% at 85% 105%, #C4B5FD 0%, transparent 45%),
  linear-gradient(165deg, #160A2B, #2E1065 45%, #6D28D9);
```
Kontras teks minimal 4.5:1.

## Tekstur
- Grain `feTurbulence` statis di gradasi, opacity 0.32, di belakang teks.
- Pattern titik transparan di section terang (jarak 22 px).
- Cincin transparan di hero.

## Tipografi
- Judul: **Space Grotesk** 700.
- Lainnya: **Outfit** 400/500/600.
- JetBrains Mono hanya di terminal.
- Hero `clamp(2.5rem, 6vw, 4rem)`; baris maksimal 70 karakter.

## Layout
- Container 1080 px, padding samping minimal 24 px.
- Radius: pill untuk tombol dan input, 12–22 px untuk kartu.
- Target sentuh minimal 44 px.

## Komponen
- **Search dan chip:** input pill putih 60 px; chip liquid glass, aktif menjadi putih.
- **Kartu karya:** liquid glass, terangkat saat hover, label "Lihat detail" (di layar sentuh selalu tampil).
- **Founder:** foto lentikular (kursor, sentuh, slider) dengan sedikit miring 3D.
- **Pengalaman:** garis dengan titik, kartu frame, outline biru saat hover, foto bertumpuk miring, buka-tutup detail.
- **Bola navigasi:** 68 px berikon bintang empat sudut; satelit 56 px berikon dan label kecil, radius 160 px.
- **Cara pesan:** 4 kartu berbingkai seperti flow prototype.
- **Footer:** multi-kolom di latar ink.

## Nuansa Figma
Kursor multiplayer berlabel "Rizwanda" dan "Kamu", kurva pen tool, bentuk melayang, kotak seleksi pada judul utama. X-Ray mode di `/founder`.

## Gerak dan suara
- Muncul konten 220 ms; satelit muncul berurutan 30 ms.
- Tombol mengecil ke 0.97 saat ditekan, riak kecil pada tombol utama.
- Kursor kustom hanya `pointer: fine`; kembali bawaan di input dan paragraf.
- Suara mati secara default, tombol speaker di hero; hanya untuk klik utama, pilih jasa, ganti bahasa, form terkirim. Web Audio API, di bawah 120 ms.
- `prefers-reduced-motion`: dekorasi diam, tanpa riak, kursor kustom, dan marquee otomatis.

## Gaya bahasa
Santai dan jelas ("aku/kami", "kamu"). Tombol menyebut aksinya.

## Aturan untuk agent
- Ungu gradasi, grain, liquid glass di hero, kursor dan bentuk bergerak adalah identitas yang disengaja. Tanyakan sebelum filter anti-slop menghapusnya.
- Jangan mengarang testimoni, angka, klien, atau foto.
- Hindari: glassmorphism di luar hero, label kapital kecil, titik status hiasan, emoji dekorasi.
