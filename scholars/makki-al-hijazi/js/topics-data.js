/**
 * Topics, Languages & Per-Language Parts Configuration
 * Self-contained renderer in topics-data.js so index.html and scholar-theme.css
 * do not require any edits.
 */
const scholarTopicsConfig = {
  layer1: [
    {
      topic: "Qisas-ul-Anbiya: Stories of Prophets",
      languages: [
        { label: "English", href: "archive.html?topic=Qisas-ul-Anbiya&lang=English" },
        { label: "Arabic", href: "archive.html?topic=Qisas-ul-Anbiya&lang=Arabic" },
        { label: "Urdu", href: "archive.html?topic=Qisas-ul-Anbiya&lang=Urdu" }
      ],
      partsByLanguage: {
        English: [
          {
            partName: "Part 1",
            pages: [
              { partPrefix: "Part 1", title: "Intro page", href: "HTM-Files/Part1/English/Qisas-ul-Anbiya__Stories_of_Prophets%20Intro%20English.html" },
              { partPrefix: "Part 1", title: "Part 1' Framework", href: "HTM-Files/Part1/English/Qisas-ul-Anbiya__Stories_of_Prophets%20Part%201%20English.html" }
            ],
            pdfFile: "",
            coverImage: "assets/EngliashBook1.png"
          }
        ],
        Arabic: [
          {
            partName: "Part 1",
            pages: [
              { partPrefix: "Part 1", title: "Intro page", href: "HTM-Files/Part1/Arabic/Qisas-ul-Anbiya__Stories_of_Prophets%20Intro%20Arabic.html" },
              { partPrefix: "Part 1", title: "The 'Qalbi' Framework", href: "HTM-Files/Part1/Arabic/Qisas-ul-Anbiya__Stories_of_Prophets%20Part%201%20Arabic.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Arabic-Book1.png"
          }
        ],
        Urdu: [
          {
            partName: "Part 1",
            pages: [
              { partPrefix: "Part 1", title: "Intro page", href: "HTM-Files/Part1/Urdu/Qisas-ul-Anbiya__Stories_of_Prophets%20Intro%20Urdu.html" },
              { partPrefix: "Part 1", title: "The 'Qalbi' Framework", href: "HTM-Files/Part1/Urdu/Qisas-ul-Anbiya__Stories_of_Prophets%20Part%201%20Urdu.html" }
            ],
            pdfFile: "",
            coverImage: "assets/Malayalam-Book1.png"
          }
        ]
      }
    }
  ],
  layer2: []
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