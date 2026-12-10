/* ===========================================
   Warta Nusantara - script.js
   Data berita diambil dari data.js dan dikelola
   lewat halaman admin (admin.html).
   =========================================== */

const articles = WN_DB.getAll();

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
const fmtNum = (n) => Number(n || 0).toLocaleString("id-ID");
const ico = (a) => a.emoji || "📰";

// Hanya izinkan gambar data: (hasil unggah) atau URL http(s)
const safeImg = (u) =>
  typeof u === "string" && /^(data:image\/(png|jpe?g|webp|gif);base64,|https?:\/\/)/i.test(u) ? u : "";
// Isi thumbnail: gambar jika ada, jika tidak emoji
const thumbInner = (a) => safeImg(a.image)
  ? `<img src="${esc(safeImg(a.image))}" alt="" loading="lazy">`
  : esc(ico(a));

function timeAgo(iso) {
  const diff = Math.floor((Date.now() - new Date(iso)) / 1000);
  if (diff < 60) return "baru saja";
  if (diff < 3600) return Math.floor(diff / 60) + " menit lalu";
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
      <div class="thumb g-${esc(a.category)}">${thumbInner(a)}</div>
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
      <div class="thumb g-${esc(a.category)}">${thumbInner(a)}</div>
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
    `<button class="tag" data-category="${esc(c)}">#${esc(c)}</button>`).join("");
}

/* ---------- Modal ---------- */
let lastFocus = null;

function openArticle(id) {
  const a = articles.find((x) => x.id === Number(id));
  if (!a) return;
  a.views = (Number(a.views) || 0) + 1; // simulasi hitung pembaca (hanya di sesi ini)
  lastFocus = document.activeElement;
  $("modalCategory").textContent = a.category;
  $("modalTitle").textContent = a.title;
  $("modalMeta").innerHTML = metaText(a);
  const thumb = $("modalThumb");
  thumb.className = `thumb big g-${a.category}`;
  thumb.innerHTML = thumbInner(a);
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
