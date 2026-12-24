# PRD: findesign.studios

## 1. Ringkasan
Situs studio kreatif milik Rizwanda Keysha di Malang. Pengunjung memilih jasa, melihat contoh dan harga, lalu memesan lewat WhatsApp. Situs juga memperkenalkan founder.

- **Pengguna utama:** mahasiswa UB/FILKOM (sidang, wisuda), panitia event, pemilik kos, UMKM.
- **Pengguna kedua:** rekruter atau klien yang ingin menilai founder.

## 2. Tujuan dan ukuran
- Jasa ditemukan dalam kurang dari 10 detik.
- Klik ke WhatsApp adalah aksi utama.
- Setiap jasa punya link sendiri untuk dibagikan.
- Diukur: klik WA per jasa, pencarian tanpa hasil, pesanan yang jadi.

## 3. Halaman
| Rute | Isi |
|---|---|
| `/` | Beranda |
| `/layanan/[slug]` | Contoh karya, pricelist, yang didapat, revisi, lama pengerjaan, FAQ, tombol pesan |
| `/karya/[slug]` | Studi kasus: masalah, peran, proses, hasil, pemakaian oleh klien |
| `/founder` | Profil lengkap, Developer Terminal, X-Ray mode |

## 4. Beranda (urutan)
1. **Hero:** logo, tombol Hubungi, "Selamat datang di findesign.studios. Mau bikin apa bareng kami?", search, chip jasa. Memilih jasa memunculkan contoh karya, harga, tombol pesan.
2. **Angka bukti:** Rp50 juta+ transaksi dan 1.200+ produk terjual (filkommerch.com), ±4 tahun desain.
3. **Founder:** foto lentikular, "Yuk, kenalan dengan founder", nama, jabatan, deskripsi, Lihat CV.
4. **Pengalaman:** timeline titik ke bawah (BEM, DDM, Harian Jogja, dll.).
5. **Skill:** logo berjalan (React, Vite, Tailwind CSS, JavaScript, Node.js, Antigravity, dll.).
6. **Cara pesan:** Chat, Brief dan DP, Revisi, File jadi.
7. **CTA:** "Sudah yakin? Mari membuat sesuatu bersama kami" dan form.
8. **Footer:** brand, tombol WA, kolom Layanan, Jelajahi, Kontak, "Made with love by findesign.studios".

## 5. Fitur
**Search dan chip**
- Data dari `data/services.ts`, pencarian di sisi klien, mengenali sinonim.
- Chip: Banner Sidang, Foto Wisuda, Website, Feed IG.
- Bisa dipakai dengan keyboard. Tanpa hasil: ajakan bertanya lewat WA.

**Bola navigasi**
- Berikon, bisa digeser, menempel ke tepi kiri atau kanan.
- Klik memunculkan bola kecil melingkar: Layanan, Founder, Riwayat, Pesan, WA.
- Arah menu mengikuti posisi agar tidak keluar layar. Tutup dengan Esc atau klik di luar.
- Petunjuk "geser aku" pada kunjungan pertama.

**Pengalaman**
- Awalnya: waktu, judul, satu kalimat, tombol "Buka detail".
- Dibuka: poin kontribusi, dokumentasi, sertifikat (bisa diperbesar). NIM dan nomor pribadi disensor.

**Form:** nama, jasa, tenggat, cerita singkat, lalu buka `wa.me/6285156563724`.

**Interaksi:** kursor kustom di desktop, animasi klik, suara opsional (mati secara default).

## 6. Harga awal (konfirmasi sebelum launch)
| Jasa | Harga |
|---|---|
| Desain X-Banner sidang | Rp45.000 – Rp65.000 |
| Banner + foto sidang trial (5 klien pertama) | Rp125.000 – Rp150.000 |
| Foto wisuda / grup sidang (60 menit, 25 foto, desain IG Story) | Rp199.000 |
| Landing page | Rp450.000 – Rp850.000 |
| All-in-one UMKM | Rp1.100.000 |
| Desain feed Instagram | belum ditentukan |

## 7. Teknis
- Lanjutkan kode yang ada: Next.js, React, TypeScript, Tailwind v4, lucide-react.
- Konten di `data/`, dwibahasa ID/EN.
- Lenis/GSAP dipertahankan hanya jika lancar di HP kelas menengah.
- Metadata dan gambar OpenGraph per halaman jasa dan karya.
- Paket Vercel Hobby untuk non-komersial; pakai paket atau hosting yang mengizinkan bisnis.

## 8. Kriteria selesai
- Tidak ada placeholder.
- Tidak ada overflow di 375, 768, 1440 px.
- Bisa dipakai dengan keyboard; `prefers-reduced-motion` dihormati.
- Lighthouse mobile: Performance ≥ 85, Accessibility ≥ 95.
- `tsc` dan `build` lulus.

## 9. Tahapan
1. **MVP:** tema, beranda, search, bola navigasi, halaman X-Banner dan Foto Wisuda, form WA.
2. **Lengkap:** jasa lain, studi kasus, `/founder`, testimoni asli, analytics.
3. **Nanti:** Sanity CMS setelah upload konten jadi rutin.

**Di luar cakupan:** login, pembayaran, booking online, blog.

## 10. Aset yang disiapkan
Logo SVG; dua foto founder dengan pose dan crop sama; CV PDF; karya asli; per pengalaman: tahun, kalimat ringkas, 2–3 poin, dokumentasi, sertifikat.
