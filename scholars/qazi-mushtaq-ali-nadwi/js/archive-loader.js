/**
 * Starter Dynamic Archive Loader Template
 * Paste into any scholar folder and customize `extraArchiveData` or `googleDrivePdfConfig`.
 */

const googleDrivePdfConfig = {
  enabled: false,
  apiKey: "",
  foldersByTopicLang: {}
};

const extraArchiveData = {
  "Juma-bayanat": {
    "English": {
      summary: "Sample English archive view — customize summaries, links, or PDFs per topic & language.",
      links: [
        {
          title: "Sample Lecture Page",
          description: "Open sample HTML lesson inside HTM-Files.",
          href: "HTM-Files/sample-lecture.html"
        }
      ],
      pdfFiles: []
    },
    "Urdu": {
      summary: "نمونہ اردو آرکائیو — ضرورت کے مطابق اپ ڈیٹ کریں۔",
      links: [
        {
          title: "نمونہ لیکچر صفحہ",
          description: "HTM-Files کے اندر نمونہ HTML صفحہ۔",
          href: "HTM-Files/sample-lecture.html"
        }
      ],
      pdfFiles: []
    },
    "Roman English": {
      summary: "أرشيف نموذجي باللغة العربية — يمكن تعديله حسب الحاجة.",
      links: [
        {
          title: "صفحة محاضرة نموذجية",
          description: "صفحة HTML نموذجية داخل HTM-Files.",
          href: "HTM-Files/sample-lecture.html"
        }
      ],
      pdfFiles: []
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
      <div class="part-book-box has-pdf">
        <a class="pill-link active-pill" href="${cleanPdf}" target="_blank" rel="noopener">
          ${part.partName} PDF Book &rarr;
        </a>
        <small class="book-path-hint">${cleanPdf}</small>
      </div>
    `;
  }

  return `
    <div class="part-book-box">
      <div class="part-cover-frame">
        <img src="${cleanCover}" alt="${part.partName} Cover Image" class="part-cover-img" />
      </div>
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

function renderLinkCards(links) {
  if (!Array.isArray(links) || links.length === 0) return "";
  const cards = links
    .map(
      (item) => `
      <a class="htm-card" href="${item.href}">
        <div class="htm-card-title">${item.title}</div>
        <div class="htm-card-desc">${item.description || "Open page in HTM-Files"}</div>
        <div class="htm-card-path">${item.href} &rarr;</div>
      </a>
    `
    )
    .join("");
  return `
    <div class="section-heading">HTM-FILES PAGES</div>
    <div class="htm-links-list">${cards}</div>
  `;
}

function renderRightInnerPdfBlock(parts, extraEntry) {
  const fromParts = (parts || [])
    .filter((p) => p.pdfFile && p.pdfFile.trim() !== "")
    .map((p) => ({
      title: `${p.partName} PDF`,
      description: "",
      href: p.pdfFile.trim()
    }));

  const fromExtra =
    extraEntry && Array.isArray(extraEntry.pdfFiles) ? extraEntry.pdfFiles : [];

  const allPdfs = [...fromParts, ...fromExtra];
  const fallbackCover =
    (parts && parts[0] && parts[0].coverImage) ||
    (extraEntry && extraEntry.coverImage) ||
    "assets/ustad-e-mohotram.jpg";

  if (allPdfs.length === 0) {
    return `
      <aside class="right-pdf-inner-block">
        <div class="section-heading" style="margin-top: 0;">PDF BOOK</div>
        <div class="part-book-box">
          <div class="part-cover-frame">
            <img src="${fallbackCover}" alt="Topic Cover" class="part-cover-img" />
          </div>
          <small class="book-path-hint">No PDF attached — showing cover image</small>
        </div>
      </aside>
    `;
  }

  const itemsHtml = allPdfs
    .map(
      (pdf) => `
      <div class="right-pdf-item">
        <div class="right-pdf-title">${pdf.title}</div>
        ${pdf.description ? `<div class="right-pdf-desc">${pdf.description}</div>` : ""}
        <a class="pill-link active-pill" href="${pdf.href}" target="_blank" rel="noopener">Open PDF &rarr;</a>
      </div>
    `
    )
    .join("");

  return `
    <aside class="right-pdf-inner-block">
      <div class="section-heading" style="margin-top: 0;">PDF FILES</div>
      <div class="right-pdf-list">${itemsHtml}</div>
    </aside>
  `;
}

function initArchivePage() {
  const topicParam = getQueryParam("topic") || "Sample Topic";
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
    <p>${extraLang.summary || "Lecture parts, HTML pages, and part-specific PDFs."}</p>
    ${langSwitcherHtml ? `<div class="lang-switcher-row">${langSwitcherHtml}</div>` : ""}
  `;

  let mainHtml = "";
  if (parts.length > 0) {
    mainHtml += renderPartsCards(parts, langParam);
  }
  if (Array.isArray(extraLang.links) && extraLang.links.length > 0) {
    mainHtml += renderLinkCards(extraLang.links);
  }
  if (!mainHtml) {
    mainHtml = `
      <div class="empty-note">
        No parts or links configured yet for <strong>${topicParam}</strong> (${langParam}).
      </div>
    `;
  }

  const hasSubTopics =
    Array.isArray(extraLang.subTopics) && extraLang.subTopics.length > 0;

  if (!hasSubTopics) {
    dynamicSections.innerHTML = `
      <div class="inner-content-split">
        <div class="inner-main-column">${mainHtml}</div>
        ${renderRightInnerPdfBlock(parts, extraLang)}
      </div>
    `;
  } else {
    dynamicSections.innerHTML = mainHtml;
  }
}

initArchivePage();