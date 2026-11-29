/**
 * Starter Topics, Languages & Per-Language Parts Template
 * Paste into any scholar folder and customize topics, languages, parts, and HTM-Files paths.
 */
const scholarTopicsConfig = {
  layer1: [
    {
      topic: "Juma-bayanat",
      languages: [
        { label: "English", href: "archive.html?topic=Juma-bayanat&lang=English" },
        { label: "Urdu", href: "archive.html?topic=Juma-bayanat&lang=Urdu" },
        { label: "Roman English", href: "archive.html?topic=Juma-bayanat&lang=RomanEnglish" }
      ],
      partsByLanguage: {
        English: [
          {
            partName: "Part 1-Islam’s Universal Framework for Rights, Social Reform, and Mutual Support",
            pages: [
              { partPrefix: "Part 1", title: "Intro page - Mausherat", href: "HTM-Files/JUmabayn-Masherat/English/BhopalShaharKaziBayanat%20Intor.html" },
              { partPrefix: "Part 1", title: "23 Sep-Etiquette of Hospitality", href: "HTM-Files/JUmabayn-Masherat/English/BhopalShaharKaziBayanat.html" },
              { partPrefix: "Part 1", title: "29 Sep-Universal Human Brotherhood", href: "HTM-Files/JUmabayn-Masherat/English/BhopalShaharKaziBayanat%2029%20October%202026.html" },
              { partPrefix: "Part 1", title: "9 Nov-Rights of Animals", href: "HTM-Files/JUmabayn-Masherat/English/BhopalShaharKaziBayanat%206%20November%202026.html" },
              { partPrefix: "Part 1", title: "13 Nov-Welfare of Orphans", href: "HTM-Files/JUmabayn-Masherat/English/BhopalShaharKaziBayanat%20Nov%2013.html" },
              { partPrefix: "Part 1", title: "20 Nov-Dignity of Widows", href: "HTM-Files/JUmabayn-Masherat/English/BhopalShaharKaziBayanat%20Nov%2020.html" },
              { partPrefix: "Part 1", title: "27 Nov-Needy & Social Welfare System", href: "HTM-Files/JUmabayn-Masherat/English/BhopalShaharKaziBayanat%2027%20Nov.html" },
              
            ],
            pdfFile: "", // Optional PDF URL/path; if empty, coverImage is displayed
            coverImage: "assets/EnglishBook1.jpg"
          }
        ],
        Urdu: [
          {
            partName: "Part 1-Islam’s Universal Framework for Rights, Social Reform, and Mutual Support",
            pages: [
              { partPrefix: "Part 1", title: "Intro page - Mausherat", href: "HTM-Files/JUmabayn-Masherat/Urdu/BhopalShaharKaziBayanat%20Intro.html" },
              { partPrefix: "Part 1", title: "23 Sep-Etiquette of Hospitality", href: "HTM-Files/JUmabayn-Masherat/Urdu/BhopalShaharKaziBayanat%20(1).html" },
              { partPrefix: "Part 1", title: "29 Sep-Universal Human Brotherhood", href: "HTM-Files/JUmabayn-Masherat/Urdu/BhopalShaharKaziBayanat%2029%20October%202026.html" },
              { partPrefix: "Part 1", title: "9 Nov-Rights of Animals", href: "HTM-Files/JUmabayn-Masherat/Urdu/BhopalShaharKaziBayanat%209%20Nov.html" },
              { partPrefix: "Part 1", title: "13 Nov-Welfare of Orphans", href: "HTM-Files/JUmabayn-Masherat/Urdu/BhopalShaharKaziBayanat%20Nov%2013.html" },
              { partPrefix: "Part 1", title: "20 Nov-Dignity of Widows", href: "HTM-Files/JUmabayn-Masherat/Urdu/BhopalShaharKaziBayanat%20Nov%2020.html" },
              { partPrefix: "Part 1", title: "27 Nov-Needy & Social Welfare System", href: "HTM-Files/JUmabayn-Masherat/Urdu/BhopalShaharKaziBayanat%20Nov%2027.html" },
              
            ],
            pdfFile: "",
            coverImage: "assets/UrduBook1.jpg"
          }
        ],
        RomanEnglish: [
          {
            partName: "Part 1-Islam’s Universal Framework for Rights, Social Reform, and Mutual Support",
            pages: [
              { partPrefix: "Part 1", title: "Intro page - Mausherat", href: "HTM-Files/JUmabayn-Masherat/Roman%20English/BhopalShaharKaziBayanat%20Intro.html" },
              { partPrefix: "Part 1", title: "23 Sep-Etiquette of Hospitality", href: "HTM-Files/JUmabayn-Masherat/Roman%20English/BhopalShaharKaziBayanat%202.html" },
              { partPrefix: "Part 1", title: "29 Sep-Universal Human Brotherhood", href: "HTM-Files/JUmabayn-Masherat/Roman%20English/BhopalShaharKaziBayanat%2029%20October%202026.html" },
              { partPrefix: "Part 1", title: "9 Nov-Rights of Animals", href: "HTM-Files/JUmabayn-Masherat/Roman%20English/BhopalShaharKaziBayanat%20Nov%2009.html" },
              { partPrefix: "Part 1", title: "13 Nov-Welfare of Orphans", href: "HTM-Files/JUmabayn-Masherat/Roman%20English/BhopalShaharKaziBayanat%20Nov%2013.html" },
              { partPrefix: "Part 1", title: "20 Nov-Dignity of Widows", href: "HTM-Files/JUmabayn-Masherat/Roman%20English/BhopalShaharKaziBayanat%20Nov%2020.html" },
              { partPrefix: "Part 1", title: "27 Nov-Needy & Social Welfare System", href: "HTM-Files/JUmabayn-Masherat/Roman%20English/BhopalShaharKaziBayanat%20Nov%2027.html" },
              
            ],
            pdfFile: "",
            coverImage: "assets/EnglishBook1.jpg"
          }
        ]
      }
    }
  ],
  layer2: [
  ]
};

function resolveTopicsContainer() {
  return (
    document.getElementById("topicsLayer") ||
    document.querySelector(".topics-layer") ||
    document.getElementById("hubStage") ||
    document.querySelector(".hub-stage") ||
    document.querySelector(".circular-workspace") ||
    null
  );
}

function resolveConnectorGroup() {
  const group = document.getElementById("connectorLines");
  if (group) return group;

  const svg =
    document.getElementById("hubSvg") ||
    document.querySelector(".hub-svg") ||
    document.querySelector("svg");
  if (!svg) return null;

  const created = document.createElementNS("http://www.w3.org/2000/svg", "g");
  created.setAttribute("id", "connectorLines");
  svg.appendChild(created);
  return created;
}

function createTopicCircle(item, angleDeg, radiusPct, svgRadius, isOuterLayer, connectorLines) {
  const center = 430;
  const angleRad = (angleDeg * Math.PI) / 180;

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

  circleEl.style.position = "absolute";
  circleEl.style.left = `${leftPct}%`;
  circleEl.style.top = `${topPct}%`;
  circleEl.style.transform = "translate(-50%, -50%)";
  circleEl.style.zIndex = isOuterLayer ? "12" : "11";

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
  const topicsLayer = resolveTopicsContainer();
  if (!topicsLayer) return false;

  const connectorLines = resolveConnectorGroup();

  topicsLayer.querySelectorAll(".topic-circle").forEach((el) => el.remove());
  if (connectorLines) connectorLines.innerHTML = "";

  const countPerLayer = 7;
  const stepDeg = 360 / countPerLayer;
  const staggerOffsetDeg = 360 / (countPerLayer * 2);

  scholarTopicsConfig.layer1.slice(0, countPerLayer).forEach((item, idx) => {
    const angle = -90 + idx * stepDeg;
    const node = createTopicCircle(item, angle, 28.5, 245, false, connectorLines);
    topicsLayer.appendChild(node);
  });

  scholarTopicsConfig.layer2.slice(0, countPerLayer).forEach((item, idx) => {
    const angle = -90 + staggerOffsetDeg + idx * stepDeg;
    const node = createTopicCircle(item, angle, 42.4, 365, true, connectorLines);
    topicsLayer.appendChild(node);
  });

  return true;
}

(function bootScholarTopics() {
  if (renderScholarTopicLayers()) return;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      renderScholarTopicLayers();
    });
  }

  window.addEventListener("load", () => {
    renderScholarTopicLayers();
  });
})();