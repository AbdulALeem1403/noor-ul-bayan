/**
 * Topics, Languages & Hyperlinks for Maulana Shams ur Rehman (DB)
 * - Layer 1 (Inner): 7 topic circles placed at steps of (360 / 7) deg.
 * - Layer 2 (Outer): 7 topic circles offset by (360 / 14) deg so consecutive
 *   layers never align radially.
 */
const scholarTopicsConfig = {
  layer1: [
    {
      topic: "Islahi Bayanat",
      languages: [
        { label: "Urdu", href: "languages/islahi-bayanat-ur.html" },
        { label: "English", href: "languages/islahi-bayanat-en.html" }
      ]
    },
    {
      topic: "Usool e Ishq",
      languages: [
        { label: "Urdu", href: "languages/usool-e-ishq-ur.html" },
        { label: "English", href: "languages/usool-e-ishq-en.html" }
      ]
    },
    {
      topic: "Khanqah Adab",
      languages: [
        { label: "Urdu", href: "languages/khanqah-adab-ur.html" },
        { label: "English", href: "languages/khanqah-adab-en.html" }
      ]
    },
    {
      topic: "Tazkiyah-e-Qalb",
      languages: [
        { label: "Urdu", href: "languages/tazkiyah-qalb-ur.html" },
        { label: "English", href: "languages/tazkiyah-qalb-en.html" }
      ]
    },
    {
      topic: "Ishq-e-Rasool",
      languages: [
        { label: "Urdu", href: "languages/ishq-e-rasool-ur.html" },
        { label: "English", href: "languages/ishq-e-rasool-en.html" }
      ]
    },
    {
      topic: "Suhbat & Zikr",
      languages: [
        { label: "Urdu", href: "languages/suhbat-zikr-ur.html" },
        { label: "English", href: "languages/suhbat-zikr-en.html" }
      ]
    },
    {
      topic: "Islah-e-Nafs",
      languages: [
        { label: "Urdu", href: "languages/islah-nafs-ur.html" },
        { label: "English", href: "languages/islah-nafs-en.html" }
      ]
    }
  ],
  layer2: [
    {
      topic: "Masjid & Jamaat",
      languages: [
        { label: "Urdu", href: "languages/masjid-jamaat-ur.html" },
        { label: "English", href: "languages/masjid-jamaat-en.html" }
      ]
    },
    {
      topic: "Sabr & Rida",
      languages: [
        { label: "Urdu", href: "languages/sabr-rida-ur.html" },
        { label: "English", href: "languages/sabr-rida-en.html" }
      ]
    },
    {
      topic: "Ikhlas & Niyyah",
      languages: [
        { label: "Urdu", href: "languages/ikhlas-niyyah-ur.html" },
        { label: "English", href: "languages/ikhlas-niyyah-en.html" }
      ]
    },
    {
      topic: "Quran & Tazkiyah",
      languages: [
        { label: "Urdu", href: "languages/quran-tazkiyah-ur.html" },
        { label: "English", href: "languages/quran-tazkiyah-en.html" }
      ]
    },
    {
      topic: "Life & Taqwa",
      languages: [
        { label: "Urdu", href: "languages/life-taqwa-ur.html" },
        { label: "English", href: "languages/life-taqwa-en.html" }
      ]
    },
    {
      topic: "Spiritual Reminders",
      languages: [
        { label: "Urdu", href: "languages/spiritual-reminders-ur.html" },
        { label: "English", href: "languages/spiritual-reminders-en.html" }
      ]
    },
    {
      topic: "Majlis Bayanat",
      languages: [
        { label: "Urdu", href: "languages/majlis-bayanat-ur.html" },
        { label: "English", href: "languages/majlis-bayanat-en.html" }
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