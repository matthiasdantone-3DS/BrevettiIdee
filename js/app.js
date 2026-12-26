// BrevettiIdee — logica principale: catalogo, scheda brevetto, quaderno locale.
import { PATENTS, CATEGORIES, SITE } from "./data.js";
import { icon, categoryIcon, escapeHtml, fmtDate, year, DIFFICULTY, diffDots } from "./ui.js";
import { renderLab, renderNotebook, renderInfo } from "./views.js";

const view = document.getElementById("view");
const STORAGE_KEY = "brevetti_idee_quaderno_v1";

function loadNotebook() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

let notebook = loadNotebook();
let toastTimer = null;

const state = {
  query: "",
  category: "tutte",
  sort: "recenti",
  lab: { patentId: PATENTS[0].id, modules: new Set(["app", "led"]), target: "casa" },
  generated: null,
  route: { name: "catalogo", id: null },
  lastPath: null
};

function toast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

function updateBadge() {
  const badge = document.getElementById("notebook-badge");
  if (!badge) return;
  badge.textContent = String(notebook.length);
  badge.hidden = notebook.length === 0;
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notebook));
  } catch {
    toast("Impossibile salvare: memoria del browser piena o bloccata.");
  }
  updateBadge();
}

function findPatent(id) {
  return PATENTS.find((p) => p.id === id);
}

const savedKey = (id) => `patent:${id}`;

function togglePatent(id) {
  const patent = findPatent(id);
  if (!patent) return;
  const key = savedKey(id);
  const index = notebook.findIndex((n) => n.key === key);
  if (index >= 0) {
    notebook.splice(index, 1);
    persist();
    toast("Tolta dal quaderno.");
  } else {
    notebook.unshift({
      key,
      type: "patent",
      patentId: id,
      ideaName: patent.idea.name,
      title: patent.idea.name,
      savedAt: new Date().toISOString(),
      note: ""
    });
    persist();
    toast(`${patent.idea.name} salvata nel quaderno.`);
  }
  syncBookmarks();
}

function saveLabIdea(generated) {
  if (!generated) return null;
  const key = `lab:${Date.now()}`;
  notebook.unshift({
    key,
    type: "lab",
    patentId: generated.patentId,
    ideaName: generated.name,
    title: generated.name,
    savedAt: new Date().toISOString(),
    note: "",
    lab: generated
  });
  generated.savedKey = key;
  persist();
  return key;
}

function removeNotebook(key) {
  const index = notebook.findIndex((n) => n.key === key);
  if (index < 0) return;
  notebook.splice(index, 1);
  persist();
}

function updateNote(key, text) {
  const item = notebook.find((n) => n.key === key);
  if (!item) return;
  item.note = text;
  persist();
}

function clearNotebook() {
  notebook = [];
  persist();
}

function exportNotebook() {
  const payload = {
    app: "BrevettiIdee",
    exportedAt: new Date().toISOString(),
    ideas: notebook
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "quaderno-brevetti-idee.json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  toast("Quaderno esportato in JSON.");
}

function catLabel(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.label : id;
}

function normalize(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/* ---------------- Catalogo ---------------- */

function heroArtHTML() {
  return `
  <div class="hero-art" aria-hidden="true">
    <div class="bp-card">
      <span class="bp-label">Scheda brevetto</span>
      <span class="bp-num">US 7,325,944 B2</span>
      <span class="bp-title">Lampada LED ricaricabile</span>
      <span class="bp-arrow">↓</span>
      <span class="bp-idea">Luce Cric</span>
      <span class="bp-sub">anello LED magnetico per il cric</span>
      <div class="bp-stamp">
        <svg viewBox="0 0 120 120" width="132" height="132">
          <defs><path id="stampCircle" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"/></defs>
          <circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" stroke-width="2"/>
          <circle cx="60" cy="60" r="31" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 3"/>
          <text class="stamp-text"><textPath href="#stampCircle" startOffset="0">BREVETTO SCADUTO · IDEA LIBERA · </textPath></text>
          <path d="M60 46v22M52 58l8 10 8-10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
    </div>
  </div>`;
}

function catalogHTML() {
  const chips = CATEGORIES.map((c) => {
    const active = state.category === c.id;
    return `<button type="button" class="chip ${active ? "is-active" : ""}" data-cat="${c.id}" aria-pressed="${active}">${c.id === "tutte" ? "" : icon(categoryIcon(c.id))} ${c.label}</button>`;
  }).join("");

  return `
  <section class="hero">
    <div class="hero-copy">
      <p class="kicker">${icon("book")} Officina di idee · ${escapeHtml(SITE.school)}</p>
      <h1>Brevetti scaduti.<br><em>Idee nuove.</em></h1>
      <p class="lede">Pesca tra invenzioni vere, ormai libere e gratuite, e trasformale in prodotti da costruire oggi. Ogni scheda ti dà materiali, passi, costi e sicurezza.</p>
      <div class="hero-actions">
        <button type="button" class="btn btn-primary" id="go-catalog">Esplora i brevetti ${icon("arrowRight")}</button>
        <a class="btn btn-ghost" href="#/lab">${icon("flask")} Apri il Laboratorio</a>
      </div>
      <dl class="hero-stats">
        <div><dt>${PATENTS.length}</dt><dd>brevetti verificati</dd></div>
        <div><dt>0 €</dt><dd>di licenza da pagare</dd></div>
        <div><dt>3</dt><dd>passi: scegli, costruisci, salva</dd></div>
      </dl>
    </div>
    ${heroArtHTML()}
  </section>

  <section class="catalog" id="catalogo" aria-labelledby="catalogo-title">
    <div class="section-head">
      <div>
        <p class="eyebrow">Catalogo</p>
        <h2 id="catalogo-title">Scegli un brevetto, prendi l'idea</h2>
      </div>
      <p class="section-note">Cerca per parola o filtra per categoria. Ogni numero porta alla fonte su Google Patents.</p>
    </div>

    <div class="toolbar">
      <label class="search-box">
        ${icon("search")}
        <span class="sr-only">Cerca nel catalogo</span>
        <input id="catalog-search" type="search" placeholder="Cerca: cric, posta, gatto, pillole…" autocomplete="off" value="${escapeHtml(state.query)}">
        <button type="button" id="search-clear" class="search-clear" aria-label="Cancella la ricerca" hidden>×</button>
      </label>
      <label class="sort-box">
        <span class="sr-only">Ordina i brevetti</span>
        <select id="catalog-sort">
          <option value="recenti">Scaduti di recente</option>
          <option value="nome">Nome idea (A–Z)</option>
          <option value="costo">Materiali: dal meno caro</option>
          <option value="facile">Difficoltà: dal più facile</option>
        </select>
      </label>
    </div>

    <div class="chips-row">
      <div class="chips" id="catalog-chips" role="group" aria-label="Filtra per categoria">${chips}</div>
      <button type="button" class="chip chip-random" id="random-idea">${icon("spark")} Idea casuale</button>
    </div>

    <p class="result-count" id="result-count" aria-live="polite"></p>
    <div class="grid" id="catalog-grid"></div>
  </section>`;
}

function filteredPatents() {
  const tokens = normalize(state.query).split(/\s+/).filter(Boolean);
  const list = PATENTS.filter((p) => {
    if (state.category !== "tutte" && p.category !== state.category) return false;
    if (!tokens.length) return true;
    const hay = normalize([
      p.number, p.titleOriginal, p.titleIt, p.patentText, p.inventors, p.assignee,
      p.idea.name, p.idea.tagline, p.idea.pitch, p.idea.twist, p.tags.join(" ")
    ].join(" "));
    return tokens.every((t) => hay.includes(t));
  });

  const sorters = {
    recenti: (a, b) => b.expiredOn.localeCompare(a.expiredOn),
    nome: (a, b) => a.idea.name.localeCompare(b.idea.name, "it"),
    costo: (a, b) => a.idea.cost - b.idea.cost,
    facile: (a, b) => a.idea.difficulty - b.idea.difficulty || a.idea.cost - b.idea.cost
  };
  return list.sort(sorters[state.sort] || sorters.recenti);
}

function cardHTML(p) {
  const saved = notebook.some((n) => n.key === savedKey(p.id));
  const d = DIFFICULTY[p.idea.difficulty];
  const label = saved ? `Togli ${p.idea.name} dal quaderno` : `Salva ${p.idea.name} nel quaderno`;
  return `
  <article class="patent-card cat-${p.category}">
    <div class="card-head">
      <span class="cat-tag">${icon(categoryIcon(p.category))} ${catLabel(p.category)}</span>
      <button type="button" class="bookmark ${saved ? "is-saved" : ""}" data-bookmark="${p.id}" aria-pressed="${saved}" aria-label="${escapeHtml(label)}" title="${saved ? "Togli dal quaderno" : "Salva nel quaderno"}">${icon("bookmark")}</button>
    </div>
    <a class="card-link" href="#/brevetto/${p.id}">
      <p class="card-num"><span>${p.number}</span><span class="dot">·</span>scaduto ${year(p.expiredOn)}</p>
      <h3>${p.idea.name}</h3>
      <p class="card-tagline">${p.idea.tagline}</p>
      <p class="card-from">dal brevetto «${p.titleOriginal}»</p>
      <div class="card-foot">
        <span class="meta-item">${diffDots(p.idea.difficulty)} ${d.label}</span>
        <span class="meta-item">≈ ${p.idea.cost} € di materiali</span>
        <span class="meta-arrow">${icon("arrowRight")}</span>
      </div>
    </a>
  </article>`;
}

function renderCatalogGrid() {
  const grid = view.querySelector("#catalog-grid");
  const count = view.querySelector("#result-count");
  if (!grid) return;
  const list = filteredPatents();
  grid.innerHTML = list.length
    ? list.map(cardHTML).join("")
    : `<div class="empty-state">
        <p class="empty-icon">${icon("search")}</p>
        <h3>Nessun brevetto trovato</h3>
        <p>Prova con un'altra parola, per esempio «cric», «posta» o «gatto».</p>
        <button type="button" class="btn btn-primary" id="reset-filters">Azzera ricerca e filtri</button>
      </div>`;
  if (count) {
    count.textContent = list.length === PATENTS.length
      ? `${list.length} schede progetto · tutti i brevetti sono scaduti e di pubblico dominio`
      : `${list.length} ${list.length === 1 ? "scheda trovata" : "schede trovate"} su ${PATENTS.length}`;
  }
  const reset = grid.querySelector("#reset-filters");
  if (reset) {
    reset.addEventListener("click", () => {
      state.query = "";
      state.category = "tutte";
      state.sort = "recenti";
      renderCatalogView();
    });
  }
}

function syncBookmarks() {
  document.querySelectorAll("[data-bookmark]").forEach((btn) => {
    const id = btn.dataset.bookmark;
    const patent = findPatent(id);
    const saved = notebook.some((n) => n.key === savedKey(id));
    btn.classList.toggle("is-saved", saved);
    btn.setAttribute("aria-pressed", String(saved));
    if (patent) {
      const label = saved ? `Togli ${patent.idea.name} dal quaderno` : `Salva ${patent.idea.name} nel quaderno`;
      btn.setAttribute("aria-label", label);
      btn.title = saved ? "Togli dal quaderno" : "Salva nel quaderno";
    }
  });
}

function renderCatalogView() {
  document.title = "BrevettiIdee — Brevetti scaduti, idee nuove";
  view.innerHTML = catalogHTML();

  const search = view.querySelector("#catalog-search");
  const clear = view.querySelector("#search-clear");
  const sort = view.querySelector("#catalog-sort");
  const chips = view.querySelector("#catalog-chips");
  const grid = view.querySelector("#catalog-grid");

  if (sort) sort.value = state.sort;

  const updateClear = () => { if (clear) clear.hidden = search.value.length === 0; };

  search.addEventListener("input", () => {
    state.query = search.value;
    updateClear();
    renderCatalogGrid();
  });
  clear.addEventListener("click", () => {
    state.query = "";
    search.value = "";
    updateClear();
    renderCatalogGrid();
    search.focus();
  });
  sort.addEventListener("change", () => {
    state.sort = sort.value;
    renderCatalogGrid();
  });
  chips.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-cat]");
    if (!btn) return;
    state.category = btn.dataset.cat;
    chips.querySelectorAll("[data-cat]").forEach((b) => {
      const active = b.dataset.cat === state.category;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderCatalogGrid();
  });
  grid.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-bookmark]");
    if (!btn) return;
    togglePatent(btn.dataset.bookmark);
    if (state.route.name === "quaderno") renderNotebookView();
  });
  const random = view.querySelector("#random-idea");
  random.addEventListener("click", () => {
    const list = filteredPatents();
    const pool = list.length ? list : PATENTS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    location.hash = `#/brevetto/${pick.id}`;
  });
  view.querySelector("#go-catalog").addEventListener("click", () => {
    const target = view.querySelector("#catalogo");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    if (search) setTimeout(() => search.focus({ preventScroll: true }), 450);
  });

  updateClear();
  renderCatalogGrid();
}

/* ---------------- Scheda brevetto ---------------- */

function renderDetail(id) {
  const p = findPatent(id);
  if (!p) {
    document.title = "Scheda non trovata — BrevettiIdee";
    view.innerHTML = `
      <div class="empty-state page-empty">
        <p class="empty-icon">${icon("search")}</p>
        <h1>Scheda non trovata</h1>
        <p>Questo brevetto non è nel catalogo. Torna all'elenco e scegli una scheda.</p>
        <a class="btn btn-primary" href="#/">${icon("arrowLeft")} Torna al catalogo</a>
      </div>`;
    return;
  }

  document.title = `${p.idea.name} — BrevettiIdee`;
  const saved = notebook.some((n) => n.key === savedKey(p.id));
  const d = DIFFICULTY[p.idea.difficulty];

  view.innerHTML = `
  <div class="detail-top">
    <a class="back-link" href="#/">${icon("arrowLeft")} Torna al catalogo</a>
  </div>

  <header class="detail-head cat-${p.category}">
    <div class="detail-tags">
      <span class="cat-tag">${icon(categoryIcon(p.category))} ${catLabel(p.category)}</span>
      <span class="status-pill">${icon("check")} Brevetto scaduto</span>
    </div>
    <p class="detail-num">${p.number} <span class="dot">·</span> concesso nel ${year(p.granted)} <span class="dot">·</span> scaduto nel ${year(p.expiredOn)}</p>
    <h1>${p.idea.name}</h1>
    <p class="detail-tagline">${p.idea.tagline}</p>
    <p class="detail-from">Idea di prodotto dal brevetto <strong>«${p.titleOriginal}»</strong> (${p.titleIt}), presentato nel ${year(p.filed)} e concesso nel ${year(p.granted)}.</p>
  </header>

  <div class="detail-layout">
    <div class="detail-main">
      <section class="panel">
        <h2>${icon("spark")} Come lo trasformiamo</h2>
        <p class="lead">${p.idea.pitch}</p>
        <p>${p.idea.twist}</p>
      </section>

      <section class="panel">
        <h2>${icon("book")} Cosa dice il brevetto</h2>
        <p>${p.patentText}</p>
        <div class="source-box">
          <div>
            <p class="source-label">Fonte</p>
            <p><a href="${p.url}" target="_blank" rel="noopener noreferrer">${p.number} su Google Patents ${icon("external")}</a></p>
          </div>
          <dl class="source-facts">
            <div><dt>Inventori</dt><dd>${p.inventors}</dd></div>
            <div><dt>Assegnatario</dt><dd>${p.assignee}</dd></div>
          </dl>
        </div>
      </section>

      <section class="panel">
        <h2>${icon("wrench")} Cosa ti serve</h2>
        <div class="table-wrap">
          <table class="bom">
            <thead><tr><th scope="col">Materiale</th><th scope="col">Costo</th></tr></thead>
            <tbody>
              ${p.idea.bom.map((b) => `<tr><td>${b.item}</td><td>${b.cost}</td></tr>`).join("")}
            </tbody>
            <tfoot><tr><td>Totale stimato</td><td>≈ ${p.idea.cost} €</td></tr></tfoot>
          </table>
        </div>
        <p class="fine">Prezzi indicativi di fine 2026, presi da negozi online italiani. Cerca anche nelle scatole di recupero: molti pezzi si riciclano.</p>
        <h3 class="tools-title">Attrezzi</h3>
        <ul class="tags-list">${p.idea.tools.map((t) => `<li>${t}</li>`).join("")}</ul>
      </section>

      <section class="panel">
        <h2>${icon("check")} Come si costruisce</h2>
        <ol class="steps">
          ${p.idea.steps.map((s, i) => `<li><span class="step-num" aria-hidden="true">${i + 1}</span><p>${s}</p></li>`).join("")}
        </ol>
      </section>

      <section class="panel">
        <h2>${icon("flask")} Perché può funzionare oggi</h2>
        <ul class="why">${p.idea.why.map((w) => `<li>${w}</li>`).join("")}</ul>
      </section>

      <section class="panel warning">
        <h2>${icon("alert")} Sicurezza e attenzione</h2>
        <p>${p.idea.safety}</p>
      </section>
    </div>

    <aside class="detail-side" aria-label="Scheda progetto">
      <div class="side-card">
        <p class="side-kicker">Scheda progetto</p>
        <dl class="side-facts">
          <div><dt>Difficoltà</dt><dd>${diffDots(p.idea.difficulty)} ${d.label}</dd></div>
          <div><dt>Tempo</dt><dd>${p.idea.time}</dd></div>
          <div><dt>Materiali</dt><dd>≈ ${p.idea.cost} €</dd></div>
          <div><dt>Prezzo ipotetico</dt><dd>${p.idea.price}</dd></div>
        </dl>
        <div class="side-actions">
          <button type="button" class="btn btn-primary btn-block ${saved ? "is-saved" : ""}" data-save-patent="${p.id}" aria-pressed="${saved}">
            ${icon("bookmark")} <span>${saved ? "Salvata nel quaderno" : "Salva nel quaderno"}</span>
          </button>
          <a class="btn btn-ghost btn-block" href="#/lab?brevetto=${p.id}">${icon("flask")} Provala nel Laboratorio</a>
        </div>
        <div class="side-block">
          <p class="side-kicker">${icon("clock")} Stato del brevetto</p>
          <p class="status-line"><span class="status-pill">${icon("check")} ${p.expiryReason}</span></p>
          <dl class="side-facts small">
            <div><dt>Scaduto il</dt><dd>${fmtDate(p.expiredOn)}</dd></div>
            <div><dt>Fine durata prevista</dt><dd>${fmtDate(p.termEnd)}</dd></div>
            <div><dt>Stato Google Patents</dt><dd><code>${p.statusEn}</code></dd></div>
            <div><dt>Domanda e brevetto</dt><dd>${fmtDate(p.filed)} → ${fmtDate(p.granted)}</dd></div>
          </dl>
          ${p.legalNote ? `<p class="legal-warn">${icon("alert")} ${p.legalNote}</p>` : ""}
          <p class="fine">Verificato su Google Patents a ${SITE.verified}. I brevetti scaduti sono di pubblico dominio, ma prima di vendere controlla famiglia brevettuale, marchi e norme di sicurezza. Questa scheda non è un parere legale.</p>
        </div>
      </div>
    </aside>
  </div>`;

  const saveBtn = view.querySelector("[data-save-patent]");
  saveBtn.addEventListener("click", () => {
    togglePatent(p.id);
    renderDetail(p.id);
    const again = view.querySelector("[data-save-patent]");
    if (again) again.focus();
  });
}

/* ---------------- Router ---------------- */

function renderNotebookView() {
  renderNotebook(view, ctx);
  document.title = "Il tuo quaderno — BrevettiIdee";
}

function parseRoute() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [pathPart, queryPart = ""] = raw.split("?");
  const parts = pathPart.split("/").filter(Boolean);
  const params = new URLSearchParams(queryPart);
  if (parts[0] === "brevetto" && parts[1]) return { name: "brevetto", id: decodeURIComponent(parts[1]), params };
  if (parts[0] === "lab") return { name: "lab", params };
  if (parts[0] === "quaderno") return { name: "quaderno", params };
  if (parts[0] === "info") return { name: "info", params };
  return { name: "catalogo", params };
}

const ctx = {
  state,
  toast,
  findPatent,
  getNotebook: () => notebook,
  isSavedPatent: (id) => notebook.some((n) => n.key === savedKey(id)),
  togglePatent,
  saveLabIdea,
  removeNotebook,
  updateNote,
  clearNotebook,
  exportNotebook,
  rerender: render,
  catLabel
};

function render() {
  const route = parseRoute();
  state.route = route;

  if (route.name === "lab") {
    const pre = route.params.get("brevetto");
    if (pre && findPatent(pre) && state.lab.patentId !== pre) {
      state.lab.patentId = pre;
      state.generated = null;
    }
  }

  document.querySelectorAll("[data-nav]").forEach((a) => {
    const active = a.dataset.nav === route.name || (route.name === "brevetto" && a.dataset.nav === "catalogo");
    a.classList.toggle("active", active);
    if (active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  const path = route.name + (route.id || "");
  if (state.lastPath !== path) {
    window.scrollTo(0, 0);
    state.lastPath = path;
  }

  try {
    switch (route.name) {
      case "brevetto":
        renderDetail(route.id);
        break;
      case "lab":
        document.title = "Laboratorio dei mix — BrevettiIdee";
        renderLab(view, ctx);
        break;
      case "quaderno":
        renderNotebookView();
        break;
      case "info":
        document.title = "Informazioni — BrevettiIdee";
        renderInfo(view, ctx);
        break;
      default:
        renderCatalogView();
    }
  } catch (error) {
    console.error(error);
    view.innerHTML = `<div class="empty-state page-empty"><h1>Qualcosa non ha funzionato</h1><p>Ricarica la pagina oppure torna al catalogo.</p><a class="btn btn-primary" href="#/">Torna al catalogo</a></div>`;
  }
}

window.addEventListener("hashchange", render);

updateBadge();
if (!location.hash) history.replaceState(null, "", "#/");
render();
