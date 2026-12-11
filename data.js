const SITE_DATA = {
  // 1. IDENTITAS & KONTAK (Muncul di Navbar & Footer semua halaman)
  identitas: {
    namaSingkat: "OSIS SMEKMA",
    namaLengkap: "Organisasi Siswa Intra Sekolah SMK Negeri 1 Martapura",
    deskripsiFooter: "Wadah resmi aspirasi, kreativitas, dan pengembangan kepemimpinan siswa SMK Negeri 1 Martapura.",
    logoUrl: "img/logo-osis.PNG",
    alamat: "Jl. Pendidikan / Jl. Sekumpul No. 79, Mentaos, Kec. Martapura, Kab. Banjar, Kalimantan Selatan 70614",
    kontak: [
      { nama: "Rehan", nomor: "0877-6424-3143", wa: "6287764243143" },
      { nama: "Bila", nomor: "0838-2202-4301", wa: "6283822024301" }
    ],
    email: "osissmekma79@gmail.com",
    webSekolahLabel: "Website Resmi SMKN 1 Martapura",
    webSekolahUrl: "https://smkn1martapura.sch.id/",
    copyright: "© 2026 OSIS SMK Negeri 1 Martapura. All Rights Reserved.",
    sosmed: {
      spotify: "https://open.spotify.com/show/7IFo4pUH39v5aPV0mPetXz",
      tiktok: "https://www.tiktok.com/@osissmekma_?is_from_webapp=1&sender_device=pc",
      instagram: "https://www.instagram.com/osismpk.smekma?utm_source=ig_web_button_share_sheet&evlk=ZDNlZDc0MzIxNw==",
      youtube: "https://www.youtube.com/@officialosissmekma3387",
    }
  },

  // 2. HALAMAN BERANDA
  beranda: {
    heroJudul: "Selamat datang di Website Kami",
    heroSubjudul: "Wadah aspirasi dan kolaborasi siswa untuk mengembangkan potensi serta menciptakan lingkungan sekolah yang lebih baik.",
    heroBg: "img/fotbar-osis.jpg",
    programUnggulan: [],
    beritaTerkini: [],
    statistik: [
      { ikon: "fa-user-graduate", angka: 45, label: "Pengurus OSIS" },
      { ikon: "fa-sitemap", angka: 10, label: "Seksi Bidang" },
      { ikon: "fa-calendar-check", angka: 24, label: "Program Kerja" },
      { ikon: "fa-bullhorn", angka: 4, label: "Kanal Aspirasi" }
    ]
  },

  // 3. HALAMAN TENTANG KAMI (VISI & MISI)
  tentang: {
    headerBg: "img/header-tiap-halaman.jpg",
    visi: "Mewujudkan siswa-siswi SMKN 1 Martapura yang ASIK (Aktif, Sinergis, Inovatif, dan Kreatif) melalui OSIS.",
    misi: [
      "Membangun sistem kerja OSIS yang terarah, komunikatif, dan bertanggung jawab.",
      "Meningkatkan kemandirian dan kerja sama.",
      "Melanjutkan, mengevaluasi, dan mengembangkan program kerja agar lebih efektif, inovatif, dan sesuai kebutuhan siswa.",
      "Membuka ruang aspirasi sebagai sarana komunikasi antara siswa, OSIS, MPK, dan pihak sekolah.",
      "Mengembangkan minat, bakat, kreativitas, dan potensi siswa melalui kegiatan positif dan berprestasi.",
      "Menanamkan nilai religius, disiplin, tanggung jawab, dan kepedulian untuk menciptakan lingkungan yang aman, nyaman, dan bebas bullying."
    ]
  },

  // 4. HALAMAN STRUKTUR ORGANISASI & 10 SEKBID
  struktur: {
    periode: "OSIS SMK Negeri 1 Martapura Periode 2026/2027",
    headerBg: "img/header-tiap-halaman.jpg",
    pengurusInti: [
      {
        jabatan: "Ketua OSIS",
        nama: "Agusnia Ramadhani",
        foto: "img/ketos.jpg"
      },
      {
        jabatan: "Wakil Ketua OSIS",
        nama: "Ahmad Jadid Naseh",
        foto: "img/waketos.jpg"
      },
      {
        jabatan: "Sekretaris 1",
        nama: "Allya Puteri Zahra",
        foto: "img/sekretaris-1.jpg"
      },
      {
        jabatan: "Sekretaris 2",
        nama: "Ahmad Irhamni",
        foto: "img/sekretaris-2.jpg"
      },
      {
        jabatan: "Bendahara 1",
        nama: "Muhammad Rizky",
        foto: "img/bendahara-1.jpg"
      },
      {
        jabatan: "Bendahara 2",
        nama: "Amelia Puteri",
        foto: "img/bendahara-2.jpg"
      }
    ],
    // 10 Seksi Bidang (Sekbid)
    sekbid: [
      {
        id: "sekbid-1",
        nama: "Sekbid 1",
        ikon: "fa-mosque",
        deskripsiSingkat: "Keimanan dan Ketakwaan",
        fotoKegiatan: "img/sekbid-1.JPG",
        tentangSekbid: "Sekbid 1 merupakan salah satu bidang dalam OSIS yang bertujuan meningkatkan keimanan, ketakwaan, dan akhlak mulia serta membentuk karakter peserta didik agar menjadi pribadi yang beriman, bertanggung jawab, disiplin, dan saling menghormati antarumat beragama.",
        anggota: [
          { nama: "M. Syarif Hidayat", jabatan: "Koordinator Sekbid", foto: "img/logo-osis.PNG" },
          { nama: "Zulfa Humaira", jabatan: "Wakil Koordinator", foto: "img/logo-osis.PNG" },
          { nama: "Nadya", jabatan: "Anggota", foto: "img/logo-osis.PNG" },
          { nama: "M. Abdullah", jabatan: "Anggota", foto: "img/logo-osis.PNG" },
          { nama: "Khaldah Nafidzah", jabatan: "Anggota", foto: "img/logo-osis.PNG" }
        ],
        programKerja: [
          { ikon: "fa-hand-holding-heart", judul: "Melaksanakan sumbangan duka", deskripsi: "" },
          { ikon: "fa-mosque", judul: "Melaksanakan Isra Mi'raj", deskripsi: "" },
          { ikon: "fa-quran", judul: "Khataman Al-Qur'an", deskripsi: "" },
          { ikon: "fa-star-and-crescent", judul: "Maulid Nabi Muhammad SAW", deskripsi: "" },
          { ikon: "fa-book-reader", judul: "Tartil Al-Qur'an", deskripsi: "" }
        ]
      },
      {
        id: "sekbid-2",
        nama: "Sekbid 2",
        ikon: "fa-hands-helping",
        deskripsiSingkat: "Budi Pekerti Luhur dan Akhlak Mulia",
        fotoKegiatan: "img/sekbid-2.JPG",
        tentangSekbid: "Sekbid 2 merupakan bidang pembinaan kepribadian, budi pekerti luhur, dan akhlak mulia. Tujuannya meningkatkan karakter siswa agar memiliki kepribadian yang baik, bermoral tinggi, disiplin, dan mempunyai rasa kepedulian sosial yang kuat terhadap sesama.",
        anggota: [
          { nama: "Nadiva Hana Khayara", jabatan: "Koordinator Sekbid", foto: "img/logo-osis.PNG" },
          { nama: "Meida Aqilla", jabatan: "Wakil Koordinator", foto: "img/logo-osis.PNG" },
          { nama: "Nadia Mahfudzah", jabatan: "Anggota", foto: "img/logo-osis.PNG" },
          { nama: "Nur Syifa Hasanah", jabatan: "Anggota", foto: "img/logo-osis.PNG" }
        ],
        programKerja: [
          { ikon: "fa-smile", judul: "Area 5S (Senyum, Salam, Sapa, Sopan, Santun)", deskripsi: "" },
          { ikon: "fa-school", judul: "MPLS (Masa Pengenalan Lingkungan Sekolah)", deskripsi: "" },
          { ikon: "fa-shield-alt", judul: "Mading Antibullying", deskripsi: "" },
          { ikon: "fa-heart", judul: "Poster Character Reminder", deskripsi: "" }
        ]
      },
      {
        id: "sekbid-3",
        nama: "Sekbid 3",
        ikon: "fa-flag",
        deskripsiSingkat: "Kepribadian Unggul, Wawasan Kebangsaan dan Bela Negara",
        fotoKegiatan: "img/sekbid-3.jpg",
        tentangSekbid: "Sekbid 3 merupakan bidang pembinaan kepribadian unggul, wawasan kebangsaan, dan bela negara. Bidang ini bertujuan melatih dan mengembangkan kepribadian serta wawasan kebangsaan siswa untuk menumbuhkan sikap bela negara dan cinta tanah air.",
        anggota: [
          { nama: "Zahratussita", jabatan: "Koordinator Sekbid", foto: "img/logo-osis.PNG" },
          { nama: "Adelya Zahra", jabatan: "Wakil Koordinator", foto: "img/logo-osis.PNG" },
          { nama: "Nazwa Syifa", jabatan: "Anggota", foto: "img/logo-osis.PNG" },
          { nama: "Jannatul Ma'wa", jabatan: "Anggota", foto: "img/logo-osis.PNG" }
        ],
        programKerja: [
          { ikon: "fa-flag", judul: "Upacara dan Evaluasi", deskripsi: "" },
          { ikon: "fa-chalkboard-teacher", judul: "Mengadakan Workshop dan Seminar", deskripsi: "" },
          { ikon: "fa-landmark", judul: "Memperingati Hari Nasional", deskripsi: "" },
          { ikon: "fa-handshake", judul: "Bekerja sama dengan Ekskul 4P", deskripsi: "" }
        ]
      },
      {
        id: "sekbid-4",
        nama: "Sekbid 4",
        ikon: "fa-trophy",
        deskripsiSingkat: "Prestasi Akademik dan Nonakademik",
        fotoKegiatan: "img/sekbid-4.jpg",
        tentangSekbid: "Sekbid 4 merupakan bidang pembinaan prestasi akademik dan nonakademik yang berfokus pada pengembangan bakat, minat, dan keterampilan siswa untuk mencetak generasi yang berprestasi, percaya diri, aktif dalam berbagai kegiatan sekolah, serta mampu mengembangkan potensi diri secara optimal.",
        anggota: [
          { nama: "Halwa Jaziela", jabatan: "Koordinator Sekbid", foto: "img/logo-osis.PNG" },
          { nama: "Muhammad Seiman Wesmana", jabatan: "Wakil Koordinator", foto: "img/logo-osis.PNG" },
          { nama: "M. Rizky Fahreza", jabatan: "Anggota", foto: "img/logo-osis.PNG" },
          { nama: "Gadiz Geanada N.P", jabatan: "Anggota", foto: "img/logo-osis.PNG" }
        ],
        programKerja: [
          { ikon: "fa-medal", judul: "Mendata prestasi akademik dan nonakademik", deskripsi: "" },
          { ikon: "fa-clipboard-list", judul: "Mendata dan menaungi seluruh ekstrakurikuler", deskripsi: "" },
          { ikon: "fa-futbol", judul: "Classmeeting", deskripsi: "" },
          { ikon: "fa-book-open", judul: "Mengoptimalkan perpustakaan sekolah", deskripsi: "" },
          { ikon: "fa-utensils", judul: "Bukber ekstrakurikuler", deskripsi: "" }
        ]
      },
      {
        id: "sekbid-5",
        nama: "Sekbid 5",
        ikon: "fa-users",
        deskripsiSingkat: "Demokrasi, HAM, Pendidikan Politik, Lingkungan Hidup dan Toleransi Sosial",
        fotoKegiatan: "img/sekbid-5.jpg",
        tentangSekbid: "Sekbid 5 berfungsi membentuk anggota yang memiliki sikap demokratis, menghargai hak asasi manusia, memiliki pemahaman politik yang baik, peduli terhadap kelestarian lingkungan, serta mampu menghargai perbedaan dan hidup rukun dalam masyarakat yang beragam.",
        anggota: [
          { nama: "Sahrul Ramadani", jabatan: "Koordinator Sekbid", foto: "img/logo-osis.PNG" },
          { nama: "Febby Reysha Della", jabatan: "Wakil Koordinator", foto: "img/logo-osis.PNG" },
          { nama: "Haudhina Faiqoh", jabatan: "Anggota", foto: "img/logo-osis.PNG" },
          { nama: "Arya Fathi Nugraha", jabatan: "Anggota", foto: "img/logo-osis.PNG" }
        ],
        programKerja: [
          { ikon: "fa-compass", judul: "Melaksanakan kegiatan LDKS OSIS (Latihan Dasar Kepemimpinan Siswa)", deskripsi: "" },
          { ikon: "fa-seedling", judul: "Melaksanakan kegiatan penghijauan dan perindangan lingkungan sekolah (Remaja Hijau)", deskripsi: "" },
          { ikon: "fa-comments", judul: "Melaksanakan kegiatan kelompok belajar, diskusi, debat, dan pidato", deskripsi: "" },
          { ikon: "fa-balance-scale", judul: "Melaksanakan peringatan Hari HAM (Hak Asasi Manusia) Sedunia", deskripsi: "" }
        ]
      },
      {
        id: "sekbid-6",
        nama: "Sekbid 6",
        ikon: "fa-lightbulb",
        deskripsiSingkat: "Kreativitas, Keterampilan dan Kewirausahaan",
        fotoKegiatan: "img/sekbid-6.JPG",
        tentangSekbid: "Sekbid 6 bertugas membina dan menyalurkan minat siswa dalam kreativitas, keterampilan, serta membangun jiwa kewirausahaan melalui kegiatan yang inovatif dan produktif.",
        anggota: [
          { nama: "Dinda Nor Laila", jabatan: "Koordinator Sekbid", foto: "img/logo-osis.PNG" },
          { nama: "Hanifah Fayumi", jabatan: "Wakil Koordinator", foto: "img/logo-osis.PNG" },
          { nama: "Elysia Nurbaiti", jabatan: "Anggota", foto: "img/logo-osis.PNG" },
          { nama: "Mujalipah", jabatan: "Anggota", foto: "img/logo-osis.PNG" }
        ],
        programKerja: [
          { ikon: "fa-store", judul: "Mengadakan bazar saat event di sekolah", deskripsi: "" },
          { ikon: "fa-broom", judul: "Mengumumkan kelas terbersih dan terkotor", deskripsi: "" },
          { ikon: "fa-bullhorn", judul: "Mengelola akun Instagram @osissmekma_enterpreneur", deskripsi: "" },
          { ikon: "fa-shopping-bag", judul: "Meningkatkan kreativitas melalui pembuatan produk yang bernilai ekonomi", deskripsi: "" }
        ]
      },
      {
        id: "sekbid-7",
        nama: "Sekbid 7",
        ikon: "fa-heartbeat",
        deskripsiSingkat: "Kualitas Jasmani dan Kesehatan",
        fotoKegiatan: "img/sekbid-7.JPG",
        tentangSekbid: "Sekbid 7 merupakan bidang pembinaan kualitas jasmani dan kesehatan. Bidang ini berfokus pada serangkaian kegiatan terencana yang meningkatkan mutu kesehatan fisik (jasmani), mental, dan spiritual (rohani) bagi seluruh warga SMK Negeri 1 Martapura.",
        anggota: [
          { nama: "Kiki Oktavia", jabatan: "Koordinator Sekbid", foto: "img/logo-osis.PNG" },
          { nama: "Nailla Jasmin", jabatan: "Wakil Koordinator", foto: "img/logo-osis.PNG" },
          { nama: "Nor Rahmi", jabatan: "Anggota", foto: "img/logo-osis.PNG" },
          { nama: "Rahma Humaira Azkia", jabatan: "Anggota", foto: "img/logo-osis.PNG" }
        ],
        programKerja: [
          { ikon: "fa-running", judul: "Memandu Senam", deskripsi: "" },
          { ikon: "fa-hand-holding-medical", judul: "Donor Darah", deskripsi: "" },
          { ikon: "fa-stethoscope", judul: "Penyuluhan HIV & AIDS", deskripsi: "" }
        ]
      },
      {
        id: "sekbid-8",
        nama: "Sekbid 8",
        ikon: "fa-palette",
        deskripsiSingkat: "Seni, Karya Sastra dan Budaya",
        fotoKegiatan: "img/sekbid-8.JPG",
        tentangSekbid: "Sekbid 8 merupakan bidang pembinaan seni, karya sastra, dan budaya yang bertugas mengembangkan minat, bakat, dan kreativitas siswa/siswi SMK Negeri 1 Martapura di bidang seni, sastra, dan budaya.",
        anggota: [
          { nama: "Andini Maulida", jabatan: "Koordinator Sekbid", foto: "img/logo-osis.PNG" },
          { nama: "Rodhiah", jabatan: "Wakil Koordinator", foto: "img/logo-osis.PNG" },
          { nama: "Citra Mulia Nor Izzati", jabatan: "Anggota", foto: "img/logo-osis.PNG" },
          { nama: "Nayla Azyla", jabatan: "Anggota", foto: "img/logo-osis.PNG" }
        ],
        programKerja: [
          { ikon: "fa-music", judul: "Bekerja sama dengan ekstrakurikuler Smekma Tari", deskripsi: "" },
          { ikon: "fa-brush", judul: "Membuat mading bertema \"Seni Sebagai Identitas Diri\"", deskripsi: "" },
          { ikon: "fa-pen-nib", judul: "Membuat puisi", deskripsi: "" },
          { ikon: "fa-theater-masks", judul: "Pentas seni Latihan Dasar Kepemimpinan Siswa (LDKS)", deskripsi: "" }
        ]
      },
      {
        id: "sekbid-9",
        nama: "Sekbid 9",
        ikon: "fa-laptop-code",
        deskripsiSingkat: "Teknologi Informasi dan Komunikasi",
        fotoKegiatan: "img/sekbid-9.JPG",
        tentangSekbid: "Sekbid 9 adalah bidang dalam OSIS yang berfokus pada pemanfaatan teknologi dan pengelolaan media digital. Bidang ini menjadi wadah bagi anggota OSIS untuk mengembangkan keahlian multimedia seperti desain grafis, fotografi, dan editing video guna mendukung publikasi seluruh kegiatan organisasi secara kreatif.",
        anggota: [
          { nama: "Nabila Hana Khayira", jabatan: "Koordinator Sekbid", foto: "img/logo-osis.PNG" },
          { nama: "Verlita Adelia", jabatan: "Wakil Koordinator", foto: "img/logo-osis.PNG" },
          { nama: "Rachmadi Rayhan", jabatan: "Anggota", foto: "img/logo-osis.PNG" },
          { nama: "NurSyifa Ramadani", jabatan: "Anggota", foto: "img/logo-osis.PNG" },
          { nama: "Merry Aulia", jabatan: "Anggota", foto: "img/logo-osis.PNG" }
        ],
        programKerja: [
          { ikon: "fa-share-alt", judul: "Memanajemen akun media sosial OSIS", deskripsi: "" },
          { ikon: "fa-address-book", judul: "Membuat Contact Person", deskripsi: "" },
          { ikon: "fa-camera", judul: "Mendokumentasikan kegiatan OSIS", deskripsi: "" },
          { ikon: "fa-code", judul: "Membuat website", deskripsi: "" },
          { ikon: "fa-magic", judul: "Membuat poster hari-hari besar", deskripsi: "" },
          { ikon: "fa-video", judul: "Membuat konten", deskripsi: "" },
          { ikon: "fa-envelope-open-text", judul: "Membuat kotak aspirasi", deskripsi: "" }
        ]
      },
      {
        id: "sekbid-10",
        nama: "Sekbid 10",
        ikon: "fa-language",
        deskripsiSingkat: "Komunikasi dalam Bahasa Inggris",
        fotoKegiatan: "img/sekbid-10.JPG",
        tentangSekbid: "Sekbid 10 merupakan seksi bidang pembinaan komunikasi dalam Bahasa Inggris di dalam OSIS yang bertugas mengembangkan kemampuan siswa/siswi dalam berbahasa Inggris. Sekbid 10 juga bertanggung jawab terhadap perkembangan kemampuan berbahasa Inggris siswa dengan bekerja sama secara langsung dengan ekstrakurikuler English Club.",
        anggota: [
          { nama: "Anisa Rohima Efendi", jabatan: "Koordinator Sekbid", foto: "img/logo-osis.PNG" },
          { nama: "Rattana Shaqunthala Devi", jabatan: "Wakil Koordinator", foto: "img/logo-osis.PNG" },
          { nama: "M. Norsyaputra", jabatan: "Anggota", foto: "img/logo-osis.PNG" }
        ],
        programKerja: [
          { ikon: "fa-book-reader", judul: "Lomba Storytelling", deskripsi: "" },
          { ikon: "fa-microphone", judul: "MC upacara berbahasa Inggris", deskripsi: "" },
          { ikon: "fa-comment-dots", judul: "Membuat poster ajakan dan manfaat berbahasa Inggris", deskripsi: "" },
          { ikon: "fa-puzzle-piece", judul: "Mengadakan permainan yang berhubungan dengan bahasa Inggris saat LDKS", deskripsi: "" }
        ]
      }
    ]
  },

  // 5. HALAMAN KOTAK ASPIRASI SISWA (aspirasi.html)
  aspirasi: {
    headerBg: "img/header-tiap-halaman.jpg",
    subjudul: "Pilih kategori aspirasi di bawah, pahami cakupannya, lalu kirim langsung ke pengurus OSIS.",
    kanal: [
      {
        ikon: "fa-lightbulb",
        judul: "Ide Program & Event",
        ringkasan: "Usulan kegiatan baru, lomba antar kelas, maupun konsep acara sekolah.",
        pengertian: "Kategori ini menampung gagasan kreatif dari siswa untuk merancang kegiatan, perlombaan, atau inovasi program kerja baru yang dapat dilaksanakan oleh OSIS maupun ekstrakurikuler.",
        contoh: [
          "Usulan cabang lomba baru pada kegiatan Class Meeting",
          "Konsep acara peringatan HUT RI, Hari Guru, atau Maulid Nabi",
          "Ide pelatihan keterampilan, seminar karir, atau pentas seni siswa",
          "Saran kolaborasi kegiatan antar jurusan di SMKN 1 Martapura"
        ]
      },
      {
        ikon: "fa-school",
        judul: "Sarana & Prasarana",
        ringkasan: "Masukan terkait fasilitas kelas, lapangan, mushola, kantin, dan lingkungan.",
        pengertian: "Kategori ini digunakan untuk menyampaikan laporan kerusakan atau kebutuhan peningkatan fasilitas penunjang belajar dan kenyamanan lingkungan sekolah agar dapat diteruskan OSIS ke pihak manajemen sekolah.",
        contoh: [
          "Perbaikan kipas angin, proyektor, atau stopkontak ruang kelas",
          "Penambahan perlengkapan olahraga dan kebersihan lapangan",
          "Kenyamanan fasilitas mushola, toilet siswa, dan area parkir",
          "Pengadaan tempat sampah terpilah dan penghijauan lingkungan"
        ]
      },
      {
        ikon: "fa-clipboard-check",
        judul: "Kinerja & Kegiatan OSIS",
        ringkasan: "Evaluasi, kritik membangun, dan saran terhadap program kerja OSIS.",
        pengertian: "Kategori ini menjadi ruang evaluasi terbuka bagi seluruh siswa untuk menilai pelayanan, publikasi informasi, serta jalannya acara yang diselenggarakan oleh pengurus OSIS.",
        contoh: [
          "Saran perbaikan teknis pelaksanaan MPLS atau upacara bendera",
          "Masukan mengenai keterbukaan informasi jadwal kegiatan di media sosial OSIS",
          "Kritik membangun terhadap kedisiplinan dan pelayanan panitia acara",
          "Apresiasi atau evaluasi program kerja masing-masing Sekbid 1–10"
        ]
      },
      {
        ikon: "fa-shield-alt",
        judul: "Layanan & Kesejahteraan Siswa",
        ringkasan: "Aspirasi kebutuhan siswa, tata tertib, maupun laporan kendala (bisa anonim).",
        pengertian: "Kategori ini khusus untuk menyampaikan kendala keseharian siswa, pertanyaan seputar kebijakan kesiswaan, atau hal sensitif yang membutuhkan pendampingan dan perlindungan identitas pengirim.",
        contoh: [
          "Masukan terkait penerapan tata tertib dan kenyamanan jam istirahat",
          "Laporan kendala kegiatan ekstrakurikuler atau organisasi siswa",
          "Usulan program kepedulian sosial atau bantuan solidaritas siswa",
          "Laporan masalah perundungan (bullying) atau ketidaknyamanan di lingkungan sekolah"
        ]
      }
    ]
  }
};

// =========================================================================
// PREFETCH HALAMAN OTOMATIS AGAR PINDAH TAB INSTAN
// =========================================================================
function prefetchPages() {
  if (window._pagesPrefetched) return;
  window._pagesPrefetched = true;

  const pages = ["index.html", "tentang.html", "struktur.html", "aspirasi.html"];
  pages.forEach((href) => {
    const link = document.createElement("link");
    link.rel = "prefetch";
    link.href = href;
    link.as = "document";
    document.head.appendChild(link);
  });
}

// =========================================================================
// SKELETON SHIMMER OTOMATIS UNTUK FOTO & TRANSISI HALAMAN
// =========================================================================
function showPageSkeleton() {
  let skView = document.getElementById("navSkeletonView");
  if (!skView) {
    skView = document.createElement("div");
    skView.id = "navSkeletonView";
    skView.className = "nav-skeleton-view";
    skView.innerHTML = `
      <div class="nav-skeleton-inner">
        <div class="sk-banner skeleton-shimmer"></div>
        <div class="sk-grid">
          <div class="sk-card">
            <div class="sk-thumb skeleton-shimmer"></div>
            <div class="sk-line skeleton-shimmer"></div>
            <div class="sk-line short skeleton-shimmer"></div>
          </div>
          <div class="sk-card">
            <div class="sk-thumb skeleton-shimmer"></div>
            <div class="sk-line skeleton-shimmer"></div>
            <div class="sk-line short skeleton-shimmer"></div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(skView);
  }
  skView.classList.add("show");
}

function applyImageSkeletons(root = document) {
  const images = root.querySelectorAll(".pengurus-card img, img.divisi-banner-img");
  images.forEach((img) => {
    if (img.dataset.skeletonApplied === "1") return;
    img.dataset.skeletonApplied = "1";

    const isBanner = img.classList.contains("divisi-banner-img");
    img.decoding = "async";
    if (!isBanner) {
      img.loading = "lazy";
    }

    const wrap = document.createElement("div");
    wrap.className = `img-skeleton-wrap skeleton-shimmer ${
      isBanner ? "banner-skeleton-wrap" : "pengurus-skeleton-wrap"
    }`;

    img.parentNode.insertBefore(wrap, img);
    wrap.appendChild(img);

    const markLoaded = () => wrap.classList.add("loaded");
    if (img.complete && img.naturalWidth > 0) {
      markLoaded();
    } else {
      img.addEventListener("load", markLoaded, { once: true });
      img.addEventListener("error", markLoaded, { once: true });
    }
  });
}

function initSkeletonObserver() {
  if (window._skeletonObserverInit) return;
  window._skeletonObserverInit = true;

  applyImageSkeletons();

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.addedNodes.length > 0) {
        applyImageSkeletons();
        break;
      }
    }
  });

  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  }

  // Aktifkan skeleton saat kartu Sekbid diklik
  document.addEventListener("click", (e) => {
    const sekbidLink = e.target.closest("a.divisi-card");
    if (sekbidLink && sekbidLink.href) {
      e.preventDefault();
      showPageSkeleton();
      window.location.href = sekbidLink.href;
    }
  });

  // Sembunyikan kembali kerangka skeleton jika user menekan tombol Back HP
  window.addEventListener("pageshow", () => {
    const skView = document.getElementById("navSkeletonView");
    if (skView) skView.classList.remove("show");
  });
}

// =========================================================================
// FUNGSI GLOBAL UNTUK RENDER NAVBAR, FLOATING BOTTOM TAB BAR HP & FOOTER
// =========================================================================
function renderLayout(activePage) {
  const { identitas } = SITE_DATA;

  prefetchPages();
  initSkeletonObserver();

  const navbarEl = document.getElementById("navbar");
  if (navbarEl) {
    navbarEl.innerHTML = `
      <div class="container nav-container">
        <a href="index.html" class="brand">
          <img src="${identitas.logoUrl}" alt="Logo ${identitas.namaSingkat}">
          <span>${identitas.namaSingkat}</span>
        </a>
        <ul class="nav-links">
          <li><a href="index.html" class="${activePage === 'beranda' ? 'active' : ''}"><i class="fas fa-home"></i> Beranda</a></li>
          <li><a href="tentang.html" class="${activePage === 'tentang' ? 'active' : ''}"><i class="fas fa-info-circle"></i> Tentang Kami</a></li>
          <li><a href="struktur.html" class="${activePage === 'struktur' ? 'active' : ''}"><i class="fas fa-sitemap"></i> Struktur Organisasi</a></li>
          <li><a href="aspirasi.html" class="${activePage === 'aspirasi' ? 'active' : ''}"><i class="fas fa-bullhorn"></i> Aspirasi</a></li>
        </ul>
      </div>
    `;
  }

  // Floating Bottom Tab Bar khusus layar HP
  let bottomNavEl = document.getElementById("mobileBottomNav");
  if (!bottomNavEl) {
    bottomNavEl = document.createElement("nav");
    bottomNavEl.id = "mobileBottomNav";
    bottomNavEl.className = "mobile-bottom-nav";
    bottomNavEl.setAttribute("aria-label", "Navigasi Utama HP");
    document.body.appendChild(bottomNavEl);
  }
  bottomNavEl.innerHTML = `
    <a href="index.html" data-page="beranda" class="${activePage === 'beranda' ? 'active' : ''}">
      <i class="fas fa-home"></i>
      <span>Beranda</span>
    </a>
    <a href="tentang.html" data-page="tentang" class="${activePage === 'tentang' ? 'active' : ''}">
      <i class="fas fa-info-circle"></i>
      <span>Tentang</span>
    </a>
    <a href="struktur.html" data-page="struktur" class="${activePage === 'struktur' ? 'active' : ''}">
      <i class="fas fa-sitemap"></i>
      <span>Struktur</span>
    </a>
    <a href="aspirasi.html" data-page="aspirasi" class="${activePage === 'aspirasi' ? 'active' : ''}">
      <i class="fas fa-bullhorn"></i>
      <span>Aspirasi</span>
    </a>
  `;

  // Klik tab langsung memunculkan skeleton shimmer tanpa delay buatan
  bottomNavEl.querySelectorAll("a").forEach((tabLink) => {
    tabLink.addEventListener("click", (e) => {
      const targetHref = tabLink.getAttribute("href");
      const targetPage = tabLink.getAttribute("data-page");

      if (targetPage === activePage) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      e.preventDefault();
      bottomNavEl.querySelectorAll("a").forEach((el) => el.classList.remove("active"));
      tabLink.classList.add("active");
      showPageSkeleton();
      window.location.href = targetHref;
    });
  });

  const footerEl = document.getElementById("footer");
  if (footerEl) {
    footerEl.innerHTML = `
      <div class="container footer-grid">
        <div class="footer-col">
          <div class="brand footer-brand">
            <img src="${identitas.logoUrl}" alt="Logo ${identitas.namaSingkat}">
            <span>${identitas.namaSingkat}</span>
          </div>
          <p>${identitas.deskripsiFooter}</p>
        </div>
        <div class="footer-col">
          <h4>Kontak & Tautan</h4>
          <ul class="contact-list">
            <li><i class="fas fa-map-marker-alt"></i> <span>${identitas.alamat}</span></li>
            ${identitas.kontak.map(cp => `
              <li>
                <i class="fab fa-whatsapp"></i>
                <a href="https://wa.me/${cp.wa}" target="_blank" rel="noopener" style="color: #ffffff; text-decoration: none;">
                  ${cp.nama} (${cp.nomor})
                </a>
              </li>
            `).join('')}
            ${identitas.email && identitas.email !== "-" ? `
              <li>
                <i class="fas fa-envelope"></i>
                <a href="mailto:${identitas.email}" style="color: #ffffff; text-decoration: none;">
                  ${identitas.email}
                </a>
              </li>
            ` : ''}
            <li>
              <i class="fas fa-globe"></i>
              <a href="${identitas.webSekolahUrl}" target="_blank" rel="noopener" style="color: #ffffff; text-decoration: underline; text-underline-offset: 4px; font-weight: 600;">
                ${identitas.webSekolahLabel}
              </a>
            </li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Ikuti Kami</h4>
          <div class="social-links">
            ${identitas.sosmed.instagram ? `<a href="${identitas.sosmed.instagram}" target="_blank" rel="noopener" aria-label="Instagram"><i class="fab fa-instagram"></i></a>` : ''}
            ${identitas.sosmed.youtube ? `<a href="${identitas.sosmed.youtube}" target="_blank" rel="noopener" aria-label="YouTube"><i class="fab fa-youtube"></i></a>` : ''}
            ${identitas.sosmed.tiktok ? `<a href="${identitas.sosmed.tiktok}" target="_blank" rel="noopener" aria-label="TikTok"><i class="fab fa-tiktok"></i></a>` : ''}
            ${identitas.sosmed.spotify ? `<a href="${identitas.sosmed.spotify}" target="_blank" rel="noopener" aria-label="Spotify"><i class="fab fa-spotify"></i></a>` : ''}
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>${identitas.copyright}</p>
      </div>
    `;
  }

  initHideOnScrollNav();
}

// =========================================================================
// SMOOTH HIDE ON SCROLL UNTUK NAVBAR & FLOATING BOTTOM TAB BAR HP
// =========================================================================
function initHideOnScrollNav() {
  if (window._hideNavInitialized) return;
  window._hideNavInitialized = true;

  let lastScrollY = Math.max(0, window.scrollY || 0);
  let ticking = false;

  function updateNavVisibility() {
    const currentScrollY = Math.max(0, window.scrollY || document.documentElement.scrollTop || 0);
    const header = document.getElementById("navbar");
    const bottomNav = document.getElementById("mobileBottomNav");
    const delta = currentScrollY - lastScrollY;

    if (window.innerWidth <= 768) {
      if (currentScrollY <= 50) {
        if (header) header.classList.remove("nav-hidden");
        if (bottomNav) bottomNav.classList.remove("nav-hidden");
        lastScrollY = currentScrollY;
      } else if (Math.abs(delta) >= 10) {
        if (delta > 0 && currentScrollY > 80) {
          if (header) header.classList.add("nav-hidden");
          if (bottomNav) bottomNav.classList.add("nav-hidden");
        } else if (delta < 0) {
          if (header) header.classList.remove("nav-hidden");
          if (bottomNav) bottomNav.classList.remove("nav-hidden");
        }
        lastScrollY = currentScrollY;
      }
    } else {
      if (header) header.classList.remove("nav-hidden");
      if (bottomNav) bottomNav.classList.remove("nav-hidden");
      lastScrollY = currentScrollY;
    }

    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateNavVisibility);
      ticking = true;
    }
  }, { passive: true });
}

// =========================================================================
// INISIALISASI ANIMASI (RINGAN & CEPAT DI HP, LENIS SMOOTH DI DESKTOP)
// =========================================================================
function initAnimations() {
  const isMobile = window.innerWidth <= 768;

  const statsGrid = document.querySelector("#statsGrid");
  if (statsGrid) {
    document.querySelectorAll(".counter").forEach((counter) => {
      const target = +counter.getAttribute("data-target");
      if (typeof gsap !== "undefined") {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: isMobile ? 0.8 : 1.3,
          ease: "power2.out",
          onUpdate: () => {
            counter.textContent = Math.ceil(obj.val);
          }
        });
      } else {
        counter.textContent = target;
      }
    });
  }

  if (typeof gsap === "undefined") return;

  if (!isMobile && typeof Lenis !== "undefined") {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    if (typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
      lenis.on("scroll", ScrollTrigger.update);
    }

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
    window.lenisInstance = lenis;
  }

  gsap.from(".hero-content > *, .page-header-content > *", {
    y: isMobile ? 12 : 28,
    opacity: 0,
    duration: isMobile ? 0.35 : 0.75,
    stagger: isMobile ? 0.05 : 0.12,
    ease: "power2.out",
    clearProps: "all"
  });

  if (!isMobile && typeof ScrollTrigger !== "undefined") {
    const cardContainers = [
      "#programGrid",
      "#beritaGrid",
      "#pengurusIntiGrid",
      "#sekbidGrid",
      "#prokerGrid",
      ".vm-grid"
    ];
    cardContainers.forEach((selector) => {
      const container = document.querySelector(selector);
      if (container && container.children.length > 0) {
        gsap.from(container.children, {
          y: 30,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: container,
            start: "top 86%",
            once: true
          }
        });
      }
    });
  }
}

window.addEventListener("DOMContentLoaded", () => {
  initSkeletonObserver();
  initAnimations();
});