/* ==========================================================================
   js/app.js — Moteur interactif plein écran (Signature A + B + C)
   Dr Mahuna Jean-Léonardi DJOSSOU, M.D.
   FR/EN, Clair/Sombre, Filtres Publications, BibTeX & Titres & Accréditations
   Compatible file://, Netlify Drop et GitHub Pages.
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  const VALID_VIEWS = ["about", "research", "publications", "teaching", "cv", "contact"];
  const PILLAR_QUERIES = ["CPAP", "SoBePed", "paludisme", "éthique"];

  const state = {
    lang: localStorage.getItem("portfolio_lang") || "fr",
    theme: localStorage.getItem("portfolio_theme") || "light",
    view: "about",
    pubFilter: "all",
    pubQuery: "",
    activeCredFolder: "congres",
    contactPrefill: null
  };

  /* ---- Monoline SVG Icons (zero emoji, zero CDN) ---- */
  const ICONS = {
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    shieldCheck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    orcid: '<svg viewBox="0 0 256 256" aria-hidden="true"><circle cx="128" cy="128" r="128" fill="#A6CE39"/><path fill="#FFFFFF" d="M86.3 186.2H70.9V79.1h15.4v107.1zM108.9 79.1h41.6c39.6 0 57 28.3 57 53.6 0 27.5-21.5 53.6-56.8 53.6h-41.8V79.1zm15.4 93.3h24.5c34.9 0 42.9-26.5 42.9-39.7C191.7 111.2 178 93 148 93h-23.7v79.4zM71.3 54.8c0-5.2 4.2-9.4 9.4-9.4s9.4 4.2 9.4 9.4a9.4 9.4 0 0 1-18.8 0z"/></svg>'
  };

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeExternalUrl(raw) {
    if (!raw || typeof raw !== "string") return "";
    try {
      const u = new URL(raw.trim());
      return u.protocol === "https:" ? u.href : "";
    } catch {
      return "";
    }
  }

  function highlightAuthor(authorsStr) {
    return esc(authorsStr).replace(/(Djossou\s+MJ-?L)/gi, "<strong>$1</strong>");
  }

  function t(key) {
    return DATA.i18n[state.lang][key] || key;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("is-visible"), 3200);
  }

  /* ---- Credentials Direct PDF Viewer Helpers ---- */
  function safeCredentialUrl(raw) {
    if (!raw || typeof raw !== "string") return "";
    const trimmed = raw.trim();
    if (trimmed.includes("..") || trimmed.includes("\\") || /%2e|%2f|%5c/i.test(trimmed)) {
      return "";
    }
    if (/^assets\/credentials\/[A-Za-z0-9_./-]+\.pdf$/i.test(trimmed)) {
      return trimmed;
    }
    return safeExternalUrl(trimmed);
  }

  function resolveCredentialEntry(credKey) {
    const cd = DATA.credentialsDrive || { items: {} };
    return (cd.items && cd.items[credKey]) || null;
  }

  function renderCredentialBadge(credKey, itemTitle) {
    if (!credKey) return "";
    const entry = resolveCredentialEntry(credKey);
    if (!entry) return "";
    const L = DATA.i18n[state.lang];
    const typeLabel = (L.credLabels && L.credLabels[entry.type]) || entry.type;
    const url = safeCredentialUrl(entry.driveUrl);

    if (url) {
      return `<button type="button" class="cred-badge cred-badge--direct" data-pdf-url="${esc(url)}" data-pdf-title="${esc(itemTitle)}" title="${esc(L.credentialsAccessViewOnly)}">${ICONS.eye}<span>${esc(typeLabel)}</span></button>`;
    }
    return `<span class="cred-badge cred-badge--offline" title="${esc(L.credentialsAccessRequest)}">${esc(state.lang === "fr" ? "Archivé hors ligne" : "Offline archive")}</span>`;
  }

  function renderCredFilePanel(folderKey) {
    const cd = DATA.credentialsDrive || { folders: {} };
    const f = cd.folders && cd.folders[folderKey];
    if (!f || !f.files) return "";
    const viewLbl = state.lang === "fr" ? "Voir" : "View";
    const dlLbl = state.lang === "fr" ? "PDF" : "PDF";

    return `
      <div class="cred-file-panel">
        <div class="cred-file-panel-head">
          <h4>${esc(f.title[state.lang])}</h4>
          <span class="mono-id cred-file-count">${f.files.length} PDF</span>
        </div>
        <div class="cred-file-list">
          ${f.files
            .map(
              (file) => `
            <div class="cred-file-row">
              <span>${esc(file.title)}</span>
              <div class="cred-file-actions">
                <button type="button" class="cred-file-btn" data-pdf-url="${esc(file.url)}" data-pdf-title="${esc(file.title)}">${viewLbl}</button>
                <a class="cred-file-btn" href="${esc(file.url)}" download>${dlLbl} ↓</a>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function renderCredentialsBand() {
    const L = DATA.i18n[state.lang];
    const cd = DATA.credentialsDrive || { folders: {} };
    const folderKeys = ["diplomes", "stages", "congres", "certifications"];
    const activeKey = folderKeys.includes(state.activeCredFolder) ? state.activeCredFolder : "congres";

    const foldersHtml = folderKeys
      .map((fk) => {
        const f = cd.folders[fk];
        if (!f) return "";
        const isActive = fk === activeKey;
        return `<button type="button" class="cred-folder-pill ${isActive ? "is-active" : ""}" data-cred-folder="${fk}" aria-pressed="${isActive}">${ICONS.folder}<span><strong>${esc(f.title[state.lang])}</strong><span>${esc(f.desc[state.lang])}</span></span></button>`;
      })
      .join("");

    return `
      <section class="credentials-band" id="cv-credentials">
        <div class="wrap">
          <div class="credentials-band-head">
            <div>
              <h3 class="credentials-band-title">${ICONS.shieldCheck}<span>${esc(L.credentialsTitle)}</span></h3>
              <p class="credentials-band-desc">${esc(L.credentialsDossierDesc)}</p>
            </div>
          </div>
          <div class="cred-folder-grid">${foldersHtml}</div>
          <div id="cred-file-panel-root">${renderCredFilePanel(activeKey)}</div>
        </div>
      </section>
    `;
  }

  let lastPdfTrigger = null;
  function openPdfModal(url, title, triggerEl) {
    const safeUrl = safeCredentialUrl(url);
    if (!safeUrl) return;
    const modal = document.getElementById("pdf-modal");
    const frame = document.getElementById("pdf-modal-frame");
    const titleEl = document.getElementById("pdf-modal-title");
    const openLink = document.getElementById("pdf-modal-open");
    const dlLink = document.getElementById("pdf-modal-download");
    if (!modal || !frame) return;

    lastPdfTrigger = triggerEl || document.activeElement;
    titleEl.textContent = title || "Document PDF";
    openLink.href = safeUrl;
    dlLink.href = safeUrl;
    dlLink.setAttribute("download", safeUrl.split("/").pop() || "document.pdf");
    frame.src = safeUrl;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = document.getElementById("pdf-modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closePdfModal() {
    const modal = document.getElementById("pdf-modal");
    const frame = document.getElementById("pdf-modal-frame");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    frame.src = "about:blank";
    document.body.style.overflow = "";
    if (lastPdfTrigger && typeof lastPdfTrigger.focus === "function") {
      lastPdfTrigger.focus();
    }
  }

  /* ---- Theme & Language ---- */
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("portfolio_theme", state.theme);
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      const label = state.theme === "dark" ? t("ariaThemeToLight") : t("ariaThemeToDark");
      themeBtn.setAttribute("aria-label", label);
      themeBtn.setAttribute("title", label);
      themeBtn.setAttribute("aria-pressed", String(state.theme === "dark"));
    }
  }

  function applyLangLabels() {
    document.documentElement.lang = state.lang;
    localStorage.setItem("portfolio_lang", state.lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (DATA.i18n[state.lang][k]) el.textContent = DATA.i18n[state.lang][k];
    });

    const langBtn = document.getElementById("lang-toggle");
    langBtn.setAttribute("aria-label", t("ariaLangToggle"));
    langBtn.innerHTML =
      state.lang === "fr"
        ? '<span class="lang-pill">FR</span><span class="sep">/</span><span class="lang-pill muted">EN</span>'
        : '<span class="lang-pill muted">FR</span><span class="sep">/</span><span class="lang-pill">EN</span>';

    const menuBtn = document.getElementById("menu-toggle");
    if (menuBtn) {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-label", expanded ? t("ariaMenuClose") : t("ariaMenuOpen"));
    }
    applyTheme();
  }

  /* ---- Full-Bleed View Renderers ---- */
  function renderAbout() {
    const L = DATA.i18n[state.lang];
    const interests = DATA.interests[state.lang];
    const news = DATA.news[state.lang];
    const liUrl = safeExternalUrl(DATA.profile.externalProfiles && DATA.profile.externalProfiles.linkedin);
    const cvPdf = state.lang === "fr" ? "assets/cv/CV_Dr_DJOSSOU_Public_FR.pdf" : "assets/cv/CV_Dr_DJOSSOU_Public_EN.pdf";
    const cvName = state.lang === "fr" ? "CV_Dr_DJOSSOU_Public_FR.pdf" : "CV_Dr_DJOSSOU_Public_EN.pdf";

    const metricsHtml = (L.heroMetrics || [])
      .map(
        (m) => `
          <div class="hero-metric">
            <strong>${esc(m.value)}</strong>
            <span>${esc(m.label)}</span>
            <small>${esc(m.sub)}</small>
          </div>`
      )
      .join("");

    const trajHtml = L.trajLabels
      .map(
        (step) => `
          <a href="#cv" data-nav="cv" class="traj-row ${step.current ? "is-current" : ""}">
            <span class="traj-period">${esc(step.period)}</span>
            <span>
              <strong class="traj-place">${esc(step.place)}</strong>
              <span class="traj-detail">${esc(step.detail)}</span>
            </span>
            <span class="traj-region">${esc(step.region)}</span>
          </a>`
      )
      .join("");

    const bentoHtml = (L.heroHighlights || [])
      .map(
        (h) => `
          <a href="#${esc(h.nav)}" class="bento-tile bento-tile--${esc(h.tone || "ink")}" data-jump-nav="${esc(h.nav)}" data-jump-query="${esc(h.query || "")}">
            <span class="bento-tag">${esc(h.tag)}</span>
            <div>
              <span class="bento-metric">${esc(h.metric || "")}</span>
              <h4 class="bento-title">${esc(h.title)}</h4>
              <p class="bento-desc">${esc(h.desc)}</p>
            </div>
          </a>`
      )
      .join("");

    return `
      <!-- 1. Full-Bleed Obsidian + Petrol + Gold Hero (A + B) -->
      <section class="hero-band">
        <div class="hero-inner">
          <div class="hero-copy">
            <div class="hero-kicker">${esc(L.aboutEyebrow)}</div>
            <h1 class="hero-title">Mahuna Jean-<br />Léonardi <em>Djossou, M.D.</em></h1>
            <p class="hero-lead">${esc(L.aboutLead)}</p>
            <div class="hero-credentials-strip">
              <span>CHU de Martinique (MFME)</span>
              <span>Université de Parakou</span>
              <span>ONMB 4460</span>
            </div>
            <div class="hero-actions">
              <a href="#publications" data-nav="publications" class="btn-gold"><span>${esc(L.heroCtaPubs)}</span>${ICONS.arrowRight}</a>
              <a href="${cvPdf}" download="${cvName}" class="btn-hero-link">${ICONS.download}<span>${esc(L.heroCtaCv)}</span></a>
              <a href="#contact" data-nav="contact" class="btn-hero-link"><span>${esc(L.heroCtaContact)}</span></a>
            </div>
            <div class="hero-metrics">${metricsHtml}</div>
          </div>

          <div class="hero-portrait-col">
            <div class="hero-portrait-frame">
              <img src="assets/img/portrait-studio-color.jpg" alt="Portrait studio du Dr Mahuna Jean-Léonardi DJOSSOU" />
              <div class="hero-portrait-caption">
                <strong>Dr Mahuna Jean-Léonardi DJOSSOU</strong>
                ${state.lang === "fr" ? "DFMS Réanimation néonatale · Fort-de-France" : "DFMS Neonatal ICU · Fort-de-France"}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Editorial Biography & Fine-Art B&W Portrait (C + B) -->
      <section class="editorial-section">
        <div class="wrap manifesto-grid">
          <div class="bw-portrait-col">
            <div class="bw-frame">
              <img src="assets/img/portrait-studio-bw.jpg" alt="Portrait Fine-Art noir et blanc du Dr DJOSSOU" />
            </div>
            <div class="bw-caption">
              <span>Mahuna J.-L. Djossou</span>
              <span>M.D. · DES · DFMS</span>
            </div>
            <div class="id-links-row">
              <a href="${esc(DATA.profile.orcidUrl)}" target="_blank" rel="noopener noreferrer" class="id-link">${ICONS.orcid}<span>0009-0003-9573-1518</span></a>
              ${liUrl ? `<a href="${esc(liUrl)}" target="_blank" rel="noopener noreferrer" class="id-link">${ICONS.linkedin}<span>LinkedIn ↗</span></a>` : ""}
              <a href="mailto:${esc(DATA.profile.emailPrimary)}" class="id-link">${ICONS.mail}<span>${esc(DATA.profile.emailPrimary)}</span></a>
            </div>
          </div>

          <div>
            <span class="eyebrow">${state.lang === "fr" ? "Parcours & Engagement" : "Trajectory & Focus"}</span>
            <h2 class="manifesto-title">${esc(L.aboutTitle)}</h2>
            <div class="manifesto-prose">
              ${L.bioParagraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
            </div>
            <nav class="traj-list" aria-label="${esc(L.ariaTrajectory)}">
              ${trajHtml}
            </nav>
          </div>
        </div>
      </section>

      <!-- 3. Asymmetric High-Contrast Bento (C) -->
      <section class="editorial-section editorial-section--rule editorial-section--bento">
        <div class="wrap">
          <div class="sec-head">
            <h3>${esc(L.highlightsTitle)}</h3>
            <a href="#cv" data-nav="cv">${state.lang === "fr" ? "Voir le CV complet →" : "Full academic CV →"}</a>
          </div>
          <div class="bento-grid">${bentoHtml}</div>
        </div>
      </section>

      <!-- 4. Open Hairline Research Pillars (Lancet Monograph) -->
      <section class="editorial-section editorial-section--rule">
        <div class="wrap">
          <div class="sec-head">
            <h3>${esc(L.interestsTitle)}</h3>
            <a href="#research" data-nav="research">${state.lang === "fr" ? "Programme scientifique →" : "Scientific program →"}</a>
          </div>
          <div class="pillars-grid">
            ${interests
              .map(
                (item, idx) => `
              <article class="pillar-item">
                <span class="pillar-num">0${idx + 1}</span>
                <div>
                  <h4>${esc(item.title)}</h4>
                  <p>${esc(item.desc)}</p>
                  <a href="#publications" class="pillar-link" data-jump-nav="publications" data-jump-query="${esc(PILLAR_QUERIES[idx] || "")}">${esc(L.researchPubLink)}</a>
                </div>
              </article>`
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- 5. Editorial News Feed -->
      <section class="editorial-section editorial-section--rule editorial-section--tight">
        <div class="wrap">
          <div class="sec-head">
            <h3>${esc(L.newsTitle)}</h3>
            <a href="#publications" data-nav="publications">${esc(L.seeAllPubs)}</a>
          </div>
          <div>
            ${news
              .map(
                (n) => `
              <div class="news-row">
                <span class="news-date">${esc(n.date)}</span>
                <div class="news-text">${esc(n.text)}</div>
                <span class="badge ${esc(n.badgeClass)}">${esc(n.badge)}</span>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderResearch() {
    const L = DATA.i18n[state.lang];
    const axes = DATA.researchAxes[state.lang];

    return `
      <header class="page-band">
        <div class="wrap">
          <span class="eyebrow">${esc(L.researchEyebrow)}</span>
          <h1 class="page-band-title">${esc(L.researchTitle)}</h1>
          <p class="page-band-lead">${esc(L.researchLead)}</p>
        </div>
      </header>

      <section class="editorial-section editorial-section--tight">
        <div class="wrap">
          ${axes
            .map(
              (ax, idx) => `
            <article class="research-item">
              <div class="research-num">0${idx + 1}</div>
              <div>
                <div class="research-item-head">
                  <h3>${esc(ax.title.replace(/^\d+\.\s*/, ""))}</h3>
                  <span class="badge badge-oral">${esc(ax.status)}</span>
                </div>
                <p>${esc(ax.summary)}</p>
                <div class="finding-box">${esc(ax.finding)}</div>
                <div class="research-foot">
                  <div class="tag-row">
                    ${ax.tags.map((tg) => `<span class="tag">${esc(tg)}</span>`).join("")}
                  </div>
                  <a href="#publications" class="research-jump" data-jump-nav="publications" data-jump-query="${esc(PILLAR_QUERIES[idx] || "")}">${esc(L.researchPubLink)}</a>
                </div>
              </div>
            </article>`
            )
            .join("")}
        </div>
      </section>
    `;
  }

  function getFilteredPublications() {
    const q = state.pubQuery.trim().toLowerCase();
    return DATA.publications.filter((p) => {
      const catOk = state.pubFilter === "all" || p.category === state.pubFilter;
      if (!catOk) return false;
      if (!q) return true;
      const abs = p.abstract ? `${p.abstract.fr || ""} ${p.abstract.en || ""}` : "";
      const hay = `${p.title.fr} ${p.title.en} ${p.authors} ${p.venue.fr} ${p.venue.en} ${p.year} ${p.code} ${abs}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function renderPublicationsList() {
    const L = DATA.i18n[state.lang];
    const filtered = getFilteredPublications();
    const countLabel = filtered.length === 1 ? L.resultsLabelSingular : L.resultsLabelPlural;

    if (filtered.length === 0) {
      return `<p class="pub-empty">${esc(L.noResults)}</p>`;
    }

    const years = [...new Set(filtered.map((p) => p.year))].sort((a, b) => b - a);
    return (
      `<p class="pub-results-count"><strong>${filtered.length}</strong> ${esc(countLabel)}</p>` +
      years
        .map((yr) => {
          const items = filtered.filter((p) => p.year === yr);
          return `
          <section class="pub-year-group">
            <h2 class="pub-year-label">${yr}<span>(${items.length})</span></h2>
            ${items
              .map(
                (p) => `
              <article class="pub-item" data-pub-id="${esc(p.id)}">
                <div class="pub-meta-top">
                  <span class="badge ${esc(p.statusClass)}">${esc(p.status[state.lang])}</span>
                  <span class="pub-venue-code">${esc(p.code)}</span>
                </div>
                <h3 class="pub-title">${esc(p.title[state.lang])}</h3>
                <p class="pub-authors">${highlightAuthor(p.authors)}</p>
                <p class="pub-journal">${esc(p.venue[state.lang])}</p>
                <div class="pub-actions">
                  ${p.abstract ? `<button type="button" class="btn-sm js-toggle-drawer" data-target="abs-${esc(p.id)}" aria-expanded="false" aria-controls="abs-${esc(p.id)}">${esc(L.abstractBtn)}</button>` : ""}
                  <button type="button" class="btn-sm js-toggle-drawer" data-target="bib-${esc(p.id)}" aria-expanded="false" aria-controls="bib-${esc(p.id)}">BibTeX</button>
                  <button type="button" class="btn-sm js-copy-bib" data-pub-id="${esc(p.id)}">${esc(L.copyBib)}</button>
                  ${p.credentialKey ? renderCredentialBadge(p.credentialKey, p.title[state.lang]) : ""}
                </div>
                ${p.abstract ? `<div id="abs-${esc(p.id)}" class="pub-drawer">${esc(p.abstract[state.lang])}</div>` : ""}
                <div id="bib-${esc(p.id)}" class="pub-drawer"><pre>${esc(p.bibtex)}</pre></div>
              </article>`
              )
              .join("")}
          </section>`;
        })
        .join("")
    );
  }

  function renderPublications() {
    const L = DATA.i18n[state.lang];
    const counts = { all: DATA.publications.length };
    DATA.publications.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });

    const filters = [
      { key: "all", label: L.filterAll },
      { key: "article", label: L.filterArticle },
      { key: "thesis", label: L.filterThesis },
      { key: "manuscript", label: L.filterManuscript },
      { key: "oral", label: L.filterOral },
      { key: "poster", label: L.filterPoster }
    ];

    return `
      <header class="page-band">
        <div class="wrap">
          <span class="eyebrow">${esc(L.pubsEyebrow)}</span>
          <h1 class="page-band-title">${esc(L.pubsTitle)}</h1>
          <p class="page-band-lead">${esc(L.pubsLead)}</p>
          <div class="page-band-actions">
            <a href="publications.bib" download="djossou_publications.bib" class="btn-outline-light">${ICONS.download}<span>BibTeX (.bib)</span></a>
            <a href="${esc(DATA.profile.orcidUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline-light"><span>ORCID 0009-0003-9573-1518 ↗</span></a>
          </div>
        </div>
      </header>

      <section class="editorial-section editorial-section--tight">
        <div class="wrap">
          <div class="pub-toolbar">
            <div class="filter-pills" role="group" aria-label="${esc(L.ariaPubFilter)}">
              ${filters
                .map(
                  (f) => `<button type="button" class="filter-pill ${state.pubFilter === f.key ? "is-active" : ""}" data-filter="${f.key}" aria-pressed="${state.pubFilter === f.key}">${esc(f.label)} <span class="pill-count">${counts[f.key] || 0}</span></button>`
                )
                .join("")}
            </div>
            <div class="search-wrap">
              ${ICONS.search}
              <input id="pub-search" class="search-input" type="search" value="${esc(state.pubQuery)}" placeholder="${esc(L.searchPlaceholder)}" aria-label="${esc(L.searchPlaceholder)}" />
            </div>
          </div>

          <div id="pub-list-root">${renderPublicationsList()}</div>
        </div>
      </section>
    `;
  }

  function renderTeaching() {
    const L = DATA.i18n[state.lang];
    const T = DATA.teaching[state.lang];

    return `
      <header class="page-band">
        <div class="wrap">
          <span class="eyebrow">${esc(L.teachingEyebrow)}</span>
          <h1 class="page-band-title">${esc(L.teachingTitle)}</h1>
          <p class="page-band-lead">${esc(L.teachingLead)}</p>
        </div>
      </header>

      <section class="editorial-section">
        <div class="wrap">
          <div class="sec-head"><h2>${esc(T.clinicalHeading)}</h2></div>
          <div class="pillars-grid">
            ${T.clinicalSkills
              .map(
                (s, idx) => `
              <article class="pillar-item">
                <span class="pillar-num">0${idx + 1}</span>
                <div>
                  <h4>${esc(s.title)}</h4>
                  <p>${esc(s.desc)}</p>
                </div>
              </article>`
              )
              .join("")}
          </div>
        </div>
      </section>

      <section class="editorial-section editorial-section--rule editorial-section--tight">
        <div class="wrap">
          <div class="sec-head"><h2>${esc(T.pedagogyHeading)}</h2></div>
          <ul class="cv-bullets cv-bullets--wide">
            ${T.pedagogyItems.map((item) => `<li>${esc(item)}</li>`).join("")}
          </ul>

          <div class="sec-head"><h2>${esc(T.methodsHeading)}</h2></div>
          <div class="tag-row">
            ${T.methodsTags.map((tg) => `<span class="tag tag--lg">${esc(tg)}</span>`).join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderCv() {
    const L = DATA.i18n[state.lang];
    const C = DATA.cv[state.lang];

    const renderRows = (items, markFirstCurrent) =>
      items
        .map(
          (item, idx) => `
        <article class="cv-tl-row ${markFirstCurrent && idx === 0 ? "is-current" : ""}">
          <div class="cv-tl-period">${esc(item.period)}</div>
          <div>
            <h3 class="cv-tl-title">${esc(item.title)}</h3>
            <div class="cv-tl-place">${esc(item.place)}</div>
            <ul class="cv-bullets">
              ${item.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
            </ul>
          </div>
          <div>${item.credentialKey ? renderCredentialBadge(item.credentialKey, item.title) : ""}</div>
        </article>`
        )
        .join("");

    return `
      <header class="page-band">
        <div class="wrap">
          <span class="eyebrow">${esc(L.cvEyebrow)}</span>
          <h1 class="page-band-title">${esc(L.cvTitle)}</h1>
          <p class="page-band-lead">${esc(L.cvLead)}</p>
          <div class="page-band-actions">
            <a href="assets/cv/CV_Dr_DJOSSOU_Public_FR.pdf" download="CV_Dr_DJOSSOU_Public_FR.pdf" class="btn-gold">${ICONS.download}<span>${esc(L.downloadCvFr)}</span></a>
            <a href="assets/cv/CV_Dr_DJOSSOU_Public_EN.pdf" download="CV_Dr_DJOSSOU_Public_EN.pdf" class="btn-outline-light">${ICONS.download}<span>${esc(L.downloadCvEn)}</span></a>
            <button type="button" id="print-cv-btn" class="btn-outline-light">${esc(L.printCv)}</button>
          </div>
        </div>
      </header>

      ${renderCredentialsBand()}

      <section class="editorial-section">
        <div class="wrap">
          <div class="sec-head"><h2>${esc(C.experienceHeading)}</h2></div>
          ${renderRows(C.experience, true)}
        </div>
      </section>

      <section class="editorial-section editorial-section--rule">
        <div class="wrap">
          <div class="sec-head"><h2>${esc(C.educationHeading)}</h2></div>
          ${renderRows(C.education, false)}
        </div>
      </section>

      <section class="editorial-section editorial-section--rule editorial-section--tight">
        <div class="wrap">
          <div class="sec-head"><h2>${esc(C.certificationsHeading)}</h2></div>
          ${(C.certifications || [])
            .map(
              (cert) => `
            <article class="cert-row">
              <div>
                <strong>${esc(cert.title)}</strong>
                <span>${esc(cert.meta)}</span>
              </div>
              ${cert.credentialKey ? renderCredentialBadge(cert.credentialKey, cert.title) : ""}
            </article>`
            )
            .join("")}

          <div class="cv-service-block">
            <div class="sec-head"><h2>${esc(C.serviceHeading)}</h2></div>
            <ul class="cv-bullets cv-bullets--service">
              ${C.serviceList.map((s) => `<li>${esc(s)}</li>`).join("")}
            </ul>
          </div>
        </div>
      </section>
    `;
  }

  function renderContact() {
    const L = DATA.i18n[state.lang];
    const prefill = state.contactPrefill;
    const selectedIdx = prefill ? prefill.subjectIndex : 0;
    const preMsg = prefill ? prefill.message : "";
    const liUrl = safeExternalUrl(DATA.profile.externalProfiles && DATA.profile.externalProfiles.linkedin);

    return `
      <header class="page-band">
        <div class="wrap">
          <span class="eyebrow">${esc(L.contactEyebrow)}</span>
          <h1 class="page-band-title">${esc(L.contactTitle)}</h1>
          <p class="page-band-lead">${esc(L.contactLead)}</p>
        </div>
      </header>

      <section class="editorial-section editorial-section--tight">
        <div class="wrap contact-grid">
          <div>
            <div class="sec-head"><h2>${esc(L.contactDirectTitle)}</h2></div>
            <div class="contact-meta-block">
              <small>${state.lang === "fr" ? "Affectation actuelle" : "Current Appointment"}</small>
              <strong>CHU de Martinique — Maison Femme Mère Enfant (MFME)</strong><br />
              Fort-de-France, Martinique (France)
            </div>
            <div class="contact-meta-block">
              <small>${state.lang === "fr" ? "Rattachement universitaire" : "Home University"}</small>
              <strong>Faculté de Médecine, Université de Parakou</strong><br />
              CHUD Borgou-Alibori, Parakou, Bénin
            </div>
            <div class="contact-meta-block">
              <small>Courriels</small>
              <a href="mailto:${esc(DATA.profile.emailPrimary)}">${esc(DATA.profile.emailPrimary)}</a><br />
              <a href="mailto:${esc(DATA.profile.emailSecondary)}">${esc(DATA.profile.emailSecondary)}</a>
            </div>
            <div class="contact-meta-block">
              <small>Identifiants</small>
              <a href="${esc(DATA.profile.orcidUrl)}" target="_blank" rel="noopener noreferrer" class="mono-id">ORCID ${esc(DATA.profile.orcid)} ↗</a>
              ${liUrl ? `<br /><a href="${esc(liUrl)}" target="_blank" rel="noopener noreferrer">LinkedIn — jean-leonardi-djossou ↗</a>` : ""}
            </div>

            <div class="credentials-compact">
              <h4>${ICONS.shieldCheck}<span>${esc(L.credentialsTitle)}</span></h4>
              <p>${esc(L.credentialsDossierDesc)}</p>
              <a href="#cv" data-nav="cv" class="btn-gold">${ICONS.folder}<span>${esc(L.credentialsOpenDrive)} →</span></a>
            </div>
          </div>

          <div>
            <div class="sec-head"><h2>${esc(L.contactFormTitle)}</h2></div>
            <form id="contact-form" name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field">
              <input type="hidden" name="form-name" value="contact" />
              <p class="hidden-hp"><label>Ne pas remplir : <input name="bot-field" /></label></p>
              <div class="form-field">
                <label for="f-name">${esc(L.formName)}</label>
                <input id="f-name" name="name" type="text" maxlength="120" autocomplete="name" required />
              </div>
              <div class="form-field">
                <label for="f-email">${esc(L.formEmail)}</label>
                <input id="f-email" name="email" type="email" maxlength="180" autocomplete="email" required />
              </div>
              <div class="form-field">
                <label for="f-subject">${esc(L.formSubject)}</label>
                <select id="f-subject" name="subject">
                  ${L.formSubjectOptions.map((o, idx) => `<option value="${esc(o)}" ${idx === selectedIdx ? "selected" : ""}>${esc(o)}</option>`).join("")}
                </select>
              </div>
              <div class="form-field">
                <label for="f-message">${esc(L.formMessage)}</label>
                <textarea id="f-message" name="message" rows="6" maxlength="4000" required>${esc(preMsg)}</textarea>
              </div>
              <button type="submit" class="btn-primary-dark">${esc(L.formSubmit)}</button>
              <p class="form-note">${esc(L.formNote)}</p>
            </form>
          </div>
        </div>
      </section>
    `;
  }

  function renderView() {
    const root = document.getElementById("view-root");
    const map = {
      about: renderAbout,
      research: renderResearch,
      publications: renderPublications,
      teaching: renderTeaching,
      cv: renderCv,
      contact: renderContact
    };
    root.innerHTML = (map[state.view] || renderAbout)();

    document.querySelectorAll(".nav-link, .nav-cta").forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("data-nav") === state.view);
    });

    bindDynamicEvents();
  }

  function bindDynamicEvents() {
    document.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pubFilter = btn.getAttribute("data-filter");
        document.querySelectorAll(".filter-pill").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        document.getElementById("pub-list-root").innerHTML = renderPublicationsList();
        bindPublicationItemEvents();
      });
    });

    const searchEl = document.getElementById("pub-search");
    if (searchEl) {
      searchEl.addEventListener("input", (e) => {
        state.pubQuery = e.target.value;
        document.getElementById("pub-list-root").innerHTML = renderPublicationsList();
        bindPublicationItemEvents();
      });
    }

    bindPublicationItemEvents();

    const printBtn = document.getElementById("print-cv-btn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        const sendMailto = () => {
          const name = document.getElementById("f-name").value.trim();
          const email = document.getElementById("f-email").value.trim();
          const subject = document.getElementById("f-subject").value;
          const message = document.getElementById("f-message").value.trim();
          const body = encodeURIComponent(`${name} (${email})\n\n${message}`);
          window.location.href = `mailto:${DATA.profile.emailPrimary}?subject=${encodeURIComponent("[Portfolio] " + subject)}&body=${body}`;
          showToast(t("toastSent"));
        };

        if (window.location.protocol === "file:") {
          e.preventDefault();
          sendMailto();
        } else {
          e.preventDefault();
          const formData = new FormData(contactForm);
          fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(formData).toString()
          })
            .then((res) => {
              if (!res.ok) throw new Error("HTTP " + res.status);
              contactForm.reset();
              state.contactPrefill = null;
              showToast(t("toastSent"));
            })
            .catch(() => sendMailto());
        }
      });
    }
  }

  function bindPublicationItemEvents() {
    document.querySelectorAll(".js-toggle-drawer").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.getAttribute("data-target"));
        if (target) {
          const isOpen = target.classList.toggle("is-open");
          btn.setAttribute("aria-expanded", String(isOpen));
        }
      });
    });

    document.querySelectorAll(".js-copy-bib").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-pub-id");
        const pub = DATA.publications.find((p) => p.id === id);
        if (!pub) return;
        try {
          await navigator.clipboard.writeText(pub.bibtex);
          showToast(t("copiedMsg"));
        } catch {
          const drawer = document.getElementById("bib-" + id);
          if (drawer) drawer.classList.add("is-open");
        }
      });
    });
  }

  /* ---- Routing & Listeners ---- */
  function syncRouteFromHash() {
    const raw = (window.location.hash || "#about").replace("#", "").toLowerCase();
    state.view = VALID_VIEWS.includes(raw) ? raw : "about";
    renderView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function closeMobileMenu() {
    const primaryNav = document.getElementById("primary-nav");
    const menuToggle = document.getElementById("menu-toggle");
    if (primaryNav && primaryNav.classList.contains("is-open")) {
      primaryNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", t("ariaMenuOpen"));
    }
  }

  function init() {
    applyLangLabels();
    syncRouteFromHash();

    document.getElementById("theme-toggle").addEventListener("click", () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      applyTheme();
    });

    document.getElementById("lang-toggle").addEventListener("click", () => {
      state.lang = state.lang === "fr" ? "en" : "fr";
      applyLangLabels();
      renderView();
    });

    const menuToggle = document.getElementById("menu-toggle");
    const primaryNav = document.getElementById("primary-nav");
    menuToggle.addEventListener("click", () => {
      const open = primaryNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? t("ariaMenuClose") : t("ariaMenuOpen"));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closePdfModal();
        closeMobileMenu();
      }
    });

    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-close-pdf]")) {
        closePdfModal();
        return;
      }

      const pdfBtn = e.target.closest("[data-pdf-url]");
      if (pdfBtn) {
        e.preventDefault();
        openPdfModal(pdfBtn.getAttribute("data-pdf-url"), pdfBtn.getAttribute("data-pdf-title"), pdfBtn);
        return;
      }

      const folderBtn = e.target.closest("[data-cred-folder]");
      if (folderBtn) {
        const fk = folderBtn.getAttribute("data-cred-folder");
        state.activeCredFolder = fk;
        document.querySelectorAll("[data-cred-folder]").forEach((b) => {
          const active = b === folderBtn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        const root = document.getElementById("cred-file-panel-root");
        if (root) root.innerHTML = renderCredFilePanel(fk);
        return;
      }

      const jumpLink = e.target.closest("[data-jump-nav]");
      if (jumpLink) {
        e.preventDefault();
        closeMobileMenu();
        const targetView = jumpLink.getAttribute("data-jump-nav");
        const jumpQuery = jumpLink.getAttribute("data-jump-query") || "";
        if (targetView === "publications") {
          state.pubFilter = "all";
          state.pubQuery = jumpQuery;
        }
        state.view = VALID_VIEWS.includes(targetView) ? targetView : "about";
        if (window.location.hash !== "#" + state.view) {
          window.location.hash = state.view;
        } else {
          renderView();
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const navLink = e.target.closest("[data-nav]");
      if (navLink) {
        const targetView = navLink.getAttribute("data-nav");
        if (VALID_VIEWS.includes(targetView)) {
          if (targetView === "contact") state.contactPrefill = null;
          closeMobileMenu();
          if (window.location.hash !== "#" + targetView) {
            window.location.hash = targetView;
          } else {
            state.view = targetView;
            renderView();
          }
          window.scrollTo({ top: 0, behavior: "smooth" });
          e.preventDefault();
        }
        return;
      }

      if (!e.target.closest(".float-nav-wrap")) {
        closeMobileMenu();
      }
    });

    window.addEventListener("hashchange", syncRouteFromHash);

    const progressBar = document.getElementById("scroll-progress");
    if (progressBar) {
      const updateProgress = () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
        progressBar.style.transform = `scaleX(${pct / 100})`;
      };
      window.addEventListener("scroll", updateProgress, { passive: true });
      updateProgress();
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
