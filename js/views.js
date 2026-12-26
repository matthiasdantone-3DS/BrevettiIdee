// Viste secondarie: Laboratorio dei mix, Quaderno locale, Informazioni.
import { PATENTS, LAB_MODULES, TARGETS, SITE } from "./data.js";
import { icon, categoryIcon, escapeHtml, year } from "./ui.js";

/* ---------------- Laboratorio ---------------- */

function buildIdea(patent, modules, target) {
  const suffix = modules[0].suffix;
  const name = `${patent.idea.name} ${suffix}`;
  const clauses = modules.map((m) => m.gain);
  const joined = clauses.length === 1
    ? clauses[0]
    : `${clauses.slice(0, -1).join(", ")} e ${clauses[clauses.length - 1]}`;
  return {
    patentId: patent.id,
    name,
    targetId: target.id,
    targetLabel: target.label,
    moduleIds: modules.map((m) => m.id),
    moduleLabels: modules.map((m) => m.label),
    features: modules.map((m) => m.power),
    pitch: `${patent.idea.pitch} Nella versione ${target.adj}, il prodotto ${joined}.`,
    extraBom: modules.flatMap((m) => m.bom),
    extraSteps: modules.map((m) => m.step),
    why: target.why,
    createdAt: new Date().toISOString()
  };
}

function plainTextIdea(gen, patent) {
  const lines = [
    `${gen.name}`,
    patent ? `Da ${patent.number} — ${patent.idea.name}` : "",
    `Pensato per: ${gen.targetLabel}`,
    "",
    gen.pitch,
    "",
    "Cosa aggiunge:",
    ...gen.features.map((f) => `- ${f}`),
    "",
    "Materiali in più:",
    ...gen.extraBom.map((b) => `- ${b.item} (${b.cost})`),
    "",
    "Passi in più:",
    ...gen.extraSteps.map((s, i) => `${i + 1}. ${s}`),
    "",
    `Perché può funzionare: ${gen.why}`
  ];
  return lines.filter((l) => l !== "").join("\n");
}

function placeholderHTML(modulesCount) {
  return `
  <div class="result-placeholder">
    <p class="placeholder-icon">${icon("flask")}</p>
    <h2>La tua idea apparirà qui</h2>
    <p>${modulesCount
      ? `Hai scelto ${modulesCount} ${modulesCount === 1 ? "modulo" : "moduli"}. Premi «Genera la nuova idea».`
      : "Scegli un brevetto, aggiungi almeno un modulo e premi «Genera la nuova idea»."}</p>
    <ul class="placeholder-list">
      <li>${icon("check")} Una nuova idea di prodotto</li>
      <li>${icon("check")} I materiali in più</li>
      <li>${icon("check")} I passi da aggiungere</li>
    </ul>
  </div>`;
}

function resultHTML(gen, ctx, patent) {
  const saved = Boolean(gen.savedKey);
  return `
  <div class="result-card">
    <p class="side-kicker">${icon("spark")} Nuova idea generata</p>
    <h2 tabindex="-1">${escapeHtml(gen.name)}</h2>
    <p class="result-tags">
      <span class="cat-tag">${icon(categoryIcon(patent.category))} ${ctx.catLabel(patent.category)}</span>
      <a class="cat-tag tag-link" href="#/brevetto/${patent.id}">da ${patent.number}</a>
      <span class="cat-tag">${icon("target")} ${escapeHtml(gen.targetLabel)}</span>
    </p>
    <p class="lead">${escapeHtml(gen.pitch)}</p>
    <h3>${icon("check")} Cosa aggiunge</h3>
    <ul class="why">${gen.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>
    <h3>${icon("wrench")} Materiali in più</h3>
    <div class="table-wrap">
      <table class="bom">
        <thead><tr><th scope="col">Materiale</th><th scope="col">Costo</th></tr></thead>
        <tbody>${gen.extraBom.map((b) => `<tr><td>${escapeHtml(b.item)}</td><td>${escapeHtml(b.cost)}</td></tr>`).join("")}</tbody>
      </table>
    </div>
    <h3>${icon("flask")} Passi in più</h3>
    <ol class="steps compact">
      ${gen.extraSteps.map((s, i) => `<li><span class="step-num" aria-hidden="true">${i + 1}</span><p>${escapeHtml(s)}</p></li>`).join("")}
    </ol>
    <p class="why-target">${icon("info")} ${escapeHtml(gen.why)}</p>
    <div class="result-actions">
      <button type="button" class="btn btn-primary ${saved ? "is-saved" : ""}" id="lab-save" ${saved ? "disabled" : ""}>
        ${icon("bookmark")} ${saved ? "Salvata nel quaderno" : "Salva nel quaderno"}
      </button>
      <button type="button" class="btn btn-ghost" id="lab-copy">${icon("book")} Copia il testo</button>
    </div>
  </div>`;
}

export function renderLab(view, ctx) {
  const { state } = ctx;
  const patent = ctx.findPatent(state.lab.patentId) || PATENTS[0];
  state.lab.patentId = patent.id;
  const selectedModules = LAB_MODULES.filter((m) => state.lab.modules.has(m.id));
  const target = TARGETS.find((t) => t.id === state.lab.target) || TARGETS[0];
  const gen = state.generated;

  view.innerHTML = `
  <div class="page-head">
    <p class="eyebrow">${icon("flask")} Laboratorio dei mix</p>
    <h1>Parti da un brevetto.<br><em>Aggiungi la tecnologia di oggi.</em></h1>
    <p class="lede">Scegli un brevetto scaduto, aggiungi i moduli che vuoi e scegli per chi è il prodotto. L'app genera una nuova idea, con i pezzi e i passi in più da fare.</p>
  </div>

  <div class="lab-layout">
    <div class="lab-form">
      <section class="panel">
        <h2><span class="step-badge" aria-hidden="true">1</span> Scegli il brevetto di partenza</h2>
        <label class="field">
          <span class="field-label">Brevetto scaduto</span>
          <select id="lab-patent">
            ${PATENTS.map((p) => `<option value="${p.id}" ${p.id === patent.id ? "selected" : ""}>${p.idea.name} — ${p.number} (${year(p.expiredOn)})</option>`).join("")}
          </select>
        </label>
        <div class="base-preview cat-${patent.category}">
          <span class="cat-tag">${icon(categoryIcon(patent.category))} ${ctx.catLabel(patent.category)}</span>
          <p class="base-name">${escapeHtml(patent.idea.name)}</p>
          <p>${escapeHtml(patent.idea.tagline)}</p>
          <a href="#/brevetto/${patent.id}" class="text-link">Apri la scheda completa ${icon("arrowRight")}</a>
        </div>
      </section>

      <section class="panel">
        <h2><span class="step-badge" aria-hidden="true">2</span> Aggiungi i moduli moderni</h2>
        <p class="panel-hint">Scegli uno o più moduli. Ognuno aggiunge una funzione, un pezzo alla lista dei materiali e un passo alla costruzione.</p>
        <div class="module-grid" role="group" aria-label="Moduli moderni">
          ${LAB_MODULES.map((m) => {
            const on = state.lab.modules.has(m.id);
            return `<button type="button" class="module-tile ${on ? "is-on" : ""}" data-module="${m.id}" aria-pressed="${on}">
              <span class="module-icon">${icon(m.icon)}</span>
              <span class="module-label">${m.label}</span>
              <span class="module-check">${icon("check")}</span>
            </button>`;
          }).join("")}
        </div>
      </section>

      <section class="panel">
        <h2><span class="step-badge" aria-hidden="true">3</span> Scegli per chi è</h2>
        <div class="target-row" role="group" aria-label="Destinatario del prodotto">
          ${TARGETS.map((t) => `<button type="button" class="chip ${state.lab.target === t.id ? "is-active" : ""}" data-target="${t.id}" aria-pressed="${state.lab.target === t.id}">${t.label}</button>`).join("")}
        </div>
      </section>

      <div class="lab-actions">
        <button type="button" class="btn btn-primary btn-big" id="lab-generate">${icon("spark")} Genera la nuova idea</button>
        <button type="button" class="btn btn-text" id="lab-reset">Azzera moduli</button>
      </div>
    </div>

    <aside class="lab-result" id="lab-result" aria-live="polite">
      ${gen ? resultHTML(gen, ctx, patent) : placeholderHTML(selectedModules.length)}
    </aside>
  </div>`;

  view.querySelector("#lab-patent").addEventListener("change", (event) => {
    state.lab.patentId = event.target.value;
    state.generated = null;
    renderLab(view, ctx);
  });

  view.querySelector(".module-grid").addEventListener("click", (event) => {
    const btn = event.target.closest("[data-module]");
    if (!btn) return;
    const id = btn.dataset.module;
    if (state.lab.modules.has(id)) state.lab.modules.delete(id);
    else state.lab.modules.add(id);
    state.generated = null;
    renderLab(view, ctx);
    const again = view.querySelector(`[data-module="${id}"]`);
    if (again) again.focus();
  });

  view.querySelector(".target-row").addEventListener("click", (event) => {
    const btn = event.target.closest("[data-target]");
    if (!btn) return;
    state.lab.target = btn.dataset.target;
    state.generated = null;
    renderLab(view, ctx);
    const again = view.querySelector(`[data-target="${btn.dataset.target}"]`);
    if (again) again.focus();
  });

  view.querySelector("#lab-generate").addEventListener("click", () => {
    if (state.lab.modules.size === 0) {
      ctx.toast("Scegli almeno un modulo moderno.");
      return;
    }
    state.generated = buildIdea(patent, selectedModules, target);
    renderLab(view, ctx);
    const result = view.querySelector("#lab-result");
    const heading = result ? result.querySelector("h2") : null;
    if (heading) heading.focus({ preventScroll: false });
    if (result && window.matchMedia("(max-width: 980px)").matches) {
      result.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    ctx.toast("Nuova idea generata.");
  });

  view.querySelector("#lab-reset").addEventListener("click", () => {
    state.lab.modules = new Set();
    state.generated = null;
    renderLab(view, ctx);
    ctx.toast("Moduli azzerati.");
  });

  const saveBtn = view.querySelector("#lab-save");
  if (saveBtn) {
    saveBtn.addEventListener("click", () => {
      if (!state.generated || state.generated.savedKey) return;
      ctx.saveLabIdea(state.generated);
      ctx.toast("Nuova idea salvata nel quaderno.");
      renderLab(view, ctx);
    });
  }

  const copyBtn = view.querySelector("#lab-copy");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      if (!state.generated) return;
      const text = plainTextIdea(state.generated, patent);
      try {
        await navigator.clipboard.writeText(text);
        ctx.toast("Idea copiata negli appunti.");
      } catch {
        const area = document.createElement("textarea");
        area.value = text;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        let ok = false;
        try { ok = document.execCommand("copy"); } catch { ok = false; }
        area.remove();
        ctx.toast(ok ? "Idea copiata negli appunti." : "Copia non riuscita: seleziona il testo a mano.");
      }
    });
  }
}

/* ---------------- Quaderno ---------------- */

function noteField(item) {
  return `<label class="note-field">
    <span class="field-label">Le tue note</span>
    <textarea data-note="${escapeHtml(item.key)}" rows="2" placeholder="Idee, misure, prossimi passi…">${escapeHtml(item.note || "")}</textarea>
  </label>`;
}

function notebookItemHTML(item, ctx) {
  let dateStr = "";
  try {
    dateStr = new Date(item.savedAt).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });
  } catch { dateStr = ""; }

  if (item.type === "lab" && item.lab) {
    const g = item.lab;
    const base = ctx.findPatent(g.patentId);
    return `<article class="nb-item lab-item" data-nb-item="${escapeHtml(item.key)}">
      <div class="nb-head">
        <span class="cat-tag">${icon("flask")} Mix di laboratorio</span>
        <span class="nb-date">${dateStr}</span>
      </div>
      <h2>${escapeHtml(g.name)}</h2>
      <p class="nb-meta">${base ? `da <a href="#/brevetto/${base.id}">${base.number}</a> · ${escapeHtml(base.idea.name)}` : "brevetto di partenza"} · per ${escapeHtml(g.targetLabel)}</p>
      <p>${escapeHtml(g.pitch)}</p>
      <ul class="why">${(g.features || []).map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>
      <details class="nb-details">
        <summary>Materiali e passi in più (${(g.extraBom || []).length} materiali, ${(g.extraSteps || []).length} passi)</summary>
        <ul class="tags-list">${(g.extraBom || []).map((b) => `<li>${escapeHtml(b.item)} · ${escapeHtml(b.cost)}</li>`).join("")}</ul>
        <ol class="steps compact">${(g.extraSteps || []).map((s, i) => `<li><span class="step-num" aria-hidden="true">${i + 1}</span><p>${escapeHtml(s)}</p></li>`).join("")}</ol>
        ${base ? `<p><a class="text-link" href="#/brevetto/${base.id}">Apri la scheda base ${icon("arrowRight")}</a></p>` : ""}
      </details>
      ${noteField(item)}
      <div class="nb-foot">
        <span class="nb-tip">${icon("info")} L'idea del mix è salvata in questo browser.</span>
        <button type="button" class="btn btn-text btn-small" data-remove="${escapeHtml(item.key)}">${icon("trash")} Togli</button>
      </div>
    </article>`;
  }

  const p = item.patentId ? ctx.findPatent(item.patentId) : null;
  if (!p) return "";
  return `<article class="nb-item cat-${p.category}" data-nb-item="${escapeHtml(item.key)}">
    <div class="nb-head">
      <span class="cat-tag">${icon(categoryIcon(p.category))} ${ctx.catLabel(p.category)}</span>
      <span class="nb-date">${dateStr}</span>
    </div>
    <h2>${escapeHtml(p.idea.name)}</h2>
    <p class="nb-meta"><a href="#/brevetto/${p.id}">${p.number}</a> · ${escapeHtml(p.titleOriginal)} · scaduto ${year(p.expiredOn)}</p>
    <p>${escapeHtml(p.idea.tagline)}</p>
    ${noteField(item)}
    <div class="nb-foot">
      <a class="btn btn-ghost btn-small" href="#/brevetto/${p.id}">Apri la scheda ${icon("arrowRight")}</a>
      <button type="button" class="btn btn-text btn-small" data-remove="${escapeHtml(item.key)}">${icon("trash")} Togli</button>
    </div>
  </article>`;
}

export function renderNotebook(view, ctx) {
  const items = ctx.getNotebook().filter((item) => item.type === "lab" || ctx.findPatent(item.patentId));
  const actions = `<div class="notebook-actions">
    <button type="button" class="btn btn-ghost btn-small" data-nb="export">${icon("download")} Esporta JSON</button>
    <button type="button" class="btn btn-ghost btn-small" data-nb="print">${icon("printer")} Stampa</button>
    <button type="button" class="btn btn-text btn-small" data-nb="clear">${icon("trash")} Svuota</button>
  </div>`;

  view.innerHTML = `<div id="notebook-root">
  <div class="page-head">
    <p class="eyebrow">${icon("notebook")} Il tuo quaderno</p>
    <h1>Idee da costruire.<br><em>Salvate qui.</em></h1>
    <p class="lede">Ogni idea che salvi resta in questo browser, anche se chiudi la scheda. Nessun account, nessuna password, nessun dato inviato in rete.</p>
    ${items.length ? actions : ""}
  </div>
  ${items.length
    ? `<p class="result-count">${items.length} ${items.length === 1 ? "idea salvata" : "idee salvate"} · ${icon("info")} memoria locale di questo browser</p>
       <div class="notebook-list">${items.map((item) => notebookItemHTML(item, ctx)).join("")}</div>`
    : `<div class="empty-state page-empty">
        <p class="empty-icon">${icon("notebook")}</p>
        <h2>Il quaderno è ancora vuoto</h2>
        <p>Apri una scheda nel catalogo e premi «Salva nel quaderno», oppure crea un mix nel Laboratorio.</p>
        <div class="empty-actions">
          <a class="btn btn-primary" href="#/">${icon("book")} Vai al catalogo</a>
          <a class="btn btn-ghost" href="#/lab">${icon("flask")} Apri il Laboratorio</a>
        </div>
      </div>`}
  </div>`;

  const root = view.querySelector("#notebook-root");
  root.addEventListener("click", onClick);
  root.addEventListener("input", onInput);
  root.addEventListener("change", onInput);

  function onClick(event) {
    const remove = event.target.closest("[data-remove]");
    if (remove) {
      ctx.removeNotebook(remove.dataset.remove);
      ctx.toast("Idea tolta dal quaderno.");
      ctx.rerender();
      return;
    }
    const action = event.target.closest("[data-nb]");
    if (!action) return;
    const kind = action.dataset.nb;
    if (kind === "export") ctx.exportNotebook();
    if (kind === "print") window.print();
    if (kind === "clear") {
      if (window.confirm("Vuoi svuotare tutto il quaderno? L'operazione non si può annullare.")) {
        ctx.clearNotebook();
        ctx.toast("Quaderno svuotato.");
        ctx.rerender();
      }
    }
  }

  function onInput(event) {
    const field = event.target.closest("[data-note]");
    if (!field) return;
    ctx.updateNote(field.dataset.note, field.value);
  }
}

/* ---------------- Informazioni ---------------- */

export function renderInfo(view, ctx) {
  view.innerHTML = `
  <div class="page-head">
    <p class="eyebrow">${icon("info")} Informazioni</p>
    <h1>Come funziona<br><em>BrevettiIdee.</em></h1>
    <p class="lede">Un progetto scolastico di ${escapeHtml(SITE.author)}, studente dell'Istituto Tecnico Buonarroti di Trento. L'idea: i brevetti scaduti sono gratis per tutti e possono diventare prodotti nuovi.</p>
  </div>

  <div class="info-grid">
    <section class="panel">
      <h2>${icon("clock")} Quando un brevetto è libero</h2>
      <p>Un brevetto protegge un'invenzione per un tempo limitato, di norma 20 anni dalla domanda. Dopo la scadenza, o se il proprietario non paga i rinnovi, l'invenzione diventa di pubblico dominio: chiunque può usarla senza chiedere permesso e senza pagare.</p>
      <p>Ogni scheda mostra il numero del brevetto, l'anno di concessione, l'anno di scadenza e lo stato riportato da Google Patents. Accanto trovi il collegamento alla fonte.</p>
    </section>

    <section class="panel">
      <h2>${icon("book")} I dati</h2>
      <p>${PATENTS.length} brevetti statunitensi verificati su Google Patents a ${SITE.verified}. Per ognuno la scheda indica la data di scadenza e il motivo: fine naturale della durata oppure mancato pagamento dei rinnovi.</p>
      <p>I brevetti sono documenti pubblici. Le idee di prodotto, i materiali, i passi, i costi e i prezzi ipotetici sono proposte didattiche, non fatti brevettati.</p>
    </section>

    <section class="panel">
      <h2>${icon("alert")} Attenzione</h2>
      <p>Questo sito non è consulenza legale. Un brevetto scaduto può avere brevetti collegati (la «famiglia»), marchi o diritti su disegni e modelli. Un esempio: US 7,832,917 B2 è scaduto, ma nella sua famiglia c'è US 8,128,274 B2 ancora attivo.</p>
      <p>Alcuni prodotti richiedono norme tecniche: giocattoli, dispositivi medici, luci per bici, batterie. Prima di vendere, verifica le regole applicabili e fai provare il prototipo a una persona esperta.</p>
    </section>

    <section class="panel">
      <h2>${icon("sensor")} Privacy e sicurezza</h2>
      <p>Non c'è nessun account e nessuna password. Non ci sono server, database o chiavi segrete nel codice del browser. Le idee salvate restano solo in questo browser con la memoria locale (localStorage) e non vengono inviate a nessuno.</p>
      <p>Il sito è pubblico e senza tracciamento. Puoi esportare il quaderno in JSON o stamparlo; per cancellarlo basta il pulsante «Svuota».</p>
    </section>

    <section class="panel">
      <h2>${icon("wrench")} Com'è fatto</h2>
      <p>HTML, CSS e JavaScript puri, senza framework e senza librerie esterne. Tutto il codice e i dati sono in <a class="text-link" href="${SITE.repo}" target="_blank" rel="noopener noreferrer">GitHub ${icon("external")}</a> e il sito è pubblicato con GitHub Pages.</p>
      <p>Autore: ${escapeHtml(SITE.author)}, ${escapeHtml(SITE.school)}. Anno scolastico 2026/2027.</p>
    </section>

    <section class="panel">
      <h2>${icon("spark")} Come è nato</h2>
      <p>L'idea parte da due esempi semplici: un cric con un anello LED e una cassetta della posta con una telecamera che avvisa sul telefono. Sono oggetti piccoli, utili e costruibili in casa. Abbiamo cercato brevetti veri e scaduti che li descrivono e li abbiamo trasformati in schede progetto.</p>
      <p>Ogni scheda ha una domanda di fondo: «cosa cambia oggi?». Sensori, Wi-Fi, batterie USB-C e LED costano poco e rendono moderne idee di 20 o 30 anni fa.</p>
    </section>
  </div>`;
}
