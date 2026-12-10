/* ===========================================
   Warta Nusantara - admin.js
   Login, sesi, dan sunting berita.

   CATATAN KEAMANAN: situs ini statis (tanpa server), jadi
   login ini hanya berjalan di browser. Ini cukup untuk demo
   atau penggunaan pribadi, tetapi BUKAN keamanan sungguhan:
   siapa pun yang membuka DevTools dapat mengubah data di
   browsernya sendiri. Untuk situs publik, pindahkan login dan
   penyimpanan berita ke backend (mis. Node.js/PHP + database).
   =========================================== */
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  // Hanya izinkan gambar data: (hasil unggah) atau URL http(s)
  const safeImg = (u) =>
    typeof u === "string" && /^(data:image\/(png|jpe?g|webp|gif);base64,|https?:\/\/)/i.test(u) ? u : "";
  const fmtNum = (n) => Number(n || 0).toLocaleString("id-ID");
  const fmtDate = (iso) => new Date(iso).toLocaleString("id-ID", {
    day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"
  });

  const CATS = WN_DB.CATEGORIES;
  const KEYS = { auth: "wn_admin_auth_v1", lock: "wn_admin_lock_v1", session: "wn_admin_session_v1" };
  const IDLE_MS = 30 * 60 * 1000;   // sesi habis setelah 30 menit tanpa aktivitas
  const MAX_FAILS = 5;              // gagal login berturut-turut sebelum dikunci
  const LOCK_MS = 60 * 1000;        // lama kunci (1 menit)
  const DEFAULT_USER = "admin";
  const DEFAULT_PASS = "admin123";

  /* ---------- Storage aman ---------- */
  const area = (a) => (a === "session" ? sessionStorage : localStorage);
  const store = {
    get(key, a) { try { const r = area(a).getItem(key); return r ? JSON.parse(r) : null; } catch (_) { return null; } },
    set(key, val, a) { try { area(a).setItem(key, JSON.stringify(val)); return true; } catch (_) { return false; } },
    del(key, a) { try { area(a).removeItem(key); } catch (_) {} }
  };

  /* ---------- Hash password ---------- */
  function randomSalt() {
    const arr = new Uint8Array(16);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(arr);
    else for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
    return [...arr].map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  async function hashPass(pass, salt) {
    const data = salt + ":" + pass;
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(data));
      return "s256:" + [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    // Cadangan jika crypto.subtle tidak tersedia (mis. halaman non-HTTPS)
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < data.length; i++) {
      const ch = data.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return "c53:" + (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
  }

  async function ensureAuth() {
    let auth = store.get(KEYS.auth, "local");
    if (!auth || !auth.hash || !auth.salt || !auth.user) {
      const salt = randomSalt();
      auth = { user: DEFAULT_USER, salt, hash: await hashPass(DEFAULT_PASS, salt), isDefault: true };
      store.set(KEYS.auth, auth, "local");
    }
    return auth;
  }

  /* ---------- Sesi ---------- */
  let currentUser = null;
  let lastTouch = 0;

  function startSession(user) {
    currentUser = user;
    store.set(KEYS.session, { user, last: Date.now() }, "session");
  }
  function touchSession() {
    if (!currentUser) return;
    const t = Date.now();
    if (t - lastTouch < 10000) return;
    lastTouch = t;
    store.set(KEYS.session, { user: currentUser, last: t }, "session");
  }
  function sessionValid() {
    const s = store.get(KEYS.session, "session");
    return s && typeof s.last === "number" && Date.now() - s.last < IDLE_MS ? s : null;
  }
  function endSession() {
    currentUser = null;
    store.del(KEYS.session, "session");
  }

  /* ---------- UI helper ---------- */
  let toastTimer;
  function toast(msg, isErr) {
    const t = $("toast");
    t.textContent = msg;
    t.className = "toast" + (isErr ? " err" : "");
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 3200);
  }

  function setMsg(el, text, ok) {
    el.textContent = text || "";
    el.className = "form-msg " + (ok ? "ok" : "err");
  }

  function showLogin(message) {
    $("appView").hidden = true;
    $("loginView").hidden = false;
    $("loginPass").value = "";
    setMsg($("loginMsg"), message || "", false);
    $("loginUser").focus();
  }

  function showApp() {
    $("loginView").hidden = true;
    $("appView").hidden = false;
    $("whoami").textContent = "👤 " + currentUser;
    refresh();
  }

  /* ---------- Login ---------- */
  function getLock() { return store.get(KEYS.lock, "local") || { fails: 0, until: 0 }; }

  $("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = $("loginMsg");
    const btn = $("loginBtn");
    const user = $("loginUser").value.trim();
    const pass = $("loginPass").value;

    const lock = getLock();
    if (lock.until > Date.now()) {
      const sec = Math.ceil((lock.until - Date.now()) / 1000);
      setMsg(msg, `Terlalu banyak percobaan. Coba lagi dalam ${sec} detik.`);
      return;
    }
    if (!user || !pass) { setMsg(msg, "Username dan password wajib diisi."); return; }

    btn.disabled = true;
    try {
      const auth = await ensureAuth();
      const h = await hashPass(pass, auth.salt);
      const ok = user.toLowerCase() === auth.user.toLowerCase() && h === auth.hash;
      if (ok) {
        store.del(KEYS.lock, "local");
        startSession(auth.user);
        showApp();
        if (auth.isDefault) toast("Anda masih memakai password awal. Segera ganti di Pengaturan.", true);
      } else {
        const fails = (lock.fails || 0) + 1;
        if (fails >= MAX_FAILS) {
          store.set(KEYS.lock, { fails: 0, until: Date.now() + LOCK_MS }, "local");
          setMsg(msg, "Terlalu banyak percobaan gagal. Login dikunci 1 menit.");
        } else {
          store.set(KEYS.lock, { fails, until: 0 }, "local");
          setMsg(msg, `Username atau password salah. Sisa percobaan: ${MAX_FAILS - fails}.`);
        }
      }
    } finally {
      btn.disabled = false;
    }
  });

  $("passToggle").addEventListener("click", () => {
    const inp = $("loginPass");
    const show = inp.type === "password";
    inp.type = show ? "text" : "password";
    $("passToggle").setAttribute("aria-label", show ? "Sembunyikan password" : "Tampilkan password");
  });

  $("btnLogout").addEventListener("click", () => {
    endSession();
    showLogin("Anda telah keluar.");
  });

  /* ---------- Data & render ---------- */
  let articles = [];

  function persist() {
    if (!WN_DB.saveAll(articles)) {
      toast("Gagal menyimpan: penyimpanan browser penuh atau diblokir. Coba gambar yang lebih kecil atau hapus gambar lama.", true);
      return false;
    }
    return true;
  }

  function refresh() {
    articles = WN_DB.getAll();
    renderStats();
    renderTable();
  }

  function renderStats() {
    const total = articles.length;
    const views = articles.reduce((s, a) => s + (Number(a.views) || 0), 0);
    const counts = {};
    articles.forEach((a) => { counts[a.category] = (counts[a.category] || 0) + 1; });
    const topCat = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    const latest = [...articles].sort((a, b) => new Date(b.date) - new Date(a.date))[0];

    $("stats").innerHTML = `
      <div class="stat"><small>Total berita</small><strong>${fmtNum(total)}</strong></div>
      <div class="stat"><small>Total pembaca</small><strong>${fmtNum(views)}</strong></div>
      <div class="stat"><small>Kategori terbanyak</small><strong>${topCat ? esc(cap(topCat[0])) + " (" + topCat[1] + ")" : "-"}</strong></div>
      <div class="stat"><small>Terbit terakhir</small><strong>${latest ? esc(fmtDate(latest.date)) : "-"}</strong></div>`;
  }

  function renderTable() {
    const q = $("fSearch").value.trim().toLowerCase();
    const cat = $("fCategory").value;
    const list = articles
      .filter((a) => cat === "semua" || a.category === cat)
      .filter((a) => !q || (a.title + " " + a.author).toLowerCase().includes(q))
      .sort((a, b) => new Date(b.date) - new Date(a.date));

    $("tbody").innerHTML = list.map((a) => `
      <tr>
        <td>
          <div class="t-title">
            <div class="t-ico thumb g-${esc(a.category)}">${safeImg(a.image) ? `<img src="${esc(safeImg(a.image))}" alt="" loading="lazy">` : esc(a.emoji || "📰")}</div>
            <div class="t-text"><strong>${esc(a.title)}</strong><small>ID #${esc(a.id)}</small></div>
          </div>
        </td>
        <td><span class="badge">${esc(a.category)}</span></td>
        <td>${esc(a.author)}</td>
        <td>${esc(fmtDate(a.date))}</td>
        <td class="num">${fmtNum(a.views)}</td>
        <td class="act">
          <button class="row-btn" data-act="edit" data-id="${esc(a.id)}">✎ Sunting</button>
          <button class="row-btn del" data-act="delete" data-id="${esc(a.id)}">🗑 Hapus</button>
        </td>
      </tr>`).join("");
    $("tblEmpty").hidden = list.length > 0;
  }

  // Dropdown kategori
  $("fCategory").innerHTML =
    `<option value="semua">Semua kategori</option>` +
    CATS.map((c) => `<option value="${c}">${cap(c)}</option>`).join("");
  $("fCat").innerHTML = CATS.map((c) => `<option value="${c}">${cap(c)}</option>`).join("");

  $("fSearch").addEventListener("input", renderTable);
  $("fCategory").addEventListener("change", renderTable);

  $("tbody").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-act]");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    if (btn.dataset.act === "edit") openEditor(id);
    if (btn.dataset.act === "delete") deleteArticle(id);
  });

  function deleteArticle(id) {
    const a = articles.find((x) => x.id === id);
    if (!a) return;
    if (!confirm(`Hapus berita ini?\n\n"${a.title}"\n\nTindakan ini tidak dapat dibatalkan.`)) return;
    articles = articles.filter((x) => x.id !== id);
    if (persist()) { toast("Berita dihapus."); renderStats(); renderTable(); }
    else refresh();
  }

  /* ---------- Editor ---------- */
  let editingId = null;
  let editingImage = ""; // data URL (hasil unggah) atau URL http(s); kosong = tanpa gambar

  const pad = (n) => String(n).padStart(2, "0");
  function toLocalInput(iso) {
    const d = new Date(iso);
    if (isNaN(d)) return "";
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function updateExcerptCount() {
    $("excerptCount").textContent = `(${$("fExcerpt").value.length}/300)`;
  }
  $("fExcerpt").addEventListener("input", updateExcerptCount);

  function openEditor(id) {
    editingId = id;
    const a = id == null ? null : articles.find((x) => x.id === id);
    $("editorTitle").textContent = a ? "Sunting Berita" : "Berita Baru";
    $("fTitle").value = a ? a.title : "";
    $("fCat").value = a ? a.category : CATS[0];
    $("fEmoji").value = a ? (a.emoji || "") : "📰";
    $("fAuthor").value = a ? a.author : "Redaksi";
    $("fDate").value = toLocalInput(a ? a.date : new Date().toISOString());
    $("fExcerpt").value = a ? a.excerpt : "";
    $("fContent").value = a ? a.content.join("\n\n") : "";
    $("fViews").value = a ? (a.views || 0) : 0;
    editingImage = a ? safeImg(a.image) : "";
    $("fImageUrl").value = /^https?:\/\//i.test(editingImage) ? editingImage : "";
    renderImagePreview();
    $("imgInfo").textContent = "Gambar diperkecil otomatis (maks. 1200 px) agar muat di penyimpanan browser. Jika kosong, ikon emoji dipakai.";
    setMsg($("editorMsg"), "");
    updateExcerptCount();
    $("editorDlg").showModal();
    $("fTitle").focus();
  }

  $("btnNew").addEventListener("click", () => openEditor(null));

  /* ---------- Gambar berita ---------- */
  const IMG_MAX_FILE = 10 * 1024 * 1024; // batas file asli: 10 MB
  const IMG_MAX_W = 1200;                // lebar maksimal setelah diperkecil

  function renderImagePreview() {
    const box = $("imgPreview");
    box.querySelectorAll("img").forEach((i) => i.remove());
    const has = !!editingImage;
    box.classList.toggle("has-img", has);
    $("imgPlaceholder").hidden = has;
    $("btnRemoveImg").hidden = !has;
    if (has) {
      const img = document.createElement("img");
      img.alt = "Pratinjau gambar";
      img.onerror = () => {
        img.remove();
        $("imgPlaceholder").hidden = false;
        $("imgPlaceholder").textContent = "Gambar tidak dapat dimuat dari URL ini.";
      };
      img.src = editingImage;
      box.appendChild(img);
    } else {
      $("imgPlaceholder").textContent = "Belum ada gambar";
    }
  }

  // Perkecil dan kompres supaya muat di localStorage (batas ±5 MB)
  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        const scale = Math.min(1, IMG_MAX_W / img.naturalWidth);
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#fff"; // latar putih untuk PNG transparan
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("gambar rusak")); };
      img.src = url;
    });
  }

  $("btnPickImg").addEventListener("click", () => $("fImageFile").click());

  $("fImageFile").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    const msg = $("editorMsg");
    if (!/^image\/(png|jpe?g|webp|gif)$/i.test(file.type)) {
      return setMsg(msg, "Format harus PNG, JPG, WebP, atau GIF.");
    }
    if (file.size > IMG_MAX_FILE) return setMsg(msg, "Ukuran file maksimal 10 MB.");
    try {
      editingImage = await compressImage(file);
      $("fImageUrl").value = "";
      renderImagePreview();
      const kb = Math.round((editingImage.length * 3) / 4 / 1024);
      $("imgInfo").textContent = `Gambar siap (±${kb} KB setelah diperkecil). Klik Simpan untuk menerapkan.`;
      setMsg(msg, "");
    } catch (_) {
      setMsg(msg, "Gambar tidak dapat dibaca. Coba file lain.");
    }
  });

  $("fImageUrl").addEventListener("input", (e) => {
    const v = e.target.value.trim();
    editingImage = /^https?:\/\//i.test(v) ? v : "";
    renderImagePreview();
  });

  $("btnRemoveImg").addEventListener("click", () => {
    editingImage = "";
    $("fImageUrl").value = "";
    renderImagePreview();
  });

  $("editorForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = $("editorMsg");
    const title = $("fTitle").value.trim();
    const excerpt = $("fExcerpt").value.trim();
    const content = $("fContent").value.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
    const dateVal = $("fDate").value;
    const d = dateVal ? new Date(dateVal) : new Date();

    if (title.length < 5) return setMsg(msg, "Judul minimal 5 karakter.");
    if (!excerpt) return setMsg(msg, "Ringkasan wajib diisi.");
    if (!content.length) return setMsg(msg, "Isi berita wajib diisi.");
    if (isNaN(d)) return setMsg(msg, "Tanggal tidak valid.");

    const data = {
      title,
      category: CATS.includes($("fCat").value) ? $("fCat").value : CATS[0],
      emoji: Array.from($("fEmoji").value.trim()).slice(0, 2).join("") || "📰",
      author: $("fAuthor").value.trim() || "Redaksi",
      date: d.toISOString(),
      excerpt,
      content,
      views: Math.max(0, Math.floor(Number($("fViews").value) || 0)),
      image: editingImage
    };

    if (editingId == null) {
      const nextId = articles.reduce((m, a) => Math.max(m, Number(a.id) || 0), 0) + 1;
      articles.push({ id: nextId, ...data });
    } else {
      const i = articles.findIndex((x) => x.id === editingId);
      if (i === -1) return setMsg(msg, "Berita tidak ditemukan (mungkin sudah dihapus).");
      articles[i] = { ...articles[i], ...data };
    }

    if (!persist()) { refresh(); return; }
    $("editorDlg").close();
    toast(editingId == null ? "Berita ditambahkan." : "Perubahan disimpan.");
    renderStats();
    renderTable();
  });

  /* ---------- Dialog umum ---------- */
  document.querySelectorAll("dialog").forEach((dlg) => {
    dlg.addEventListener("click", (e) => {
      if (e.target.closest("[data-close]")) dlg.close();
      else if (e.target === dlg) dlg.close(); // klik di luar kotak
    });
  });

  /* ---------- Pengaturan ---------- */
  $("btnSettings").addEventListener("click", async () => {
    const auth = await ensureAuth();
    $("pwUser").value = auth.user;
    $("pwOld").value = $("pwNew").value = $("pwNew2").value = "";
    setMsg($("pwMsg"), "");
    $("settingsDlg").showModal();
  });

  $("pwForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = $("pwMsg");
    const user = $("pwUser").value.trim();
    const oldP = $("pwOld").value;
    const newP = $("pwNew").value;
    const newP2 = $("pwNew2").value;

    if (user.length < 3) return setMsg(msg, "Username minimal 3 karakter.");
    if (!oldP) return setMsg(msg, "Masukkan password saat ini.");
    if (newP.length < 8) return setMsg(msg, "Password baru minimal 8 karakter.");
    if (newP === DEFAULT_PASS) return setMsg(msg, "Pilih password yang berbeda dari password awal.");
    if (newP !== newP2) return setMsg(msg, "Konfirmasi password tidak sama.");

    const auth = await ensureAuth();
    if ((await hashPass(oldP, auth.salt)) !== auth.hash) return setMsg(msg, "Password saat ini salah.");

    const salt = randomSalt();
    const next = { user, salt, hash: await hashPass(newP, salt), isDefault: false };
    if (!store.set(KEYS.auth, next, "local")) return setMsg(msg, "Gagal menyimpan akun.");

    currentUser = user;
    store.set(KEYS.session, { user, last: Date.now() }, "session");
    $("whoami").textContent = "👤 " + user;
    $("pwOld").value = $("pwNew").value = $("pwNew2").value = "";
    setMsg(msg, "Akun berhasil diperbarui.", true);
    toast("Akun diperbarui.");
  });

  /* ---------- Ekspor / impor / reset ---------- */
  $("btnExport").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(WN_DB.getAll(), null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "berita-warta-nusantara.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  function normalize(a) {
    if (!a || typeof a !== "object") return null;
    const title = String(a.title || "").trim();
    if (!title) return null;
    const content = Array.isArray(a.content)
      ? a.content.map((p) => String(p).trim()).filter(Boolean)
      : String(a.content || "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
    const d = new Date(a.date);
    return {
      id: Number(a.id) || 0,
      title: title.slice(0, 160),
      category: CATS.includes(a.category) ? a.category : CATS[0],
      emoji: Array.from(String(a.emoji || "").trim()).slice(0, 2).join("") || "📰",
      author: String(a.author || "Redaksi").slice(0, 80),
      image: safeImg(a.image),
      views: Math.max(0, Math.floor(Number(a.views) || 0)),
      date: isNaN(d) ? new Date().toISOString() : d.toISOString(),
      excerpt: String(a.excerpt || content[0] || title).slice(0, 300),
      content: content.length ? content : [title]
    };
  }

  $("btnImport").addEventListener("click", () => $("importFile").click());

  $("importFile").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (!Array.isArray(parsed)) throw new Error("bukan array");
      const list = parsed.map(normalize).filter(Boolean);
      if (!list.length) throw new Error("kosong");
      if (!confirm(`Impor ${list.length} berita? Semua berita saat ini akan DIGANTI.`)) return;
      const seen = new Set();
      let maxId = list.reduce((m, a) => Math.max(m, a.id), 0);
      list.forEach((a) => {
        if (!a.id || seen.has(a.id)) a.id = ++maxId;
        seen.add(a.id);
      });
      articles = list;
      if (persist()) { toast(`${list.length} berita diimpor.`); renderStats(); renderTable(); }
    } catch (_) {
      toast("File JSON tidak valid.", true);
    }
  });

  $("btnReset").addEventListener("click", () => {
    if (!confirm("Kembalikan ke data contoh? Semua perubahan Anda akan hilang.")) return;
    articles = WN_DB.reset();
    toast("Data contoh dikembalikan.");
    renderStats();
    renderTable();
  });

  /* ---------- Aktivitas & sesi habis ---------- */
  ["click", "keydown", "mousemove", "touchstart"].forEach((ev) =>
    document.addEventListener(ev, touchSession, { passive: true }));

  setInterval(() => {
    if (currentUser && !sessionValid()) {
      endSession();
      document.querySelectorAll("dialog[open]").forEach((d) => d.close());
      showLogin("Sesi berakhir karena tidak ada aktivitas. Silakan masuk lagi.");
    }
  }, 30000);

  /* ---------- Tema (ikut pengaturan situs) ---------- */
  (() => {
    let t = null;
    try { t = localStorage.getItem("theme"); } catch (_) {}
    document.documentElement.setAttribute("data-theme",
      t || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  })();

  /* ---------- Mulai ---------- */
  (async function boot() {
    const auth = await ensureAuth();
    $("defaultHint").hidden = !auth.isDefault;
    const s = sessionValid();
    if (s) { currentUser = s.user; showApp(); }
    else showLogin();
  })();
})();
