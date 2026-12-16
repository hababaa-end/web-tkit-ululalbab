/* ==========================================================================
   KB - TKIT Ulul Albab | Konfigurasi Data Terpusat (Rebrand-Ready)
   Edit file ini untuk memperbarui data sekolah, nomor WA, PPDB, guru, galeri,
   atau saat menyesuaikan template untuk sekolah TKIT/PAUD lainnya.
   ========================================================================== */

window.SCHOOL_DATA = {
  identity: {
    shortName: 'KB – TKIT Ulul Albab',
    fullName: 'Kelompok Bermain & Taman Kanak-kanak Islam Terpadu Ulul Albab',
    yayasan: 'Yayasan Ulul Albab Nganjuk',
    network: 'Anggota Jaringan Sekolah Islam Terpadu (JSIT) Indonesia',
    npsnTK: '69765399',
    npsnKB: '69765583',
    tagline: "Tumbuh Ceria, Berakhlak Qur'ani, Siap Jadi Generasi Ulul Albab",
    address: 'Gg. Pudak No. 20 RT.02/RW.18, Lambangkuning, Kec. Kertosono, Kab. Nganjuk, Jawa Timur',
    city: 'Kertosono, Kab. Nganjuk',
    whatsappNumber: '6285693111207', // Format internasional tanpa '+' atau '0'
    whatsappDisplay: '+62 856-9311-1207',
    email: 'tkitululalbab.lb@gmail.com',
    operationalHours: 'Senin – Jumat, 07.00 – 13.00 WIB (Kantor)',
    learningType: 'Program Reguler (Non-Fullday)',
    mapQuery: 'Lambangkuning, Kertosono, Nganjuk, Jawa Timur',
    social: {
      instagram: '@tkitululalbab.kertosono',
      youtube: 'TKIT Ulul Albab Official',
      facebook: 'KB-TKIT Ulul Albab Kertosono'
    }
  },

  ppdb: {
    academicYear: '2027/2028',
    announcementText: 'PPDB Tahun Ajaran 2027/2028 Gelombang 1 Dibuka — Program Reguler KB, TK A & TK B!',
    activeWave: 'Gelombang 1 (Kuota Terbatas)',
    waves: [
      {
        name: 'Gelombang 1',
        status: 'Dibuka',
        isOpen: true,
        period: '1 Desember 2026 – 31 Maret 2027',
        quota: 'Tersedia untuk KB, TK A & TK B',
        benefit: 'Prioritas pemilihan kelas & layanan konsultasi kesiapan belajar bersama Bunda Guru.'
      },
      {
        name: 'Gelombang 2',
        status: 'Akan Datang',
        isOpen: false,
        period: '1 April 2027 – 30 Juni 2027',
        quota: 'Dibuka selama kuota kelas masih tersedia',
        benefit: 'Penutupan lebih awal apabila kapasitas rombongan belajar telah terpenuhi.'
      }
    ],
    requirements: [
      'Mengisi formulir pendaftaran online melalui website atau langsung di kantor sekolah.',
      'Fotokopi Akta Kelahiran calon peserta didik (2 lembar).',
      'Fotokopi Kartu Keluarga (KK) terbaru (2 lembar).',
      'Fotokopi KTP Ayah dan Ibu / Wali murid (masing-masing 1 lembar).',
      'Pas foto berwarna anak ukuran 3×4 cm (4 lembar, latar belakang bebas rapi).',
      'Usia minimal per Juli 2027: KB (3–4 tahun), TK A (4–5 tahun), TK B (5–6 tahun).'
    ]
  },

  classes: [
    {
      id: 'kb',
      badge: 'Kelompok Bermain',
      title: 'Kelas KB (Playgroup)',
      age: 'Usia 3 – 4 Tahun',
      schedule: 'Senin – Jumat • 07.30 – 11.00 WIB',
      mode: 'Program Reguler (Non-Fullday)',
      desc: 'Stimulasi motorik halus & kasar, kemandirian awal, sosialisasi ceria, pengenalan huruf hijaiyah & doa harian melalui bermain bermakna.',
      styleClass: 'class-card--kb'
    },
    {
      id: 'tka',
      badge: 'TK Kelompok A',
      title: 'Kelas TK A',
      age: 'Usia 4 – 5 Tahun',
      schedule: 'Senin – Jumat • 07.30 – 11.30 WIB',
      mode: 'Program Reguler (Non-Fullday)',
      desc: 'Penguatan akhlak & pembiasaan ibadah (wudhu & Dhuha), hafalan surat pendek Juz 30, eksplorasi sentra kreatif, serta kesiapan literasi numerasi.',
      styleClass: 'class-card--tka'
    },
    {
      id: 'tkb',
      badge: 'TK Kelompok B',
      title: 'Kelas TK B',
      age: 'Usia 5 – 6 Tahun',
      schedule: 'Senin – Jumat • 07.30 – 11.30 WIB',
      mode: 'Program Reguler (Non-Fullday)',
      desc: 'Pemantapan kematangan emosi, kemandirian, kepercayaan diri, tahfidz pilihan, serta persiapan transisi ceria menuju jenjang SD/SDIT.',
      styleClass: 'class-card--tkb'
    }
  ],

  facilities: [
    {
      title: 'Ruang Kelas Ceria & Nyaman',
      desc: 'Ruang belajar terang, berventilasi baik, tertata aman dengan sudut sentra yang memantik rasa ingin tahu anak.',
      image: 'assets/images/facility-class.jpg'
    },
    {
      title: 'Area Bermain Ramah Anak',
      desc: 'Wahana bermain outdoor & indoor yang terawat untuk melatih ketangkasan motorik kasar, keberanian, dan kerja sama.',
      image: 'assets/images/facility-play.jpg'
    },
    {
      title: 'APE Edukatif & Pojok Baca',
      desc: 'Koleksi balok konstruksi, puzzle, buku cerita Islami bergambar, dan media sensori untuk mendukung pembelajaran aktif.',
      image: 'assets/images/facility-lego.jpg'
    },
    {
      title: 'Zona Ibadah & Panggung Ekspresi',
      desc: 'Area praktik wudhu ramah anak, ruang sholat Dhuha bersama, serta panggung mini untuk melatih keberanian tampil.',
      image: 'assets/images/facility-perform.jpg'
    }
  ],

  gallery: [
    {
      id: 1,
      title: 'Sentra Seni & Mewarnai Ceria',
      category: 'Belajar & Sentra',
      desc: 'Melatih motorik halus, fokus, dan imajinasi warna anak melalui kegiatan menggambar dan mewarnai bersama.',
      image: 'assets/images/gallery-drawing.jpg'
    },
    {
      id: 2,
      title: 'Eksplorasi Cat Air & Kreativitas',
      category: 'Belajar & Sentra',
      desc: 'Anak-anak bebas berekspresi dengan media lukis aman dalam suasana kelas yang hangat dan penuh apresiasi.',
      image: 'assets/images/gallery-painting.jpg'
    },
    {
      id: 3,
      title: "Belajar Mengaji & Cinta Al-Qur'an",
      category: "Ibadah & Qur'ani",
      desc: "Pembiasaan mengenal huruf hijaiyah, muroja'ah surat pendek Juz 30, dan adab membaca Al-Qur'an sejak dini.",
      image: 'assets/images/gallery-quran.jpg'
    },
    {
      id: 4,
      title: 'Sentra Balok & Pemecahan Masalah',
      category: 'Belajar & Sentra',
      desc: 'Menyusun bangunan dan pola bersama teman melatih logika matematika awal sekaligus sikap saling berbagi.',
      image: 'assets/images/gallery-blocks.jpg'
    },
    {
      id: 5,
      title: 'Bermain Aktif di Taman Sekolah',
      category: 'Outing & Ceria',
      desc: 'Aktivitas fisik di ruang terbuka membantu tumbuh kembang otot, keseimbangan, dan keceriaan anak setiap pagi.',
      image: 'assets/images/gallery-playground.jpg'
    },
    {
      id: 6,
      title: 'Outing Class & Mengenal Alam',
      category: 'Outing & Ceria',
      desc: 'Belajar langsung di luar kelas menumbuhkan rasa syukur atas ciptaan Allah SWT sekaligus pengalaman nyata yang berkesan.',
      image: 'assets/images/gallery-outdoor.jpg'
    }
  ],

  testimonials: [
    {
      quote: 'Alhamdulillah sejak sekolah di TKIT Ulul Albab, anak saya jadi semangat bangun pagi. Di rumah sudah terbiasa baca doa sebelum makan, salam saat masuk rumah, dan hafalannya bertambah tanpa merasa terbebani.',
      name: 'Bunda Rina Kusuma',
      role: 'Wali Murid Kelas TK B',
      avatar: 'assets/images/avatar-parent1.jpg'
    },
    {
      quote: 'Program regulernya pas sekali buat keluarga kami karena siang anak masih punya waktu berkualitas di rumah. Bunda-bunda gurunya sabar, komunikatif di grup kelas, dan suasananya terasa sangat Islami.',
      name: 'Bunda Nadia Prasetyo',
      role: 'Wali Murid Kelas TK A',
      avatar: 'assets/images/avatar-parent2.jpg'
    },
    {
      quote: 'Awalnya si kecil pemalu saat masuk Kelompok Bermain. Berkat pendekatan sentra yang ceria dan penuh kasih sayang, sekarang jauh lebih percaya diri, mau berbagi dengan teman, dan makin mandiri.',
      name: 'Ayah Fajar Hidayat',
      role: 'Wali Murid Kelas KB',
      avatar: 'assets/images/avatar-parent3.jpg'
    }
  ],

  orgStructure: {
    yayasan: {
      role: 'Pembina & Penyelenggara',
      name: 'Pengurus Yayasan Ulul Albab',
      unit: 'Yayasan Ulul Albab Nganjuk',
      avatar: 'assets/images/avatar-yayasan.jpg'
    },
    kepalaSekolah: {
      role: 'Kepala Sekolah',
      name: 'Ustadzah Siti Aminah, S.Pd.AUD',
      unit: 'Pimpinan KB – TKIT Ulul Albab',
      avatar: 'assets/images/avatar-kepsek.jpg'
    },
    administrasi: [
      {
        role: 'Tata Usaha & Admin PPDB',
        name: 'Ustadzah Nurul Hidayati, S.Pd',
        unit: 'Layanan Orang Tua & Pendaftaran',
        avatar: 'assets/images/avatar-guru1.jpg'
      },
      {
        role: 'Bendahara & Sarpras',
        name: 'Ustadzah Rahmawati, S.E',
        unit: 'Keuangan & Fasilitas Sekolah',
        avatar: 'assets/images/avatar-guru2.jpg'
      }
    ],
    guru: [
      {
        role: 'Wali Kelas KB',
        name: 'Ustadzah Aisyah Putri, S.Pd',
        unit: 'Kelompok Bermain (3–4 Tahun)',
        avatar: 'assets/images/avatar-guru3.jpg'
      },
      {
        role: 'Wali Kelas TK A',
        name: 'Ustadzah Dewi Kartika, S.Pd.I',
        unit: 'TK Kelompok A (4–5 Tahun)',
        avatar: 'assets/images/avatar-guru4.jpg'
      },
      {
        role: 'Wali Kelas TK B',
        name: 'Ustadzah Fitria Handayani, S.Pd',
        unit: 'TK Kelompok B (5–6 Tahun)',
        avatar: 'assets/images/avatar-guru1.jpg'
      },
      {
        role: 'Koordinator Tahfidz & Adab',
        name: 'Ustadzah Khadijah Salma, S.Ag',
        unit: "Pembinaan Al-Qur'an & Ibadah",
        avatar: 'assets/images/avatar-guru2.jpg'
      }
    ]
  },

  dailyRoutine: [
    {
      time: '07.15 – 07.30 WIB',
      title: 'Penyambutan Pagi (Morning Greeting)',
      desc: 'Bunda Guru menyambut anak di gerbang dengan senyum, salam, sapa, dan pengecekan kesiapan pagi.'
    },
    {
      time: '07.30 – 08.00 WIB',
      title: 'Ikrar, Senam Ceria & Doa Pagi',
      desc: 'Gerak motorik ringan, menyanyikan lagu ceria Islami, ikrar anak sholih, dan doa memulai belajar.'
    },
    {
      time: '08.00 – 08.45 WIB',
      title: 'Pembiasaan Ibadah & Tahfidz',
      desc: "Praktik wudhu, sholat Dhuha berjamaah, muroja'ah surat pendek Juz 30, hadits pilihan, dan doa harian."
    },
    {
      time: '08.45 – 10.00 WIB',
      title: 'Kegiatan Sentra & Bermain Bermakna',
      desc: 'Belajar aktif sesuai Kurikulum Merdeka & JSIT: sentra balok, seni, persiapan, peran, dan bahan alam.'
    },
    {
      time: '10.00 – 10.30 WIB',
      title: 'Cuci Tangan & Makan Bekal Sehat',
      desc: 'Pembiasaan adab makan (duduk, tangan kanan, berdoa) dan bermain bebas terawasi bersama teman.'
    },
    {
      time: '10.30 – 11.30 WIB',
      title: 'Recalling, Pesan Moral & Pulang',
      desc: 'Mengulas kegiatan hari ini, doa pulang, dan penjemputan tertib (KB pulang 11.00 WIB, TK A & B pukul 11.30 WIB).'
    }
  ],

  faqs: [
    {
      q: 'Berapa usia minimal pendaftaran untuk kelas KB, TK A, dan TK B?',
      a: 'Per Juli tahun ajaran baru: Kelompok Bermain (KB) untuk usia 3–4 tahun, TK A untuk usia 4–5 tahun, dan TK B untuk usia 5–6 tahun. Jika usia anak berada di perbatasan bulan, silakan konsultasikan dengan admin PPDB via WhatsApp.'
    },
    {
      q: 'Apakah KB – TKIT Ulul Albab menyediakan program fullday?',
      a: 'Saat ini KB – TKIT Ulul Albab menyelenggarakan Program Reguler (Non-Fullday) pada hari Senin–Jumat, mulai pukul 07.30–11.00 WIB untuk KB dan 07.30–11.30 WIB untuk TK A & TK B agar anak tetap memiliki waktu istirahat dan bonding optimal bersama keluarga di rumah.'
    },
    {
      q: 'Apakah calon siswa harus sudah bisa membaca, menulis, atau berhitung (calistung)?',
      a: 'Tidak perlu. Di KB – TKIT Ulul Albab tidak ada tes calistung untuk masuk sekolah. Pembelajaran literasi dan numerasi awal dikenalkan secara bertahap melalui metode bermain bermakna sesuai tahap perkembangan anak usia dini.'
    },
    {
      q: 'Apa keunggulan sekolah yang tergabung dalam jaringan JSIT Indonesia?',
      a: 'Sebagai anggota Jaringan Sekolah Islam Terpadu (JSIT) Indonesia, kurikulum kami memadukan Kurikulum Merdeka dengan standar mutu kekhasan SIT—menekankan pembinaan akhlak mulia, pembiasaan ibadah sejak dini, lingkungan islami (Biah Sholihah), serta kemitraan aktif antara guru dan orang tua.'
    },
    {
      q: 'Bagaimana cara mendapatkan informasi rincian biaya pendidikan?',
      a: 'Ayah & Bunda dapat langsung mengisi formulir pendaftaran online di halaman ini atau klik tombol WhatsApp Admin PPDB. Tim kami akan mengirimkan brosur rincian biaya serta menjadwalkan kunjungan survei sekolah.'
    }
  ]
};
