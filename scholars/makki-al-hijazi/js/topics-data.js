/**
 * Topics, Languages & Hyperlinks for Makki Al Hijazi
 * - Layer 1 (Inner): 7 topic circles placed at steps of (360 / 7) deg.
 * - Layer 2 (Outer): 7 topic circles offset by (360 / 14) deg so consecutive
 *   layers never align radially.
 */
const scholarTopicsConfig = {
  layer1: [
    {
      topic: "Kasasul Ambiya",
      languages: [
        { label: "English", href: "languages/kasasul-ambiya-en.html" },
        { label: "Urdu", href: "languages/kasasul-ambiya-ur.html" },
        { label: "Arabic", href: "languages/kasasul-ambiya-ar.html" }
      ]
    },
    {
      topic: "Seerat un Nabi",
      languages: [
        { label: "English", href: "languages/seerat-en.html" },
        { label: "Urdu", href: "languages/seerat-ur.html" }
      ]
    },
    {
      topic: "Shaba Shabiyat",
      languages: [
        { label: "English", href: "languages/shaba-shabiyat-en.html" },
        { label: "Urdu", href: "languages/shaba-shabiyat-ur.html" }
      ]
    },
    {
      topic: "Prophetic Trials",
      languages: [
        { label: "English", href: "languages/prophetic-trials-en.html" },
        { label: "Urdu", href: "languages/prophetic-trials-ur.html" }
      ]
    },
    {
      topic: "Stories of Companions",
      languages: [
        { label: "English", href: "languages/companions-stories-en.html" },
        { label: "Urdu", href: "languages/companions-stories-ur.html" }
      ]
    },
    {
      topic: "Makkah & Madinah",
      languages: [
        { label: "English", href: "languages/makkah-madinah-en.html" },
        { label: "Arabic", href: "languages/makkah-madinah-ar.html" }
      ]
    },
    {
      topic: "Faith & Conviction",
      languages: [
        { label: "English", href: "languages/faith-conviction-en.html" },
        { label: "Urdu", href: "languages/faith-conviction-ur.html" }
      ]
    }
  ],
  layer2: [
    {
      topic: "Nabi Adam (AS)",
      languages: [
        { label: "English", href: "languages/adam-en.html" },
        { label: "Urdu", href: "languages/adam-ur.html" }
      ]
    },
    {
      topic: "Nabi Nuh (AS)",
      languages: [
        { label: "English", href: "languages/nuh-en.html" },
        { label: "Urdu", href: "languages/nuh-ur.html" }
      ]
    },
    {
      topic: "Nabi Ibrahim (AS)",
      languages: [
        { label: "English", href: "languages/ibrahim-en.html" },
        { label: "Urdu", href: "languages/ibrahim-ur.html" }
      ]
    },
    {
      topic: "Nabi Yusuf (AS)",
      languages: [
        { label: "English", href: "languages/yusuf-en.html" },
        { label: "Urdu", href: "languages/yusuf-ur.html" }
      ]
    },
    {
      topic: "Nabi Musa (AS)",
      languages: [
        { label: "English", href: "languages/musa-en.html" },
        { label: "Urdu", href: "languages/musa-ur.html" }
      ]
    },
    {
      topic: "Hikmah in Stories",
      languages: [
        { label: "English", href: "languages/hikmah-stories-en.html" },
        { label: "Urdu", href: "languages/hikmah-stories-ur.html" }
      ]
    },
    {
      topic: "Night Reflections",
      languages: [
        { label: "English", href: "languages/night-reflections-en.html" },
        { label: "Urdu", href: "languages/night-reflections-ur.html" }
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