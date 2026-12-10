# TODO — Pengembangan Lanjutan Aljaffarsyah Labs

> Daftar tugas terstruktur hasil audit kode, aset, dan pengujian otomatis pada repository **Aljaffarsyah Labs** (Next.js 16.2.9 App Router).

---

## Status Audit & Pengujian Terakhir

| Pemeriksaan | Perintah | Hasil |
|---|---|---|
| Linting | `npm run lint` | **PASS** (0 error, 0 warning) |
| TypeScript | `npx tsc --noEmit` | **PASS** (0 error) |
| Automated Suite | `npx tsx tests/phase9.test.ts` | **PASS** (9/9 skenario lulus) |
| Production Build | `npm run build` | **PASS** (28/28 static/SSG routes) |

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
- [x] **Dukung Multi-Screenshot Gallery pada Halaman Detail Proyek**
  - File terkait: `app/projects/[slug]/page.tsx`, `lib/projects.ts`, `types/project.ts`
- [x] **Tambahkan Sorting & Quick Tech Tag Filter di Katalog (`/projects`)**
  - File terkait: `components/project/ProjectsCatalogClient.tsx`
- [x] **Hormati `prefers-reduced-motion` & Polish Scrollbar Tema**
  - File terkait: `app/globals.css`

### 2. Branding & SEO Visual
- [x] **Ganti Favicon Default + Tambah Apple Icon & Web Manifest**
  - File terkait: `app/icon.tsx`, `app/apple-icon.tsx`, `app/manifest.ts` (menghapus starter `app/favicon.ico`)
- [x] **Tambahkan OpenGraph Image untuk Halaman Utama & Katalog**
  - File terkait: `app/opengraph-image.tsx`
- [x] **Tambahkan JSON-LD Structured Data & Canonical URLs**
  - File terkait: `app/layout.tsx`, `app/projects/[slug]/page.tsx`, `app/page.tsx`, `app/projects/page.tsx`, `app/about/page.tsx`, `app/contact/page.tsx`

### 3. Kebersihan Repository (Cleanup File Sisa)
- [x] **Hapus File Stub 0-Byte Sisa Scaffold Awal**
  - Dihapus: `components/sections/home/*`, `components/shared/SectionTitle.tsx`, `constants/site.ts`, dan folder kosong `data/`.
- [x] **Hapus SVG Starter Default Next.js di `public/`**
  - Dihapus: `public/file.svg`, `public/globe.svg`, `public/next.svg`, `public/vercel.svg`, `public/window.svg`.
- [x] **Rapikan Dokumen Perencanaan Lama & Perbarui `README.md`**
  - Dihapus: `PRD.md`, `PLAYBOOK.md`, dan `contoh PRD_AND_PLAYBOOK.md`; `README.md` diperbarui.

---

## P2 — Penguatan Engineering, Testing & Skalabilitas Lanjutan

- [x] **Command Palette / Quick Jump (`Cmd+K` / `Ctrl+K`)**
  - File terkait: `components/shared/CommandPalette.tsx`, `components/layout/navbar.tsx`, `app/layout.tsx`
- [x] **Tombol Copy Link / Share pada Detail Studi Kasus**
  - File terkait: `components/project/ShareProjectButton.tsx`, `app/projects/[slug]/page.tsx`
- [x] **CI/CD Pipeline via GitHub Actions**
  - File terkait: `.github/workflows/ci.yml`
- [ ] **Upgrade Rate Limiter ke Distributed Store (Opsional untuk Serverless)**
  - File terkait: `lib/rate-limit.ts`
  - Rate limiter in-memory (`Map`) saat ini akan ter-reset tiap cold-start serverless function di Vercel. Jika volume spam meningkat, migrasikan ke Upstash Redis (`@upstash/ratelimit`) atau Vercel KV.
- [ ] **Tambahkan Browser E2E Test (Playwright)**
  - Uji langsung di browser nyata: toggle tema Light/Dark, mobile drawer menu (`Sheet`), filter 5 kategori & live search di `/projects`, lightbox screenshot, navigasi Previous/Next antar 16 proyek, halaman 404, dan keyboard `Tab` navigation.
- [ ] **Optimasi Ukuran File Screenshot (WebP / AVIF)**
  - Pertimbangkan konversi atau kompresi gambar besar (`15-APIWatch.png` ~439 KB, `15-APIWatch2.png` ~456 KB) agar waktu muat awal lebih ringan pada koneksi mobile.
- [ ] **Dukungan Dual-Language (EN / ID) Opsional**
  - Pertimbangkan switcher bahasa Inggris / Indonesia di masa depan mengingat adanya proyek lokal Indonesia (`PovertyWatch`, `BPS Sitaro Content Sync`, `BookEase`).
- [ ] **Aktifkan Analytics Ramah Privasi Pasca-Launch**
  - Pertimbangkan Vercel Web Analytics (zero-cookie, ringan) untuk memantau proyek mana yang paling sering dilihat pengunjung setelah website live.
- [ ] **Tambahkan HTTP Security Headers di `next.config.ts`**
  - File terkait: `next.config.ts`
  - Tambahkan header keamanan standar (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`).
- [ ] **Tambahkan Related Projects (Proyek Sejenis) di Detail Proyek**
  - File terkait: `app/projects/[slug]/page.tsx`
  - Tampilkan 2–3 proyek lain dari kategori yang sama di bawah studi kasus selain navigasi Previous / Next.
- [ ] **Akses Command Palette di Mobile & Tablet**
  - File terkait: `components/shared/CommandPalette.tsx`, `components/layout/navbar.tsx`
  - Saat ini tombol `Ctrl+K` hanya tampil di layar `lg:` (`hidden lg:inline-flex`). Tambahkan ikon search ringkas di navbar mobile/tablet atau di dalam mobile drawer agar Quick Jump bisa dipakai di semua perangkat.
- [ ] **Tambahkan Dynamic Per-Project OpenGraph Image (`app/projects/[slug]/opengraph-image.tsx`)**
  - Generate kartu OG 1200×630 konsisten per proyek (nomor, kategori, judul, tagline, dan branding Aljaffarsyah Labs) agar preview link lebih seragam saat dibagikan.
- [ ] **Tambahkan Tombol Floating Back-to-Top (`ScrollToTop`)**
  - Membantu navigasi cepat ke atas pada daftar 16 proyek di `/projects` dan studi kasus panjang di mobile.
- [ ] **Tambahkan Endpoint Health Check (`app/api/health/route.ts`) & Catatan Privasi (`/contact`)**
  - Endpoint `GET /api/health` ringan untuk pemantauan uptime (cocok dipantau dengan UptimeWatch / APIWatch), serta ringkasan kebijakan privasi singkat di halaman `/contact` mengenai penanganan pesan inquiry.
