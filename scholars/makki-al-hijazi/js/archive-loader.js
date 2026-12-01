/**
 * Dynamic Archive Loader
 * - Formats each HTML page item as "<Part>: <Title>" linking to `HTM-Files/*.html`
 * - Keeps PDFs strictly on Part 1 and Part 2 (no session-level PDF for Tafseer),
 *   falling back to `coverImage` when `pdfFile` is empty.
 */

const extraArchiveData = {
  "Qisas-ul-Anbiya: Stories of Prophets": {
    "English": {
      summary: "The 24-part *Qasas-ul-Anbiya* series by Maulana Makki Al Hijazi chronicles prophetic history from cosmic creation and Prophet Adam (عَلَيْهِ ٱلسَّلَامُ) to Prophet 'Isa (عَلَيْهِ ٱلسَّلَامُ) using Quranic verses and authentic Hadiths to fortify faith, impart moral lessons, and affirm monotheism."
    },
    "Arabic": {
      summary: "تُفصّل سلسلة 'قصص الأنبياء' المكونة من 24 جزءاً لمولانا مكي الحجازي التاريخ النبوي المبارك من بدء الخلق وآدم عليه السلام إلى عيسى عليه السلام استناداً إلى القرآن الكريم والسنة النبوية لتثبيت القلوب وتقرير التوحيد واستخلاص العبر الأخلاقية.۔"
    },
    "Urdu": {
      summary: "مولانا مکی الحجازی کا 24 حصوں پر مشتمل سلسلہ 'قصص الانبیاء' تخلیقِ کائنات اور حضرت آدمؑ سے لے کر حضرت عیسیٰؑ تک تمام انبیاء کرام کی مقدس تاریخ کو قرآنی آیات اور احادیثِ مبارکہ کی روشنی میں بیان کرتا ہے تاکہ توحید کو پختہ، دلوں کو ثابت قدم اور زندگی کو اخلاقی ہدایت فراہم کی جا سکے۔"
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

function renderPartOnlyPdfSidebar(parts) {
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
    ${langSwitcherHtml ? `<div class="lang-switcher-row">${langSwitcherHtml}</div>` : ""}
  `;

  const mainHtml = parts.length > 0
    ? renderPartsCards(parts, langParam)
    : `<div class="empty-note">No parts found for <strong>${topicParam}</strong> (${langParam}).</div>`;

  dynamicSections.innerHTML = `
    <div class="inner-content-split">
      <div class="inner-main-column">${mainHtml}</div>
      ${renderPartOnlyPdfSidebar(parts)}
    </div>
  `;
}

initArchivePage();