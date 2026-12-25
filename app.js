/* SPKRT 2027 - BPS Kabupaten Klungkung (5105)
 * Aplikasi Offline-First: Panduan BL/BLp, Anti-Anomali, Master Kode Buku 5 (40.988 item), & Manajer Petugas
 */
(function () {
  "use strict";

  const STORAGE_KEY = "spkrt_klungkung_5105_v1";
  const DATA = window.SPKRT_DATA;
  const B5_GROUPS = window.BUKU5_GROUPS || {};
  const B5_RAW = window.BUKU5_DATA || [];

  // Pre-flatten Buku 5 index for fast search across 40,988 rows
  const B5_FLAT = [];
  for (let i = 0; i < B5_RAW.length; i++) {
    const [code7, kom, quals] = B5_RAW[i];
    const grp = code7.slice(0, 2);
    const komLow = kom.toLowerCase();
    for (let j = 0; j < quals.length; j++) {
      const [qcode, qname] = quals[j];
      const code10 = code7 + qcode;
      B5_FLAT.push({
        code10,
        code7,
        qcode,
        grp,
        kom,
        qual: qname,
        search: code10 + " " + komLow + " " + qname.toLowerCase()
      });
    }
  }

  function defaultRuta() {
    return {
      id: "ruta-default",
      krt: "Contoh Ruta (Edit sesuai DSRTU)",
      alamat: "Kabupaten Klungkung (5105)",
      nks: "",
      noUrut: "01",
      statusSampel: "Utama",
      jmlBlp: 1,
      penerimaBlp: "",
      profile: {
        rumah: "milik_sendiri",
        listrik: "pln_token",
        air: "pdam",
        flags: DATA.profileOptions.filter((p) => p.defaultOn).map((p) => p.id)
      },
      anomali: {}, // { aaId: { state: 'dicatat'|'tdkada'|'belum', reason: '' } }
      kChecks: {}, // { K1..K6: true }
      pmlChecks: {}, // { 0..12: true }
      notes: ""
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.rutas) && parsed.rutas.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      // ignore corrupted storage
    }
    const r = defaultRuta();
    return {
      theme: "light",
      font: "md",
      tab: "beranda",
      kamusMode: "cek",
      triwulan: "1",
      activeRutaId: r.id,
      rutas: [r],
      favs: []
    };
  }

  let state = loadState();
  let showAllRules = false;
  let quizIdx = 0;
  let quizCorrect = 0;
  let quizAnswered = 0;
  let quizLocked = false;
  let b5Matches = [];
  let b5Visible = 50;
  let lastModalTrigger = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      showToast("Gagal menyimpan ke penyimpanan lokal.");
    }
  }

  function getActiveRuta() {
    let r = state.rutas.find((x) => x.id === state.activeRutaId);
    if (!r) {
      r = state.rutas[0] || defaultRuta();
      if (!state.rutas.length) state.rutas.push(r);
      state.activeRutaId = r.id;
    }
    return r;
  }

  // Utilities
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function norm(s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  }

  // Bounded Levenshtein distance for typo-tolerant search
  function editDist(a, b, maxDist) {
    if (Math.abs(a.length - b.length) > maxDist) return maxDist + 1;
    const m = a.length;
    const n = b.length;
    let prev = new Array(n + 1);
    let curr = new Array(n + 1);
    for (let j = 0; j <= n; j++) prev[j] = j;
    for (let i = 1; i <= m; i++) {
      curr[0] = i;
      let rowMin = curr[0];
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
        if (curr[j] < rowMin) rowMin = curr[j];
      }
      if (rowMin > maxDist) return maxDist + 1;
      const tmp = prev; prev = curr; curr = tmp;
    }
    return prev[n];
  }

  function fuzzyScore(query, text) {
    const q = norm(query);
    if (!q) return 100;
    const t = norm(text);
    if (t.includes(q)) return 100;
    const qTokens = q.split(" ");
    const tTokens = t.split(" ");
    let matched = 0;
    for (let i = 0; i < qTokens.length; i++) {
      const qt = qTokens[i];
      if (!qt) continue;
      if (t.includes(qt)) {
        matched += 1;
        continue;
      }
      if (qt.length >= 3) {
        const maxD = qt.length >= 6 ? 2 : 1;
        let hit = false;
        for (let j = 0; j < tTokens.length; j++) {
          const tt = tTokens[j];
          if (tt.length >= 3 && editDist(qt, tt, maxD) <= maxD) {
            hit = true;
            break;
          }
        }
        if (hit) matched += 0.7;
      }
    }
    return Math.round((matched / qTokens.length) * 100);
  }

  function formatCode10(c) {
    if (!c || c.length !== 10) return c || "-";
    return c.slice(0, 2) + " " + c.slice(2, 3) + " " + c.slice(3, 4) + " " + c.slice(4, 7) + " " + c.slice(7, 10);
  }

  function formatRp(num) {
    const n = Math.round(Number(num) || 0);
    return "Rp " + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2400);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(label || "Berhasil disalin."),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(label || "Berhasil disalin.");
    } catch (e) {
      showToast("Salin manual teks yang dipilih.");
    }
    document.body.removeChild(ta);
  }

  // Theme & Font
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("btn-theme");
    btn.setAttribute("aria-label", state.theme === "dark" ? "Ubah ke mode terang" : "Ubah ke mode gelap");
    btn.innerHTML = state.theme === "dark"
      ? '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>'
      : '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }

  function applyFont() {
    const map = { sm: 0.92, md: 1, lg: 1.14 };
    document.documentElement.style.setProperty("--scale", map[state.font] || 1);
    document.querySelectorAll("[data-font]").forEach((b) => {
      b.classList.toggle("active", b.dataset.font === state.font);
    });
  }

  // Tab Navigation
  function switchTab(tabId) {
    state.tab = tabId;
    saveState();
    document.querySelectorAll(".tab-panel").forEach((p) => {
      const isAct = p.id === "tab-" + tabId;
      p.classList.toggle("active", isAct);
      p.hidden = !isAct;
    });
    document.querySelectorAll(".nav-tab, .mnav-btn").forEach((b) => {
      const isAct = b.dataset.tab === tabId;
      b.classList.toggle("active", isAct);
      if (b.getAttribute("role") === "tab") b.setAttribute("aria-selected", String(isAct));
    });
    if (tabId === "anomali") renderAnomali();
    if (tabId === "petugas") renderPetugas();
    if (tabId === "kamus") {
      setKamusMode(state.kamusMode);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function setKamusMode(mode) {
    state.kamusMode = mode;
    saveState();
    document.getElementById("mode-btn-cek").classList.toggle("active", mode === "cek");
    document.getElementById("mode-btn-cek").setAttribute("aria-selected", String(mode === "cek"));
    document.getElementById("mode-btn-buku5").classList.toggle("active", mode === "buku5");
    document.getElementById("mode-btn-buku5").setAttribute("aria-selected", String(mode === "buku5"));
    document.getElementById("pane-cek").hidden = mode !== "cek";
    document.getElementById("pane-buku5").hidden = mode !== "buku5";
    if (mode === "cek") renderCekBarang();
    else renderBuku5();
  }

  // === TAB 1: BERANDA ===
  function renderHeroLive(query) {
    const box = document.getElementById("hero-live-results");
    const q = query.trim();
    if (q.length < 2) {
      box.classList.add("hidden");
      box.innerHTML = "";
      return;
    }
    const cekHits = DATA.items
      .map((it) => ({ it, sc: fuzzyScore(q, it.nama + " " + it.alias + " " + it.kode10) }))
      .filter((x) => x.sc >= 65)
      .sort((a, b) => b.sc - a.sc)
      .slice(0, 3);

    const qLow = q.toLowerCase();
    const b5Hits = [];
    for (let i = 0; i < B5_FLAT.length && b5Hits.length < 4; i++) {
      if (B5_FLAT[i].search.includes(qLow)) b5Hits.push(B5_FLAT[i]);
    }

    if (!cekHits.length && !b5Hits.length) {
      box.innerHTML = '<div class="live-row"><span>Tidak ada kecocokan langsung. Tekan Cari untuk pencarian toleran typo.</span></div>';
      box.classList.remove("hidden");
      return;
    }

    let html = "";
    if (cekHits.length) {
      html += '<div class="live-group-label">Aturan Cepat BL/BLp</div>';
      cekHits.forEach(({ it }) => {
        const sm = DATA.statusMeta[it.status];
        html += `<button type="button" class="live-row" data-live-cek="${esc(it.nama)}">
          <span><strong>${esc(it.nama)}</strong></span>
          <span class="pill pill-${sm.tone}">${esc(sm.short)}</span>
        </button>`;
      });
    }
    if (b5Hits.length) {
      html += '<div class="live-group-label">Master Kode Buku 5</div>';
      b5Hits.forEach((row) => {
        html += `<button type="button" class="live-row" data-live-b5="${esc(row.code10)}">
          <span><span class="mono-code">${esc(row.code10)}</span> ${esc(row.kom)} - ${esc(row.qual)}</span>
          <span class="pill pill-neutral">Kel. ${esc(row.grp)}</span>
        </button>`;
      });
    }
    box.innerHTML = html;
    box.classList.remove("hidden");
  }

  function renderResumeBanner() {
    const r = getActiveRuta();
    const checkedAA = Object.keys(r.anomali || {}).length;
    const checkedK = Object.values(r.kChecks || {}).filter(Boolean).length;
    const checkedP = Object.values(r.pmlChecks || {}).filter(Boolean).length;
    const banner = document.getElementById("resume-banner");
    if (checkedAA > 0 || checkedK > 0 || checkedP > 0 || state.rutas.length > 1) {
      document.getElementById("resume-text").textContent =
        `Ruta aktif: ${r.krt} (${checkedAA} item Anti-Anomali dicek, ${checkedK + checkedP}/19 progres petugas).`;
      banner.classList.remove("hidden");
    } else {
      banner.classList.add("hidden");
    }
  }

  function renderQuiz() {
    const q = DATA.quiz[quizIdx % DATA.quiz.length];
    document.getElementById("quiz-score").textContent = `Skor: ${quizCorrect}/${quizAnswered}`;
    const box = document.getElementById("quiz-box");
    box.innerHTML = `
      <p class="quiz-q">${quizIdx + 1}/${DATA.quiz.length}. ${esc(q.q)}</p>
      <div class="quiz-opts">
        ${q.opts.map((opt, idx) => `<button type="button" class="quiz-opt" data-qopt="${idx}">${esc(opt)}</button>`).join("")}
      </div>
      <div id="quiz-feedback" class="quiz-exp hidden"></div>
    `;
    quizLocked = false;
  }

  function handleQuizAnswer(idx) {
    if (quizLocked) return;
    quizLocked = true;
    const q = DATA.quiz[quizIdx % DATA.quiz.length];
    quizAnswered++;
    const ok = idx === q.ans;
    if (ok) quizCorrect++;
    document.getElementById("quiz-score").textContent = `Skor: ${quizCorrect}/${quizAnswered}`;
    document.querySelectorAll(".quiz-opt").forEach((b, i) => {
      b.disabled = true;
      if (i === q.ans) b.classList.add("is-correct");
      else if (i === idx && !ok) b.classList.add("is-wrong");
    });
    const fb = document.getElementById("quiz-feedback");
    fb.innerHTML = `
      <strong>${ok ? "Tepat." : "Kurang tepat."}</strong> ${esc(q.exp)}
      <div class="quiz-foot">
        <span class="muted-sm">Soal ${(quizIdx % DATA.quiz.length) + 1} dari ${DATA.quiz.length}</span>
        <button type="button" class="btn btn-primary btn-sm" id="btn-next-quiz">Soal Berikutnya</button>
      </div>
    `;
    fb.classList.remove("hidden");
    document.getElementById("btn-next-quiz").addEventListener("click", () => {
      quizIdx = (quizIdx + 1) % DATA.quiz.length;
      renderQuiz();
    });
  }

  function renderGoldenRules() {
    const list = showAllRules ? DATA.goldenRules : DATA.goldenRules.slice(0, 5);
    document.getElementById("golden-rules-list").innerHTML = list.map((r) => `
      <li class="rule-card">
        <strong>${r.no}. ${esc(r.title)}</strong>
        <p>${esc(r.body)}</p>
      </li>
    `).join("");
    document.getElementById("btn-toggle-rules").textContent = showAllRules
      ? "Ringkas (5 Utama)"
      : `Lihat Semua (${DATA.goldenRules.length})`;
  }

  function renderAccordions() {
    document.getElementById("w5h1-list").innerHTML = DATA.w5h1.map((x) => `
      <details class="acc-item">
        <summary><span><strong>${esc(x.key)}:</strong> ${esc(x.q)}</span></summary>
        <div class="acc-body">${esc(x.a)}</div>
      </details>
    `).join("");

    document.getElementById("faq-list").innerHTML = DATA.faq.map((x) => `
      <details class="acc-item">
        <summary><span>${esc(x.q)}</span></summary>
        <div class="acc-body">${esc(x.a)}</div>
      </details>
    `).join("");
  }

  // === TAB 2: CEK CEPAT BL/BLp ===
  function populateCekCategories() {
    const sel = document.getElementById("cek-kategori");
    sel.innerHTML = '<option value="all">Semua Kategori</option>' +
      DATA.categories.map((c) => `<option value="${esc(c.id)}">${esc(c.label)}</option>`).join("");
  }

  function renderCekBarang() {
    const q = document.getElementById("cek-search").value.trim();
    const st = document.getElementById("cek-status").value;
    const kat = document.getElementById("cek-kategori").value;
    const sortBy = document.getElementById("cek-sort").value;
    const onlyRawan = document.getElementById("cek-only-rawan").checked;

    let list = DATA.items.filter((it) => {
      if (st !== "all" && it.status !== st) return false;
      if (kat !== "all" && it.kategori !== kat) return false;
      if (onlyRawan && !it.rawan) return false;
      return true;
    });

    let usedFuzzy = false;
    if (q) {
      const qNorm = norm(q);
      const exact = list.filter((it) => norm(it.nama + " " + it.alias + " " + it.kode10 + " " + it.catatan).includes(qNorm));
      if (exact.length > 0) {
        list = exact;
      } else {
        const fuzzy = list
          .map((it) => ({ it, sc: fuzzyScore(q, it.nama + " " + it.alias) }))
          .filter((x) => x.sc >= 55)
          .sort((a, b) => b.sc - a.sc)
          .map((x) => x.it);
        if (fuzzy.length > 0) {
          list = fuzzy;
          usedFuzzy = true;
        } else {
          list = [];
        }
      }
    }

    if (!usedFuzzy) {
      list = list.slice().sort((a, b) => {
        if (sortBy === "rawan") return (b.rawan ? 1 : 0) - (a.rawan ? 1 : 0) || (b.lokal ? 1 : 0) - (a.lokal ? 1 : 0);
        if (sortBy === "lokal") return (b.lokal ? 1 : 0) - (a.lokal ? 1 : 0) || a.nama.localeCompare(b.nama);
        if (sortBy === "az") return a.nama.localeCompare(b.nama);
        return String(a.kel).localeCompare(String(b.kel)) || a.nama.localeCompare(b.nama);
      });
    }

    document.getElementById("cek-counter").textContent = `Menampilkan ${list.length} dari ${DATA.items.length} kasus`;
    const fNote = document.getElementById("cek-fuzzy-note");
    if (usedFuzzy) {
      fNote.textContent = `Menampilkan hasil mirip untuk "${q}" (toleransi salah ketik)`;
      fNote.classList.remove("hidden");
    } else {
      fNote.classList.add("hidden");
    }

    const wrap = document.getElementById("cek-list");
    if (!list.length) {
      wrap.innerHTML = `
        <div class="empty-state">
          <h3>Tidak ditemukan di Cek Cepat BL/BLp</h3>
          <p>Kata kunci "${esc(q)}" tidak cocok dengan filter aktif. Coba cari langsung di Master Kode Buku 5 (${B5_FLAT.length.toLocaleString("id-ID")} kode resmi).</p>
          <div class="empty-actions">
            <button type="button" class="btn btn-primary btn-sm" id="btn-empty-to-b5">Cari "${esc(q)}" di Buku 5</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-empty-reset">Reset Filter</button>
          </div>
        </div>
      `;
      document.getElementById("btn-empty-to-b5").addEventListener("click", () => {
        document.getElementById("b5-search").value = q;
        setKamusMode("buku5");
      });
      document.getElementById("btn-empty-reset").addEventListener("click", resetCekFilters);
      return;
    }

    wrap.innerHTML = list.map((it) => {
      const sm = DATA.statusMeta[it.status];
      return `
        <article class="item-card">
          <div class="item-badges">
            <span class="pill pill-${sm.tone}">${esc(sm.short)}</span>
            ${it.lokal ? '<span class="pill pill-local">Khas Klungkung</span>' : ""}
            ${it.rawan ? '<span class="pill pill-danger">Rawan Anomali</span>' : ""}
            <span class="pill pill-neutral">Kel. ${esc(it.kel)}</span>
          </div>
          <h3 class="item-title">${esc(it.nama)}</h3>
          <p class="item-alias">Istilah lain: ${esc(it.alias)}</p>
          <div class="item-keyline">
            <div><strong>Lokasi:</strong> ${esc(it.lokasi)}</div>
            <div><strong>Contoh Kolom [4]:</strong> ${esc(it.contoh)}</div>
            ${it.kode10 && it.kode10 !== "-" ? `<div><strong>Kode Buku 5:</strong> <span class="mono-code">${esc(formatCode10(it.kode10))}</span></div>` : ""}
          </div>
          <div class="item-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-copy-uraian="${esc(it.contoh)}">Salin Uraian</button>
            ${it.kode10 && /^\d{10}$/.test(it.kode10) ? `<button type="button" class="btn btn-secondary btn-sm" data-copy-code="${esc(it.kode10)}">Salin Kode ${esc(it.kode10)}</button>` : ""}
          </div>
          <details class="item-details">
            <summary>Detail satuan, kode [8]/[9] &amp; aturan resmi</summary>
            <div class="item-details-body">
              <div><strong>Satuan standar:</strong> ${esc(it.satuan)} | <strong>Kode [8]/[9]:</strong> ${esc(it.kode89)}</div>
              <div class="item-warn">${esc(it.catatan)}</div>
            </div>
          </details>
        </article>
      `;
    }).join("");
  }

  function resetCekFilters() {
    document.getElementById("cek-search").value = "";
    document.getElementById("cek-status").value = "all";
    document.getElementById("cek-kategori").value = "all";
    document.getElementById("cek-sort").value = "rawan";
    document.getElementById("cek-only-rawan").checked = false;
    renderCekBarang();
  }

  // === TAB 2 MODE 2: MASTER KODE BUKU 5 ===
  function populateBuku5Groups() {
    const sel = document.getElementById("b5-group");
    const keys = Object.keys(B5_GROUPS).sort();
    sel.innerHTML = '<option value="all">Semua Kelompok (01-12)</option>' +
      keys.map((k) => `<option value="${k}">${k} - ${esc(B5_GROUPS[k])}</option>`).join("");
  }

  function renderBuku5(resetPage) {
    if (resetPage !== false) b5Visible = 50;
    const q = document.getElementById("b5-search").value.trim().toLowerCase();
    const grp = document.getElementById("b5-group").value;
    const blOnly = document.getElementById("b5-bl-only").checked;
    const favOnly = document.getElementById("b5-fav-only").checked;
    const favSet = new Set(state.favs || []);

    document.getElementById("b5-fav-count").textContent = String(favSet.size);

    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    const results = [];
    for (let i = 0; i < B5_FLAT.length; i++) {
      const row = B5_FLAT[i];
      if (grp !== "all" && row.grp !== grp) continue;
      if (blOnly && (row.grp === "01" || row.grp === "10")) continue;
      if (favOnly && !favSet.has(row.code10)) continue;
      if (tokens.length) {
        let ok = true;
        for (let t = 0; t < tokens.length; t++) {
          if (!row.search.includes(tokens[t])) { ok = false; break; }
        }
        if (!ok) continue;
      }
      results.push(row);
    }

    // Typo-tolerant fallback on commodity name if 0 direct matches
    let fuzzyUsed = false;
    if (results.length === 0 && q.length >= 3 && !favOnly) {
      const qTok = norm(q).split(" ")[0];
      const maxD = qTok.length >= 6 ? 2 : 1;
      for (let i = 0; i < B5_RAW.length && results.length < 100; i++) {
        const [c7, kom, quals] = B5_RAW[i];
        const g = c7.slice(0, 2);
        if (grp !== "all" && g !== grp) continue;
        if (blOnly && (g === "01" || g === "10")) continue;
        const words = norm(kom).split(" ");
        let hit = false;
        for (let w = 0; w < words.length; w++) {
          if (words[w].length >= 3 && editDist(qTok, words[w], maxD) <= maxD) { hit = true; break; }
        }
        if (hit) {
          fuzzyUsed = true;
          for (let j = 0; j < Math.min(quals.length, 5); j++) {
            results.push({
              code10: c7 + quals[j][0],
              code7: c7,
              qcode: quals[j][0],
              grp: g,
              kom,
              qual: quals[j][1]
            });
          }
        }
      }
    }

    b5Matches = results;
    const shown = b5Matches.slice(0, b5Visible);
    const totalStr = b5Matches.length.toLocaleString("id-ID");
    document.getElementById("b5-counter").textContent = fuzzyUsed
      ? `Menampilkan ${shown.length} hasil mirip (${totalStr} kecocokan mendekati "${q}")`
      : `Ditemukan ${totalStr} kode (menampilkan ${shown.length})`;

    const wrap = document.getElementById("b5-list");
    const moreWrap = document.getElementById("b5-more-wrap");

    if (!shown.length) {
      moreWrap.classList.add("hidden");
      wrap.innerHTML = `
        <div class="empty-state">
          <h3>Kode tidak ditemukan di Buku 5</h3>
          <p>${favOnly ? "Belum ada kode favorit yang cocok." : `Tidak ada kecocokan untuk "${esc(q)}". Bila merek lokal belum ada di Buku 5, PML dapat mengusulkan kualitas baru ke BPS Kabupaten Klungkung (5105).`}</p>
          <div class="empty-actions">
            <button type="button" class="btn btn-secondary btn-sm" id="btn-b5-empty-reset">Reset Filter Buku 5</button>
          </div>
        </div>
      `;
      document.getElementById("btn-b5-empty-reset").addEventListener("click", resetBuku5Filters);
      return;
    }

    wrap.innerHTML = shown.map((r) => {
      const isFav = favSet.has(r.code10);
      return `
        <div class="b5-row">
          <div class="b5-info">
            <div class="b5-top">
              <span class="b5-code">${esc(formatCode10(r.code10))}</span>
              <span class="pill pill-neutral">Kel. ${esc(r.grp)}</span>
              ${r.grp === "01" || r.grp === "10" ? '<span class="pill pill-warn">HR/HRp</span>' : '<span class="pill pill-ok">BL/BLp</span>'}
            </div>
            <div class="b5-kom">${esc(r.kom)}</div>
            <div class="b5-qual">Kualitas (${esc(r.qcode)}): ${esc(r.qual)}</div>
          </div>
          <div class="b5-btns">
            <button type="button" class="btn btn-secondary btn-sm" data-b5-copy10="${esc(r.code10)}">Salin 10 Digit</button>
            <button type="button" class="btn btn-secondary btn-sm" data-b5-copy3="${esc(r.qcode)}">3 Digit</button>
            <button type="button" class="btn-fav ${isFav ? "active" : ""}" data-b5-fav="${esc(r.code10)}" aria-label="${isFav ? "Hapus dari favorit" : "Simpan ke favorit"}" title="Favorit PML">
              <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="${isFav ? "currentColor" : "none"}"/></svg>
            </button>
          </div>
        </div>
      `;
    }).join("");

    moreWrap.classList.toggle("hidden", b5Visible >= b5Matches.length);
  }

  function resetBuku5Filters() {
    document.getElementById("b5-search").value = "";
    document.getElementById("b5-group").value = "all";
    document.getElementById("b5-bl-only").checked = false;
    document.getElementById("b5-fav-only").checked = false;
    renderBuku5(true);
  }

  // === TAB 3: ANTI-ANOMALI ===
  function syncRutaSelectors() {
    const opts = state.rutas.map((r) => `<option value="${esc(r.id)}">${esc(r.krt)}${r.noUrut ? " (Ruta " + esc(r.noUrut) + ")" : ""}</option>`).join("");
    ["anomali-ruta-select", "petugas-ruta-select"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.innerHTML = opts;
        el.value = state.activeRutaId;
      }
    });
  }

  function getApplicableAnomali(ruta) {
    const p = ruta.profile;
    const flags = new Set(p.flags || []);
    return DATA.antiAnomali.filter((item) => {
      if (item.req === "always") return true;
      if (item.req === "listrik_pln") return p.listrik === "pln_token" || p.listrik === "pln_pasca";
      if (item.req === "air_pdam") return p.air === "pdam";
      return flags.has(item.req);
    });
  }

  function updateAnomaliBadge() {
    const r = getActiveRuta();
    const items = getApplicableAnomali(r);
    let perlu = 0;
    items.forEach((it) => {
      const rec = r.anomali[it.id];
      if (rec && rec.state === "tdkada" && !(rec.reason || "").trim()) perlu++;
    });
    ["badge-anomali-desk", "badge-anomali-mob"].forEach((id) => {
      const b = document.getElementById(id);
      if (!b) return;
      b.textContent = String(perlu);
      b.classList.toggle("hidden", perlu === 0);
    });
  }

  function renderAnomali() {
    syncRutaSelectors();
    const r = getActiveRuta();
    const p = r.profile;

    document.getElementById("prof-rumah").value = p.rumah;
    document.getElementById("prof-listrik").value = p.listrik;
    document.getElementById("prof-air").value = p.air;

    const flags = new Set(p.flags || []);
    document.getElementById("profile-chips").innerHTML = DATA.profileOptions.map((opt) => {
      const active = flags.has(opt.id);
      return `<button type="button" class="pchip ${active ? "active" : ""}" data-pflag="${opt.id}" aria-pressed="${active}">${esc(opt.label)}</button>`;
    }).join("");

    const items = getApplicableAnomali(r);
    const cntEl = document.getElementById("aa-active-count");
    if (cntEl) cntEl.textContent = String(items.length);
    let cDicatat = 0, cTdkAda = 0, cPerlu = 0, cBelum = 0;
    const notesLines = [];

    const html = items.map((it) => {
      const rec = r.anomali[it.id] || { state: "belum", reason: "" };
      const st = rec.state || "belum";
      const rsn = (rec.reason || "").trim();
      if (st === "dicatat") cDicatat++;
      else if (st === "tdkada") {
        if (rsn) {
          cTdkAda++;
          notesLines.push(`- ${it.label}: Tidak ada pengeluaran bulan ini (${rsn}).`);
        } else {
          cPerlu++;
        }
      } else cBelum++;

      const needs = st === "tdkada" && !rsn;
      return `
        <div class="aa-row ${needs ? "needs-reason" : ""}">
          <div class="aa-top">
            <div>
              <div class="aa-title">${esc(it.label)} ${it.wajib ? '<span class="pill pill-danger">Wajib Cek</span>' : ""} <span class="pill pill-neutral">Kel. ${esc(it.kel)}</span></div>
              <div class="aa-tip">${esc(it.tip)}</div>
            </div>
            <div class="aa-btns" role="group" aria-label="Status ${esc(it.label)}">
              <button type="button" class="aa-btn ${st === "dicatat" ? "sel-dicatat" : ""}" data-aa-id="${it.id}" data-aa-state="dicatat">Dicatat</button>
              <button type="button" class="aa-btn ${st === "tdkada" ? "sel-tdkada" : ""}" data-aa-id="${it.id}" data-aa-state="tdkada">Tdk Ada</button>
              <button type="button" class="aa-btn ${st === "belum" ? "sel-belum" : ""}" data-aa-id="${it.id}" data-aa-state="belum">Belum</button>
            </div>
          </div>
          ${st === "tdkada" ? `
            <div class="reason-box">
              <div class="preset-chips">
                ${DATA.presetReasons.map((pr) => `<button type="button" class="preset-chip" data-preset-id="${it.id}" data-preset-val="${esc(pr)}">${esc(pr)}</button>`).join("")}
              </div>
              <input type="text" class="search-input" data-reason-id="${it.id}" value="${esc(rec.reason || "")}" placeholder="Tulis alasan singkat untuk Blok III Catatan..." aria-label="Alasan tidak ada pengeluaran untuk ${esc(it.label)}">
            </div>
          ` : ""}
        </div>
      `;
    }).join("");

    document.getElementById("aa-list").innerHTML = html;
    document.getElementById("kpi-dicatat").textContent = String(cDicatat);
    document.getElementById("kpi-tdkada").textContent = String(cTdkAda);
    document.getElementById("kpi-perlu").textContent = String(cPerlu);
    document.getElementById("kpi-belum").textContent = String(cBelum);

    // Dynamic profile warnings
    const warns = [];
    if (p.rumah === "milik_sendiri") warns.push("Rumah milik sendiri: WAJIB isi Imputasi Sewa Rumah (kode 0313001001, Kolom 8 = 6) setiap bulan.");
    if (p.listrik !== "non_pln") warns.push("Pengguna PLN: WAJIB ada pengeluaran listrik bulanan (token/pascabayar).");
    if (p.air === "pdam") warns.push("Pelanggan PDAM: WAJIB ada tagihan PDAM setiap bulan.");
    if (flags.has("wanita")) warns.push("Ada perempuan >=10 thn (Buku 4 hal. 29): periksa kebutuhan wanita/pembalut di Blok V.");
    if (flags.has("sekolah")) warns.push("Ada ARTE masih sekolah (kode 2): jika biaya pendidikan Rp0, WAJIB tulis alasan BOS/KIP/gratis di Blok III.");
    const wBox = document.getElementById("anomali-warnings");
    if (warns.length) {
      wBox.innerHTML = `<strong>Peringatan Otomatis Sesuai Profil Ruta:</strong><ul>${warns.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>`;
      wBox.classList.remove("hidden");
    } else {
      wBox.classList.add("hidden");
    }

    // Auto-generated Blok III text
    const header = `CATATAN BLOK III VPKRT27-BL / HAL. 4 BLp (BPS KAB. KLUNGKUNG 5105)\nRuta: ${r.krt}${r.nks ? " | NKS: " + r.nks : ""}${r.noUrut ? " | No. Urut: " + r.noUrut : ""}\n`;
    const body = notesLines.length
      ? notesLines.join("\n")
      : "- Seluruh item pengeluaran rutin yang relevan telah tercatat wajar sesuai kondisi rumah tangga.";
    document.getElementById("blok3-output").value = header + body;

    updateAnomaliBadge();
    renderResumeBanner();
  }

  // === TAB 4: CARA ISI & KALKULATOR ===
  function renderCalculator() {
    const qty = parseFloat(document.getElementById("calc-qty").value) || 0;
    const price = parseFloat(document.getElementById("calc-price").value) || 0;
    const directVal = document.getElementById("calc-direct").value;
    const total = directVal !== "" ? Math.max(0, Math.round(parseFloat(directVal) || 0)) : Math.max(0, Math.round(qty * price));

    document.getElementById("calc-rupiah").textContent = formatRp(total);
    const digits = total > 0 ? String(total).slice(-9) : "";
    const padCount = 9 - digits.length;
    let boxesHtml = "";
    for (let i = 0; i < 9; i++) {
      if (i < padCount) boxesHtml += '<span class="digit-box empty">0</span>';
      else boxesHtml += `<span class="digit-box">${digits[i - padCount]}</span>`;
    }
    document.getElementById("calc-boxes").innerHTML = boxesHtml;
  }

  function renderKolomTable(docType) {
    const rows = docType === "blp" ? DATA.caraIsi.blpCols : DATA.caraIsi.blCols;
    document.getElementById("kolom-table-wrap").innerHTML = `
      <table class="ref-table">
        <thead><tr><th>Kolom</th><th>Nama Kolom</th><th>Petunjuk Pengisian Resmi</th></tr></thead>
        <tbody>
          ${rows.map((r) => `<tr><td class="mono-code">${esc(r.col)}</td><td><strong>${esc(r.nama)}</strong></td><td>${esc(r.isi)}</td></tr>`).join("")}
        </tbody>
      </table>
    `;
  }

  function renderCaraIsiStatic() {
    renderKolomTable("bl");
    renderCalculator();

    document.getElementById("table-k8").innerHTML = `
      <table class="ref-table">
        <thead><tr><th>Kode</th><th>Cara Perolehan</th><th>Keterangan</th></tr></thead>
        <tbody>
          ${DATA.caraIsi.caraPerolehan.map((x) => `<tr><td class="mono-code">${esc(x.kode)}</td><td><strong>${esc(x.label)}</strong></td><td>${esc(x.ket)}</td></tr>`).join("")}
        </tbody>
      </table>
    `;

    document.getElementById("table-k9").innerHTML = `
      <table class="ref-table">
        <thead><tr><th>Kode</th><th>Jenis Pasar</th><th>Contoh Lapangan Klungkung</th></tr></thead>
        <tbody>
          ${DATA.caraIsi.jenisPasar.map((x) => `<tr><td class="mono-code">${esc(x.kode)}</td><td><strong>${esc(x.label)}</strong></td><td>${esc(x.ket)}</td></tr>`).join("")}
        </tbody>
      </table>
    `;

    document.getElementById("list-blok4").innerHTML = DATA.caraIsi.blok4.map((b) => `
      <div class="book-item">
        <div class="book-head"><strong>${esc(b.sub)}: ${esc(b.nama)}</strong></div>
        <p>${esc(b.definisi)}</p>
      </div>
    `).join("");

    document.getElementById("table-satuan").innerHTML = `
      <table class="ref-table">
        <thead><tr><th>Salah (Kemasan)</th><th>Benar (Standar)</th><th>Catatan</th></tr></thead>
        <tbody>
          ${DATA.caraIsi.satuanKonversi.map((s) => `<tr><td>${esc(s.salah)}</td><td><strong>${esc(s.benar)}</strong></td><td>${esc(s.catatan)}</td></tr>`).join("")}
        </tbody>
      </table>
    `;
  }

  // === TAB 5: PETUGAS ===
  function renderPetugas() {
    syncRutaSelectors();
    const r = getActiveRuta();
    document.getElementById("triwulan-select").value = state.triwulan;

    document.getElementById("ruta-detail-card").innerHTML = `
      <div><strong>${esc(r.krt)}</strong> <span class="pill pill-info">${esc(r.statusSampel)}</span></div>
      <div class="muted-sm">Alamat/SLS: ${esc(r.alamat || "-")} | NKS: ${esc(r.nks || "-")} | No. Urut: ${esc(r.noUrut || "-")}</div>
      <div class="muted-sm">Buku BLp dibagikan: <strong>${esc(r.jmlBlp)}</strong>${r.penerimaBlp ? " (" + esc(r.penerimaBlp) + ")" : ""}</div>
    `;

    const jadwal = DATA.petugas.jadwal[state.triwulan] || DATA.petugas.jadwal[1];
    let doneCount = 0;

    document.getElementById("k1k6-list").innerHTML = jadwal.map((j) => {
      const checked = !!r.kChecks[j.k];
      if (checked) doneCount++;
      return `
        <label class="check-row ${checked ? "done" : ""}">
          <input type="checkbox" data-kcheck="${j.k}" ${checked ? "checked" : ""}>
          <span><strong>${esc(j.k)} (${esc(j.tgl)}):</strong> ${esc(j.tugas)}</span>
        </label>
      `;
    }).join("");

    document.getElementById("pml-list").innerHTML = DATA.petugas.konsistensiPml.map((txt, idx) => {
      const checked = !!r.pmlChecks[idx];
      if (checked) doneCount++;
      return `
        <label class="check-row ${checked ? "done" : ""}">
          <input type="checkbox" data-pmlcheck="${idx}" ${checked ? "checked" : ""}>
          <span>${idx + 1}. ${esc(txt)}</span>
        </label>
      `;
    }).join("");

    const totalChecks = jadwal.length + DATA.petugas.konsistensiPml.length;
    const pct = Math.round((doneCount / totalChecks) * 100);
    document.getElementById("progress-label").textContent = `${pct}% (${doneCount}/${totalChecks})`;
    document.getElementById("progress-fill").style.width = pct + "%";
    document.getElementById("progress-bar").setAttribute("aria-valuenow", String(doneCount));

    document.getElementById("petugas-notes").value = r.notes || "";
    document.getElementById("skrip-ppl").innerHTML = DATA.petugas.skripPpl.map((p) => `<p>${esc(p)}</p>`).join("");
    renderResumeBanner();
  }

  // Modal Ruta
  function openRutaModal(editRuta, triggerEl) {
    lastModalTrigger = triggerEl || document.activeElement;
    const modal = document.getElementById("ruta-modal");
    document.getElementById("modal-ruta-title").textContent = editRuta ? "Edit Rumah Tangga Sampel" : "Tambah Rumah Tangga Sampel";
    document.getElementById("f-ruta-id").value = editRuta ? editRuta.id : "";
    document.getElementById("f-krt").value = editRuta ? editRuta.krt : "";
    document.getElementById("f-alamat").value = editRuta ? editRuta.alamat : "";
    document.getElementById("f-nks").value = editRuta ? editRuta.nks : "";
    document.getElementById("f-nourut").value = editRuta ? editRuta.noUrut : "";
    document.getElementById("f-status").value = editRuta ? editRuta.statusSampel : "Utama";
    document.getElementById("f-jmlblp").value = editRuta ? editRuta.jmlBlp : 1;
    document.getElementById("f-penerima").value = editRuta ? editRuta.penerimaBlp : "";
    modal.classList.remove("hidden");
    document.getElementById("f-krt").focus();
  }

  function closeRutaModal() {
    document.getElementById("ruta-modal").classList.add("hidden");
    if (lastModalTrigger && typeof lastModalTrigger.focus === "function") {
      lastModalTrigger.focus();
    }
  }

  function buildWaReport() {
    const r = getActiveRuta();
    const kDone = Object.keys(r.kChecks || {}).filter((k) => r.kChecks[k]).join(", ") || "Belum ada";
    const pDone = Object.values(r.pmlChecks || {}).filter(Boolean).length;
    const aaItems = getApplicableAnomali(r);
    const aaDicatat = aaItems.filter((it) => (r.anomali[it.id] || {}).state === "dicatat").length;
    const aaPerlu = aaItems.filter((it) => {
      const rec = r.anomali[it.id];
      return rec && rec.state === "tdkada" && !(rec.reason || "").trim();
    }).length;
    return [
      "*LAPORAN PROGRES SPKRT 2027 - BPS KAB. KLUNGKUNG (5105)*",
      `Triwulan: ${state.triwulan}`,
      `Nama KRT: ${r.krt}`,
      `Alamat/SLS: ${r.alamat || "-"}`,
      `NKS / No. Urut: ${r.nks || "-"} / ${r.noUrut || "-"} (${r.statusSampel})`,
      `BLp Dibagikan: ${r.jmlBlp} buku${r.penerimaBlp ? " (" + r.penerimaBlp + ")" : ""}`,
      `Kunjungan Selesai: ${kDone}`,
      `Ceklis Konsistensi PML: ${pDone}/13`,
      `Anti-Anomali: ${aaDicatat} dicatat, ${aaPerlu} perlu alasan`,
      `Catatan: ${r.notes || "-"}`
    ].join("\n");
  }

  // Event Binding
  function bindEvents() {
    // Theme & font
    document.getElementById("btn-theme").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    });
    document.querySelectorAll("[data-font]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.font = btn.dataset.font;
        applyFont();
        saveState();
      });
    });
    document.getElementById("btn-print").addEventListener("click", () => window.print());

    // Tabs
    document.querySelectorAll(".nav-tab, .mnav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    // Beranda search & quick chips
    const heroInput = document.getElementById("hero-search-input");
    heroInput.addEventListener("input", () => renderHeroLive(heroInput.value));
    document.getElementById("hero-search-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const q = heroInput.value.trim();
      document.getElementById("hero-live-results").classList.add("hidden");
      if (/^\d{4,10}$/.test(q)) {
        document.getElementById("b5-search").value = q;
        state.kamusMode = "buku5";
      } else {
        document.getElementById("cek-search").value = q;
        document.getElementById("b5-search").value = q;
        state.kamusMode = "cek";
      }
      switchTab("kamus");
    });

    document.getElementById("hero-live-results").addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      document.getElementById("hero-live-results").classList.add("hidden");
      if (btn.dataset.liveCek) {
        document.getElementById("cek-search").value = btn.dataset.liveCek;
        state.kamusMode = "cek";
        switchTab("kamus");
      } else if (btn.dataset.liveB5) {
        document.getElementById("b5-search").value = btn.dataset.liveB5;
        state.kamusMode = "buku5";
        switchTab("kamus");
      }
    });

    document.querySelectorAll("[data-quick]").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.getElementById("cek-search").value = chip.dataset.quick;
        state.kamusMode = "cek";
        switchTab("kamus");
      });
    });

    document.querySelectorAll("[data-jump]").forEach((card) => {
      card.addEventListener("click", () => {
        if (card.dataset.mode) state.kamusMode = card.dataset.mode;
        switchTab(card.dataset.jump);
      });
    });

    document.getElementById("btn-resume").addEventListener("click", () => switchTab("anomali"));

    document.getElementById("quiz-box").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-qopt]");
      if (btn) handleQuizAnswer(Number(btn.dataset.qopt));
    });

    document.getElementById("btn-toggle-rules").addEventListener("click", () => {
      showAllRules = !showAllRules;
      renderGoldenRules();
    });

    document.querySelectorAll("[data-toggle-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const container = document.getElementById(btn.dataset.toggleGroup);
        const details = container.querySelectorAll("details");
        const anyClosed = Array.from(details).some((d) => !d.open);
        details.forEach((d) => { d.open = anyClosed; });
        btn.textContent = anyClosed ? "Tutup Semua" : "Buka Semua";
      });
    });

    // Kamus mode switch & filters
    document.querySelectorAll(".mode-btn").forEach((b) => {
      b.addEventListener("click", () => setKamusMode(b.dataset.mode));
    });

    ["cek-search", "cek-status", "cek-kategori", "cek-sort", "cek-only-rawan"].forEach((id) => {
      document.getElementById(id).addEventListener("input", renderCekBarang);
      document.getElementById(id).addEventListener("change", renderCekBarang);
    });
    document.getElementById("btn-cek-reset").addEventListener("click", resetCekFilters);

    document.getElementById("cek-list").addEventListener("click", (e) => {
      const u = e.target.closest("[data-copy-uraian]");
      if (u) { copyText(u.dataset.copyUraian, "Contoh uraian Kolom [4] disalin."); return; }
      const c = e.target.closest("[data-copy-code]");
      if (c) copyText(c.dataset.copyCode, `Kode ${c.dataset.copyCode} disalin.`);
    });

    // Buku 5 search & actions
    let b5Timer = null;
    document.getElementById("b5-search").addEventListener("input", () => {
      clearTimeout(b5Timer);
      b5Timer = setTimeout(() => renderBuku5(true), 120);
    });
    ["b5-group", "b5-bl-only", "b5-fav-only"].forEach((id) => {
      document.getElementById(id).addEventListener("change", () => renderBuku5(true));
    });
    document.getElementById("btn-b5-reset").addEventListener("click", resetBuku5Filters);
    document.getElementById("btn-b5-more").addEventListener("click", () => {
      b5Visible += 50;
      renderBuku5(false);
    });

    document.getElementById("b5-list").addEventListener("click", (e) => {
      const c10 = e.target.closest("[data-b5-copy10]");
      if (c10) { copyText(c10.dataset.b5Copy10, `Kode 10 digit ${c10.dataset.b5Copy10} disalin.`); return; }
      const c3 = e.target.closest("[data-b5-copy3]");
      if (c3) { copyText(c3.dataset.b5Copy3, `Kode kualitas ${c3.dataset.b5Copy3} disalin.`); return; }
      const fav = e.target.closest("[data-b5-fav]");
      if (fav) {
        const code = fav.dataset.b5Fav;
        state.favs = state.favs || [];
        const idx = state.favs.indexOf(code);
        if (idx >= 0) {
          state.favs.splice(idx, 1);
          showToast("Dihapus dari favorit PML.");
        } else {
          state.favs.push(code);
          showToast("Disimpan ke favorit PML.");
        }
        saveState();
        renderBuku5(false);
      }
    });

    // Anti-Anomali events
    document.getElementById("anomali-ruta-select").addEventListener("change", (e) => {
      state.activeRutaId = e.target.value;
      saveState();
      renderAnomali();
    });
    document.getElementById("btn-anomali-manage").addEventListener("click", () => switchTab("petugas"));

    ["prof-rumah", "prof-listrik", "prof-air"].forEach((id) => {
      document.getElementById(id).addEventListener("change", () => {
        const r = getActiveRuta();
        r.profile.rumah = document.getElementById("prof-rumah").value;
        r.profile.listrik = document.getElementById("prof-listrik").value;
        r.profile.air = document.getElementById("prof-air").value;
        saveState();
        renderAnomali();
      });
    });

    document.getElementById("profile-chips").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pflag]");
      if (!btn) return;
      const r = getActiveRuta();
      const flag = btn.dataset.pflag;
      const idx = r.profile.flags.indexOf(flag);
      if (idx >= 0) r.profile.flags.splice(idx, 1);
      else r.profile.flags.push(flag);
      saveState();
      renderAnomali();
    });

    document.getElementById("aa-list").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-aa-id]");
      if (btn) {
        const r = getActiveRuta();
        const id = btn.dataset.aaId;
        const st = btn.dataset.aaState;
        r.anomali[id] = { state: st, reason: (r.anomali[id] || {}).reason || "" };
        saveState();
        renderAnomali();
        return;
      }
      const preset = e.target.closest("[data-preset-id]");
      if (preset) {
        const r = getActiveRuta();
        const id = preset.dataset.presetId;
        r.anomali[id] = { state: "tdkada", reason: preset.dataset.presetVal };
        saveState();
        renderAnomali();
      }
    });

    document.getElementById("aa-list").addEventListener("input", (e) => {
      const inp = e.target.closest("[data-reason-id]");
      if (!inp) return;
      const r = getActiveRuta();
      const id = inp.dataset.reasonId;
      r.anomali[id] = { state: "tdkada", reason: inp.value };
      saveState();
      // Update Blok III textarea & KPI counters without losing input focus
      const items = getApplicableAnomali(r);
      let cTdk = 0, cPerlu = 0;
      const lines = [];
      items.forEach((it) => {
        const rec = r.anomali[it.id];
        if (rec && rec.state === "tdkada") {
          if ((rec.reason || "").trim()) {
            cTdk++;
            lines.push(`- ${it.label}: Tidak ada pengeluaran bulan ini (${rec.reason.trim()}).`);
          } else cPerlu++;
        }
      });
      document.getElementById("kpi-tdkada").textContent = String(cTdk);
      document.getElementById("kpi-perlu").textContent = String(cPerlu);
      const header = `CATATAN BLOK III VPKRT27-BL / HAL. 4 BLp (BPS KAB. KLUNGKUNG 5105)\nRuta: ${r.krt}${r.nks ? " | NKS: " + r.nks : ""}${r.noUrut ? " | No. Urut: " + r.noUrut : ""}\n`;
      document.getElementById("blok3-output").value = header + (lines.length ? lines.join("\n") : "- Seluruh item pengeluaran rutin yang relevan telah tercatat wajar sesuai kondisi rumah tangga.");
      updateAnomaliBadge();
    });

    document.getElementById("btn-aa-reset").addEventListener("click", () => {
      const r = getActiveRuta();
      r.anomali = {};
      saveState();
      renderAnomali();
      showToast("Ceklis Anti-Anomali ruta ini direset.");
    });

    document.getElementById("btn-copy-blok3").addEventListener("click", () => {
      copyText(document.getElementById("blok3-output").value, "Catatan Blok III berhasil disalin.");
    });

    // Cara Isi & Kalkulator
    ["calc-qty", "calc-price", "calc-direct"].forEach((id) => {
      document.getElementById(id).addEventListener("input", renderCalculator);
    });
    document.getElementById("btn-calc-clear").addEventListener("click", () => {
      document.getElementById("calc-qty").value = "";
      document.getElementById("calc-price").value = "";
      document.getElementById("calc-direct").value = "";
      renderCalculator();
    });
    document.querySelectorAll("[data-doc]").forEach((b) => {
      b.addEventListener("click", () => {
        document.querySelectorAll("[data-doc]").forEach((x) => {
          x.classList.toggle("active", x === b);
          x.setAttribute("aria-selected", String(x === b));
        });
        renderKolomTable(b.dataset.doc);
      });
    });

    // Petugas
    document.getElementById("petugas-ruta-select").addEventListener("change", (e) => {
      state.activeRutaId = e.target.value;
      saveState();
      renderPetugas();
      updateAnomaliBadge();
    });
    document.getElementById("triwulan-select").addEventListener("change", (e) => {
      state.triwulan = e.target.value;
      saveState();
      renderPetugas();
    });

    document.getElementById("k1k6-list").addEventListener("change", (e) => {
      const cb = e.target.closest("[data-kcheck]");
      if (!cb) return;
      const r = getActiveRuta();
      r.kChecks[cb.dataset.kcheck] = cb.checked;
      saveState();
      renderPetugas();
    });

    document.getElementById("pml-list").addEventListener("change", (e) => {
      const cb = e.target.closest("[data-pmlcheck]");
      if (!cb) return;
      const r = getActiveRuta();
      r.pmlChecks[cb.dataset.pmlcheck] = cb.checked;
      saveState();
      renderPetugas();
    });

    document.getElementById("petugas-notes").addEventListener("input", (e) => {
      const r = getActiveRuta();
      r.notes = e.target.value;
      saveState();
    });

    document.getElementById("btn-add-ruta").addEventListener("click", (e) => openRutaModal(null, e.currentTarget));
    document.getElementById("btn-edit-ruta").addEventListener("click", (e) => openRutaModal(getActiveRuta(), e.currentTarget));
    document.getElementById("btn-del-ruta").addEventListener("click", () => {
      if (state.rutas.length <= 1) {
        showToast("Minimal harus tersisa 1 rumah tangga sampel.");
        return;
      }
      const r = getActiveRuta();
      state.rutas = state.rutas.filter((x) => x.id !== r.id);
      state.activeRutaId = state.rutas[0].id;
      saveState();
      renderPetugas();
      updateAnomaliBadge();
      showToast("Ruta berhasil dihapus.");
    });

    document.getElementById("btn-close-modal").addEventListener("click", closeRutaModal);
    document.getElementById("btn-cancel-modal").addEventListener("click", closeRutaModal);
    document.getElementById("ruta-modal").addEventListener("click", (e) => {
      if (e.target.id === "ruta-modal") closeRutaModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !document.getElementById("ruta-modal").classList.contains("hidden")) {
        closeRutaModal();
      }
    });

    document.getElementById("ruta-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("f-ruta-id").value;
      const payload = {
        krt: document.getElementById("f-krt").value.trim(),
        alamat: document.getElementById("f-alamat").value.trim(),
        nks: document.getElementById("f-nks").value.trim(),
        noUrut: document.getElementById("f-nourut").value.trim(),
        statusSampel: document.getElementById("f-status").value,
        jmlBlp: parseInt(document.getElementById("f-jmlblp").value, 10) || 0,
        penerimaBlp: document.getElementById("f-penerima").value.trim()
      };
      if (!payload.krt) return;

      if (id) {
        const existing = state.rutas.find((x) => x.id === id);
        if (existing) Object.assign(existing, payload);
        showToast("Data ruta diperbarui.");
      } else {
        const nr = Object.assign(defaultRuta(), payload, { id: "ruta-" + Date.now() });
        state.rutas.push(nr);
        state.activeRutaId = nr.id;
        showToast("Ruta baru ditambahkan.");
      }
      saveState();
      closeRutaModal();
      renderPetugas();
      updateAnomaliBadge();
    });

    document.getElementById("btn-copy-wa").addEventListener("click", () => {
      copyText(buildWaReport(), "Ringkasan laporan WA disalin.");
    });
    document.getElementById("btn-print-check").addEventListener("click", () => window.print());

    // Backup & Restore JSON
    document.getElementById("btn-export-json").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const d = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `spkrt-klungkung-5105-backup-${d}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast("Backup JSON berhasil diunduh.");
    });

    document.getElementById("input-import-json").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(reader.result);
          if (!imported || !Array.isArray(imported.rutas) || !imported.rutas.length) {
            throw new Error("Format backup tidak valid");
          }
          state = Object.assign(state, imported);
          saveState();
          applyTheme();
          applyFont();
          renderPetugas();
          updateAnomaliBadge();
          showToast(`Berhasil memuat ${state.rutas.length} ruta dari backup.`);
        } catch (err) {
          showToast("File backup JSON tidak valid.");
        }
        e.target.value = "";
      };
      reader.readAsText(file);
    });
  }

  // Collapse profile panel by default on small phones so checklist is immediately visible
  function initResponsiveDefaults() {
    if (window.innerWidth <= 680) {
      const det = document.getElementById("profile-details");
      if (det) det.open = false;
    }
  }

  // Register Service Worker only on HTTP/HTTPS (skip file:// to prevent errors)
  function registerPWA() {
    if ("serviceWorker" in navigator && location.protocol !== "file:") {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        // silent fallback if SW blocked
      });
    }
  }

  function init() {
    document.getElementById("stat-curated-count").textContent = String(DATA.items.length);
    document.getElementById("tag-cek-count").textContent = String(DATA.items.length);
    const b5CountStr = B5_FLAT.length.toLocaleString("id-ID");
    document.getElementById("stat-buku5-count").textContent = b5CountStr;
    document.getElementById("tag-b5-count").textContent = b5CountStr;

    applyTheme();
    applyFont();
    initResponsiveDefaults();
    populateCekCategories();
    populateBuku5Groups();
    renderQuiz();
    renderGoldenRules();
    renderAccordions();
    renderCaraIsiStatic();
    syncRutaSelectors();
    updateAnomaliBadge();
    renderResumeBanner();
    bindEvents();
    switchTab(state.tab || "beranda");
    registerPWA();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
