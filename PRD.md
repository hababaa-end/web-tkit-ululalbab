# Product Requirements Document (PRD)
## Website Profil & PPDB Online — KB & TKIT Ulul Albab

- **Versi Dokumen:** 1.0
- **Tanggal:** 16 Desember 2026
- **Direktori Proyek:** `D:\Project\web-tkit-ululalbab`
- **Tech Stack:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Tujuan Komersial:** Website prototipe siap pakai untuk ditawarkan/dijual kepada TKIT Ulul Albab serta dirancang modular (*rebrand-ready*) agar mudah disesuaikan untuk sekolah TKIT/PAUD lainnya.

---

## 1. Ringkasan Eksekutif & Tujuan Produk

Website **KB & TKIT Ulul Albab** dirancang sebagai pusat informasi digital dan gerbang pendaftaran peserta didik baru (PPDB) yang ramah bagi orang tua, ceria khas dunia anak, namun tetap modern, profesional, dan mencerminkan standar mutu **Jaringan Sekolah Islam Terpadu (JSIT) Indonesia**.

### Tujuan Utama
1. **Membangun Kepercayaan Orang Tua (*Trust*):** Menampilkan profil sekolah, legalitas, afiliasi JSIT Indonesia, struktur organisasi & tenaga pendidik, fasilitas, serta aktivitas harian secara transparan.
2. **Mempermudah Konversi PPDB:** Menyediakan informasi pendaftaran kelas **KB, TK A, dan TK B (Program Reguler / Non-Fullday)** beserta formulir pendaftaran online yang otomatis terformat dan langsung terkirim ke WhatsApp Admin.
3. **Siap Jual & Mudah Dikelola (*Maintainable & Rebrandable*):** Tanpa ketergantungan framework berat atau biaya server. Data sekolah dan variabel warna dipisahkan ke file terpusat agar mudah diperbarui atau dijual ulang.

---

## 2. Identitas Sekolah & Data Awal (Sementara / Demo Realistis)

Data di bawah diambil dari referensi publik Kemendikdasmen & standar mutu JSIT Indonesia sebagai pengisi sementara agar tampilan demo terlihat nyata dan meyakinkan. Seluruh data dapat diubah sewaktu-waktu melalui satu file (`js/school-data.js`).

| Atribut | Nilai Sementara (Demo) |
| :--- | :--- |
| **Nama Sekolah** | KB – TKIT Ulul Albab |
| **Yayasan Penyelenggara** | Yayasan Ulul Albab Nganjuk |
| **Afiliasi Jaringan** | Anggota Jaringan Sekolah Islam Terpadu (**JSIT Indonesia**) |
| **NPSN** | TKIT: `69765399` • KB: `69765583` |
| **Alamat** | Gg. Pudak No. 20 RT.02/RW.18, Lambangkuning, Kec. Kertosono, Kab. Nganjuk, Jawa Timur |
| **Jenjang / Program** | **KB (Kelompok Bermain)**, **TK A**, **TK B** — *Program Reguler (Non-Fullday)* |
| **Jam Belajar (Placeholder)** | Senin – Jumat, pukul 07.30 – 11.00 WIB (KB) / 07.30 – 11.30 WIB (TK A & TK B) |
| **Kontak Admin WA (Placeholder)** | `+62 856-9311-1207` (dapat diganti ke nomor admin aktif) |
| **Email (Placeholder)** | `tkitululalbab.lb@gmail.com` |
| **Tagline** | *"Tumbuh Ceria, Berakhlak Qur'ani, Siap Jadi Generasi Ulul Albab"* |

---

## 3. Target Pengguna

1. **Orang Tua / Wali Calon Murid (Pengguna Utama):** Mayoritas mengakses melalui smartphone (mobile-first). Mencari sekolah PAUD/TK yang aman, Islami, ceria, jelas jam belajarnya (non-fullday), serta proses daftar yang cepat lewat WhatsApp.
2. **Pihak Sekolah / Yayasan (Pembeli Produk):** Membutuhkan tampilan website yang modern, elegan, menonjolkan kredibilitas JSIT Indonesia, serta mudah diperbarui tanpa keahlian pemrograman rumit.

---

## 4. Arsitektur Halaman & Spesifikasi Fitur (3 Halaman)

Website terdiri dari **3 halaman utama** dengan navigasi konsisten (*Top Announcement Bar*, *Sticky Navbar*, *Floating WhatsApp Button*, dan *Footer*).

### Komponen Global (Muncul di Semua Halaman)
- **Top Announcement Bar:** Pita pengumuman tipis di bagian paling atas (*"PPDB Tahun Ajaran 2027/2028 Gelombang 1 Dibuka — KB, TK A & TK B!"*) dengan tautan langsung ke `ppdb.html`.
- **Navbar Sticky & Responsif:** Logo SVG TKIT Ulul Albab + nama sekolah, menu navigasi (`Beranda`, `Tentang Kami`, `PPDB`), dan tombol CTA oranye **"Daftar PPDB"** (dengan menu *hamburger* rapi di mobile).
- **Floating WhatsApp Button:** Tombol mengambang di pojok kanan bawah untuk konsultasi cepat ke admin sekolah.
- **Footer:** Logo sekolah & badge JSIT Indonesia, ringkasan singkat, navigasi cepat, jam operasional, alamat lengkap, kontak WA/Email, serta tautan media sosial.

---

### Halaman 1: Beranda / Landing Page (`index.html`)
Memuat gambaran lengkap sekolah dan *preview* seluruh halaman agar pengunjung bisa memahami sekolah secara utuh cukup dari halaman utama.

1. **Hero Section (Blok Hijau Pekat + Bingkai Awan):**
   - Badge kredibilitas: Logo/Lencana **Anggota Jaringan JSIT Indonesia**.
   - Headline ceria & tegas + subheadline singkat tentang program KB, TK A & TK B reguler.
   - Dual CTA: **"Daftar PPDB Sekarang"** (oranye, ke `ppdb.html`) & **"Tanya via WhatsApp"** (putih/kuning).
   - Foto utama keceriaan anak-anak dalam **bingkai bentuk awan (*cloud mask*)** bertepi putih tebal, dikelilingi ornamen *doodle* SVG melayang, dengan pinggiran bawah blok hero bergelombang (*wavy edge*).
2. **Statistik Singkat / Trust Strip:**
   - 4 angka sorotan dengan animasi *counter*: Program Jenjang (`KB, TK A & B`), Kurikulum (`Merdeka + JSIT`), Pembiasaan (`Tahfidz & Adab`), dan Rasio Pendampingan Ramah Anak.
3. **Preview Profil Sekolah (*Scalloped Card*):**
   - Ringkasan filosofi pendidikan KB & TKIT Ulul Albab di bawah Yayasan Ulul Albab Nganjuk & standar mutu JSIT Indonesia.
   - Foto kegiatan guru & anak, disertai tombol **"Kenali Kami Lebih Dekat →"** menuju `tentang.html`.
4. **Program Unggulan & Jenjang Kelas (*Tilted Pill Badges*):**
   - Seksi ala *"What We Offer"* dengan kartu *scalloped* dan **lencana stiker miring warna-warni** (*Tahfidz Juz 30 & Doa Harian*, *Kurikulum Merdeka + Khas JSIT*, *Pembiasaan Ibadah & Adab*, *Fun Learning & Sentra*, *Outing Class & Market Day*, *Program Reguler Ramah Keluarga*).
   - 3 Kartu ringkas jenjang kelas: **KB (3–4 Tahun)**, **TK A (4–5 Tahun)**, dan **TK B (5–6 Tahun)** lengkap dengan jam belajar reguler (non-fullday).
5. **Fasilitas Sekolah:**
   - Grid kartu visual fasilitas ramah anak (Ruang Kelas Ceria, Area Bermain Outdoor, Pojok Baca & APE Edukatif, Tempat Wudhu & Ibadah Anak, Lingkungan Aman & Asri).
6. **Preview Galeri Kegiatan (Filter Kategori + Lightbox):**
   - Tab filter interaktif: `Semua`, `Belajar & Sentra`, `Ibadah & Qur'ani`, `Outing & Ceria`.
   - Klik foto membuka modal **Lightbox** layar penuh dengan keterangan kegiatan dan tombol next/prev.
7. **Testimoni Wali Murid (Carousel Interaktif):**
   - Kartu testimoni bergaya *scalloped/postage-stamp* di tengah dengan preview kartu kiri-kanan mengintip, foto avatar, kutipan orang tua, dan tombol panah bulat hijau/oranye untuk geser.
8. **Preview Banner CTA PPDB (Blok Hijau Bergelombang):**
   - Blok warna pekat bergelombang dengan ornamen *doodle* bintang & zig-zag.
   - Ringkasan jadwal gelombang aktif + kuota terbatas untuk KB, TK A, dan TK B, disertai tombol **"Lihat Syarat & Daftar PPDB"** (`ppdb.html`) dan **"Chat Admin WA"**.
9. **Lokasi & Kontak Cepat:**
   - Embed peta lokasi wilayah Kertosono, Nganjuk + kartu alamat, jam operasional, dan kontak admin.

---

### Halaman 2: Tentang Kami (`tentang.html`)
Memberikan informasi mendalam untuk membangun kepercayaan orang tua.

1. **Page Header Bergelombang:** Judul halaman, breadcrumb, dan ringkasan identitas sekolah.
2. **Profil & Sejarah Singkat:** Penjelasan jati diri KB – TKIT Ulul Albab di bawah naungan Yayasan Ulul Albab Nganjuk serta legalitas resmi (NPSN KB & TKIT, status sekolah).
3. **Sambutan Kepala Sekolah:** Foto/avatar Kepala Sekolah dalam bingkai lembut + pesan hangat untuk orang tua.
4. **Visi & Misi Sekolah:** Ditampilkan dalam kartu modern yang kontras (kartu Visi disorot warna hijau/kuning, daftar Misi terstruktur dengan ikon).
5. **Standar Mutu & Kekhasan JSIT Indonesia:**
   - Menampilkan **Logo resmi JSIT Indonesia** (diunduh lokal).
   - Penjelasan singkat nilai khas SIT: pendekatan pembelajaran *TERPADU*, pembiasaan ibadah (Dhuha, doa harian, salam, adab), internalisasi nilai Qur'ani, dan kemitraan erat guru–orang tua (*Biah Sholihah*).
6. **Struktur Organisasi & Tenaga Pendidik (Responsif):**
   - **Tampilan Desktop:** Bagan hierarki visual bertingkat yang rapi:
     - Tingkat 1: **Pembina / Pengurus Yayasan Ulul Albab Nganjuk**
     - Tingkat 2: **Kepala Sekolah**
     - Tingkat 3: **Administrasi / Tata Usaha & Bendahara**
     - Tingkat 4: **Tim Guru & Wali Kelas** (Wali Kelas KB, Wali Kelas TK A, Wali Kelas TK B, Guru Pendamping & Tahfidz)
   - **Tampilan Mobile:** Otomatis beradaptasi menjadi susunan kartu vertikal bertingkat dengan konektor rapi agar tetap nyaman dibaca di layar HP.
7. **Detail Kurikulum & Rutinitas Harian (Reguler / Non-Fullday):**
   - Timeline kegiatan harian anak dari penyambutan pagi (*morning greeting*), ikrar & doa, pembiasaan ibadah, kegiatan sentra/bermain bermakna, makan bekal bersama (*adab makan*), hingga penjemputan siang.
8. **CTA Penutup:** Ajakan melihat informasi PPDB (`ppdb.html`).

---

### Halaman 3: PPDB Online (`ppdb.html`)
Halaman khusus informasi teknis pendaftaran dan konversi langsung ke WhatsApp.

1. **Page Header PPDB:** Status pendaftaran aktif (misal: *Gelombang 1 Dibuka*), tahun ajaran, dan tombol lompat cepat (*scroll*) ke formulir pendaftaran.
2. **Jadwal & Gelombang Pendaftaran:** Kartu informasi Gelombang 1 & Gelombang 2 (tanggal, status buka/akan datang, dan catatan kuota).
3. **Program Kelas & Persyaratan (KB, TK A, TK B — Reguler):**
   - Tab/kartu perbandingan usia minimal, jadwal jam belajar reguler (non-fullday), serta daftar dokumen persyaratan (Fotokopi Akta Kelahiran, Fotokopi Kartu Keluarga, Pas Foto anak, dll.).
4. **Alur Pendaftaran (4 Langkah):**
   - Visual *step-by-step*: (1) Isi Formulir Online → (2) Kirim & Konfirmasi via WhatsApp Admin → (3) Kunjungan / Observasi Sekolah & Penyerahan Berkas → (4) Daftar Ulang & Diterima.
5. **Unduh Brosur PPDB:**
   - Kartu khusus berisi tombol **"Unduh / Cetak Brosur PPDB"** (menghasilkan/membuka brosur digital siap cetak yang sudah berisi ringkasan program & kontak).
6. **Formulir Pendaftaran Online → WhatsApp Otomatis:**
   - Field input:
     - Nama Lengkap Calon Siswa *(wajib)*
     - Nama Panggilan *(wajib)*
     - Pilihan Program Kelas: `KB (Kelompok Bermain)` / `TK A` / `TK B` *(wajib)*
     - Jenis Kelamin: `Laki-laki` / `Perempuan` *(wajib)*
     - Tempat & Tanggal Lahir *(wajib)*
     - Nama Orang Tua / Wali *(wajib)*
     - Nomor WhatsApp Orang Tua *(wajib)*
     - Alamat Singkat *(wajib)*
     - Catatan / Pertanyaan Tambahan *(opsional)*
   - Validasi input real-time di sisi klien (pesan error ramah jika ada kolom wajib kosong).
   - **Aksi Utama:** Menyusun teks pesan pendaftaran rapi (lengkap dengan salam *"Assalamu'alaikum Wr. Wb."* dan rincian data) lalu membuka `https://wa.me/<nomor_admin>?text=<pesan_terencode>`.
   - **Aksi Pendukung:** Tombol **"Salin Format Pendaftaran"** (*copy to clipboard* dengan notifikasi toast) untuk pengguna desktop yang ingin menempel manual.
7. **FAQ PPDB (Accordion Interaktif):**
   - Menjawab pertanyaan umum: usia minimal KB/TK A/TK B, jam pulang reguler (penegasan non-fullday), apakah anak harus sudah bisa calistung, seragam & kegiatan harian, serta cara menanyakan rincian biaya ke admin.

---

## 5. Sistem Desain Visual (*Playful Modern Paper-Craft*)

Mengadaptasi gaya referensi visual yang ceria, bersih, dan modern dengan karakter kertas potong (*paper-craft*), bentuk organik, dan ornamen *doodle*.

### 5.1 Palet Warna (Proporsi 60-30-10)
| Peran | Nama Warna | Hex | Penggunaan Utama |
| :--- | :--- | :--- | :--- |
| **Dasar (60%)** | Pure White & Warm Cream | `#FFFFFF`, `#FFFDF7`, `#F6FAF7` | Background halaman, isi kartu *scalloped*, ruang napas (*whitespace*). |
| **Primer 1 (20%)** | Hijau Zamrud JSIT | `#146C43` (Deep), `#1FA866` (Fresh), `#E6F5ED` (Soft Tint) | Background Hero, Banner CTA PPDB, aksen JSIT, struktur bagan, ikon utama. |
| **Primer 2 (10%)** | Oranye Ceria | `#F97316` (Primary), `#EA580C` (Hover), `#FFF2E8` (Soft Tint) | Tombol CTA utama (*Daftar PPDB*), highlight kartu program, stiker, interaksi aktif. |
| **Aksen (5%)** | Kuning Hangat | `#FACC15` (Bright), `#FEF3C7` (Soft) | Ornamen *doodle* bintang/kilau, lencana JSIT/unggulan, stiker miring, aksen angka. |
| **Teks & Kontras (5%)** | Charcoal Black & Slate | `#18181B` (Heading), `#3F3F46` (Body), `#71717A` (Muted) | Tipografi judul tegas, teks isi mudah dibaca, garis/bayangan aksen modern. |

### 5.2 Tipografi (Google Fonts)
- **Display / Headings:** `Fredoka` (Bobot 600–700) — membulat, tebal, ceria, sangat cocok untuk nuansa TK modern.
- **Body / UI Text:** `Plus Jakarta Sans` (Bobot 400–700) — bersih, modern, sangat nyaman dibaca pada paragraf panjang dan layar HP.

### 5.3 Elemen Visual Khas
- **SVG Wave & Scalloped Dividers:** Pemisah antar-bagian berbentuk gelombang mulus dan pinggiran kartu bergelombang (*postage-stamp feel*).
- **Cloud-Masked Hero Photo:** Foto anak di hero menggunakan `clip-path` / SVG mask berbentuk awan dengan garis tepi putih tebal.
- **Tilted Sticker Pills:** Lencana program unggulan dengan rotasi ringan (`-3deg` s.d. `+3deg`) yang merata saat di-hover.
- **Branding & Logo:**
  - **Logo TKIT Ulul Albab:** Dibuat dalam format **SVG custom** yang tajam (perpaduan palet hijau, oranye, kuning dengan motif ceria/buku/bintang Islami).
  - **Logo JSIT Indonesia:** Diunduh dari sumber resmi di web (`jsit.id` / aset PNG/SVG resmi JSIT Indonesia) dan disimpan lokal di `assets/images/`.

---

## 6. Spesifikasi Animasi & Motion

Seluruh animasi dibangun secara ringan dengan **CSS3 Animations/Transitions** + **Vanilla JS `IntersectionObserver`** (tanpa library berat) serta menghormati preferensi aksesibilitas `@media (prefers-reduced-motion: reduce)`.

1. **Floating Doodles:** Ornamen bintang, awan, pensil, dan garis zig-zag melayang pelan (`translateY` + rotasi halus).
2. **Staggered Scroll Reveal:** Kartu, stiker miring, galeri, dan blok struktur organisasi muncul bertahap (*fade-up + slight spring scale*) saat masuk viewport.
3. **Micro-Interactions:**
   - Tombol CTA efek *tactile bounce* & pergeseran bayangan saat hover/active.
   - Stiker program miring meluruskan sudutnya (`rotate(0deg) scale(1.05)`) saat di-hover.
   - Gambar galeri efek *gentle zoom* halus.
4. **Animated Number Counter:** Angka statistik di Landing Page menghitung naik saat pertama kali terlihat.
5. **Smooth Carousel, Accordion & Lightbox:** Transisi geser halus pada testimoni, buka-tutup halus pada FAQ, dan efek *zoom-in* pada Lightbox galeri.

---

## 7. Arsitektur Teknis & Struktur Direktori

Dirancang modular agar mudah dibaca, tidak berulang, dan mudah di-*rebrand* untuk dijual ke sekolah lain.

```text
D:\Project\web-tkit-ululalbab\
├── PRD.md                      # Dokumen spesifikasi produk (file ini)
├── index.html                  # Halaman 1: Beranda (Landing Page lengkap)
├── tentang.html                # Halaman 2: Tentang Kami & Struktur Organisasi
├── ppdb.html                   # Halaman 3: Info PPDB & Formulir WhatsApp
├── brosur.html                 # Brosur PPDB digital siap cetak / simpan PDF
├── css/
│   ├── variables.css           # Token warna, font, radius, shadow (pusat rebranding)
│   ├── base.css                # Reset, tipografi, layout container, utilitas
│   ├── components.css          # Navbar, scalloped cards, cloud mask, timeline, org chart, form, modal
│   └── animations.css          # Keyframes floating doodles, scroll reveal, hover motion
├── js/
│   ├── school-data.js          # Konfigurasi terpusat (profil, WA, jadwal PPDB, struktur, galeri, testimoni, FAQ)
│   ├── main.js                 # Navbar mobile, render data dinamis, scroll reveal, counter, carousel, lightbox, FAQ
│   └── ppdb.js                 # Validasi formulir PPDB, generator pesan WA, copy-to-clipboard
└── assets/
    ├── svg/
    │   └── logo-tkit-ululalbab.svg   # Logo SVG custom TKIT Ulul Albab
    └── images/
        ├── logo-jsit.png             # Logo resmi JSIT Indonesia (unduh lokal)
        ├── hero-kids.jpg             # Foto utama Hero (anak-anak ceria)
        ├── about-learning.jpg        # Foto preview profil & kegiatan belajar
        ├── gallery-*.jpg             # 6–8 foto kegiatan (belajar, ibadah, outing, bermain)
        ├── facility-*.jpg            # Foto fasilitas ruang kelas & area bermain
        └── avatar-*.jpg              # Foto/avatar ramah untuk struktur guru & testimoni
```

---

## 8. Strategi Pengadaan Aset Media

Saat tahap implementasi dimulai:
1. **Logo JSIT Indonesia:** Mencari dan mengunduh logo resmi JSIT Indonesia dari situs web resmi/publik ke `assets/images/logo-jsit.png`.
2. **Foto Stok Bebas Royalti:** Mencari dan mengunduh foto berkualitas tinggi (dari Pexels/Unsplash/Pixabay) bertema anak-anak usia dini belajar, bermain, mewarnai, kegiatan bersama guru, serta ruang kelas TK yang cerah, lalu menyimpannya secara lokal di `assets/images/` agar web berjalan 100% stabil offline maupun online.
3. **Logo TKIT & Doodles:** Dibuat langsung dalam format SVG tajam (`assets/svg/` dan inline SVG) sesuai palet hijau-oranye-kuning-hitam.
4. **Brosur PPDB:** Menyediakan halaman `brosur.html` yang didesain seperti brosur lipat/poster A4 siap cetak (`window.print()` → Save as PDF) sehingga tombol *"Unduh Brosur"* benar-benar berfungsi saat demo ke klien.

---

## 9. Standar Kualitas, Responsivitas & SEO

- **Mobile-First & Responsive Breakpoints:** Tampil optimal di HP (`360px–480px`), Tablet (`768px`), dan Desktop (`1024px–1440px+`).
- **Performa:** Gambar dioptimasi ukuran file-nya, menggunakan `loading="lazy"` untuk foto di bawah lipatan (*below the fold*).
- **SEO Lokal Dasar:** Tag `<title>`, `<meta name="description">`, Open Graph (untuk preview cantik saat link dibagikan di grup WhatsApp orang tua), dan semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).
- **Aksesibilitas:** Kontras teks terhadap latar memenuhi standar keterbacaan, atribut `alt` deskriptif di semua gambar, serta navigasi keyboard untuk modal Lightbox dan FAQ.

---

## 10. Rencana Tahapan Eksekusi (Setelah PRD Disetujui)

1. **Tahap 1 — Pengadaan Aset:** Membuat logo SVG TKIT Ulul Albab, mengunduh logo resmi JSIT Indonesia, serta mengunduh & memverifikasi seluruh foto stok lokal ke `assets/images/`.
2. **Tahap 2 — Fondasi Desain & Data:** Membangun `css/variables.css`, `css/base.css`, `css/components.css`, `css/animations.css`, dan `js/school-data.js`.
3. **Tahap 3 — Pembangunan Halaman:** Membangun `index.html`, `tentang.html`, `ppdb.html`, `brosur.html`, serta skrip interaktif `js/main.js` dan `js/ppdb.js`.
4. **Tahap 4 — Pengujian Visual & Fungsional:** Membuka seluruh halaman di browser lokal (desktop & mobile), menguji animasi, filter galeri, lightbox, carousel testimoni, struktur organisasi responsif, validasi formulir PPDB → link WhatsApp, serta mengambil screenshot untuk inspeksi visual.
