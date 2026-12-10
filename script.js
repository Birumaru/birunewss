/* ===========================================
   Warta Nusantara - script.js
   Data berita di bawah ini adalah contoh (dummy).
   Ganti array `articles` dengan data dari API/CMS
   kamu sendiri (misalnya lewat fetch()).
   =========================================== */

const now = Date.now();
const jam = (n) => new Date(now - n * 3600 * 1000).toISOString();

const articles = [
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

const PAGE_SIZE = 6;
const state = { category: "semua", query: "", shown: PAGE_SIZE };

const $ = (id) => document.getElementById(id);
const els = {
  grid: $("newsGrid"), hero: $("heroSection"), popular: $("popularList"),
  ticker: $("tickerContent"), count: $("resultCount"), title: $("sectionTitle"),
  empty: $("emptyState"), loadMore: $("loadMore"), tags: $("tagList"),
  modal: $("modal"), toTop: $("toTop")
};

/* ---------- Helper ---------- */
const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const fmtNum = (n) => n.toLocaleString("id-ID");

function timeAgo(iso) {
  const diff = Math.floor((Date.now() - new Date(iso)) / 1000);
  if (diff < 3600) return Math.max(1, Math.floor(diff / 60)) + " menit lalu";
  if (diff < 86400) return Math.floor(diff / 3600) + " jam lalu";
  return Math.floor(diff / 86400) + " hari lalu";
}

function metaText(a) {
  return `${esc(a.author)} • ${timeAgo(a.date)} • 👁 ${fmtNum(a.views)}`;
}

/* ---------- Filter ---------- */
function getFiltered() {
  const q = state.query.trim().toLowerCase();
  return articles
    .filter((a) => state.category === "semua" || a.category === state.category)
    .filter((a) => !q || (a.title + " " + a.excerpt + " " + a.content.join(" ")).toLowerCase().includes(q))
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

/* ---------- Render ---------- */
function renderHero(list) {
  const showHero = list.length > 0 && !state.query;
  els.hero.hidden = !showHero;
  if (!showHero) { els.hero.innerHTML = ""; return; }
  const a = list[0];
  els.hero.innerHTML = `
    <div class="hero-card" data-id="${a.id}" tabindex="0" role="button">
      <div class="thumb g-${a.category}">${a.emoji}</div>
      <div class="hero-body">
        <span class="badge">${esc(a.category)}</span>
        <h1>${esc(a.title)}</h1>
        <p>${esc(a.excerpt)}</p>
        <p class="meta">${metaText(a)}</p>
      </div>
    </div>`;
}

function renderGrid() {
  const all = getFiltered();
  renderHero(all);
  const hasHero = !els.hero.hidden;
  const list = hasHero ? all.slice(1) : all;
  const visible = list.slice(0, state.shown);

  els.grid.innerHTML = visible.map((a, i) => `
    <article class="card" data-id="${a.id}" tabindex="0" role="button" style="animation-delay:${i * 0.05}s">
      <div class="thumb g-${a.category}">${a.emoji}</div>
      <div class="card-body">
        <span class="badge">${esc(a.category)}</span>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.excerpt)}</p>
        <span class="meta">${metaText(a)}</span>
      </div>
    </article>`).join("");

  const total = all.length;
  els.count.textContent = `${total} berita`;
  els.empty.hidden = total > 0;
  els.loadMore.hidden = visible.length >= list.length;

  const label = state.category === "semua" ? "Berita Terkini" : cap(state.category);
  els.title.textContent = state.query ? `Hasil pencarian: “${state.query}”` : label;
}

function renderPopular() {
  const top = [...articles].sort((a, b) => b.views - a.views).slice(0, 5);
  els.popular.innerHTML = top.map((a) =>
    `<li data-id="${a.id}" tabindex="0">
       <div>${esc(a.title)}<small>${fmtNum(a.views)} pembaca</small></div>
     </li>`).join("");
}

function renderTicker() {
  const latest = [...articles].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);
  els.ticker.innerHTML = latest.map((a) => `<span>${esc(a.title)}</span>`).join("");
}

function renderTags() {
  const cats = [...new Set(articles.map((a) => a.category))];
  els.tags.innerHTML = cats.map((c) =>
    `<button class="tag" data-category="${c}">#${esc(c)}</button>`).join("");
}

/* ---------- Modal ---------- */
let lastFocus = null;

function openArticle(id) {
  const a = articles.find((x) => x.id === Number(id));
  if (!a) return;
  a.views++; // simulasi hitung pembaca
  lastFocus = document.activeElement;
  $("modalCategory").textContent = a.category;
  $("modalTitle").textContent = a.title;
  $("modalMeta").innerHTML = metaText(a);
  const thumb = $("modalThumb");
  thumb.className = `thumb big g-${a.category}`;
  thumb.textContent = a.emoji;
  $("modalBody").innerHTML = a.content.map((p) => `<p>${esc(p)}</p>`).join("");
  els.modal.hidden = false;
  document.body.style.overflow = "hidden";
  els.modal.querySelector(".modal-close").focus();
  renderPopular();
}

function closeModal() {
  els.modal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}

/* ---------- Events ---------- */
function setCategory(cat) {
  state.category = cat;
  state.shown = PAGE_SIZE;
  document.querySelectorAll(".nav-btn").forEach((b) =>
    b.classList.toggle("active", b.dataset.category === cat));
  renderGrid();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

$("categoryNav").addEventListener("click", (e) => {
  const btn = e.target.closest(".nav-btn");
  if (btn) setCategory(btn.dataset.category);
});

els.tags.addEventListener("click", (e) => {
  const btn = e.target.closest(".tag");
  if (btn) setCategory(btn.dataset.category);
});

$("logoLink").addEventListener("click", (e) => {
  e.preventDefault();
  state.query = "";
  $("searchInput").value = "";
  setCategory("semua");
});

function handleOpen(e) {
  const item = e.target.closest("[data-id]");
  if (item) openArticle(item.dataset.id);
}
function handleKey(e) {
  if (e.key === "Enter" || e.key === " ") {
    const item = e.target.closest("[data-id]");
    if (item) { e.preventDefault(); openArticle(item.dataset.id); }
  }
}
[els.grid, els.hero, els.popular].forEach((el) => {
  el.addEventListener("click", handleOpen);
  el.addEventListener("keydown", handleKey);
});

els.modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !els.modal.hidden) closeModal(); });

els.loadMore.addEventListener("click", () => { state.shown += PAGE_SIZE; renderGrid(); });

// Pencarian
let searchTimer;
$("searchInput").addEventListener("input", (e) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    state.query = e.target.value;
    state.shown = PAGE_SIZE;
    renderGrid();
  }, 250);
});
$("searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.query = $("searchInput").value;
  state.shown = PAGE_SIZE;
  renderGrid();
});

// Newsletter
$("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = $("newsletterEmail").value.trim();
  const msg = $("newsletterMsg");
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  msg.className = "form-msg " + (valid ? "ok" : "err");
  msg.textContent = valid
    ? "Terima kasih! Kamu berhasil berlangganan (simulasi)."
    : "Format email tidak valid.";
  if (valid) e.target.reset();
});

// Tema gelap/terang
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  $("themeToggle").textContent = theme === "dark" ? "☀️" : "🌙";
}
let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (_) {}
applyTheme(savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

$("themeToggle").addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (_) {}
});

// Tombol kembali ke atas
window.addEventListener("scroll", () => { els.toTop.hidden = window.scrollY < 400; });
els.toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- Init ---------- */
$("currentDate").textContent = new Date().toLocaleDateString("id-ID", {
  weekday: "long", day: "numeric", month: "long", year: "numeric"
});
$("year").textContent = new Date().getFullYear();

renderTicker();
renderTags();
renderPopular();
renderGrid();
