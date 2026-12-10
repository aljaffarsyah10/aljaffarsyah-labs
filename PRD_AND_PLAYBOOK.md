# Aljaffarsyah Labs — PRD & Sequential Development Playbook

> Dokumen utama untuk mengembangkan website portofolio publik **Aljaffarsyah Labs** menggunakan workflow solo developer + AI coding assistant.
>
> **Fokus rilis saat ini:** Website **100% publik** (tanpa login, autentikasi, atau admin dashboard) agar seluruh **16 project portofolio nyata** beserta screenshot-nya dari folder `image Porto aljaffarsyah/` dapat tampil lengkap, akurat, rapi, dan mudah dijelajahi oleh pengunjung.
>
> **Cara penggunaan:** kerjakan phase secara berurutan. Jalankan hanya satu phase pada satu waktu di VS Code. Jangan lanjut sebelum kriteria selesai pada phase tersebut terpenuhi.

---

# PART A — PRODUCT REQUIREMENTS DOCUMENT (PRD)

## 1. Informasi Produk

| Item | Detail |
|---|---|
| Nama produk | Aljaffarsyah Labs |
| Tipe aplikasi | Website portofolio publik & showcase produk SaaS / Software |
| Sifat akses | **100% Publik** (tanpa login, tanpa akun pengguna, tanpa admin panel) |
| Platform target | Web responsif (Desktop, Tablet, Mobile) |
| Framework | Next.js 16.2.9 (App Router) |
| Frontend | React 19 + TypeScript (Strict) |
| Styling & UI | Tailwind CSS v4 + shadcn/ui + Lucide Icons |
| Tipografi | Inter (Sans) & JetBrains Mono (Monospace) |
| Validasi | Zod + React Hook Form |
| Sumber konten | Source-controlled (`lib/projects.ts`) + aset gambar lokal (`public/images/projects/`) |
| Contact delivery | Server Action + Resend (opsional) dengan fallback email eksplisit |
| Deployment target | Vercel |
| Target developer | Solo developer dengan AI coding assistant |

## 2. Product Overview

**Aljaffarsyah Labs** adalah website portofolio terpusat untuk menampilkan karya perangkat lunak, SaaS, desktop utility, dan sistem otomasi yang telah dibangun di workspace. Website ini dirancang agar calon klien, recruiter, partner, dan sesama developer dapat langsung melihat seluruh proyek tanpa hambatan registrasi atau login.

Seluruh konten proyek dan gambar pratinjau diambil dari sumber data terverifikasi berdasarkan inventaris nyata di `image Porto aljaffarsyah/PORTFOLIO_PROJECTS.md` beserta 17 aset screenshot `.png` yang menyertainya. Website mengutamakan keterbacaan tipografi, konsistensi visual antar kartu proyek, navigasi filter/pencarian yang cepat, serta halaman studi kasus yang terstruktur.

## 3. Product Goals

1. Menampilkan seluruh **16 project portofolio nyata** beserta screenshot aslinya secara lengkap, rapi, dan konsisten.
2. Memberikan pengalaman eksplorasi publik yang instan tanpa login, paywall, atau dashboard kompleks.
3. Menyediakan pencarian real-time dan filter kategori yang relevan agar pengunjung mudah menemukan proyek sesuai topik (SaaS, Desktop/Rust, Web Utility, Monitoring, GovTech/Automation).
4. Menyajikan halaman studi kasus (`/projects/[slug]`) yang jelas: tagline, ringkasan, fitur utama, masalah, solusi, tech stack, dan pratinjau screenshot.
5. Membuka jalur komunikasi publik yang jelas melalui halaman `/contact` dengan validasi aman dan anti-spam.
6. Menjamin performa tinggi (SSG), aksesibilitas keyboard, responsivitas mobile, dan SEO-friendly (`sitemap.xml`, `robots.txt`, OpenGraph).

## 4. Target Users

| Pengguna | Kebutuhan utama |
|---|---|
| **Calon klien / Founder** | Melihat bukti karya SaaS, monitoring, dan web app yang relevan serta menghubungi pemilik |
| **Recruiter / Hiring Manager** | Menilai kedalaman stack teknis (Next.js 16, Rust, Tauri, PostgreSQL, Redis, Docker) dari proyek nyata |
| **Partner / Investor** | Memahami fokus produk dan kapabilitas eksekusi end-to-end |
| **Komunitas Developer** | Mengeksplorasi arsitektur, tech stack, dan studi kasus tiap proyek |

## 5. MVP Scope

### 5.1 Prioritas fitur

| Prioritas | Fitur | Keterangan |
|---|---|---|
| P0 | **Homepage (`/`)** | Positioning Aljaffarsyah Labs, marquee tech stack, featured projects pilihan, ringkasan engineering approach, dan CTA ke `/projects` & `/contact` |
| P0 | **Katalog Proyek (`/projects`)** | Menampilkan seluruh 16 proyek publik dengan thumbnail screenshot lokal, badge kategori, dan tech tags |
| P0 | **Filter & Pencarian Proyek** | Filter berdasarkan kategori dan live search berdasarkan judul, deskripsi, atau tech stack + empty state |
| P0 | **Detail Studi Kasus (`/projects/[slug]`)** | Halaman detail per slug berisi overview, masalah, solusi, fitur utama/highlights, tech stack, dan pratinjau screenshot asli |
| P0 | **Halaman About (`/about`)** | Profil Aljaffarsyah Labs, prinsip rekayasa, dan matriks kompetensi teknologi |
| P0 | **Halaman Contact (`/contact`)** | Form inquiry publik (Nama, Email, Pesan) dengan validasi client/server, honeypot anti-spam, rate limit, dan info kontak langsung |
| P0 | **Global Layout & 404** | Navbar responsif (desktop + mobile drawer), footer konsisten, dan halaman 404 kustom (`not-found.tsx`) |
| P1 | **SEO & Metadata** | Metadata dinamis per route, OpenGraph/Twitter card, `sitemap.xml` untuk seluruh 16 slug, dan `robots.txt` |
| P1 | **Image Preview / Zoom (Opsional)** | Modal lightbox ringan pada halaman detail proyek agar screenshot berukuran besar dapat dilihat lebih jelas |

### 5.2 Di luar MVP (Tidak Dikerjakan pada Tahap Ini)

- **Login, registrasi, autentikasi, dan manajemen akun pengguna.**
- **Admin dashboard, CMS eksternal, atau UI CRUD berbasis web.**
- **Database portofolio (PostgreSQL/Supabase/Prisma) untuk menyimpan daftar proyek** — konten portofolio dikelola langsung via source code (`lib/projects.ts`) agar website cepat, static (SSG), dan bebas biaya operasional DB.
- **Payment gateway, subscription, atau billing.**
- **Blog, komentar, testimoni fiktif, atau analytics dashboard internal.**
- **Klaim metrik atau angka performa yang tidak berasal dari fakta proyek di `PORTFOLIO_PROJECTS.md`.**

### 5.3 Aturan scope

- Fokus penuh pada **tampilan publik yang lengkap, akurat, dan berkualitas tinggi**.
- Jangan menambahkan sistem autentikasi (`NextAuth`, `Clerk`, `Better Auth`) ke website portofolio ini meskipun proyek-proyek di dalam daftar portofolio menggunakannya.
- Jangan menampilkan proyek dummy/fiktif apabila proyek nyata sudah siap dipublikasikan.
- Jangan memodifikasi folder sumber `image Porto aljaffarsyah/` sebagai folder sajian langsung di URL; salin aset gambar ke `public/images/projects/` agar dapat dilayani secara resmi oleh Next.js `<Image />`.
- Jangan menambahkan dependency baru kecuali benar-benar diperlukan dan telah dijelaskan alasannya.

## 6. Inventaris 16 Project Portofolio & Aset Gambar

Sumber data berasal dari `image Porto aljaffarsyah/PORTFOLIO_PROJECTS.md`. Di workspace terdapat **16 proyek** bernomor (`1`–`8`, `10`–`15`, `15b`, `16`; tidak ada nomor `9-*`) dan **17 file `.png`** di folder `image Porto aljaffarsyah/`.

| No | Nama Project | Slug Usulan | Kategori Usulan | Tech Stack Utama | File Screenshot (`image Porto aljaffarsyah/`) |
|:---:|---|---|---|---|---|
| 1 | **File Converter (Konverter-exe-rust)** | `file-converter-rust` | Desktop & Utility | Tauri, Rust, React, TypeScript, Tailwind CSS, Zustand | `1-Konverter-exe-rust.png` |
| 2 | **transscipt-yt** | `transscipt-yt` | Web Utility | Next.js 16, React, TypeScript, Tailwind CSS v4, `youtube-transcript` | `2-Transcript-yt.png` |
| 3 | **test-net** | `test-net` | Web Utility | Next.js 16, TypeScript, Tailwind CSS v4, LibreSpeed | `3-Test-net.png` |
| 4 | **Habit Tracker** | `habit-tracker` | SaaS & Productivity | Next.js 16, React 19, Prisma, NextAuth, OpenAI, Tailwind CSS v4 | `4-habit-tracker.png` |
| 5 | **Lynkly (Shortlink-Lynkly)** | `lynkly` | SaaS & Productivity | Next.js 16, React 19, Clerk, Supabase, Hono, Prisma, Zustand | `5-Shortlink-Lynkly.png` |
| 6 | **MoneyTrack** | `moneytrack` | SaaS & Productivity | Next.js 16, TypeScript, PostgreSQL, Prisma, NextAuth, Recharts | `6-MoneyTrack.png` |
| 7 | **UptimeWatch** | `uptimewatch` | Monitoring & DevOps | Next.js 16, React 19, PostgreSQL, Prisma, Better Auth, Resend, Docker | `7-Uptimewatch.png` |
| 8 | **PovertyWatch** | `povertywatch` | GovTech & Data | Next.js 16, TypeScript, PostgreSQL, Prisma, Cheerio, RSS Parser, `node-cron` | `8-PovertyWatch.png` |
| 10 | **RepoMetrics** | `repometrics` | Web Utility | Next.js 16, React 19, TypeScript, Tailwind CSS v4, Recharts, GitHub API v3 | `10-RepoMetrics.png` |
| 11 | **ContentPilot** | `contentpilot` | SaaS & Productivity | Next.js 16, TypeScript, Prisma, NextAuth, OpenAI, Zustand | `11-ContentPilot.png` |
| 12 | **BookEase** | `bookease` | SaaS & Productivity | Next.js 16, React 19, PostgreSQL, Prisma, Resend, Zustand | `12-BookEase.png` |
| 13 | **RSSFusion** | `rssfusion` | SaaS & Productivity | Next.js 16, TypeScript, Supabase, Redis, `rss-parser`, Docker | `13-RSSFussion.png` |
| 14 | **OrderInbox** | `orderinbox` | Monitoring & DevOps | Next.js 16, PostgreSQL, Prisma, Redis, BullMQ, Better Auth, Recharts | `14-OrderInbox.png` |
| 15 | **APIWatch** | `apiwatch` | Monitoring & DevOps | Next.js 16, React 19, PostgreSQL, Prisma, Redis, BullMQ, Better Auth | `15-APIWatch.png` |
| 15b | **APIWatch v2.0** | `apiwatch-v2` | Monitoring & DevOps | Next.js 16, React 19, PostgreSQL, Prisma, Redis, BullMQ, Caddy, Recharts | `15-APIWatch2.png` |
| 16 | **BPS Sitaro Content Sync** | `bps-sitaro-content-sync` | GovTech & Data | Next.js 16, React 19, Prisma (SQLite), Playwright, Sharp, `node-cron` | `16-AutoUpdateBeritaWebBPS.png` |

> **Catatan aset gambar:**
> - Semua file `.png` memiliki ukuran bervariasi (mulai ~11 KB pada `4-habit-tracker.png` hingga ~456 KB pada `15-APIWatch2.png`).
> - `16-AutoUpdateBeritaWebBPS.png` diambil dari halaman `/login`, dan `4-habit-tracker.png` diambil dari route `/habits`. Hal ini perlu diperhatikan dalam penataan card agar tetap proporsional (`object-cover` / `object-top` + bingkai konsisten).

## 7. Functional Requirements

### FR-01 — Homepage (`/`)

Homepage memperkenalkan Aljaffarsyah Labs dan mengarahkan pengunjung ke seluruh portofolio serta jalur kontak.

**Acceptance criteria:**
- Menampilkan hero positioning yang jelas, tombol CTA utama ke `/projects` (menampilkan jumlah 16 proyek) dan `/contact`.
- Menampilkan marquee teknologi yang benar-benar digunakan di seluruh 16 proyek.
- Menampilkan **Featured Projects** (3–6 proyek unggulan representatif dari kategori berbeda, mis. `File Converter`, `Lynkly`, `APIWatch v2.0`, `MoneyTrack`, `PovertyWatch`, `RepoMetrics`) yang diambil dari satu sumber data yang sama dengan `/projects`.
- Menampilkan ringkasan pendekatan rekayasa dengan tautan ke `/about` dan banner CTA ke `/contact`.
- Tidak ada link mati `#` atau klaim fiktif.

### FR-02 — Katalog Proyek & Filter (`/projects`)

Pengunjung dapat melihat dan menyaring seluruh 16 proyek publik secara cepat.

**Acceptance criteria:**
- Menampilkan seluruh 16 proyek yang berstatus `published: true` dengan urutan terstruktur (berdasarkan nomor/prioritas atau tanggal).
- Setiap card menampilkan: thumbnail screenshot lokal, badge kategori, judul, tagline/ringkasan singkat, dan 3–4 tech stack tags utama.
- Filter kategori berfungsi secara instan (`All`, `SaaS & Productivity`, `Monitoring & DevOps`, `Web Utility`, `Desktop & Utility`, `GovTech & Data`).
- Kolom pencarian memfilter berdasarkan judul, tagline, deskripsi, dan tech stack tags secara real-time.
- Menampilkan jumlah hasil (`Showing X of 16 projects`) serta **empty state** dengan tombol `Reset Filters` bila hasil kosong.

### FR-03 — Detail Studi Kasus (`/projects/[slug]`)

Setiap dari 16 proyek memiliki halaman detail yang informatif dan konsisten.

**Acceptance criteria:**
- Menampilkan kategori, judul, tagline, ringkasan, pratinjau screenshot resolusi penuh, daftar fitur utama (`highlights`), masalah (`problem`), solusi (`solution`), dan rincian `techStack` terkelompok.
- Tautan eksternal (`Live Demo` / `Source Code`) hanya ditampilkan jika URL valid tersedia; tidak menampilkan tombol mati `#`.
- Slug tidak valid memicu `notFound()` (HTTP 404).
- Metadata `<title>`, `description`, dan OpenGraph spesifik untuk setiap proyek.

### FR-04 — Halaman About (`/about`)

Menjelaskan profil teknis dan kapabilitas Aljaffarsyah Labs kepada pengunjung publik.

**Acceptance criteria:**
- Memuat pendekatan rekayasa, kategori sistem yang dikuasai (SaaS, Monitoring, Desktop Rust/Tauri, Civic/GovTech Automation, Web Utilities), dan tech stack utama.
- Hanya mencantumkan informasi yang terverifikasi; tidak ada CV palsu atau pengalaman fiktif.

### FR-05 — Halaman Contact Publik (`/contact`)

Pengunjung dapat mengirim pesan tanpa perlu akun atau login.

**Acceptance criteria:**
- Form memiliki field `Name`, `Email`, `Message` dengan validasi client dan server (Zod).
- Dilengkapi honeypot anti-spam dan rate limit per IP.
- Status sukses hanya ditampilkan jika pengiriman email (Resend) benar-benar berhasil; jika belum dikonfigurasi/gagal, tampilkan pesan error yang jelas beserta alamat email alternatif tanpa menghapus input pengguna.

### FR-06 — Navigasi, SEO & Error State

**Acceptance criteria:**
- Navbar konsisten di seluruh halaman (Desktop inline links + Mobile Sheet drawer).
- `app/sitemap.ts` memuat seluruh rute statis dan seluruh 16 rute `/projects/[slug]`.
- `app/robots.ts` mengizinkan indexing seluruh halaman publik.
- `app/not-found.tsx` menampilkan halaman 404 kustom dengan navigasi kembali ke `/projects` dan `/`.

## 8. Non-Functional Requirements

| Aspek | Requirement |
|---|---|
| **Readability & Typography** | Font `Inter` & `JetBrains Mono` dengan kontras teks terang memadai di atas background gelap (`slate-100`/`slate-200`/`slate-300`) |
| **Performance** | Full Static Site Generation (SSG) untuk seluruh 16 halaman proyek; optimasi gambar lokal via `next/image` |
| **Responsive** | Grid adaptif (1 kolom mobile, 2 kolom tablet, 3 kolom desktop) dan touch target minimal 44px |
| **Accessibility** | Semantic HTML (`<header>`, `<nav>`, `<main>`, `<footer>`), skip-to-content link, `focus-visible` ring, `alt` text deskriptif untuk 17 screenshot |
| **Security & Privacy** | Tidak ada auth bypass/secret di client bundle; tidak ada penyimpanan database inquiry; proteksi spam pada contact form |
| **Maintainability** | Satu sumber data kanonik di `lib/projects.ts` dengan validasi integritas slug unik saat build |

## 9. Application Structure dan Navigation

```text
/                         → Homepage (Hero, Marquee, Featured Projects, About Preview, Contact CTA)
├── /projects             → Katalog 16 Proyek (Search, Category Filter, Project Grid, Empty State)
│   └── /projects/[slug]  → Studi Kasus Detail per Proyek (16 Static SSG Pages)
├── /about                → Profil Teknis, Prinsip Rekayasa & Tech Stack
├── /contact              → Form Inquiry Publik & Info Kontak Langsung
├── /sitemap.xml          → Sitemap Otomatis (20+ URL)
├── /robots.txt           → Aturan Crawling Publik
└── /not-found            → Halaman 404 Kustom
```

## 10. User Flow

1. **Alur Calon Klien / Recruiter (Eksplorasi Portofolio):**
   `Home (/)` → melihat ringkasan & featured projects → klik `Explore Projects (16)` → masuk ke `/projects` → filter kategori atau cari teknologi (mis. `"Rust"`, `"Prisma"`, `"Redis"`) → klik salah satu kartu proyek → baca studi kasus & lihat screenshot di `/projects/[slug]` → klik CTA `Contact` → isi form di `/contact`.
2. **Alur Pencarian Langsung:**
   Pengunjung masuk langsung ke `/projects` atau `/projects/[slug]` via link/SEO → dapat bernavigasi kembali ke katalog atau langsung ke `/about` dan `/contact`.

## 11. UI/UX Requirements

Prinsip desain:
- **Dark, Engineering-Led Aesthetic:** Latar hitam bersih dengan aksen subtle grid, glassmorphism card (`border-white/10`), dan ambient glow ringan tanpa efek berlebihan yang mengganggu keterbacaan.
- **Tipografi Jelas:** Hindari `tracking` huruf terlalu renggang pada body text atau tombol kecil; gunakan `Inter` untuk heading/body dan `JetBrains Mono` untuk badge kategori & label teknis.
- **Konsistensi Visual 16 Kartu Proyek:**
  - Gunakan container rasio `aspect-[16/10]` pada kartu katalog dan `aspect-video` / container proporsional pada halaman detail.
  - Karena screenshot berasal dari ukuran layar berbeda (beberapa landscape dashboard penuh, ada yang halaman login atau tampilan ringkas), gunakan `object-cover object-top` pada thumbnail card dan latar `bg-zinc-950` agar tidak ada area transparan/patah.
- **Scannable Cards:** Batasi teks deskripsi kartu (`line-clamp-3`) dan tampilkan maksimal 3–4 tags di preview card agar tinggi seluruh kartu dalam satu baris grid seragam.

## 12. Error Handling

| Kondisi | Respons Aplikasi |
|---|---|
| Pencarian/filter `/projects` tidak menemukan hasil | Tampilkan Empty State informatif + tombol `Clear Filters` |
| URL `/projects/[slug]` tidak ditemukan | Panggil `notFound()` dan tampilkan halaman 404 kustom dengan link ke `/projects` dan `/` |
| Input form `/contact` tidak valid | Tampilkan error validasi spesifik per field (Zod) tanpa mereset input |
| Pengiriman form terdeteksi spam / melebihi rate limit | Tolak di server dan tampilkan pesan peringatan yang jelas |
| `RESEND_API_KEY` belum dikonfigurasi atau API Resend gagal | Tampilkan banner error eksplisit + fallback alamat email langsung (dilarang menampilkan sukses palsu) |
| Gambar proyek gagal dimuat | Gunakan path lokal di `public/images/projects/` dan siapkan fallback styling container |

## 13. Technical Constraints

- **Next.js 16.2.9 App Router:** Selalu baca dokumentasi lokal di `node_modules/next/dist/docs/` sebelum menulis/mengubah API Next.js (mis. `params: Promise<{ slug: string }>`, `next/image`, `MetadataRoute`).
- **Tanpa Login & Tanpa Database:** Jangan menginstal atau mengaktifkan NextAuth, Clerk, Prisma, atau Supabase pada repo portofolio ini.
- **Aset Lokal:** Gambar portofolio harus ditempatkan di `public/images/projects/` (disalin dari `image Porto aljaffarsyah/`), bukan di-load dari folder di luar `public/` atau link eksternal yang rawan mati.
- **Validasi Build-Time:** Setiap proyek wajib memiliki `slug` unik, `title`, `category`, `tagline`, `description`, `overview`, `problem`, `solution`, `highlights`, `techStack`, dan `heroImage` yang valid.

## 14. Success Criteria

Website portofolio publik dinyatakan siap jika:
- Seluruh **16 proyek** dari `image Porto aljaffarsyah/PORTFOLIO_PROJECTS.md` tampil lengkap di `/projects` dan memiliki halaman detail masing-masing di `/projects/[slug]`.
- Seluruh screenshot asli dari `image Porto aljaffarsyah/` tampil dengan baik di browser tanpa broken image (`404` asset) dan dengan proporsi yang rapi.
- Filter kategori dan live search di `/projects` bekerja akurat untuk ke-16 proyek.
- Tidak ada fitur login, admin route, atau sisa placeholder proyek fiktif yang tidak relevan.
- `npm run lint`, `npx tsc --noEmit`, dan `npm run build` lulus 100% dengan 0 error.

## 15. Risiko dan Catatan Kelayakan

| Risiko | Mitigasi |
|---|---|
| Resolusi & rasio 17 screenshot berbeda-beda (ada 11 KB dan 456 KB) | Gunakan container rasio seragam (`aspect-[16/10]` di card, `object-cover object-top`), dan pada detail page tampilkan gambar dalam bingkai browser/frame yang rapi agar gambar kecil tidak pecah berlebihan |
| Screenshot `16-AutoUpdateBeritaWebBPS.png` menampilkan halaman `/login` dan `4-habit-tracker.png` cukup kecil | Berikan `alt` text dan caption yang jujur serta bingkai gelap yang menyatu agar tetap terlihat profesional secara visual |
| Nama file gambar memiliki huruf besar/kecil campuran (`13-RSSFussion.png`, `7-Uptimewatch.png`) | Gunakan nama file persis seperti aslinya atau lakukan normalisasi nama yang konsisten saat menyalin ke `public/images/projects/` (Linux/Vercel case-sensitive!) |
| Terlalu banyak kategori membuat pill filter berantakan di mobile | Kelompokkan 16 proyek ke dalam 5 kategori yang rapi dan seimbang (`SaaS & Productivity`, `Monitoring & DevOps`, `Web Utility`, `Desktop & Utility`, `GovTech & Data`) |
| Sisa kode `lib/admin/` dari iterasi sebelumnya membingungkan scope publik | Bersihkan atau arsipkan modul owner-admin yang tidak diperlukan pada rilis publik tanpa login |

---

# PART B — SEQUENTIAL DEVELOPMENT PLAYBOOK

## Cara menjalankan dokumen ini

Dokumen ini dirancang agar AI coding assistant memperbarui dan merapikan repository **Aljaffarsyah Labs** secara bertahap menuju rilis web portofolio publik dengan 16 proyek nyata.

1. Buka workspace `d:\10Project\aljaffarsyah-labs` di VS Code.
2. Jalankan hanya **satu PHASE** dalam satu giliran prompt.
3. Periksa diff kode, jalankan command verifikasi (`lint`, `typecheck`, `build`), dan lihat preview di browser bila perlu.
4. Jangan melompat ke phase berikutnya sebelum acceptance criteria phase berjalan terpenuhi.

## Aturan umum untuk AI coding assistant

```text
Kamu membantu mengembangkan website portofolio publik Aljaffarsyah Labs.

Konteks:
- Baca PRD_AND_PLAYBOOK.md (PART A dan phase yang diminta pada PART B).
- Repository ini menggunakan Next.js 16.2.9 (App Router), React 19, TypeScript, Tailwind CSS v4, dan shadcn/ui.
- Sebelum mengubah kode Next.js, baca dokumentasi terkait di `node_modules/next/dist/docs/`.
- Target saat ini adalah WEBSITE PUBLIK (tanpa login, tanpa autentikasi, tanpa database, tanpa admin CRUD).
- Sumber konten portofolio adalah `image Porto aljaffarsyah/PORTFOLIO_PROJECTS.md` (16 proyek) dan screenshot `.png` di `image Porto aljaffarsyah/`.

Aturan kerja:
1. Kerjakan hanya phase yang diminta; jangan lanjut otomatis ke phase berikutnya.
2. Periksa struktur file dan kondisi git sebelum melakukan perubahan.
3. Jangan mengarang fakta, angka metrik, URL demo, atau testimoni yang tidak ada di `PORTFOLIO_PROJECTS.md`.
4. Pastikan penamaan file gambar case-sensitive tepat (penting untuk deployment Linux/Vercel).
5. Jangan tambahkan dependency baru tanpa alasan kuat dan persetujuan.
6. Jalankan `npm run lint`, `npx tsc --noEmit`, dan `npm run build` sesuai instruksi phase dan laporkan hasil aktualnya.
```

---

## PHASE 0 — Environment & Repository Audit

**Tujuan:** memastikan environment lokal, kondisi git, struktur file saat ini, dan inventaris folder `image Porto aljaffarsyah/` siap sebelum migrasi konten dan penyederhanaan scope publik.

### Prompt AI

```text
Jalankan PHASE 0 dari PRD_AND_PLAYBOOK.md.
Periksa versi Node.js, npm, git status, isi folder `image Porto aljaffarsyah/`, dan struktur `app/`, `components/`, `lib/`, `public/`.
Bandingkan kondisi saat ini dengan target website publik 16 proyek pada PART A.
Jangan mengubah kode fitur pada phase ini. Laporkan daftar temuan, file sisa yang perlu dibersihkan nanti (misalnya dummy projects atau modul admin/auth), dan kesiapan environment.
```

**Acceptance criteria:**
- Status git dan versi runtime diketahui.
- Seluruh 17 file gambar dan `PORTFOLIO_PROJECTS.md` di `image Porto aljaffarsyah/` terverifikasi.
- Tidak ada perubahan kode fitur pada phase ini.

---

## PHASE 1 — Asset Migration & Data Schema Update

**Tujuan:** menyalin seluruh aset screenshot portofolio ke `public/images/projects/` dan memperbarui skema tipe TypeScript di `types/project.ts` agar mendukung 16 proyek nyata secara penuh.

### Prompt AI

```text
Jalankan PHASE 1 dari PRD_AND_PLAYBOOK.md.
1. Salin seluruh 17 file `.png` dari `image Porto aljaffarsyah/` ke `public/images/projects/` (pertahankan folder sumber `image Porto aljaffarsyah/` tanpa menghapusnya). Pastikan penamaan file konsisten dan case-sensitive.
2. Perbarui `types/project.ts` agar kategori selaras dengan 5 kategori pada PART A (`SaaS & Productivity`, `Monitoring & DevOps`, `Web Utility`, `Desktop & Utility`, `GovTech & Data`) serta mendukung field `order` / `numberLabel`, `tagline`, `highlights`, `techStack`, `heroImage`, dan opsional `gallery` (mis. untuk `15-APIWatch2.png` atau multi-screenshot).
3. Verifikasi `npx tsc --noEmit`.
```

**Acceptance criteria:**
- Semua 17 screenshot tersedia di `public/images/projects/`.
- `types/project.ts` selaras dengan kebutuhan 16 proyek tanpa error TypeScript.
- Folder asli `image Porto aljaffarsyah/` tetap utuh.

---

## PHASE 2 — Migrasi Konten 16 Project Nyata (`lib/projects.ts`)

**Tujuan:** mengganti data dummy/template di `lib/projects.ts` dengan seluruh **16 proyek nyata** berdasarkan `image Porto aljaffarsyah/PORTFOLIO_PROJECTS.md`.

### Prompt AI

```text
Jalankan PHASE 2 dari PRD_AND_PLAYBOOK.md.
Baca `image Porto aljaffarsyah/PORTFOLIO_PROJECTS.md` secara menyeluruh.
Perbarui `lib/projects.ts` agar memuat seluruh 16 proyek nyata (nomor 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 15b, 16) dengan:
- slug unik dan URL-friendly;
- `heroImage.src` mengarah ke `/images/projects/<nama-file>.png` yang benar-benar ada;
- deskripsi, overview, problem, solution, highlights, dan techStack yang akurat berdasarkan `PORTFOLIO_PROJECTS.md` (tanpa mengarang metrik palsu);
- tentukan 3–6 proyek `featured: true` sebagai sorotan homepage;
- pertahankan validasi keunikan slug dan `heroImage` saat inisialisasi modul.

Jalankan `npx tsc --noEmit` dan verifikasi bahwa ke-16 proyek terbaca valid.
```

**Acceptance criteria:**
- `getPublishedProjects()` mengembalikan tepat 16 proyek nyata.
- Seluruh path `heroImage.src` cocok persis (case-sensitive) dengan file di `public/images/projects/`.
- Tidak ada proyek dummy tersisa dan tidak ada metrik fiktif.

---

## PHASE 3 — Penyederhanaan Scope Publik (Cleanup Auth/Admin)

**Tujuan:** memastikan codebase benar-benar bersih dari mekanisme login, admin CRUD, dan konfigurasi yang tidak relevan dengan website portofolio publik.

### Prompt AI

```text
Jalankan PHASE 3 dari PRD_AND_PLAYBOOK.md.
Audit file di `lib/admin/`, `lib/validations/project.ts`, `.env.example`, `app/robots.ts`, `tests/`, dan `next.config.ts`.
Karena target saat ini adalah web portofolio publik tanpa login dan tanpa admin CRUD:
- hapus atau bersihkan modul admin/auth yang tidak dipakai di aplikasi publik (`lib/admin/project-management.ts`, `lib/validations/project.ts`, variabel `OWNER_ADMIN_KEY` di `.env.example` bila tidak lagi digunakan);
- perbarui test di `tests/` agar menguji integritas 16 proyek, gambar lokal, sitemap, dan contact form publik;
- pastikan tidak ada kode mati atau referensi rusak (`npm run lint` dan `npx tsc --noEmit`).
```

**Acceptance criteria:**
- Tidak ada sisa logika login/admin CRUD yang tidak terpakai.
- `.env.example` hanya mencantumkan konfigurasi yang dibutuhkan web publik (`NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_RECEIVER_EMAIL`).
- Test suite tetap lulus 100%.

---

## PHASE 4 — UI/UX Polish & Visual Consistency untuk 16 Project

**Tujuan:** menyempurnakan komponen kartu proyek, penanganan rasio screenshot yang beragam, serta keterbacaan tipografi agar 16 proyek tampil elegan di desktop dan mobile.

### Prompt AI

```text
Jalankan PHASE 4 dari PRD_AND_PLAYBOOK.md.
Baca `node_modules/next/dist/docs/` terkait `next/image` bila menyentuh komponen gambar.
Audit dan perbarui komponen tampilan kartu proyek (buat/gunakan `components/project/ProjectCard.tsx` agar reusable antara Homepage dan Katalog):
- tampilkan thumbnail screenshot lokal dengan frame `aspect-[16/10]`, latar gelap solid, `object-cover object-top`, dan transisi hover halus;
- tampilkan nomor/urutan atau kategori, judul, tagline/deskripsi ringkas (`line-clamp-3`), serta maksimal 3–4 tech badge yang rapi;
- pastikan kontras teks (`Inter` & `JetBrains Mono`) tajam, spacing konsisten, dan focus ring keyboard terlihat jelas.
```

**Acceptance criteria:**
- Ada satu komponen `ProjectCard` yang dipakai bersama oleh Homepage dan `/projects`.
- Semua thumbnail dengan ukuran file berbeda tetap terlihat proporsional tanpa distorsi.
- `npm run lint` dan `npx tsc --noEmit` lulus.

---

## PHASE 5 — Homepage (`/`) & Global Navigation

**Tujuan:** menyelaraskan Homepage dan Navigasi dengan portofolio 16 proyek publik Aljaffarsyah Labs.

### Prompt AI

```text
Jalankan PHASE 5 dari PRD_AND_PLAYBOOK.md.
Perbarui `app/page.tsx`, `components/layout/navbar.tsx`, dan `components/layout/footer.tsx`:
- pastikan Homepage menampilkan jumlah total 16 proyek secara dinamis dari `lib/projects.ts`;
- tampilkan Featured Case Studies (3 atau 6 proyek pilihan) menggunakan `ProjectCard` yang konsisten;
- perbarui Skills Marquee dan Engineering Approach agar merefleksikan stack nyata dari 16 proyek (Next.js 16, React 19, Rust, Tauri, TypeScript, PostgreSQL, Prisma, Redis, BullMQ, Docker, Playwright);
- pastikan navigasi desktop dan mobile drawer berjalan halus dengan keyboard dan touch.

Jalankan `npm run lint` dan `npm run build`.
```

**Acceptance criteria:**
- Homepage menampilkan featured projects dari sumber kanonik yang sama dengan katalog.
- Navbar dan Footer konsisten, bebas link `#`, dan responsif di mobile.
- Lint dan build lulus.

---

## PHASE 6 — Katalog Proyek (`/projects`) dengan Filter & Pencarian

**Tujuan:** memastikan halaman `/projects` mampu menampilkan ke-16 proyek secara rapi dengan filter kategori dan pencarian real-time yang akurat.

### Prompt AI

```text
Jalankan PHASE 6 dari PRD_AND_PLAYBOOK.md.
Perbarui `app/projects/page.tsx` dan `components/project/ProjectsCatalogClient.tsx`:
- sinkronkan daftar kategori filter dengan 5 kategori utama di `types/project.ts` (`All`, `SaaS & Productivity`, `Monitoring & DevOps`, `Web Utility`, `Desktop & Utility`, `GovTech & Data`);
- tampilkan jumlah proyek per kategori atau total counter (`Showing X of 16 projects`);
- pastikan pencarian mencocokkan `title`, `tagline`, `description`, `category`, dan `tags`;
- pastikan Empty State dan tombol `Reset Filters` bekerja baik serta mudah diakses dengan keyboard.

Jalankan `npm run lint` dan `npm run build`.
```

**Acceptance criteria:**
- Seluruh 16 proyek tampil di `/projects` saat filter `All` aktif.
- Setiap kategori filter menampilkan proyek yang sesuai dan pencarian mempersempit daftar secara instan.
- Empty state tampil saat keyword tidak cocok.

---

## PHASE 7 — Halaman Detail Studi Kasus (`/projects/[slug]`)

**Tujuan:** menyempurnakan halaman detail setiap proyek agar menampilkan informasi studi kasus dan screenshot asli secara maksimal.

### Prompt AI

```text
Jalankan PHASE 7 dari PRD_AND_PLAYBOOK.md.
Perbarui `app/projects/[slug]/page.tsx`:
- tampilkan nomor proyek, kategori, judul, tagline, dan overview;
- tampilkan screenshot proyek dari `public/images/projects/` menggunakan `next/image` dalam bingkai visual yang bersih (`object-contain` atau `object-cover` di dalam frame proporsional agar gambar kecil tidak terpotong informasi pentingnya);
- tampilkan Problem, Solution, Key Features (`highlights`), dan Tech Stack terkelompok;
- tambahkan navigasi Previous / Next Project di bagian bawah agar pengunjung dapat menelusuri ke-16 proyek secara berurutan tanpa harus kembali ke katalog;
- pastikan `generateStaticParams()` membangun seluruh 16 slug dan slug tidak valid memanggil `notFound()`.

Jalankan `npm run lint` dan `npm run build`.
```

**Acceptance criteria:**
- Seluruh 16 slug ter-generate secara statis (SSG).
- Gambar screenshot asli tampil utuh, jelas, dan memiliki `alt` text deskriptif.
- Slug invalid menghasilkan halaman 404 kustom.

---

## PHASE 8 — Halaman About (`/about`) & Contact Publik (`/contact`)

**Tujuan:** menyempurnakan halaman `/about` dan memastikan `/contact` berjalan mulus sebagai jalur komunikasi publik tanpa login.

### Prompt AI

```text
Jalankan PHASE 8 dari PRD_AND_PLAYBOOK.md.
1. Perbarui `app/about/page.tsx` agar mencerminkan cakupan karya nyata Aljaffarsyah Labs (SaaS platforms, API/Uptime monitoring, Rust/Tauri desktop utilities, Web utilities, dan GovTech/Data automation) tanpa mengarang pengalaman atau CV fiktif.
2. Audit `app/contact/page.tsx`, `components/contact/ContactForm.tsx`, dan `app/actions/contact.ts` untuk memastikan:
   - validasi Zod client & server;
   - honeypot anti-spam dan rate limiter aktif;
   - error state dan fallback email jelas bila `RESEND_API_KEY` belum disetel;
   - label form, aksesibilitas keyboard, dan kontras teks optimal.

Jalankan `npm run lint` dan `npm run build`.
```

**Acceptance criteria:**
- Halaman About informatif, akurat, dan konsisten dengan 16 proyek.
- Halaman Contact siap pakai secara publik dengan proteksi spam dan penanganan error yang jujur.

---

## PHASE 9 — SEO, Performance & End-to-End Verification

**Tujuan:** memvalidasi seluruh rute, aset gambar, sitemap, aksesibilitas, dan test suite sebelum rilis.

### Prompt AI

```text
Jalankan PHASE 9 dari PRD_AND_PLAYBOOK.md.
1. Verifikasi `app/sitemap.ts` menghasilkan URL untuk `/`, `/projects`, `/about`, `/contact`, dan seluruh 16 slug proyek (total 20 URL).
2. Verifikasi `app/robots.ts` dan metadata OpenGraph di `app/layout.tsx` serta `app/projects/[slug]/page.tsx`.
3. Buat/jalankan skrip verifikasi otomatis di `tests/` untuk memeriksa:
   - jumlah proyek publik = 16;
   - seluruh file gambar `heroImage.src` benar-benar eksis di disk (`public/`);
   - seluruh slug unik dan valid;
   - validasi form contact, honeypot, dan rate limit;
   - `sitemap.ts` memuat seluruh 16 slug.
4. Jalankan `npm run lint`, `npx tsc --noEmit`, `npm run build`, dan test suite.
```

**Acceptance criteria:**
- Seluruh 16 proyek dan seluruh file gambar di `public/images/projects/` terverifikasi ada dan valid.
- `npm run lint`, `npx tsc --noEmit`, `npm run build`, dan automated tests lulus 100%.

---

## PHASE 10 — Deployment & Public Launch

**Tujuan:** mempublikasikan website portofolio Aljaffarsyah Labs ke Vercel dan melakukan smoke test pada live URL.

### Prompt AI

```text
Jalankan PHASE 10 dari PRD_AND_PLAYBOOK.md.
Periksa kesiapan konfigurasi build produksi Vercel (`next.config.ts`, `.env.example`, SSG route output untuk 16 proyek, `sitemap.xml`, `robots.txt`).
Buat checklist smoke-test pasca-deploy untuk memverifikasi seluruh halaman publik, 16 thumbnail & detail proyek, filter/search, form contact, serta tampilan mobile/desktop di URL live.
Jangan melakukan deploy otomatis atau menulis secret ke repository tanpa instruksi pengguna.
```

**Acceptance criteria:**
- Production build bersih dan siap deploy ke Vercel.
- Seluruh 16 proyek dan aset gambar ter-bundle/tersedia di output produksi.
- Checklist smoke-test dan panduan environment variable terdokumentasi jelas.

---

# PART C — RUN ORDER DAN COMMAND CHEAT SHEET

## Urutan pengerjaan

| Urutan | Phase | Output utama |
|---:|---|---|
| 0 | Environment & Repository Audit | Kondisi repo & inventaris `image Porto aljaffarsyah/` tercatat |
| 1 | Asset Migration & Data Schema Update | 17 `.png` disalin ke `public/images/projects/` & `types/project.ts` siap |
| 2 | Migrasi Konten 16 Project Nyata | `lib/projects.ts` berisi 16 proyek dari `PORTFOLIO_PROJECTS.md` |
| 3 | Penyederhanaan Scope Publik | Kode auth/admin tidak terpakai dibersihkan |
| 4 | UI/UX Polish & Visual Consistency | `ProjectCard` reusable dengan rasio gambar & tipografi rapi |
| 5 | Homepage & Global Navigation | `/` terhubung ke data 16 proyek + Navbar/Footer sinkron |
| 6 | Katalog Proyek (`/projects`) | Filter 5 kategori + live search + empty state untuk 16 proyek |
| 7 | Halaman Detail (`/projects/[slug]`) | 16 halaman SSG + screenshot utuh + navigasi prev/next |
| 8 | Halaman About & Contact Publik | `/about` akurat + `/contact` tervalidasi & anti-spam |
| 9 | SEO, Performance & E2E Verification | Sitemap 20 URL, verifikasi file gambar, lint/build/test lulus |
| 10 | Deployment & Public Launch | Siap rilis ke Vercel + smoke test checklist |

## Command harian

Jalankan dari root folder project (`d:\10Project\aljaffarsyah-labs`):

Development server:

```powershell
npm run dev
```

Linting & Typecheck:

```powershell
npm run lint
npx tsc --noEmit
```

Production build:

```powershell
npm run build
```

Jalankan test verifikasi:

```powershell
npx tsx tests/phase9.test.ts
```

Lihat perubahan git:

```powershell
git status --short
git diff
```

## Checklist sebelum lanjut ke phase berikutnya

- [ ] Output phase sudah dibuat sesuai scope.
- [ ] Acceptance criteria phase sudah diperiksa.
- [ ] `npm run lint` dan `npx tsc --noEmit` (serta `npm run build` bila diminta) sudah dijalankan.
- [ ] Tidak ada fitur login, admin, atau klaim fiktif yang masuk tanpa persetujuan.
- [ ] Perubahan direview dan pengguna menyetujui untuk lanjut ke phase berikutnya.

## Format laporan wajib AI setelah setiap phase

```text
PHASE:
STATUS: Completed / Blocked / Partially completed

SUMMARY:
- ...

FILES CREATED:
- ...

FILES MODIFIED:
- ...

DEPENDENCIES ADDED/REMOVED:
- ...

COMMANDS EXECUTED:
- ...

TEST RESULTS:
- ...

KNOWN ISSUES / LIMITATIONS:
- ...

NEXT PHASE:
- Belum dijalankan. Menunggu instruksi pengguna.
```

---

# PART D — CATATAN PENTING

1. **Web publik dulu:** Jangan membuang waktu membangun login, role, atau admin dashboard sebelum seluruh 16 proyek tampil sempurna untuk publik.
2. **Satu sumber data:** Homepage, `/projects`, `/projects/[slug]`, dan `sitemap.xml` wajib membaca dari satu modul kanonik `lib/projects.ts`.
3. **Kejujuran konten:** Gunakan hanya fakta fitur dan tech stack dari `image Porto aljaffarsyah/PORTFOLIO_PROJECTS.md`. Jangan mengarang jumlah user, bintang GitHub, atau metrik bisnis palsu.
4. **Case-sensitivity gambar:** Windows tidak membedakan huruf besar/kecil pada nama file, tetapi server produksi Linux (Vercel) membedakannya. Pastikan path di `lib/projects.ts` sama persis dengan nama file di `public/images/projects/`.
5. **Satu phase satu sesi:** Jangan meminta AI mengerjakan semua phase sekaligus agar setiap perubahan mudah diaudit.
6. **Baca dokumentasi Next.js lokal:** Untuk setiap perubahan API App Router/Metadata/Image, rujuk `node_modules/next/dist/docs/` karena project menggunakan Next.js `16.2.9`.

---

## Referensi Resmi

- Next.js App Router Docs (lokal): `node_modules/next/dist/docs/`
- Next.js Image Optimization: `node_modules/next/dist/docs/01-app/01-getting-started/12-images.md`
- Next.js Metadata & Sitemap: `node_modules/next/dist/docs/01-app/01-getting-started/14-metadata-and-og-images.md`
- Tailwind CSS v4: https://tailwindcss.com/docs
- shadcn/ui: https://ui.shadcn.com/
- Resend Docs: https://resend.com/docs
