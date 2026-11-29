/**
 * Topics, Languages & Hyperlinks for Mufti Taqi Usmani (DB)
 * - Layer 1 (Inner): 7 topic circles placed at steps of (360 / 7) deg.
 * - Layer 2 (Outer): 7 topic circles offset by (360 / 14) deg so consecutive
 *   layers never align radially.
 */
const scholarTopicsConfig = {
  layer1: [
    {
      topic: "Eham Naseehaten",
      languages: [
        { label: "Urdu", href: "languages/naseehaten-ur.html" },
        { label: "English", href: "languages/naseehaten-en.html" },
        { label: "Arabic", href: "languages/naseehaten-ar.html" }
      ]
    },
    {
      topic: "Islah-e-Nafs",
      languages: [
        { label: "Urdu", href: "languages/islah-nafs-ur.html" },
        { label: "English", href: "languages/islah-nafs-en.html" }
      ]
    },
    {
      topic: "Tazkiyah & Dhikr",
      languages: [
        { label: "Urdu", href: "languages/tazkiyah-dhikr-ur.html" },
        { label: "English", href: "languages/tazkiyah-dhikr-en.html" }
      ]
    },
    {
      topic: "Talib-e-Ilm Adab",
      languages: [
        { label: "Urdu", href: "languages/talib-ilm-ur.html" },
        { label: "English", href: "languages/talib-ilm-en.html" }
      ]
    },
    {
      topic: "Quran & Hadith",
      languages: [
        { label: "Urdu", href: "languages/quran-hadith-ur.html" },
        { label: "English", href: "languages/quran-hadith-en.html" }
      ]
    },
    {
      topic: "Suhbat-e-Ahlillah",
      languages: [
        { label: "Urdu", href: "languages/suhbat-ur.html" },
        { label: "English", href: "languages/suhbat-en.html" }
      ]
    },
    {
      topic: "Sabr & Tawakkul",
      languages: [
        { label: "Urdu", href: "languages/sabr-tawakkul-ur.html" },
        { label: "English", href: "languages/sabr-tawakkul-en.html" }
      ]
    }
  ],
  layer2: [
    {
      topic: "Islamic Finance",
      languages: [
        { label: "English", href: "languages/finance-en.html" },
        { label: "Urdu", href: "languages/finance-ur.html" }
      ]
    },
    {
      topic: "Family & Tarbiyah",
      languages: [
        { label: "Urdu", href: "languages/family-tarbiyah-ur.html" },
        { label: "English", href: "languages/family-tarbiyah-en.html" }
      ]
    },
    {
      topic: "Current Challenges",
      languages: [
        { label: "Urdu", href: "languages/challenges-ur.html" },
        { label: "English", href: "languages/challenges-en.html" }
      ]
    },
    {
      topic: "Ramadan Reminders",
      languages: [
        { label: "Urdu", href: "languages/ramadan-ur.html" },
        { label: "English", href: "languages/ramadan-en.html" }
      ]
    },
    {
      topic: "Writing & Pen",
      languages: [
        { label: "Urdu", href: "languages/writing-pen-ur.html" },
        { label: "English", href: "languages/writing-pen-en.html" }
      ]
    },
    {
      topic: "Seerah Lessons",
      languages: [
        { label: "Urdu", href: "languages/seerah-lessons-ur.html" },
        { label: "English", href: "languages/seerah-lessons-en.html" }
      ]
    },
    {
      topic: "Life & Aakhirah",
      languages: [
        { label: "Urdu", href: "languages/life-aakhirah-ur.html" },
        { label: "English", href: "languages/life-aakhirah-en.html" }
      ]
    }
  ]
};

function createTopicCircle(item, angleDeg, radiusPct, svgRadius, isOuterLayer) {
  const center = 430; // SVG viewBox center (860x860)
  const angleRad = (angleDeg * Math.PI) / 180;

  const connectorLines = document.getElementById("connectorLines");
  if (connectorLines) {
    const x2 = center + svgRadius * Math.cos(angleRad);
    const y2 = center + svgRadius * Math.sin(angleRad);
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", center);
    line.setAttribute("y1", center);
    line.setAttribute("x2", x2.toFixed(1));
    line.setAttribute("y2", y2.toFixed(1));
    line.setAttribute("class", "connector-line");
    connectorLines.appendChild(line);
  }

  const circleEl = document.createElement("div");
  circleEl.className = isOuterLayer
    ? "topic-circle outer-layer-node"
    : "topic-circle";
  circleEl.tabIndex = 0;

  const leftPct = 50 + radiusPct * Math.cos(angleRad);
  const topPct = 50 + radiusPct * Math.sin(angleRad);
  circleEl.style.left = `${leftPct}%`;
  circleEl.style.top = `${topPct}%`;

  const linksHtml = item.languages
    .map((lang) => `<li><a href="${lang.href}">${lang.label}</a></li>`)
    .join("");

  circleEl.innerHTML = `
    <span class="topic-label">${item.topic}</span>
    <span class="topic-layer-tag">${item.languages.length} Lang</span>
    <div class="language-popover" role="region" aria-label="${item.topic} languages">
      <div class="popover-title">${item.topic}</div>
      <ul class="language-links">${linksHtml}</ul>
    </div>
  `;

  return circleEl;
}

function renderScholarTopicLayers() {
  const topicsLayer = document.getElementById("topicsLayer");
  const connectorLines = document.getElementById("connectorLines");
  if (!topicsLayer) return;

  topicsLayer.innerHTML = "";
  if (connectorLines) connectorLines.innerHTML = "";

  const countPerLayer = 7;
  const stepDeg = 360 / countPerLayer; // 51.4285... deg
  const staggerOffsetDeg = 360 / (countPerLayer * 2); // 25.7142... deg offset for Layer 2

  // Layer 1 (Inner Circle): 7 topics
  scholarTopicsConfig.layer1.slice(0, countPerLayer).forEach((item, idx) => {
    const angle = -90 + idx * stepDeg;
    const node = createTopicCircle(item, angle, 28.5, 245, false);
    topicsLayer.appendChild(node);
  });

  // Layer 2 (Outer Circle): 7 topics offset by half a step so consecutive layers never align
  scholarTopicsConfig.layer2.slice(0, countPerLayer).forEach((item, idx) => {
    const angle = -90 + staggerOffsetDeg + idx * stepDeg;
    const node = createTopicCircle(item, angle, 42.4, 365, true);
    topicsLayer.appendChild(node);
  });
}

renderScholarTopicLayers();