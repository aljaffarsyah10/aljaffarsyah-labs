# TODO — Pengembangan Lanjutan Aljaffarsyah Labs

> Daftar tugas terstruktur hasil audit kode, aset, dan pengujian otomatis pada repository **Aljaffarsyah Labs** (Next.js 16.2.9 App Router).

---

## Status Audit & Pengujian Terakhir

| Pemeriksaan | Perintah | Hasil |
|---|---|---|
| Linting | `npm run lint` | **PASS** (0 error, 0 warning) |
| TypeScript | `npx tsc --noEmit` | **PASS** (0 error) |
| Automated Suite | `npm test` (`tests/portfolio.test.ts`) | **PASS** (39/39 skenario lulus) |
| Production Build | `npm run build` | **PASS** (48/48 static/SSG routes) |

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
- [x] **Navigasi Keyboard (`ArrowUp`/`ArrowDown`/`Enter`), Scroll Lock & Focus Management pada Modal**
  - File terkait: `components/shared/CommandPalette.tsx`, `components/project/ScreenshotLightbox.tsx`
  - Tambahkan navigasi panah atas/bawah + `Enter` untuk memilih hasil di `CommandPalette`, kunci `body` scroll saat dialog terbuka, dan pulihkan fokus ke tombol pemicu saat ditutup (serta fokus otomatis ke tombol tutup pada `ScreenshotLightbox`).
- [x] **Interaktif Tech Tag Cross-Linking, Category Deep-Linking & `aria-live` Filter Status**
  - File terkait: `components/project/TechBadge.tsx`, `app/projects/[slug]/page.tsx`, `app/about/page.tsx`, `components/project/ProjectsCatalogClient.tsx`
  - Dukung prop `href` opsional pada `TechBadge` agar badge stack di `/projects/[slug]` mengarah ke `/projects?q=<tag>`, tambahkan tautan kategori di kartu domain `/about` menuju `/projects?category=...`, serta tambahkan region `aria-live="polite"` untuk mengumumkan jumlah hasil filter di `/projects`.
- [x] **Navigasi Multi-Screenshot (`ArrowLeft`/`ArrowRight`) & Indikator Posisi pada `ScreenshotLightbox`**
  - File terkait: `components/project/ScreenshotLightbox.tsx`, `app/projects/[slug]/page.tsx`
  - Dukung array `images` + `initialIndex` pada `ScreenshotLightbox` agar proyek dengan hero + gallery screenshot dapat dijelajahi langsung di dalam modal menggunakan tombol Prev/Next dan keyboard `ArrowLeft`/`ArrowRight` lengkap dengan indikator `1 / N`.
- [x] **One-Click Copy Email, Character Counter & Quick Inquiry Topics pada `/contact`**
  - File terkait: `components/contact/ContactForm.tsx`, `components/contact/CopyEmailButton.tsx`, `app/contact/page.tsx`
  - Tambahkan tombol copy email satu klik (`navigator.clipboard`) dengan feedback visual pada kartu Direct Email, serta tampilkan penghitung karakter (`0 / 3000`) dan pill topik cepat (`SaaS Architecture`, `Monitoring / DevOps`, `Desktop / Rust Tool`, `General Inquiry`) di `ContactForm`.
- [x] **Interactive Skills Marquee & Category Quick-Browse pada Halaman Utama (`app/page.tsx`)**
  - File terkait: `app/page.tsx`
  - Jadikan item pada Skills Marquee dapat diklik menuju `/projects?q=<skill>` dan tambahkan bar tautan cepat 5 kategori proyek beserta jumlah masing-masing di bawah header *Featured Case Studies* menuju `/projects?category=...`.
- [x] **Contextual Project Inquiry Deep-Link (`/contact?project=...`)**
  - File terkait: `app/projects/[slug]/page.tsx`, `app/contact/page.tsx`, `components/contact/ContactForm.tsx`
  - Kirim parameter `?project=<title>` dari tombol CTA `"Contact Developer"` di halaman detail proyek menuju `/contact`, lalu tampilkan banner konteks proyek dan pre-fill pembuka pesan di `ContactForm` (dibungkus `Suspense` agar tetap static/SSG friendly).
- [x] **Loading Skeleton Halaman Detail Proyek (`app/projects/[slug]/loading.tsx`)**
  - File terkait: `app/projects/[slug]/loading.tsx`
  - Tambahkan skeleton loading state yang sesuai tata letak detail studi kasus (breadcrumb, header judul, preview screenshot 16:9, dan dua kartu Problem/Solution) agar transisi antar proyek terasa mulus.
- [x] **Native Web Share Fallback & Print-Friendly Case Study Styles**
  - File terkait: `components/project/ShareProjectButton.tsx`, `app/globals.css`
  - Tambahkan dukungan `navigator.share` (dengan fallback `navigator.clipboard.writeText`) pada `ShareProjectButton`, serta aturan `@media print` di `app/globals.css` agar halaman studi kasus rapi saat dicetak atau disimpan sebagai PDF tanpa navbar fixed, efek glow, atau tombol floating.
- [x] **Interactive Core Technologies Links (`/about`) & Dynamic Count di `CommandPalette`**
  - File terkait: `app/about/page.tsx`, `components/shared/CommandPalette.tsx`
  - Jadikan item *Core Technologies* di `/about` dapat diklik menuju `/projects?q=<tech>`, dan ubah label `"All Projects (16)"` pada `CommandPalette` menjadi dinamis mengikuti `projects.length`.
- [x] **Keyboard Shortcut `/` Fokus Search & `Escape` Clear pada Katalog (`/projects`)**
  - File terkait: `components/project/ProjectsCatalogClient.tsx`
  - Tambahkan shortcut `/` (saat fokus tidak berada di elemen form) untuk langsung memfokuskan input pencarian di `/projects`, `Escape` untuk mengosongkan query saat input fokus, serta indikator halus `<kbd>/</kbd>` di desktop.
- [x] **Loading Skeleton untuk Halaman `/about` & `/contact`**
  - File terkait: `app/about/loading.tsx`, `app/contact/loading.tsx`
  - Tambahkan skeleton loading state yang sesuai dengan tata letak halaman `/about` dan `/contact` agar seluruh 4 rute utama memiliki transisi loading yang konsisten.
- [x] **Pencarian Tech Stack & Tags di `CommandPalette` (`Ctrl+K`)**
  - File terkait: `app/layout.tsx`, `components/shared/CommandPalette.tsx`
  - Sertakan `tags` pada `paletteProjects` di `app/layout.tsx` agar pencarian `Cmd+K` / `Ctrl+K` juga mencocokkan stack teknologi (mis. `Rust`, `Tauri`, `BullMQ`, `Prisma`) dan menampilkan tag yang cocok.
- [x] **Tombol `Print / Save PDF` di Detail Proyek & Filter `Featured Only` di Katalog**
  - File terkait: `components/project/PrintProjectButton.tsx`, `app/projects/[slug]/page.tsx`, `components/project/ProjectsCatalogClient.tsx`
  - Tambahkan tombol `Print / Save PDF` (`window.print()`, tersembunyi saat print via `print:hidden`) di action bar `/projects/[slug]` untuk memanfaatkan `@media print`, serta tambahkan toggle pill `Featured Only` (tersinkron dengan URL query `?featured=true`) di katalog `/projects`.
- [x] **Badge `Featured` pada `ProjectCard` & Pause-on-Hover/Focus Skills Marquee**
  - File terkait: `components/project/ProjectCard.tsx`, `app/globals.css`
  - Tampilkan indikator visual `Featured` pada `ProjectCard` untuk proyek unggulan agar mudah dikenali di katalog `/projects`, dan hentikan sementara animasi `.marquee-track` saat `:hover` atau `:focus-within` agar tautan skill lebih mudah diklik.
- [x] **Keyboard Shortcut `[` / `]` Navigasi Previous / Next Project pada Detail Studi Kasus**
  - File terkait: `components/project/ProjectKeyboardNav.tsx`, `app/projects/[slug]/page.tsx`
  - Tambahkan komponen client ringan untuk navigasi antar proyek menggunakan tombol `[` (Previous) dan `]` (Next) saat tidak ada dialog modal yang terbuka maupun elemen form yang sedang fokus, lengkap dengan petunjuk `<kbd>` halus pada kartu navigasi bawah.
- [x] **Fixed-Navbar Anchor Offset (`scroll-mt-20`) pada Section `#projects`, `#about`, `#contact`**
  - File terkait: `app/page.tsx`
  - Tambahkan `scroll-mt-20` pada section `#projects`, `#about`, dan `#contact` di halaman utama agar saat navigasi menggunakan hash URL (`/#projects`, `/#about`, `/#contact`), judul section tidak tertutup oleh navbar fixed setinggi 80px.
- [x] **Touch Swipe Gestures & `Home`/`End` Navigation pada `ScreenshotLightbox`**
  - File terkait: `components/project/ScreenshotLightbox.tsx`
  - Tambahkan dukungan gestur geser horizontal (`onTouchStart` / `onTouchEnd`) untuk berpindah antar screenshot pada perangkat mobile/tablet serta tombol keyboard `Home` / `End` untuk melompat ke screenshot pertama/terakhir.
- [x] **Zero-Result Recovery Chips di `/projects` & Category Quick-Links pada Halaman `404`**
  - File terkait: `components/project/ProjectsCatalogClient.tsx`, `app/not-found.tsx`
  - Saat pencarian di `/projects` menghasilkan 0 proyek, tampilkan chip saran stack populer untuk pemulihan satu klik selain tombol Clear Filters; serta tambahkan tautan cepat kategori pada `app/not-found.tsx`.
- [x] **`CommandPalette` Tagline Search & Subtitle Preview**
  - File terkait: `app/layout.tsx`, `components/shared/CommandPalette.tsx`
  - Sertakan `tagline` pada `paletteProjects` di `app/layout.tsx` agar pencarian `Cmd+K`/`Ctrl+K` juga mencocokkan deskripsi singkat proyek (mis. `"uptime"`, `"speed test"`, `"youtube"`, `"shortener"`) dan tampilkan `tagline` sebagai subjudul ringkas di hasil pencarian.
- [x] **Reading Progress Bar pada Halaman Detail Studi Kasus (`/projects/[slug]`)**
  - File terkait: `components/project/ReadingProgressBar.tsx`, `app/projects/[slug]/page.tsx`
  - Tambahkan progress bar tipis (`fixed top-20 left-0 right-0 z-40 h-0.5 print:hidden`) di halaman detail proyek yang mengikuti progres scroll halaman secara halus.
- [x] **Draft Persistence (`sessionStorage`) pada `ContactForm` & Tautan `/projects.json` di Footer**
  - File terkait: `components/contact/ContactForm.tsx`, `components/layout/footer.tsx`
  - Simpan draf input `name`, `email`, dan `message` di `sessionStorage` pada `ContactForm` (dibersihkan otomatis setelah submit sukses) agar tidak hilang saat berpindah halaman, serta tambahkan tautan `/projects.json` di footer melengkapi `/llms.txt` dan `/feed.xml`.
- [x] **Reduced-Motion & Print Guard pada `ScrollToTop`**
  - File terkait: `components/shared/ScrollToTop.tsx`
  - Hormati `window.matchMedia("(prefers-reduced-motion: reduce)")` saat memanggil `window.scrollTo` (gunakan `behavior: "auto"` jika reduce-motion aktif) dan tambahkan `print:hidden` agar tombol floating tidak muncul saat mencetak halaman.
- [x] **Tombol `Copy Stack` pada Seksi Technologies di Detail Proyek**
  - File terkait: `components/project/CopyStackButton.tsx`, `app/projects/[slug]/page.tsx`
  - Tambahkan tombol ringkas `Copy Stack` pada header seksi *Technologies & Infrastructure* di `/projects/[slug]` untuk menyalin daftar lengkap stack proyek ke clipboard dengan feedback visual.
- [x] **Modal Daftar Pintasan Keyboard (`?` Shortcut) untuk Power-User Discoverability**
  - File terkait: `components/shared/KeyboardShortcutsModal.tsx`, `components/layout/footer.tsx`, `app/layout.tsx`
  - Tambahkan modal ringkas yang terbuka dengan tombol `?` (saat tidak fokus di input/form) atau tautan halus di footer untuk menampilkan seluruh pintasan keyboard (`Ctrl+K`, `/`, `[` / `]`, `ArrowLeft`/`ArrowRight`, `Home`/`End`, `Esc`).
- [x] **Section Quick-Jump Pills & `scroll-mt-24` pada Detail Studi Kasus (`/projects/[slug]`)**
  - File terkait: `app/projects/[slug]/page.tsx`
  - Tambahkan bar tautan cepat (`Problem & Solution`, `Key Features`, `Tech Stack`, `Related`) dengan `print:hidden` di bawah header proyek serta `scroll-mt-24` pada masing-masing section agar lompatan anchor tidak tertutup navbar fixed.
- [x] **Focus Trap (`Tab` / `Shift+Tab`) pada Seluruh Modal Dialog**
  - File terkait: `components/shared/CommandPalette.tsx`, `components/project/ScreenshotLightbox.tsx`, `components/shared/KeyboardShortcutsModal.tsx`
  - Terapkan focus trap (`Tab` dan `Shift+Tab` berputar di dalam elemen fokusabel dialog) pada `CommandPalette`, `ScreenshotLightbox`, dan `KeyboardShortcutsModal` agar navigasi keyboard mematuhi pola WCAG dialog sepenuhnya.
- [x] **Removable Active-Filter Chips pada Katalog (`/projects`)**
  - File terkait: `components/project/ProjectsCatalogClient.tsx`
  - Tampilkan chip filter aktif yang dapat dihapus satu per satu (`Query: "..." ×`, `Category: ... ×`, `Featured Only ×`) di baris ringkasan hasil `/projects` sehingga pengguna bisa melepas filter tertentu tanpa me-reset semuanya.
- [x] **Tombol `Clear Draft` & Indikator Batas Karakter Berwarna pada `ContactForm`**
  - File terkait: `components/contact/ContactForm.tsx`
  - Tambahkan tombol `Clear Draft` (muncul saat ada isi form/draf) untuk mengosongkan input dan `sessionStorage` dalam satu klik, serta beri warna peringatan pada penghitung karakter saat mendekati atau melewati batas `3000` karakter.
- [x] **Indikator Jumlah Screenshot (`+N views`) pada `ProjectCard`**
  - File terkait: `components/project/ProjectCard.tsx`
  - Tampilkan badge ringkas jumlah tampilan/screenshot pada `ProjectCard` untuk proyek yang memiliki multi-screenshot `gallery` agar studi kasus dengan galeri visual lebih menonjol di katalog.
- [x] **Optimasi LCP Galeri dengan Prop `priority` Opsional pada `ScreenshotLightbox`**
  - File terkait: `components/project/ScreenshotLightbox.tsx`, `app/projects/[slug]/page.tsx`
  - Jadikan `priority` opsional pada `ScreenshotLightbox` (aktif hanya untuk hero screenshot utama, nonaktif untuk thumbnail galeri di bawah lipatan) agar browser tidak melakukan preload berlebih.
- [x] **ARIA Combobox/Listbox Semantics (`aria-activedescendant`, `role="listbox"`) pada `CommandPalette`**
  - File terkait: `components/shared/CommandPalette.tsx`
  - Lengkapi `CommandPalette` dengan `role="combobox"`, `aria-activedescendant`, `role="listbox"`, dan `role="option"` + `aria-selected` agar screen reader mengumumkan item yang sedang disorot saat navigasi `ArrowUp`/`ArrowDown`.
- [x] **Graceful Image Error Fallback pada `ScreenshotLightbox`**
  - File terkait: `components/project/ScreenshotLightbox.tsx`
  - Tambahkan handler `onError` pada `<Image>` di `ScreenshotLightbox` (thumbnail dan modal zoom) agar menampilkan fallback UI yang rapi bila gambar gagal dimuat.
- [x] **Accessible Results Region & Chip `aria-label` Polish pada `ProjectsCatalogClient`**
  - File terkait: `components/project/ProjectsCatalogClient.tsx`
  - Bungkus daftar hasil proyek dengan `role="region"` + `aria-label="Project results"` dan pastikan setiap tombol chip filter aktif memiliki `aria-label` deskriptif.
- [x] **Pause-on-Focus, `Home`/`End` Keys & `aria-live` pada `ProjectCarousel`**
  - File terkait: `components/project/ProjectCarousel.tsx`
  - Jeda auto-advance `ProjectCarousel` saat menerima fokus keyboard (`onFocusCapture`/`onBlurCapture` selain hover), tambahkan navigasi `Home`/`End` ke slide pertama/terakhir, dan tambahkan pengumuman `aria-live` saat pengguna berpindah slide secara manual.
- [x] **Interactive Tech Tags pada `ProjectCarousel` & Entri Carousel di `CommandPalette`**
  - File terkait: `components/project/ProjectCarousel.tsx`, `components/shared/CommandPalette.tsx`
  - Jadikan `TechBadge` pada slide `ProjectCarousel` dapat diklik menuju `/projects?q=<tag>` dan tambahkan opsi cepat `"Projects (Carousel View)"` (`/projects?view=carousel`) di `CommandPalette`.
- [x] **Graceful Image Error Fallback & Reduced-Motion Initial State pada `ProjectCarousel`**
  - File terkait: `components/project/ProjectCarousel.tsx`
  - Tambahkan handler `onError` (`failedSrc` per slide) pada `<Image>` di `ProjectCarousel` agar menampilkan fallback rapi bila gambar gagal dimuat, serta sinkronkan state awal `isPlaying` dengan `prefers-reduced-motion: reduce` sehingga tombol kontrol konsisten menampilkan `"Paused"`.
- [x] **Deep-Link Slide Awal (`?slide=<slug>`) pada `ProjectCarousel` & `ProjectsCatalogClient`**
  - File terkait: `components/project/ProjectCarousel.tsx`, `components/project/ProjectsCatalogClient.tsx`
  - Dukung parameter URL `?slide=<slug>` untuk langsung membuka slide proyek tertentu saat mengakses `/projects?view=carousel&slide=...` dan perbarui query `slide` secara ringan saat pengguna berpindah slide secara manual.
- [x] **Shortcut `Space`/`P` Play-Pause & Tombol `Copy Slide Link` pada `ProjectCarousel`**
  - File terkait: `components/project/ProjectCarousel.tsx`
  - Dukung tombol `p` / `Space` (saat fokus di container carousel) untuk toggle Play/Pause auto-advance, serta tambahkan tombol `Copy Slide Link` untuk menyalin URL `?view=carousel&slide=<slug>` langsung ke clipboard.
- [x] **Graceful Image Error Fallback pada `ProjectCard`**
  - File terkait: `components/project/ProjectCard.tsx`, `components/project/ProjectCardImage.tsx`
  - Pisahkan komponen client ringan `ProjectCardImage` dengan handler `onError` agar kartu proyek di halaman utama dan katalog `/projects` menampilkan fallback rapi bila thumbnail gagal dimuat.
- [x] **Dokumentasi Pintasan Carousel (`P`/`Space`) di `KeyboardShortcutsModal`**
  - File terkait: `components/shared/KeyboardShortcutsModal.tsx`
  - Perbarui daftar pintasan di `KeyboardShortcutsModal` untuk menyertakan `P` / `Space` (toggle Play/Pause Carousel) serta memperjelas bahwa `←`/`→` dan `Home`/`End` berlaku di Lightbox maupun Carousel.
- [x] **Shortcut `V` Toggle `Grid | Carousel` & Skeleton View Switcher di `/projects`**
  - File terkait: `components/project/ProjectsCatalogClient.tsx`, `app/projects/loading.tsx`
  - Tambahkan pintasan keyboard `v` (saat fokus tidak di elemen form) untuk beralih antara mode `Grid` dan `Carousel` di `/projects` (plus `print:hidden` pada bar filter), serta tambahkan placeholder switcher di `app/projects/loading.tsx` agar transisi tanpa layout shift.
- [x] **Dokumentasi Shortcut `V` di `KeyboardShortcutsModal`**
  - File terkait: `components/shared/KeyboardShortcutsModal.tsx`
  - Tambahkan entri pintasan `V` (*Toggle Grid / Carousel view on Projects catalog*) ke `KeyboardShortcutsModal` agar seluruh pintasan aktif terdokumentasi lengkap.
- [x] **Prefetch Proyek Sebelum/Sesudah (`router.prefetch`) pada `ProjectKeyboardNav`**
  - File terkait: `components/project/ProjectKeyboardNav.tsx`
  - Lakukan `router.prefetch` untuk `previousSlug` dan `nextSlug` di `ProjectKeyboardNav` agar perpindahan antar studi kasus dengan tombol `[` / `]` terasa instan.
- [x] **Quick-Jump 5 Kategori Proyek di `CommandPalette` (`Ctrl+K`)**
  - File terkait: `components/shared/CommandPalette.tsx`
  - Tambahkan grup `"Categories"` di `CommandPalette` (terfilter oleh `query`) sehingga pengguna bisa langsung melompat ke `/projects?category=...` dari `Cmd+K` / `Ctrl+K`.
- [x] **Proportional Domain Breakdown Bar & CTA Link pada Kartu Domain `/about`**
  - File terkait: `app/about/page.tsx`
  - Tambahkan bar proporsi jumlah proyek terhadap total 16 proyek dan tautan CTA `"Explore category →"` pada bagian bawah setiap kartu domain di `/about`.
- [x] **Explicit `motion-reduce:animate-none` pada `ProjectCarousel`/`ScreenshotLightbox` & Test Kategori `CommandPalette`**
  - File terkait: `components/project/ProjectCarousel.tsx`, `components/project/ScreenshotLightbox.tsx`, `tests/portfolio.test.ts`
  - Tambahkan kelas `motion-reduce:animate-none` pada transisi slide `ProjectCarousel` dan modal `ScreenshotLightbox`, serta tambahkan verifikasi grup kategori `CommandPalette` di `tests/portfolio.test.ts`.
- [x] **Aksi `"Search '<query>' in Projects"` di `CommandPalette`**
  - File terkait: `components/shared/CommandPalette.tsx`
  - Saat pengguna mengetik query di `CommandPalette`, tampilkan aksi cepat di bagian bawah untuk langsung membuka `/projects?q=<query>` dengan dukungan navigasi panah dan `Enter`.
- [x] **Screen-Reader `aria-live="polite"` Feedback pada Tombol Copy**
  - File terkait: `components/project/CopyStackButton.tsx`, `components/contact/CopyEmailButton.tsx`, `components/project/ShareProjectButton.tsx`
  - Tambahkan `<span className="sr-only" aria-live="polite">` pada tombol-tombol salin ke clipboard agar pembaca layar mengumumkan konfirmasi saat penyalinan berhasil.
- [x] **Tombol `Copy Filter Link` pada Katalog `/projects`**
  - File terkait: `components/project/ProjectsCatalogClient.tsx`
  - Tambahkan tombol ringkas `Copy Filter Link` (muncul saat ada filter aktif atau mode `Carousel`) dengan feedback visual + `aria-live="polite"` agar pengguna dapat menyalin dan membagikan URL hasil filter `/projects?...` dalam satu klik.
- [x] **`autoComplete="name"` & `autoComplete="email"` (WCAG 1.3.5) pada `ContactForm`**
  - File terkait: `components/contact/ContactForm.tsx`
  - Tambahkan `autoComplete="name"` pada input nama dan `autoComplete="email"` pada input email di `ContactForm` agar autofill browser dan standar aksesibilitas identitas input terpenuhi.
- [x] **Sinkronkan `<Suspense>` Fallback `/projects` & Tambah `aria-keyshortcuts` pada Katalog**
  - File terkait: `app/projects/page.tsx`, `components/project/ProjectsCatalogClient.tsx`
  - Selaraskan `<Suspense fallback>` di `app/projects/page.tsx` dengan skeleton bar filter + view switcher agar bebas layout shift saat hidrasi, serta tambahkan `aria-keyshortcuts="/"` pada input search dan `aria-keyshortcuts="v"` pada view switcher.
- [x] **Shortcut `R` Reset Filters pada Katalog `/projects` & Dokumentasi di `KeyboardShortcutsModal`**
  - File terkait: `components/project/ProjectsCatalogClient.tsx`, `components/shared/KeyboardShortcutsModal.tsx`
  - Tambahkan pintasan `r` (saat `hasActiveFilters` aktif dan fokus tidak di elemen form) untuk me-reset seluruh filter katalog, tambahkan `aria-keyshortcuts="r"` pada tombol Reset, dan dokumentasikan `R` di `KeyboardShortcutsModal`.
- [x] **Keyboard Hint Footer (`↑ ↓ Navigate · Enter Select · Esc Close`) pada `CommandPalette`**
  - File terkait: `components/shared/CommandPalette.tsx`
  - Tambahkan bar petunjuk keyboard ringkas di bagian bawah dialog `CommandPalette` agar navigasi panah dan `Enter` langsung terlihat oleh pengguna.

### 2. Branding & SEO Visual
- [x] **Ganti Favicon Default + Tambah Apple Icon & Web Manifest**
  - File terkait: `app/icon.tsx`, `app/apple-icon.tsx`, `app/manifest.ts` (menghapus starter `app/favicon.ico`)
- [x] **Tambahkan OpenGraph Image untuk Halaman Utama & Katalog**
  - File terkait: `app/opengraph-image.tsx`
- [x] **Tambahkan JSON-LD Structured Data & Canonical URLs**
  - File terkait: `app/layout.tsx`, `app/projects/[slug]/page.tsx`, `app/page.tsx`, `app/projects/page.tsx`, `app/about/page.tsx`, `app/contact/page.tsx`
- [x] **Semantic Breadcrumb Navigation & `BreadcrumbList` / `CollectionPage` / `ProfilePage` JSON-LD**
  - File terkait: `app/projects/[slug]/page.tsx`, `app/projects/page.tsx`, `app/about/page.tsx`
  - Tambahkan navigasi breadcrumb semantik (`Home / Projects / [Category] / [Title]` dengan link kategori ke `/projects?category=...`) beserta JSON-LD `BreadcrumbList` pada `/projects/[slug]`, serta JSON-LD `CollectionPage` pada `/projects` dan `ProfilePage` pada `/about`.
- [x] **Page-Specific `openGraph`/`twitter` Metadata (`/projects`, `/about`, `/contact`) & `llms.txt` Index**
  - File terkait: `app/projects/page.tsx`, `app/about/page.tsx`, `app/contact/page.tsx`, `app/llms.txt/route.ts`
  - Lengkapi metadata `openGraph` dan `twitter` spesifik per halaman pada `/projects`, `/about`, dan `/contact` (agar tidak fallback ke judul/URL root saat dibagikan), serta sediakan endpoint statis `/llms.txt` berisi ringkasan terstruktur ke-16 proyek.
- [x] **PWA `shortcuts` & `categories` pada Web Manifest (`app/manifest.ts`)**
  - File terkait: `app/manifest.ts`
  - Tambahkan `shortcuts` (Projects, About, Contact) dan `categories` pada `app/manifest.ts` untuk meningkatkan dukungan PWA installable.
- [x] **RSS Auto-Discovery `alternates.types` (`app/layout.tsx`) & `ItemList` JSON-LD di `/projects`**
  - File terkait: `app/layout.tsx`, `app/projects/page.tsx`
  - Deklarasikan `alternates: { types: { "application/rss+xml": "/feed.xml" } }` di `app/layout.tsx` untuk auto-discovery RSS oleh browser/reader, dan lengkapi `CollectionPage` JSON-LD di `/projects` dengan `mainEntity` bertipe `ItemList`.
- [x] **Image Sitemap (`images[]`) pada `app/sitemap.ts` & Verifikasi di `tests/portfolio.test.ts`**
  - File terkait: `app/sitemap.ts`, `tests/portfolio.test.ts`
  - Sertakan array `images` (`heroImage` dan `gallery`) pada setiap entri proyek di `app/sitemap.ts` untuk membantu pengindeksan gambar oleh mesin pencari, dan verifikasi di `tests/portfolio.test.ts`.
- [x] **Export `alt` (`og:image:alt` & `twitter:image:alt`) pada OpenGraph Image Routes**
  - File terkait: `app/opengraph-image.tsx`, `app/projects/[slug]/opengraph-image.tsx`
  - Ekspor `alt` pada `app/opengraph-image.tsx` dan `app/projects/[slug]/opengraph-image.tsx` agar Next.js menyertakan metadata `og:image:alt` dan `twitter:image:alt` secara otomatis.
- [x] **Export `viewport` dengan `themeColor` Light & Dark di `app/layout.tsx`**
  - File terkait: `app/layout.tsx`
  - Ekspor `viewport: Viewport` di `app/layout.tsx` dengan `themeColor` adaptif untuk `(prefers-color-scheme: light)` (`#f8fafc`) dan `(prefers-color-scheme: dark)` (`#050816`) agar bilah alamat browser mobile selaras dengan tema.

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
- [x] **Tambahkan HTTP Security Headers di `next.config.ts`**
  - File terkait: `next.config.ts`
- [x] **Tambahkan Related Projects (Proyek Sejenis) di Detail Proyek**
  - File terkait: `app/projects/[slug]/page.tsx`
- [x] **Akses Command Palette di Mobile & Tablet**
  - File terkait: `components/shared/CommandPalette.tsx`, `components/layout/navbar.tsx`
- [x] **Tambahkan Dynamic Per-Project OpenGraph Image (`app/projects/[slug]/opengraph-image.tsx`)**
  - File terkait: `app/projects/[slug]/opengraph-image.tsx`, `app/projects/[slug]/page.tsx`
- [x] **Tambahkan Tombol Floating Back-to-Top (`ScrollToTop`)**
  - File terkait: `components/shared/ScrollToTop.tsx`, `app/layout.tsx`
- [x] **Tambahkan Endpoint Health Check (`app/api/health/route.ts`) & Catatan Privasi (`/contact`)**
  - File terkait: `app/api/health/route.ts`, `app/contact/page.tsx`
- [x] **Konfigurasi AVIF/WebP Image Optimization di `next.config.ts` & Perluasan Automated Asset/Schema Tests**
  - File terkait: `next.config.ts`, `tests/phase9.test.ts`
  - Aktifkan `images: { formats: ["image/avif", "image/webp"] }` dan header `X-DNS-Prefetch-Control` di `next.config.ts`, serta perluas `tests/phase9.test.ts` untuk memverifikasi keberadaan seluruh file `gallery` image di `public/` dan konsistensi metadata proyek.
- [x] **Hardening HTTP Headers (`Content-Security-Policy` & `Strict-Transport-Security`) & Verifikasi `/llms.txt`**
  - File terkait: `next.config.ts`, `tests/phase9.test.ts`
  - Tambahkan header `Content-Security-Policy` (kompatibel dengan SSG `next-themes` & JSON-LD) dan `Strict-Transport-Security` di `next.config.ts`, serta tambahkan pengujian di `tests/phase9.test.ts` untuk memvalidasi output endpoint `/llms.txt`.
- [x] **Static `/projects.json` Portfolio Feed & Tautan `/llms.txt` di Footer**
  - File terkait: `app/projects.json/route.ts`, `components/layout/footer.tsx`, `tests/phase9.test.ts`
  - Sediakan endpoint statis `/projects.json` berisi indeks publik ke-16 proyek (slug, title, category, tagline, tags, techStack), tambahkan tautan ringan ke `/llms.txt` di footer, dan validasi `/projects.json` di `tests/phase9.test.ts`.
- [x] **Static `/feed.xml` (RSS 2.0 Feed) & Validasi di Test Suite**
  - File terkait: `app/feed.xml/route.ts`, `components/layout/footer.tsx`, `tests/portfolio.test.ts`
  - Sediakan endpoint statis RSS 2.0 `/feed.xml` untuk ke-16 proyek (dengan XML escaping yang aman), tambahkan tautan `/feed.xml` yang halus di footer, dan tambahkan pengujian di `tests/portfolio.test.ts`.
- [x] **Header `Cache-Control: no-store` pada `/api/health` & Pengujian Health/Manifest di Test Suite**
  - File terkait: `app/api/health/route.ts`, `tests/portfolio.test.ts`
  - Tambahkan header `Cache-Control: no-store` pada response `app/api/health/route.ts` agar status health check tidak pernah di-cache oleh CDN/proxy, dan tambahkan pengujian untuk `GET` `/api/health` serta `manifest()` di `tests/portfolio.test.ts`.
- [x] **Verifikasi Security Headers, `images.formats` & URL Invariants di `tests/portfolio.test.ts`**
  - File terkait: `tests/portfolio.test.ts`
  - Tambahkan skenario uji di `tests/portfolio.test.ts` untuk memastikan `next.config.ts` menyertakan header keamanan (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options`) dan format `image/avif` + `image/webp`, serta memvalidasi seluruh `demoUrl`/`githubUrl` bernilai `#` atau `https://`.
- [x] **Bounded Map & Stale-Entry Pruning pada Rate Limiter (`lib/rate-limit.ts`)**
  - File terkait: `lib/rate-limit.ts`, `tests/portfolio.test.ts`
  - Tambahkan pembersihan otomatis entri kedaluwarsa dan batas kapasitas `Map` pada `lib/rate-limit.ts` agar penggunaan memori tetap terkendali pada proses jangka panjang, serta tambahkan skenario uji di `tests/portfolio.test.ts`.
- [x] **Pengujian `generateStaticParams()` & `generateMetadata()` Detail Proyek di `tests/portfolio.test.ts`**
  - File terkait: `tests/portfolio.test.ts`
  - Tambahkan skenario uji di `tests/portfolio.test.ts` untuk memverifikasi `generateStaticParams()` menghasilkan 16 slug dan `generateMetadata()` mengembalikan canonical URL, judul OG, serta fallback `"Project Not Found"` untuk slug tidak valid.
- [x] **Pengujian Server Action `submitContactInquiry` & Batas 3000 Karakter di `tests/portfolio.test.ts`**
  - File terkait: `tests/portfolio.test.ts`
  - Tambahkan skenario uji untuk memverifikasi penolakan honeypot, error validasi field, serta batas maksimal `3000` karakter pada `contactSchema` dan `submitContactInquiry` tanpa memerlukan `RESEND_API_KEY`.
- [x] **Root Error Boundary (`app/global-error.tsx`) & Verifikasi Error/404 Exports di `tests/portfolio.test.ts`**
  - File terkait: `app/global-error.tsx`, `tests/portfolio.test.ts`
  - Tambahkan `app/global-error.tsx` (dengan `<html>`/`<body>`, tombol `Try Again`, dan tautan ke `/`) sebagai fallback tingkat root layout di Next.js App Router, serta verifikasi eksistensi dan ekspor `app/error.tsx`, `app/global-error.tsx`, dan `app/not-found.tsx` di `tests/portfolio.test.ts`.
- [x] **Verifikasi Canonical URL & Carousel Integration di `tests/portfolio.test.ts`**
  - File terkait: `tests/portfolio.test.ts`
  - Tambahkan skenario uji di `tests/portfolio.test.ts` untuk memvalidasi konsistensi URL kanonis antara `sitemap.ts`, `feed.xml`, dan `projects.json`, serta memastikan `ProjectCarousel` dan mode `?view=carousel` terintegrasi di `ProjectsCatalogClient`.
- [x] **Unit Tests untuk `trapDialogFocus` (`lib/focus-trap.ts`) & `cn` (`lib/utils.ts`) di `tests/portfolio.test.ts`**
  - File terkait: `tests/portfolio.test.ts`
  - Tambahkan pengujian perilaku `trapDialogFocus` (wrap `Tab` / `Shift+Tab`, mengabaikan tombol non-Tab, aman terhadap container `null`) dan utilitas `cn` di `tests/portfolio.test.ts`.
- [x] **Verifikasi Kelengkapan `llms.txt`, `projects.json` & Pintasan di `tests/portfolio.test.ts`**
  - File terkait: `tests/portfolio.test.ts`
  - Tambahkan skenario uji di `tests/portfolio.test.ts` untuk memastikan `/llms.txt` dan `/projects.json` memuat seluruh 16 proyek beserta URL yang valid, dan `KeyboardShortcutsModal` mendokumentasikan pintasan aktif.
- [x] **Verifikasi Metadata SEO Seluruh Rute Utama (`/`, `/projects`, `/about`, `/contact`) di `tests/portfolio.test.ts`**
  - File terkait: `tests/portfolio.test.ts`
  - Tambahkan skenario uji di `tests/portfolio.test.ts` yang memvalidasi `metadata` pada `app/page.tsx`, `app/projects/page.tsx`, `app/about/page.tsx`, dan `app/contact/page.tsx` (memastikan `title`, `description`, `alternates.canonical`, dan `openGraph` terisi lengkap).
- [x] **Verifikasi `viewport`, `og:image:alt` & Konten Studi Kasus di `tests/portfolio.test.ts`**
  - File terkait: `tests/portfolio.test.ts`
  - Tambahkan skenario uji di `tests/portfolio.test.ts` untuk memverifikasi ekspor `viewport` di `app/layout.tsx`, ekspor `alt` pada OpenGraph image routes, serta kelengkapan `tagline`, `overview`, dan `highlights` pada ke-16 proyek.
- [x] **Verifikasi `autoComplete`, `aria-keyshortcuts` & Aksi Search `CommandPalette` di `tests/portfolio.test.ts`**
  - File terkait: `tests/portfolio.test.ts`
  - Tambahkan skenario uji di `tests/portfolio.test.ts` untuk memastikan `ContactForm` menyertakan `autoComplete="name"` & `autoComplete="email"`, `ProjectsCatalogClient` menyertakan `aria-keyshortcuts`, dan `CommandPalette` menyertakan aksi pencarian ke `/projects?q=`.
- [x] **Verifikasi `ProjectCarousel` `?slide=`, `ProjectKeyboardNav` Prefetch & Shortcut `R` di `tests/portfolio.test.ts`**
  - File terkait: `tests/portfolio.test.ts`
  - Tambahkan skenario uji di `tests/portfolio.test.ts` yang memverifikasi dukungan `?slide=` & `P`/`Space` pada `ProjectCarousel`, pemanggilan `router.prefetch` di `ProjectKeyboardNav`, serta dokumentasi pintasan `R` di `KeyboardShortcutsModal`.

---

## Cycle 8 — Iteration 1 Improvements

- [x] **Quick-Jump Pill `#visual-gallery` pada Detail Studi Kasus (`app/projects/[slug]/page.tsx`)**
  - File terkait: `app/projects/[slug]/page.tsx`
  - Tambahkan `id="visual-gallery"` + `scroll-mt-24` pada seksi *Visual Gallery* serta tautan pill `Visual Gallery` pada nav `"Case study sections"` saat proyek memiliki `gallery` screenshot.
- [x] **ARIA `aria-haspopup="dialog"` & `aria-expanded` pada Trigger Modal (`CommandPalette`, `KeyboardShortcutsModal`, `ScreenshotLightbox`)**
  - File terkait: `components/shared/CommandPalette.tsx`, `components/shared/KeyboardShortcutsModal.tsx`, `components/project/ScreenshotLightbox.tsx`
  - Tambahkan `aria-haspopup="dialog"` dan `aria-expanded={open}` / `aria-expanded={isOpen}` pada tombol pemicu ketiga modal agar assistive technology mengetahui status terbuka/tertutup dialog.
- [x] **Deterministic `lastModified` pada `app/sitemap.ts` & Verifikasi di `tests/portfolio.test.ts`**
  - File terkait: `app/sitemap.ts`, `tests/portfolio.test.ts`
  - Hitung `lastModified` rute statis di `app/sitemap.ts` dari tanggal `updatedAt || createdAt` terbaru pada `getPublishedProjects()` (alih-alih `new Date()`) agar output `sitemap.xml` deterministik antar build, dan verifikasi di `tests/portfolio.test.ts`.

---

## Cycle 8 — Iteration 2 Improvements

- [x] **WAI-ARIA Slide Semantics (`role="group"`, `aria-roledescription="slide"`) pada `ProjectCarousel`**
  - File terkait: `components/project/ProjectCarousel.tsx`
  - Tambahkan `role="group"`, `aria-roledescription="slide"`, dan `aria-label` berformat `"{index} of {total}: {title}"` pada kontainer slide aktif di `ProjectCarousel` sesuai pola WAI-ARIA Carousel.
- [x] **RFC 2822 `<pubDate>` & `<lastBuildDate>` pada RSS Feed (`app/feed.xml/route.ts`)**
  - File terkait: `app/feed.xml/route.ts`
  - Sertakan `<pubDate>` per item (dari `updatedAt || createdAt`) dan `<lastBuildDate>` deterministik pada `<channel>` di `app/feed.xml/route.ts` agar feed reader dapat mengurutkan pembaruan dengan akurat.
- [x] **Daftar Machine-Readable Endpoints di `app/llms.txt/route.ts` & Verifikasi di `tests/portfolio.test.ts`**
  - File terkait: `app/llms.txt/route.ts`, `tests/portfolio.test.ts`
  - Tambahkan seksi `## Machine-Readable Endpoints` (`/projects.json`, `/feed.xml`, `/sitemap.xml`) di `app/llms.txt/route.ts`, serta verifikasi `<pubDate>`/`<lastBuildDate>` pada `/feed.xml` dan `aria-roledescription="slide"` pada `ProjectCarousel` di `tests/portfolio.test.ts`.

---

## Cycle 8 — Iteration 3 Improvements

- [x] **Clickable Slide Dots pada Modal `ScreenshotLightbox`**
  - File terkait: `components/project/ScreenshotLightbox.tsx`
  - Tambahkan indikator dot yang dapat diklik di bagian bawah modal `ScreenshotLightbox` saat `slides.length > 1` (dengan `aria-label` dan status aktif) agar pengguna dapat melompat langsung ke screenshot tertentu.
- [x] **Schema.org `SearchAction` pada `WebSite` JSON-LD (`app/layout.tsx`)**
  - File terkait: `app/layout.tsx`
  - Lengkapi `WebSite` JSON-LD di `app/layout.tsx` dengan `potentialAction` bertipe `SearchAction` (`target: "${siteUrl}/projects?q={search_term_string}"`) untuk mendukung integrasi pencarian katalog oleh mesin pencari.
- [x] **Header `Cache-Control` pada Static Feeds (`/projects.json`, `/feed.xml`, `/llms.txt`) & Verifikasi di `tests/portfolio.test.ts`**
  - File terkait: `app/projects.json/route.ts`, `app/feed.xml/route.ts`, `app/llms.txt/route.ts`, `tests/portfolio.test.ts`
  - Tambahkan header `Cache-Control: public, max-age=3600, stale-while-revalidate=86400` pada ketiga endpoint feed statis, dan verifikasi header tersebut beserta `SearchAction` JSON-LD di `tests/portfolio.test.ts`.

---

## Cycle 8 — Iteration 4 Improvements

- [x] **Tautan Cepat `Browse Carousel` pada Seksi Featured di Halaman Utama (`app/page.tsx`)**
  - File terkait: `app/page.tsx`
  - Tambahkan tombol/pill ringkas `Browse Carousel` (`/projects?view=carousel`) di sebelah `View All Archive` pada seksi *Featured Case Studies* di `app/page.tsx` agar showcase carousel interaktif langsung dapat diakses dari beranda.
- [x] **Per-Project `keywords` & `openGraph.publishedTime`/`modifiedTime` di `generateMetadata()` (`app/projects/[slug]/page.tsx`)**
  - File terkait: `app/projects/[slug]/page.tsx`
  - Sertakan `keywords` (`[...project.tags, project.category, "Aljaffarsyah Labs"]`) serta `publishedTime` dan `modifiedTime` pada `openGraph` (`type: "article"`) di `generateMetadata()` untuk memperkaya metadata SEO tiap studi kasus.
- [x] **Explicit `motion-reduce:animate-none` pada Loading Skeletons & Verifikasi `keywords`/`publishedTime` di `tests/portfolio.test.ts`**
  - File terkait: `app/projects/loading.tsx`, `app/projects/[slug]/loading.tsx`, `app/about/loading.tsx`, `app/contact/loading.tsx`, `tests/portfolio.test.ts`
  - Tambahkan `motion-reduce:animate-none` pada elemen `animate-pulse` di seluruh `loading.tsx`, serta verifikasi `keywords` dan `openGraph.publishedTime` dari `generateMetadata()` di `tests/portfolio.test.ts`.

---

## Cycle 8 — Iteration 5 Improvements

- [x] **ARIA `aria-pressed` & Pintasan Keyboard `T` pada `ThemeToggle` (plus Dokumentasi di `KeyboardShortcutsModal`)**
  - File terkait: `components/shared/ThemeToggle.tsx`, `components/shared/KeyboardShortcutsModal.tsx`
  - Tambahkan `aria-pressed={isDark}` serta `aria-keyshortcuts="t"` pada `ThemeToggle`, dukung pintasan tombol `t` (saat tidak fokus di input/modal) untuk beralih tema Light/Dark, dan dokumentasikan `T` di `KeyboardShortcutsModal`.
- [x] **Enrich `SoftwareApplication` JSON-LD (`keywords`, `datePublished`, `dateModified`) & `ReadingProgressBar` Reduced-Motion**
  - File terkait: `app/projects/[slug]/page.tsx`, `components/project/ReadingProgressBar.tsx`
  - Sertakan `keywords`, `datePublished`, dan `dateModified` pada `SoftwareApplication` JSON-LD di `/projects/[slug]`, serta tambahkan `motion-reduce:transition-none` pada `ReadingProgressBar`.
- [x] **Verifikasi `ThemeToggle` `aria-pressed`, `ReadingProgressBar` & `SoftwareApplication` JSON-LD di `tests/portfolio.test.ts`**
  - File terkait: `tests/portfolio.test.ts`
  - Tambahkan skenario uji di `tests/portfolio.test.ts` untuk memastikan `ThemeToggle` menyertakan `aria-pressed`, `KeyboardShortcutsModal` mendokumentasikan `T`, `ReadingProgressBar` menyertakan `motion-reduce:transition-none`, dan `SoftwareApplication` JSON-LD menyertakan `datePublished` serta `keywords`.

---

## Cycle 9 — Iteration 1 Improvements

- [x] **Auto-Close Mobile Drawer pada Perubahan Route & `aria-expanded` di `Navbar`**
  - File terkait: `components/layout/navbar.tsx`
  - Tutup drawer mobile (`setIsOpen(false)`) otomatis saat `pathname` berubah (mis. navigasi back/forward atau lewat `CommandPalette`), serta tambahkan `aria-expanded={isOpen}` pada tombol menu mobile dan `print:hidden` pada `<header>`.
- [x] **Schema.org `ContactPage` JSON-LD pada Halaman Kontak (`app/contact/page.tsx`)**
  - File terkait: `app/contact/page.tsx`
  - Tambahkan `<script type="application/ld+json">` bertipe `ContactPage` di `app/contact/page.tsx` agar seluruh rute utama (`/`, `/projects`, `/projects/[slug]`, `/about`, `/contact`) memiliki structured data Schema.org yang lengkap.
- [x] **Verifikasi `ContactPage` JSON-LD, `Navbar` Drawer Reset & `lib/projects.ts` Edge Cases di `tests/portfolio.test.ts`**
  - File terkait: `tests/portfolio.test.ts`
  - Tambahkan skenario uji di `tests/portfolio.test.ts` untuk memverifikasi `ContactPage` JSON-LD di `app/contact/page.tsx`, reset drawer mobile di `Navbar`, serta edge case `getProjectBySlug("")` dan urutan `order` proyek yang monotonik.

---

## Cycle 9 — Iteration 2 Improvements

- [x] **Dynamic Project Count, `print:hidden` & `motion-reduce:animate-none` pada `Footer` dan Status Badge Beranda**
  - File terkait: `components/layout/footer.tsx`, `app/page.tsx`
  - Ganti angka statis `"16"` di `Footer` dengan `getPublishedProjects().length`, tambahkan `print:hidden` pada `<footer>`, serta tambahkan `motion-reduce:animate-none` pada titik status `animate-pulse` di `Footer` dan `app/page.tsx`.
- [x] **Pill Ringkasan `Highlights & Tech Count` pada Header Detail Studi Kasus (`app/projects/[slug]/page.tsx`)**
  - File terkait: `app/projects/[slug]/page.tsx`
  - Tampilkan pill ringkas yang dihitung langsung dari data nyata (`{highlights.length} highlights · {totalTechCount} technologies`) di baris badge metadata `/projects/[slug]` untuk memberi gambaran cepat cakupan studi kasus.
- [x] **Verifikasi `Footer` Dynamic Count, `motion-reduce:animate-none` Status Dots & Tech/Highlight Counts di `tests/portfolio.test.ts`**
  - File terkait: `tests/portfolio.test.ts`
  - Tambahkan skenario uji di `tests/portfolio.test.ts` untuk memastikan `Footer` memakai `getPublishedProjects().length` dan `print:hidden`, titik status beranda/footer menyertakan `motion-reduce:animate-none`, serta setiap proyek memiliki total item `techStack` >= 3.

---

## Cycle 9 — Iteration 3 Improvements

- [x] **Tooltip Pintasan pada View Switcher/Reset (`ProjectsCatalogClient`) & `overscroll-contain` pada Modal**
  - File terkait: `components/project/ProjectsCatalogClient.tsx`, `components/shared/CommandPalette.tsx`
  - Tambahkan `title` petunjuk pintasan pada tombol `Grid` (`V`), `Carousel` (`V`), dan `Reset` (`R`) di `ProjectsCatalogClient`, serta tambahkan `aria-keyshortcuts="Control+k Meta+k"` pada trigger `CommandPalette` dan `overscroll-contain` pada daftar hasil yang dapat di-scroll.
- [x] **Metadata `404` (`robots: { index: false, follow: true }`) pada `app/not-found.tsx`**
  - File terkait: `app/not-found.tsx`
  - Ekspor `metadata: Metadata` dengan `title: "Page Not Found"` dan `robots: { index: false, follow: true }` di `app/not-found.tsx` agar halaman 404 memiliki judul tab yang jelas dan tidak terindeks mesin pencari.
- [x] **Verifikasi `not-found.tsx` Metadata, `CommandPalette` `aria-keyshortcuts` & `overscroll-contain` di `tests/portfolio.test.ts`**
  - File terkait: `tests/portfolio.test.ts`
  - Tambahkan skenario uji di `tests/portfolio.test.ts` untuk memverifikasi `metadata` pada `app/not-found.tsx` (`robots.index === false`), `aria-keyshortcuts` dan `overscroll-contain` pada `CommandPalette`, serta tooltip pintasan di `ProjectsCatalogClient`.

---

## Cycle 9 — Iteration 4 Improvements

- [x] **Tautan `"View in Carousel"` Deep-Link pada Detail Studi Kasus (`app/projects/[slug]/page.tsx`)**
  - File terkait: `app/projects/[slug]/page.tsx`
  - Tambahkan tautan ringkas `"View in Carousel"` (`/projects?view=carousel&slide=${project.slug}`) pada baris navigasi kembali di `/projects/[slug]` agar pengunjung dapat langsung membuka proyek tersebut dalam mode Carousel.
- [x] **`aria-keyshortcuts="?"` & `overscroll-contain` Responsif pada `KeyboardShortcutsModal` dan `ScreenshotLightbox`**
  - File terkait: `components/shared/KeyboardShortcutsModal.tsx`, `components/project/ScreenshotLightbox.tsx`
  - Tambahkan `aria-keyshortcuts="?"` pada tombol pemicu `KeyboardShortcutsModal` serta `max-h-[85vh] overflow-y-auto overscroll-contain` agar modal tetap nyaman di layar ponsel pendek tanpa scroll-chaining.
- [x] **Verifikasi `View in Carousel` Deep-Link & `KeyboardShortcutsModal` A11y di `tests/portfolio.test.ts`**
  - File terkait: `tests/portfolio.test.ts`
  - Tambahkan skenario uji di `tests/portfolio.test.ts` untuk memverifikasi tautan `/projects?view=carousel&slide=` pada `app/projects/[slug]/page.tsx` serta `aria-keyshortcuts="?"` dan `overscroll-contain` pada `KeyboardShortcutsModal`.

---

## Cycle 9 — Iteration 5 Improvements

- [x] **ARIA `aria-pressed`, `aria-keyshortcuts` & `aria-live` Copy Feedback pada `ProjectCarousel`**
  - File terkait: `components/project/ProjectCarousel.tsx`
  - Tambahkan `<span className="sr-only" aria-live="polite">` pada tombol `Copy Slide Link` di `ProjectCarousel`, serta tambahkan `aria-pressed={isPlaying}` dan `aria-keyshortcuts="p Space"` pada tombol Play/Pause auto-advance.
- [x] **ARIA `aria-keyshortcuts="["` & `aria-keyshortcuts="]"` pada Kartu Navigasi Prev/Next (`app/projects/[slug]/page.tsx`)**
  - File terkait: `app/projects/[slug]/page.tsx`
  - Tambahkan `aria-keyshortcuts="["` pada kartu tautan *Previous Project* dan `aria-keyshortcuts="]"` pada kartu tautan *Next Project* di `/projects/[slug]` agar pembaca layar mengumumkan pintasan navigasinya.
- [x] **Verifikasi `ProjectCarousel` ARIA Controls & Prev/Next `aria-keyshortcuts` di `tests/portfolio.test.ts`**
  - File terkait: `tests/portfolio.test.ts`
  - Tambahkan skenario uji di `tests/portfolio.test.ts` untuk memverifikasi `aria-pressed={isPlaying}`, `aria-keyshortcuts="p Space"`, dan `aria-live="polite"` pada `ProjectCarousel`, serta `aria-keyshortcuts="["` / `"]"` pada `app/projects/[slug]/page.tsx`.
