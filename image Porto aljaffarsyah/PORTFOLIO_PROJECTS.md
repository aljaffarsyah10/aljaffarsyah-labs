# Aljaffarsyah Labs — Ringkasan Detail Project Portofolio (1–16)

Dokumen ini merangkum detail seluruh **16 project** di workspace `d:\10Project` beserta file screenshot masing-masing di folder ini (`aljaffarsyah web`), untuk digunakan sebagai bahan konten website portofolio **Aljaffarsyah Labs**.

> **Catatan Index:** Di workspace terdapat 16 folder project bernomor (`1`–`8`, `10`–`15`, `15-APIWatch2`, dan `16`). Tidak ada folder bernomor `9-*`.

---

## Ringkasan Cepat

| No | Nama Project | Kategori | Tech Stack Utama | Screenshot |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **File Converter (Konverter-exe-rust)** | Desktop Utility / Document Tools | Tauri, Rust, React, TypeScript, Tailwind CSS, Zustand | `1-Konverter-exe-rust.png` |
| 2 | **transscipt-yt** | Web Utility / Media Tools | Next.js 16, React, TypeScript, Tailwind CSS v4, `youtube-transcript` | `2-Transcript-yt.png` |
| 3 | **test-net** | Network Benchmark / Web Utility | Next.js 16, TypeScript, Tailwind CSS v4, LibreSpeed | `3-Test-net.png` |
| 4 | **Habit Tracker** | Productivity / Personal Tracker | Next.js 16, React 19, Prisma, NextAuth, OpenAI, Tailwind CSS v4 | `4-habit-tracker.png` |
| 5 | **Lynkly (Shortlink-Lynkly)** | URL Shortener & Analytics SaaS | Next.js 16, React 19, Clerk, Supabase, Hono, Prisma, Zustand | `5-Shortlink-Lynkly.png` |
| 6 | **MoneyTrack** | Personal Finance / Wealth SaaS | Next.js 16, TypeScript, PostgreSQL, Prisma, NextAuth, Recharts | `6-MoneyTrack.png` |
| 7 | **UptimeWatch** | Website & SSL Monitoring SaaS | Next.js 16, React 19, PostgreSQL, Prisma, Better Auth, Resend, Docker | `7-Uptimewatch.png` |
| 8 | **PovertyWatch** | Civic Tech / Social Data Analytics | Next.js 16, TypeScript, PostgreSQL, Prisma, Cheerio, RSS Parser, `node-cron` | `8-PovertyWatch.png` |
| 10 | **RepoMetrics** | Developer Analytics / GitHub Insights | Next.js 16, React 19, TypeScript, Tailwind CSS v4, Recharts, GitHub API v3 | `10-RepoMetrics.png` |
| 11 | **ContentPilot** | Social Media SaaS / AI Content Planner | Next.js 16, TypeScript, Prisma, NextAuth, OpenAI, Zustand | `11-ContentPilot.png` |
| 12 | **BookEase** | Appointment & Booking SaaS | Next.js 16, React 19, PostgreSQL, Prisma, Resend, Zustand | `12-BookEase.png` |
| 13 | **RSSFusion** | Information Intelligence / RSS SaaS | Next.js 16, TypeScript, Supabase, Redis, `rss-parser`, Docker | `13-RSSFussion.png` |
| 14 | **OrderInbox** | API Monitoring & Alerting Platform | Next.js 16, PostgreSQL, Prisma, Redis, BullMQ, Better Auth, Recharts | `14-OrderInbox.png` |
| 15 | **APIWatch** | API Monitoring & Incident Alerting SaaS | Next.js 16, React 19, PostgreSQL, Prisma, Redis, BullMQ, Better Auth | `15-APIWatch.png` |
| 15b | **APIWatch v2.0** | Enterprise Real-Time API Monitoring | Next.js 16, React 19, PostgreSQL, Prisma, Redis, BullMQ, Caddy, Recharts | `15-APIWatch2.png` |
| 16 | **BPS Sitaro Content Sync** | Government Content Automation | Next.js 16, React 19, Prisma (SQLite), Playwright, Sharp, `node-cron` | `16-AutoUpdateBeritaWebBPS.png` |

---

## Detail Masing-Masing Project

### 1. File Converter (`1-Konverter-exe-rust`)
- **Tagline:** Convert & Manage Documents Locally — 100% Offline & Private
- **Screenshot:** `1-Konverter-exe-rust.png`
- **Ringkasan:** Aplikasi desktop lintas platform berbasis Tauri dan Rust untuk mengonversi, menggabungkan, memisahkan, dan mengompresi dokumen serta gambar secara lokal tanpa mengunggah file sensitif ke server eksternal.
- **Fitur Utama:**
  - Dashboard utilitas dokumen lokal (Word to PDF, Image to PDF, Merge PDF, Split PDF, PDF to Word, PDF to Image, Compress PDF, Excel to PDF).
  - Pemrosesan 100% offline dengan engine native Rust sehingga file asli tidak diubah (*non-destructive*).
  - Antarmuka desktop modern dengan sidebar navigasi, mode All Tools, Workspace, dan Settings.
- **Tech Stack:** Tauri, Rust, React, TypeScript, Vite, Tailwind CSS, shadcn/ui, Zustand.

---

### 2. transscipt-yt (`2-Transcript-yt`)
- **Tagline:** YouTube Transcript & Subtitle Converter
- **Screenshot:** `2-Transcript-yt.png`
- **Ringkasan:** Aplikasi web cepat, gratis, dan ramah privasi untuk mengekstrak, membaca, menyalin, dan mengunduh transkrip serta subtitle bersih dari video YouTube secara instan tanpa perlu login atau menyimpan data ke database.
- **Fitur Utama:**
  - Mendukung link standar YouTube, link pendek (`youtu.be`), dan YouTube Shorts.
  - Ekstraksi subtitle/timedtext dalam hitungan milidetik tanpa mengunduh audio/video.
  - Arsitektur *stateless* dan *zero-DB* (tidak menyimpan riwayat atau transkrip pengguna).
- **Tech Stack:** Next.js 16, React, TypeScript, Tailwind CSS v4, shadcn/ui, Base UI, `youtube-transcript`.

---

### 3. test-net (`3-Test-net`)
- **Tagline:** Internet Speed & Quality Connection Benchmark
- **Screenshot:** `3-Test-net.png`
- **Ringkasan:** Aplikasi web publik berorientasi privasi untuk mengukur kecepatan dan kualitas koneksi internet secara langsung dari browser tanpa iklan, pelacak, atau registrasi akun.
- **Fitur Utama:**
  - Pengukuran riil berbasis transfer *byte streams* aktual (tanpa simulasi).
  - Arsitektur terpisah antara UI (Next.js App Router) dan *data plane* transfer bandwidth (Dedicated LibreSpeed Server).
  - Metodologi ilmiah: latency HTTP Round-Trip Time (RTT), stabilitas variasi Jitter standar RFC 3550, serta transfer multi-stream konkuren.
- **Tech Stack:** Next.js 16, TypeScript, Tailwind CSS v4, shadcn/ui, Base UI, LibreSpeed.

---

### 4. Habit Tracker (`4-habit-tracker`)
- **Tagline:** Personal Habit & Journal Tracking App
- **Screenshot:** `4-habit-tracker.png` *(diambil dari route `/habits`)*
- **Ringkasan:** Aplikasi web pelacakan kebiasaan harian dan jurnal pribadi dengan dukungan autentikasi serta integrasi AI untuk insight kebiasaan.
- **Fitur Utama:**
  - Manajemen daftar kebiasaan harian (`/habits`) dan entri jurnal.
  - Integrasi AI (OpenAI) untuk insight produktivitas dan autentikasi NextAuth.
  - Penyimpanan data terstruktur menggunakan Prisma ORM.
- **Tech Stack:** Next.js 16, React 19, TypeScript, Prisma, NextAuth, OpenAI SDK, Tailwind CSS v4.

---

### 5. Lynkly (`5-Shortlink-Lynkly`)
- **Tagline:** Shorten Links Smarter
- **Screenshot:** `5-Shortlink-Lynkly.png`
- **Ringkasan:** Platform pemendek tautan (*URL shortener*) modern yang dilengkapi analitik klik, redirect cepat, dan manajemen link bermerek untuk individu maupun tim.
- **Fitur Utama:**
  - Pembuatan dan pengelolaan shortlink kustom (`/[slug]`) melalui dashboard.
  - Analitik klik dan performa tautan secara terstruktur.
  - Autentikasi pengguna terintegrasi dengan Clerk serta backend API terpisah berbasis Hono + Prisma.
- **Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, Clerk, Supabase, Hono, Prisma, Zustand, Zod.

---

### 6. MoneyTrack (`6-MoneyTrack`)
- **Tagline:** Executive Wealth & Personal Finance Platform
- **Screenshot:** `6-MoneyTrack.png`
- **Ringkasan:** Aplikasi manajemen keuangan pribadi dan multi-akun berdesain eksekutif yang memproses seluruh perhitungan moneter dalam aritmatika integer Rupiah tanpa *floating-point error*.
- **Fitur Utama:**
  - Isolasi data multi-tenant ketat per pengguna via session JWT NextAuth.
  - Perhitungan finansial presisi menggunakan integer Rupiah (`BigInt` / bulat) untuk menghindari distorsi IEEE-754.
  - Visualisasi kartu akun bergaya eksekutif serta grafik tren arus kas bulanan (Area & Bar chart).
- **Tech Stack:** Next.js 16, TypeScript, PostgreSQL, Prisma, NextAuth, Recharts, Tailwind CSS, shadcn/ui, Zustand.

---

### 7. UptimeWatch (`7-Uptimewatch`)
- **Tagline:** Modern, Self-Hosted Uptime & SSL Certificate Monitoring Platform
- **Screenshot:** `7-Uptimewatch.png`
- **Ringkasan:** Platform pemantauan keandalan website dan sertifikat SSL berbasis *self-hosted* dengan *background worker daemon* otonom untuk memantau ketersediaan layanan 24/7.
- **Fitur Utama:**
  - Pemantauan HTTP uptime, latensi respon, dan masa berlaku sertifikat SSL secara berkala.
  - Notifikasi insiden otomatis melalui email (Resend).
  - Arsitektur modular dengan background worker terpisah dan siap deployment Docker.
- **Tech Stack:** Next.js 16, React 19, TypeScript, PostgreSQL, Prisma, Better Auth, Recharts, Resend, Tailwind CSS v4, Docker.

---

### 8. PovertyWatch (`8-PovertyWatch`)
- **Tagline:** Platform Pemantauan Kemiskinan & Fenomena Sosial Ekonomi Kota Medan
- **Screenshot:** `8-PovertyWatch.png`
- **Ringkasan:** Aplikasi *Modular Monolith* yang secara otomatis menghimpun, menormalisasi, menyaring, dan mengklasifikasikan artikel berita dari media daring lokal Kota Medan untuk memetakan isu sosial ekonomi dan kemiskinan.
- **Fitur Utama:**
  - Scraping & agregasi berita otomatis terjadwal (`node-cron`, Cheerio, RSS Parser).
  - Dashboard statistik real-time, grafik distribusi 8 kategori isu kemiskinan, dan pemetaan per kecamatan/kelurahan.
  - Ekspor dataset terstruktur ke format Excel (`xlsx`) dan PDF (`pdfkit`) untuk riset dan advokasi kebijakan.
- **Tech Stack:** Next.js 16, TypeScript, PostgreSQL, Prisma, Tailwind CSS v4, Cheerio, `rss-parser`, `node-cron`, Pino.

---

### 10. RepoMetrics (`10-RepoMetrics`)
- **Tagline:** Visual Analytics for GitHub
- **Screenshot:** `10-RepoMetrics.png`
- **Ringkasan:** Dashboard analitik visual instan untuk akun pengguna dan repositori GitHub publik dengan arsitektur *Zero Database & 100% Stateless*.
- **Fitur Utama:**
  - Analisis profil pengguna dan repositori GitHub secara *on-the-fly* melalui GitHub REST API v3.
  - Visualisasi metrik repositori publik, tren commit, status Pull Request, Stars & Forks, serta distribusi bahasa.
  - Server-side caching 5–15 menit, isolasi token di server, dan proteksi injeksi formula CSV.
- **Tech Stack:** Next.js 16, React 19, TypeScript Strict, Tailwind CSS v4, Recharts, shadcn/ui, Zod.

---

### 11. ContentPilot (`11-ContentPilot`)
- **Tagline:** Plan Smarter. Create Better. Publish Consistently.
- **Screenshot:** `11-ContentPilot.png`
- **Ringkasan:** Aplikasi SaaS perencanaan konten media sosial (*Social Media Content Planning Platform*) yang menggabungkan manajemen ide, generator caption berbasis AI, dan kalender konten visual dalam satu dashboard.
- **Fitur Utama:**
  - Generator caption & hashtag otomatis berbasis OpenAI.
  - Kalender konten visual interaktif untuk penjadwalan publikasi lintas kanal.
  - Dukungan tema gelap & terang dengan desain modern dan sistem autentikasi NextAuth.
- **Tech Stack:** Next.js 16, TypeScript, Prisma, NextAuth, OpenAI SDK, Tailwind CSS v4, shadcn/ui, Zustand.

---

### 12. BookEase (`12-BookEase`)
- **Tagline:** Online Appointment & Booking SaaS Platform
- **Screenshot:** `12-BookEase.png`
- **Ringkasan:** Platform SaaS manajemen reservasi dan janji temu online untuk bisnis jasa di Indonesia (barbershop, salon, klinik, studio foto, konsultan) guna menggantikan pencatatan manual.
- **Fitur Utama:**
  - Halaman pemesanan mandiri publik (`/book/[slug]`) dengan alokasi staf fleksibel.
  - Pencegahan *double booking* secara atomik di database.
  - Sistem langganan SaaS dengan masa uji coba 14 hari, notifikasi email (Resend), dan integrasi pembayaran sandbox (QRIS, VA, Kartu Kredit).
- **Tech Stack:** Next.js 16, React 19, TypeScript, PostgreSQL, Prisma, Tailwind CSS v4, Base UI, Resend, Zustand.

---

### 13. RSSFusion (`13-RSSFussion`)
- **Tagline:** Information Intelligence Platform
- **Screenshot:** `13-RSSFussion.png`
- **Ringkasan:** MicroSaaS *Information Intelligence* dan agregator RSS kelas enterprise untuk mengonsolidasikan feed, menyaring *noise* dengan pemantauan kata kunci real-time, serta menyajikan tren informasi.
- **Fitur Utama:**
  - Manajemen feed dengan *auto-discovery*, filtering & sorting lanjutan, serta aksi massal (*bulk actions*).
  - Mode baca bebas gangguan (*distraction-free reader mode*) dan ekspor multi-format.
  - Perlindungan SSRF, caching & rate-limiting Redis, serta infrastruktur SaaS siap produksi (kuota, observability, dan backup terenkripsi).
- **Tech Stack:** Next.js 16, TypeScript, Tailwind CSS v4, Supabase (PostgreSQL + Auth), Redis, `rss-parser`, Docker.

---

### 14. OrderInbox (`14-OrderInbox`)
- **Tagline:** Developer-Grade API Monitoring & Uptime Alerts
- **Screenshot:** `14-OrderInbox.png`
- **Ringkasan:** Platform pemantauan API (*API Monitoring*) berbasis arsitektur *Modular Monolith* dengan *background worker* terpisah untuk memantau ketersediaan endpoint dan mengirimkan peringatan insiden.
- **Fitur Utama:**
  - Penjadwalan pengecekan endpoint API otomatis menggunakan antrean BullMQ & Redis.
  - Visualisasi metrik latensi dan status uptime menggunakan Recharts.
  - Notifikasi insiden via email (Nodemailer) serta autentikasi Better Auth.
- **Tech Stack:** Next.js 16, TypeScript, PostgreSQL, Prisma, Redis, BullMQ, Better Auth, Recharts, Docker Compose.

---

### 15. APIWatch (`15-APIWatch`)
- **Tagline:** Automated API Monitoring & Health Alerts
- **Screenshot:** `15-APIWatch.png`
- **Ringkasan:** Platform pemantauan API untuk developer, DevOps, dan SRE guna memantau HTTP API, microservices, dan webhook dengan validasi multi-asersi dan keamanan jaringan berlapis.
- **Fitur Utama:**
  - Pelacakan uptime presisi milidetik dan validasi multi-asersi pada respons API.
  - Pengiriman alert instan melalui Email dan Webhook via engine worker BullMQ.
  - Keamanan jaringan ketat dengan proteksi SSRF, DNS rebinding, dan IDOR.
- **Tech Stack:** Next.js 16, React 19, TypeScript, PostgreSQL, Prisma, Redis, BullMQ, Better Auth, Recharts, Docker.

---

### 15b. APIWatch v2.0 (`15-APIWatch2`)
- **Tagline:** Enterprise Real-Time API Monitoring Platform (v2.0 Hardened)
- **Screenshot:** `15-APIWatch2.png`
- **Ringkasan:** Evolusi versi v2.0 dari platform APIWatch dengan fokus pada keamanan *Zero-Trust SSRF Guard* (IP pinning), *deep assertions*, papan status publik (*status board*), serta metrik observability Prometheus APM.
- **Fitur Utama:**
  - Probe worker terjadwal untuk HTTP/HTTPS dengan IP pinning dan verifikasi SSL/TLS.
  - Siklus manajemen insiden otomatis, papan status publik real-time, dan skema tier SaaS (Free/Pro).
  - Dukungan observability Prometheus APM serta reverse proxy Caddy 2 pada deployment produksi.
- **Tech Stack:** Next.js 16, React 19, TypeScript, PostgreSQL, Prisma, Redis, BullMQ, Caddy 2, Recharts, Tailwind CSS v4.

---

### 16. BPS Sitaro Content Sync (`16-AutoUpdateBeritaWebBPS`)
- **Tagline:** Auto-Update Berita Web BPS Kabupaten Kepulauan Sitaro
- **Screenshot:** `16-AutoUpdateBeritaWebBPS.png` *(halaman `/login`)*
- **Ringkasan:** Aplikasi sinkronisasi konten otomatis dua tahap untuk **BPS Kabupaten Kepulauan Siau Tagulandang Biaro (Sitaro)** yang mengambil postingan resmi Instagram `@bps_sitaro`, mengonversi media, menyediakan kurasi redaksi, dan mempublikasikannya ke portal Web BPS.
- **Fitur Utama:**
  - **Two-Stage Pipeline:** Pengambilan konten Instagram otomatis menggunakan Playwright, konversi gambar terstandardisasi `.jpg` via Sharp, dan parsing caption.
  - Mendukung mode publikasi `SEMI_AUTO` (melalui antrean kurasi `/upload-queue`) maupun `FULL_AUTO`.
  - Penjadwalan otomatis via `node-cron` dengan penyimpanan SQLite + Prisma 7 yang idempoten dan mudah diaudit.
- **Tech Stack:** Next.js 16, React 19, TypeScript, Prisma 7 (SQLite + `better-sqlite3`), Playwright, Sharp, `node-cron`, shadcn/ui.
