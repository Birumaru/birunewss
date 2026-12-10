/* ===========================================
   Warta Nusantara - data.js
   Data contoh + penyimpanan bersama untuk
   website (index.html) dan halaman admin (admin.html).
   Data disimpan di localStorage browser.
   =========================================== */

const seedArticles = (() => {
  const now = Date.now();
  const jam = (n) => new Date(now - n * 3600 * 1000).toISOString();
  return [
    { id: 1, category: "nasional", emoji: "🏛️", author: "Redaksi", views: 15420, date: jam(1),
      title: "Pemerintah Luncurkan Program Digitalisasi Layanan Publik di 500 Kabupaten",
      excerpt: "Program ini bertujuan mempercepat pengurusan dokumen dan perizinan secara daring.",
      content: ["Pemerintah resmi meluncurkan program digitalisasi layanan publik yang akan dijalankan bertahap di 500 kabupaten dan kota.", "Melalui program ini, warga dapat mengurus berbagai dokumen kependudukan dan perizinan usaha tanpa harus datang ke kantor pelayanan.", "Pengamat menilai keberhasilan program akan sangat bergantung pada pemerataan infrastruktur internet dan literasi digital masyarakat."] },
    { id: 2, category: "ekonomi", emoji: "📈", author: "Dewi Lestari", views: 12980, date: jam(2),
      title: "Rupiah Menguat, IHSG Ditutup Naik di Tengah Optimisme Investor",
      excerpt: "Sentimen positif dari data ekonomi domestik mendorong pasar saham bergerak hijau.",
      content: ["Indeks Harga Saham Gabungan (IHSG) ditutup menguat pada perdagangan hari ini, didorong sektor perbankan dan energi.", "Nilai tukar rupiah juga bergerak positif terhadap dolar AS seiring meningkatnya arus modal asing.", "Analis menyarankan investor tetap mencermati perkembangan suku bunga global."] },
    { id: 3, category: "teknologi", emoji: "🤖", author: "Rizky Pratama", views: 18750, date: jam(3),
      title: "Startup Lokal Kembangkan Asisten AI Berbahasa Daerah",
      excerpt: "Teknologi ini diharapkan membantu pelestarian bahasa daerah di era digital.",
      content: ["Sebuah startup asal Bandung memperkenalkan asisten kecerdasan buatan yang mampu memahami beberapa bahasa daerah di Indonesia.", "Tim pengembang mengumpulkan data percakapan dari komunitas penutur asli untuk melatih model mereka.", "Rencananya, layanan ini akan tersedia gratis untuk sekolah dan komunitas budaya."] },
    { id: 4, category: "olahraga", emoji: "⚽", author: "Andi Saputra", views: 21300, date: jam(4),
      title: "Timnas Menang Dramatis 3-2 Lewat Gol di Menit Akhir",
      excerpt: "Pertandingan sengit berakhir manis bagi pendukung tuan rumah.",
      content: ["Tim nasional berhasil mengamankan kemenangan 3-2 setelah tertinggal lebih dulu di babak pertama.", "Gol penentu tercipta pada menit ke-89 dan disambut sorak sorai puluhan ribu penonton di stadion.", "Pelatih memuji mental bertanding para pemain yang tidak menyerah hingga peluit akhir."] },
    { id: 5, category: "hiburan", emoji: "🎬", author: "Maya Anggraini", views: 9840, date: jam(5),
      title: "Film Drama Keluarga Karya Sutradara Muda Pecahkan Rekor Penonton",
      excerpt: "Film ini menyentuh banyak penonton lewat kisah sederhana yang dekat dengan keseharian.",
      content: ["Film drama keluarga terbaru ini menembus jutaan penonton hanya dalam dua pekan penayangan.", "Kritikus memuji naskah dan akting para pemain yang terasa natural.", "Produser mengumumkan rencana penayangan di sejumlah festival film internasional."] },
    { id: 6, category: "kesehatan", emoji: "🩺", author: "dr. Hana Wijaya", views: 7610, date: jam(6),
      title: "Ahli Ingatkan Pentingnya Tidur Cukup untuk Daya Tahan Tubuh",
      excerpt: "Kurang tidur kronis dikaitkan dengan menurunnya sistem imun dan konsentrasi.",
      content: ["Para ahli kesehatan mengingatkan bahwa orang dewasa umumnya membutuhkan tujuh hingga sembilan jam tidur setiap malam.", "Kebiasaan sederhana seperti menjaga jadwal tidur dan membatasi layar sebelum tidur dapat membantu kualitas istirahat.", "Jika gangguan tidur berlangsung lama, disarankan berkonsultasi dengan tenaga medis."] },
    { id: 7, category: "ekonomi", emoji: "🛒", author: "Dewi Lestari", views: 6420, date: jam(8),
      title: "UMKM Kuliner Kian Bergairah Berkat Pemasaran Digital",
      excerpt: "Pelaku usaha kecil memanfaatkan media sosial dan platform pesan-antar untuk menjangkau pembeli.",
      content: ["Banyak pelaku UMKM kuliner melaporkan kenaikan omzet setelah aktif berjualan secara daring.", "Pelatihan fotografi produk dan pengelolaan toko online menjadi kebutuhan utama para pengusaha.", "Pemerintah daerah menyiapkan pendampingan untuk memperluas jangkauan pasar."] },
    { id: 8, category: "teknologi", emoji: "🔋", author: "Rizky Pratama", views: 11200, date: jam(10),
      title: "Riset Baterai Generasi Baru Janjikan Pengisian Daya Lebih Cepat",
      excerpt: "Peneliti menyebut teknologi ini berpotensi mempercepat adopsi kendaraan listrik.",
      content: ["Tim peneliti memaparkan prototipe baterai dengan waktu pengisian yang jauh lebih singkat dibanding baterai konvensional.", "Meski menjanjikan, teknologi ini masih memerlukan pengujian jangka panjang sebelum diproduksi massal.", "Industri otomotif disebut mulai memantau perkembangannya."] },
    { id: 9, category: "nasional", emoji: "🌧️", author: "Redaksi", views: 13500, date: jam(12),
      title: "BMKG: Waspadai Hujan Lebat dan Angin Kencang di Sejumlah Wilayah",
      excerpt: "Masyarakat diimbau meningkatkan kewaspadaan terhadap potensi banjir dan pohon tumbang.",
      content: ["Badan Meteorologi, Klimatologi, dan Geofisika mengeluarkan peringatan dini cuaca untuk sejumlah wilayah.", "Warga yang tinggal di daerah rawan banjir dan longsor diminta memantau informasi resmi dan menyiapkan langkah antisipasi.", "Pemerintah daerah menyiagakan posko dan petugas lapangan."] },
    { id: 10, category: "olahraga", emoji: "🏸", author: "Andi Saputra", views: 8930, date: jam(14),
      title: "Ganda Putra Indonesia Melaju ke Final Turnamen Bulu Tangkis Internasional",
      excerpt: "Duet andalan menang dua gim langsung atas wakil tuan rumah.",
      content: ["Pasangan ganda putra Indonesia tampil solid sepanjang pertandingan semifinal.", "Kekompakan di depan net dan serangan smes menjadi kunci kemenangan.", "Mereka akan bertemu unggulan pertama di partai final besok."] },
    { id: 11, category: "hiburan", emoji: "🎵", author: "Maya Anggraini", views: 5320, date: jam(20),
      title: "Festival Musik Akhir Tahun Hadirkan Puluhan Musisi Lintas Generasi",
      excerpt: "Panitia menyiapkan tiga panggung dan area kuliner untuk pengunjung.",
      content: ["Festival musik akhir tahun siap digelar dengan penampilan musisi dari berbagai genre.", "Penyelenggara menyiapkan transportasi pendukung dan area ramah keluarga.", "Tiket tahap kedua dikabarkan terjual cepat dalam beberapa jam."] },
    { id: 12, category: "kesehatan", emoji: "🥗", author: "dr. Hana Wijaya", views: 6150, date: jam(26),
      title: "Pola Makan Seimbang: Cara Sederhana Menjaga Energi Sepanjang Hari",
      excerpt: "Ahli gizi membagikan tips menyusun menu harian yang praktis dan terjangkau.",
      content: ["Menu seimbang mencakup karbohidrat, protein, lemak sehat, serta sayur dan buah.", "Mengatur porsi dan waktu makan membantu menjaga kadar energi tetap stabil.", "Ahli gizi menyarankan memperbanyak air putih dan mengurangi minuman tinggi gula."] },
    { id: 13, category: "teknologi", emoji: "🔐", author: "Rizky Pratama", views: 9020, date: jam(30),
      title: "Tips Keamanan Akun: Aktifkan Verifikasi Dua Langkah Sekarang Juga",
      excerpt: "Langkah kecil ini terbukti efektif mengurangi risiko pembobolan akun.",
      content: ["Pakar keamanan siber menyarankan pengguna mengaktifkan verifikasi dua langkah pada semua akun penting.", "Gunakan kata sandi yang unik untuk setiap layanan dan pertimbangkan pengelola kata sandi.", "Waspadai tautan mencurigakan yang mengatasnamakan layanan resmi."] },
    { id: 14, category: "ekonomi", emoji: "🌾", author: "Dewi Lestari", views: 4870, date: jam(34),
      title: "Harga Bahan Pokok Relatif Stabil Jelang Akhir Tahun",
      excerpt: "Pemantauan pasar menunjukkan pasokan beras dan minyak goreng masih terjaga.",
      content: ["Hasil pantauan di sejumlah pasar tradisional menunjukkan harga bahan pokok cenderung stabil.", "Pemerintah memastikan stok cukup dan mengimbau masyarakat tidak berbelanja berlebihan.", "Operasi pasar akan disiapkan bila terjadi lonjakan harga."] }
  ];
})();

/* ---------- Penyimpanan data (localStorage) ---------- */
const WN_DB = (() => {
  const KEY = "wn_articles_v1";
  const clone = (x) => JSON.parse(JSON.stringify(x));
  return {
    CATEGORIES: ["nasional", "ekonomi", "teknologi", "olahraga", "hiburan", "kesehatan"],
    getAll() {
      try {
        const raw = localStorage.getItem(KEY);
        if (raw) {
          const list = JSON.parse(raw);
          if (Array.isArray(list)) return list;
        }
      } catch (_) {}
      return clone(seedArticles);
    },
    saveAll(list) {
      try { localStorage.setItem(KEY, JSON.stringify(list)); return true; }
      catch (_) { return false; }
    },
    reset() {
      try { localStorage.removeItem(KEY); } catch (_) {}
      return clone(seedArticles);
    }
  };
})();
