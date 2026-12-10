# TODO — Pengembangan Lanjutan Aljaffarsyah Labs

> Daftar tugas terstruktur hasil audit kode, aset, dan pengujian otomatis pada repository **Aljaffarsyah Labs** (Next.js 16.2.9 App Router).

---

## Status Audit & Pengujian Terakhir

| Pemeriksaan | Perintah | Hasil |
|---|---|---|
| Linting | `npm run lint` | **PASS** (0 error, 0 warning) |
| TypeScript | `npx tsc --noEmit` | **PASS** (0 error) |
| Automated Suite | `npx tsx tests/phase9.test.ts` | **PASS** (9/9 skenario lulus) |
| Production Build | `npm run build` | **PASS** (25/25 static/SSG routes) |

---

## P0 — Wajib Diselesaikan Sebelum / Saat Launch Produksi

- [ ] **Konfigurasi Domain & Email Pengirim Resend**
  - File terkait: `app/actions/contact.ts`, `.env.example`
  - Saat ini `from` masih memakai `onboarding@resend.dev` (hanya bisa mengirim ke email pemilik akun Resend selama mode sandbox). Verifikasi domain resmi di dashboard Resend lalu ubah alamat pengirim (mis. `Aljaffarsyah Labs <noreply@aljaffarsyah.com>`).
  - Pasang `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, dan `CONTACT_RECEIVER_EMAIL` di Environment Variables Vercel.
- [ ] **Lengkapi Tautan `demoUrl` & `githubUrl` Nyata**
  - File terkait: `lib/projects.ts`
  - Tambahkan URL Live Demo dan GitHub repository pada proyek dari daftar 16 proyek yang memang sudah publik/open-source agar tombol `Live Demo` dan `Source Code` tampil di `/projects/[slug]`.
- [ ] **Tambahkan Tautan Sosial Resmi Pemilik**
  - File terkait: `components/layout/footer.tsx`, `app/about/page.tsx`
  - Tambahkan tautan valid ke GitHub, LinkedIn, atau X/Twitter resmi pemilik (jangan gunakan link `#`).
- [ ] **Review Konten & Screenshot Proyek Khusus**
  - File terkait: `lib/projects.ts`, `public/images/projects/`
  - Pastikan penulisan nama `transscipt-yt` (sesuai repo) atau ingin dirapikan menjadi `transcript-yt`.
  - Pertimbangkan mengambil screenshot resolusi lebih tinggi untuk `4-habit-tracker.png` (saat ini ~11 KB) dan screenshot halaman utama dashboard untuk `16-AutoUpdateBeritaWebBPS.png` (saat ini menampilkan halaman `/login`).

---

## P1 — Peningkatan UX, Konsistensi & Kebersihan Kodebase

### 1. Konsistensi Bahasa, Tema & Pengalaman Pengguna (UX)
- [x] **Dukungan Dual Theme (Light & Dark) dengan Palet Multi-Warna + Gradasi**
  - File terkait: `app/globals.css`, `app/layout.tsx`, `components/shared/ThemeProvider.tsx`, `components/shared/ThemeToggle.tsx`
- [x] **Seragamkan Bahasa Form Kontak ke Bahasa Inggris**
  - File terkait: `components/contact/ContactForm.tsx`, `app/actions/contact.ts`, `lib/validations/contact.ts`
- [x] **Tambahkan Screenshot Lightbox (Klik untuk Zoom) pada Detail Proyek**
  - File terkait: `components/project/ScreenshotLightbox.tsx`, `app/projects/[slug]/page.tsx`
- [x] **Sinkronkan Filter Katalog dengan URL Query Params**
  - File terkait: `components/project/ProjectsCatalogClient.tsx`, `app/projects/page.tsx`
- [x] **Tambahkan Loading Skeleton & Error Boundary**
  - File terkait: `app/projects/loading.tsx`, `app/error.tsx`

### 2. Branding & SEO Visual
- [ ] **Ganti Favicon Default dengan Ikon Brand Aljaffarsyah Labs**
  - File terkait: `app/favicon.ico` (atau `app/icon.tsx`)
- [x] **Tambahkan OpenGraph Image untuk Halaman Utama & Katalog**
  - File terkait: `app/opengraph-image.tsx`

### 3. Kebersihan Repository (Cleanup File Sisa)
- [x] **Hapus File Stub 0-Byte Sisa Scaffold Awal**
  - Dihapus: `components/sections/home/*`, `components/shared/SectionTitle.tsx`, `constants/site.ts`, dan folder kosong `data/`.
- [x] **Hapus SVG Starter Default Next.js di `public/`**
  - Dihapus: `public/file.svg`, `public/globe.svg`, `public/next.svg`, `public/vercel.svg`, `public/window.svg`.
- [ ] **Rapikan Dokumen Perencanaan Lama**
  - Arsipkan atau hapus `PRD.md`, `PLAYBOOK.md`, dan `contoh PRD_AND_PLAYBOOK.md` jika sudah sepenuhnya digantikan oleh `PRD_AND_PLAYBOOK.md`.

---

## P2 — Penguatan Engineering, Testing & Skalabilitas Lanjutan

- [ ] **Upgrade Rate Limiter ke Distributed Store (Opsional untuk Serverless)**
  - File terkait: `lib/rate-limit.ts`
  - Rate limiter in-memory (`Map`) saat ini akan ter-reset tiap cold-start serverless function di Vercel. Jika volume spam meningkat, migrasikan ke Upstash Redis (`@upstash/ratelimit`) atau Vercel KV.
- [ ] **Tambahkan Browser E2E Test (Playwright)**
  - Uji langsung di browser nyata: mobile drawer menu (`Sheet`), filter 5 kategori & live search di `/projects`, navigasi Previous/Next antar 16 proyek, halaman 404, dan keyboard `Tab` navigation.
- [ ] **Optimasi Ukuran File Screenshot (WebP / AVIF)**
  - Pertimbangkan konversi atau kompresi gambar besar (`15-APIWatch.png` ~439 KB, `15-APIWatch2.png` ~456 KB) agar waktu muat awal lebih ringan pada koneksi mobile.
- [ ] **Aktifkan Analytics Ramah Privasi Pasca-Launch**
  - Pertimbangkan Vercel Web Analytics (zero-cookie, ringan) untuk memantau proyek mana yang paling sering dilihat pengunjung setelah website live.
