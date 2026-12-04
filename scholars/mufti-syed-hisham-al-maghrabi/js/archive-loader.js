/**
- Dynamic Archive Loader
- - Formats each HTML page item as "<Part>: <Title>" linking to `HTM-Files/*.html`
- - Keeps PDFs strictly on Part 1 and Part 2 (no session-level PDF for Tafseer),
-   falling back to `coverImage` when `pdfFile` is empty.
- - Renders `topicHref` overview links when defined on a topic.
- - Renders `whatsappGist` items under a shared heading in a multi-column grid.
 */

const extraArchiveData = {
  "Tafseer": {
    "English": {
      summary: "English Tafseer session — Part 1 and Part 2 HTML lesson pages and part PDFs."
    },
    "Urdu": {
      summary: "اردو تفسیر سیشن — حصہ اول اور حصہ دوم کے HTML صفحات اور متعلقہ PDF۔"
    },
    "Arabic": {
      summary: "جلسة التفسير — صفحات HTML للجزء الأول والثاني وملفات PDF الخاصة بكل جزء."
    }
  }
};

function getQueryParam(key) {
  const params = new URLSearchParams(window.location.search);
  const val = params.get(key);
  return val ? val.trim() : "";
}

function findTopicConfig(topicName) {
  if (!topicName || typeof scholarTopicsConfig === "undefined") return null;
  const all = [
    ...(scholarTopicsConfig.layer1 || []),
    ...(scholarTopicsConfig.layer2 || [])
  ];
  return (
    all.find((t) => t.topic.toLowerCase() === topicName.toLowerCase()) || null
  );
}

function getPartsForTopicAndLang(topicConfig, langName) {
  if (!topicConfig || !topicConfig.partsByLanguage) return [];
  const map = topicConfig.partsByLanguage;
  if (langName && Array.isArray(map[langName])) {
    return map[langName];
  }
  const firstKey = Object.keys(map)[0];
  return firstKey && Array.isArray(map[firstKey]) ? map[firstKey] : [];
}

function formatPartPageLabel(part, pageItem, index) {
  if (typeof pageItem === "string") {
    return `${part.partName}: ${pageItem}`;
  }
  const prefix = (pageItem.partPrefix || part.partName || `Item ${index + 1}`).trim();
  const title = (pageItem.title || pageItem.label || "*******").trim();
  return `${prefix}: ${title}`;
}

function resolvePartBookDisplay(part) {
  const cleanPdf = (part.pdfFile || "").trim();
  const cleanCover = (part.coverImage || "").trim() || "assets/ustad-e-mohotram.jpg";

  if (cleanPdf) {
    return `
    <div class="part-book-box">
      <div class="part-cover-frame" style="padding: 1px; border: 1px solid var(--gold); border-radius: 4px; box-sizing: border-box;">
        <img
          src="${cleanCover}"
          alt="${part.partName} Cover Image"
          class="part-cover-img"
          style="display: block; width: 100%; height: 120px; margin: 0; border-radius: 2px; object-fit: cover; border: none;"
        />
      </div>
      <small class="book-path-hint">${part.partName} Cover (PDF pending)</small>
    </div>
  `;
  }

  return `
    <div class="part-book-box">
      <img src="${cleanCover}" alt="${part.partName} Cover Image" class="part-cover-img" />
      <small class="book-path-hint">${part.partName} Cover (PDF pending)</small>
    </div>
  `;
}

function renderPartsCards(parts, langName) {
  if (!Array.isArray(parts) || parts.length === 0) return "";

  const cards = parts
    .map((part) => {
      const pageItemsHtml = (part.pages || [])
        .map((pg, idx) => {
          const displayLabel = formatPartPageLabel(part, pg, idx);
          const href = typeof pg === "object" && pg.href ? pg.href : "#";
          return `
            <a class="page-chip page-chip-link" href="${href}">
              ${displayLabel} &rarr;
            </a>
          `;
        })
        .join("");

      return `
        <article class="part-card">
          <div class="part-card-head">
            <h4>${part.partName}</h4>
            <span class="lang-tag">${langName || "General"}</span>
          </div>
          <div class="part-pages-wrap">
            ${pageItemsHtml}
          </div>
          ${resolvePartBookDisplay(part)}
        </article>
      `;
    })
    .join("");

  return `
    <div class="section-heading">PARTS &amp; HTML PAGES (${langName || "Selected Language"})</div>
    <div class="parts-grid">${cards}</div>
  `;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderTopicOverviewLink(topicConfig) {
  const overview = topicConfig && topicConfig.topicHref;
  if (!overview || !overview.href) return "";

  const safeHref = String(overview.href).trim().replace(/"/g, "&quot;");
  const safeLabel = escapeHtml(String(overview.label || "View Overview").trim());

  return `<a class="pill-link topic-overview-link" href="${safeHref}">${safeLabel}</a>`;
}

function renderWhatsappGistSidebar(gist) {
  const itemsHtml = (gist.items || [])
    .map((item) => {
      const detailsHtml = (item.details || [])
        .map((d) => `<li>${escapeHtml(d)}</li>`)
        .join("");

      return `
        <article class="right-pdf-item gist-item-card gist-column-card">
          <div class="right-pdf-title">${escapeHtml(item.number)}. ${escapeHtml(item.shortTitle)}</div>
          <div class="gist-full-title"><strong>Title:</strong> ${escapeHtml(item.title)}</div>
          <ul class="gist-details-list">${detailsHtml}</ul>
          <a class="pill-link active-pill" href="${escapeHtml(item.href)}">
            ${escapeHtml(item.linkLabel || "Open HTML Page")} &rarr;
          </a>
        </article>
      `;
    })
    .join("");

  return `
    <section class="right-pdf-inner-block gist-multi-column-section">
      <div class="section-heading" style="margin-top: 0;">${escapeHtml(gist.heading || "DAURA-E-TAFSEER WHATSAPP GIST (2024–2026)")}</div>
      ${gist.intro ? `<p class="right-pdf-desc">${escapeHtml(gist.intro)}</p>` : ""}
      <div class="gist-items-grid">${itemsHtml}</div>
    </section>
  `;
}

function renderPartOnlyPdfSidebar(parts, topicConfig) {
  if (topicConfig && topicConfig.whatsappGist) {
    return renderWhatsappGistSidebar(topicConfig.whatsappGist);
  }

  // Only collects PDFs from Part 1 and Part 2 (no session-level PDF)
  const partPdfs = (parts || []).filter(
    (p) => p.pdfFile && p.pdfFile.trim() !== ""
  );

  if (partPdfs.length === 0) {
    return `
      <aside class="right-pdf-inner-block">
        <div class="section-heading" style="margin-top: 0;">PART PDF BOOKS</div>
        <p class="right-pdf-desc">
          No session PDF exists for Tafseer. PDFs are attached per part (Part 1 &amp; Part 2) and show cover images until linked.
        </p>
      </aside>
    `;
  }

  const itemsHtml = partPdfs
    .map(
      (p) => `
      <div class="right-pdf-item">
        <div class="right-pdf-title">${p.partName} PDF</div>
        <a class="pill-link active-pill" href="${p.pdfFile.trim()}" target="_blank" rel="noopener">
          Open ${p.partName} PDF &rarr;
        </a>
      </div>
    `
    )
    .join("");

  return `
    <aside class="right-pdf-inner-block">
      <div class="section-heading" style="margin-top: 0;">PART PDF BOOKS</div>
      <div class="right-pdf-list">${itemsHtml}</div>
    </aside>
  `;
}

function initArchivePage() {
  const topicParam = getQueryParam("topic") || "Tafseer";
  const langParam = getQueryParam("lang") || "English";

  const breadcrumbBar = document.getElementById("breadcrumbBar");
  const activeMeta = document.getElementById("activeMeta");
  const dynamicSections = document.getElementById("dynamicSections");

  const topicConfig = findTopicConfig(topicParam);
  const parts = getPartsForTopicAndLang(topicConfig, langParam);
  const extraTopic = extraArchiveData[topicParam] || {};
  const extraLang = extraTopic[langParam] || {};

  const availableLangs = (topicConfig && topicConfig.languages) || [];
  const langSwitcherHtml = availableLangs
    .map((l) => {
      const isCurrent = l.label.toLowerCase() === langParam.toLowerCase();
      return `<a class="pill-link ${isCurrent ? "active-pill" : ""}" href="${l.href}">${l.label}</a>`;
    })
    .join("");
  const topicOverviewHtml = renderTopicOverviewLink(topicConfig);

  breadcrumbBar.innerHTML = `
    <a href="index.html">Scholar Hub</a>
    <span>/</span>
    <span>${topicParam}</span>
    <span>/</span>
    <span>${langParam}</span>
  `;

  activeMeta.innerHTML = `
    <h2>${topicParam} — ${langParam}</h2>
    <p>${extraLang.summary || "Session parts, HTML pages, and part-specific PDFs."}</p>
    ${
      langSwitcherHtml || topicOverviewHtml
        ? `<div class="lang-switcher-row">${langSwitcherHtml}${topicOverviewHtml}</div>`
        : ""
    }
  `;

  const mainHtml = parts.length > 0
    ? renderPartsCards(parts, langParam)
    : `<div class="empty-note">No parts found for <strong>${topicParam}</strong> (${langParam}).</div>`;

  const hasWhatsappGist = Boolean(topicConfig && topicConfig.whatsappGist);
  const gistSectionHtml = hasWhatsappGist
    ? renderWhatsappGistSidebar(topicConfig.whatsappGist)
    : "";

  dynamicSections.innerHTML = `
    <div class="inner-content-split">
      <div class="inner-main-column">${mainHtml}</div>
      ${hasWhatsappGist ? "" : renderPartOnlyPdfSidebar(parts, topicConfig)}
    </div>
    ${gistSectionHtml}
  `;
}

initArchivePage();