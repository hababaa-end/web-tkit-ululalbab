# Ringkasan Pembangunan Website — KB – TKIT Ulul Albab

- **Tanggal:** 16 Desember 2026
- **Direktori Proyek:** `D:\Project\web-tkit-ululalbab`
- **Tech Stack:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Status:** Prototipe Selesai & Telah Melalui Revisi UI/UX

---

## 1. Tujuan Proyek & Brainstorming Awal
- Membangun website profil sekolah dan pendaftaran peserta didik baru (**PPDB Online**) untuk **KB – TKIT Ulul Albab** (naungan **Yayasan Ulul Albab Nganjuk** serta tergabung dalam **Jaringan Sekolah Islam Terpadu / JSIT Indonesia**).
- Dirancang sebagai produk komersial siap jual dengan arsitektur modular (*rebrand-ready*) tanpa ketergantungan framework atau biaya server, sehingga mudah disesuaikan untuk sekolah PAUD/TKIT lain.
- Menekankan dua fokus utama:
  1. **Membangun kepercayaan orang tua (*trust*):** menampilkan legalitas, afiliasi JSIT Indonesia, struktur organisasi & tenaga pendidik, fasilitas ramah anak, dan dokumentasi kegiatan.
  2. **Konversi PPDB yang praktis:** formulir pendaftaran online yang otomatis menyusun pesan terformat rapi dan langsung terkirim ke WhatsApp Admin.

---

## 2. Arsitektur Halaman & Spesifikasi Fitur (`PRD.md`)
Website terdiri dari **3 halaman utama** ditambah **1 halaman brosur digital siap cetak**:

1. **`index.html` (Beranda / Landing Page):**
   - *Top Announcement Bar* status PPDB & *Sticky Navbar* responsif.
   - *Hero Section* dengan lencana resmi JSIT Indonesia, judul utama, tombol CTA ganda (Daftar PPDB & Tanya via WhatsApp), serta foto keceriaan anak dalam bingkai awan (*cloud mask*).
   - Strip statistik beranimasi (*counter*), preview profil sekolah (*paper-craft card*), program unggulan dengan *tilted sticker pills*, dan 3 kartu jenjang kelas (**KB, TK A, dan TK B — Program Reguler / Non-Fullday**).
   - Seksi fasilitas ramah anak, galeri kegiatan dengan filter kategori (`Semua`, `Belajar & Sentra`, `Ibadah & Qur'ani`, `Outing & Ceria`) + *Lightbox* interaktif, carousel testimoni wali murid, banner CTA PPDB, peta lokasi Kertosono, dan tombol WhatsApp melayang.
2. **`tentang.html` (Tentang Kami):**
   - Profil & legalitas lembaga (NPSN TK `69765399` & KB `69765583`), Sambutan Kepala Sekolah, Visi & Misi, serta blok khusus **Standar Mutu & Logo Resmi JSIT Indonesia** (pendekatan *TERPADU*, internalisasi Qur'ani, *Biah Sholihah*, dan sinergi orang tua).
   - **Struktur Organisasi & Tenaga Pendidik responsif:** bagan hierarki bertingkat di desktop (Yayasan → Kepala Sekolah → Tata Usaha/Bendahara → Wali Kelas KB, TK A, TK B & Koordinator Tahfidz) yang otomatis beradaptasi menjadi susunan kartu vertikal di layar ponsel.
   - Timeline rutinitas harian anak untuk program reguler (07.15–11.30 WIB).
3. **`ppdb.html` (PPDB Online):**
   - Jadwal Gelombang 1 & 2, perbandingan syarat usia & jam belajar untuk kelas KB (3–4 tahun), TK A (4–5 tahun), dan TK B (5–6 tahun) reguler, alur pendaftaran 4 langkah, serta daftar dokumen persyaratan.
   - Kartu unduh brosur digital dan **formulir pendaftaran online** dengan validasi real-time yang otomatis membuat link pesan WhatsApp terformat + tombol *Salin Format Pendaftaran*.
   - FAQ *accordion* interaktif untuk menjawab pertanyaan umum orang tua.
4. **`brosur.html` (Brosur Digital PPDB A4):**
   - Halaman ringkasan info PPDB siap cetak atau simpan ke PDF (`window.print()`).

---

## 3. Sistem Desain, Motion & Pengadaan Aset
- **Gaya Visual:** *Playful Modern Paper-Craft* — memadukan blok warna hijau pekat bertepi bawah bergelombang (*wavy divider*), bingkai foto berbentuk awan, kartu bergaya kertas potong (*paper-craft*), lencana stiker miring (*tilted pill badges*), dan ornamen *doodle* SVG melayang.
- **Palet Warna (Proporsi 60-30-10):**
  - **Dasar (60%):** Putih & Krem Hangat (`#FFFFFF`, `#FFFDF7`, `#F3FAF6`)
  - **Primer 1 (20%):** Hijau Zamrud JSIT (`#146C43`, `#1FA866`)
  - **Primer 2 (10%):** Oranye Ceria (`#F97316`)
  - **Aksen (5%):** Kuning Hangat (`#FACC15`)
  - **Teks & Kontras (5%):** Hitam Charcoal (`#18181B`)
- **Tipografi:** `Fredoka` untuk judul (*display*) dan `Plus Jakarta Sans` untuk teks isi (*body*).
- **Arsitektur Rebranding:** Token warna/font dipusatkan di `css/variables.css`, sedangkan seluruh data sekolah, kontak WA, jadwal PPDB, struktur guru, galeri, testimoni, dan FAQ dipusatkan di `js/school-data.js`.
- **Aset Lokal:**
  - Logo custom SVG KB – TKIT Ulul Albab (`assets/svg/logo-tkit-ululalbab.svg`).
  - Logo resmi JSIT Indonesia (`assets/images/logo-jsit.png`) dan 21 foto kegiatan, ruang kelas, area bermain, serta avatar ramah diunduh dan disimpan lokal di `assets/images/`.

---

## 4. Iterasi Revisi UI & UX yang Diterapkan
1. **Hero Desktop 2 Kolom & Perbesaran Bingkai Foto Awan:**
   - Pada layar desktop (`> 980px`), tata letak hero diubah dari 1 kolom terpusat menjadi **2 kolom sejajar** (teks & CTA di kiri, foto berbingkai awan yang diperbesar hingga `max-width: 675px` di kanan) agar proporsi lebih padat tanpa ruang kosong berlebih, sementara tampilan mobile/tablet tetap menumpuk terpusat.
2. **Navbar Transparan & Perluasan Menu Navigasi:**
   - Navbar dibuat **transparan (*frosted glass*)** saat berada di atas hero dan otomatis bertransisi menjadi **putih solid berbayang** ketika halaman digulir.
   - Menu navigasi diperluas dan disinkronkan di seluruh halaman menjadi 6 tautan: **Beranda**, **Program**, **Galeri**, **Kontak**, **Tentang Kami**, dan **PPDB**, dilengkapi *scroll-spy* indikator aktif pada halaman utama.

---

## 5. Struktur Direktori Proyek
```text
D:\Project\web-tkit-ululalbab\
├── PRD.md
├── RINGKASAN_PERCAKAPAN.md
├── index.html
├── tentang.html
├── ppdb.html
├── brosur.html
├── css/
│   ├── variables.css
│   ├── base.css
│   ├── animations.css
│   └── components.css
├── js/
│   ├── school-data.js
│   ├── main.js
│   └── ppdb.js
└── assets/
    ├── svg/
    │   └── logo-tkit-ululalbab.svg
    └── images/          (logo-jsit.png + 21 foto lokal)
```
