/**
 * 7 Scholars Configuration
 * - Each scholar has a dedicated folder in `scholars/<folder>/`
 * - `url`: Set to `"scholars/<folder>/index.html"` for an active link,
 *          or `null` / `""` to render as non-clickable plain text.
 * - `avatar`: Path to circular icon/photo inside the scholar's folder.
 *             If the image file isn't added yet, `initials` renders automatically.
 */
const scholarsData = [
  {
    name: "Mufti Taqi Usmani (DB)",
    topic: "Eham Naseehaten",
    initials: "TU",
    avatar: "scholars/mufti-taqi-usmani/assets/mufti-taqi-usmani-sahab.png",
    url: null //"scholars/mufti-taqi-usmani/index.html" 
  },
  {
    name: "Shaikh Humayun Hanif (DB)",
    topic: "Islahi or usool e ishq Bayanat",
    initials: "HH",
    avatar: "scholars/shaikh-humayun-hanif/assets/Creating_icon_with_text_604b5f5b_2K.png",
    url: null //"scholars/shaikh-humayun-hanif/index.html"
  },
  {
    name: "Maulana Shams ur Rehman (DB)",
    topic: "Islahi or usool e ishq Bayanat",
    initials: "SR",
    avatar: "scholars/maulana-shams-ur-rehman/assets/Icon_design_for_religious_lecture_de8c4bcf_2K.jpg",
    url: null // Plain text (no link yet)
  },
  {
    name: "Mufti Syed Hisham Al-Maghrabi (DB)",
    topic: "Quran Tafseer, Arabic & Bayanat",
    initials: "HM",
    avatar: "scholars/mufti-syed-hisham-al-maghrabi/assets/ustad-e-mohotram.jpg",
    url: "scholars/mufti-syed-hisham-al-maghrabi/index.html"
  },
  {
    name: "Muallima Umme Zeeshan",
    topic: "Heart Model and Aham naseehaten",
    initials: "UZ",
    avatar: "scholars/muallima-umme-zeeshan/assets/mullima-appa.jpg",
    url: "scholars/muallima-umme-zeeshan/index.html"
  },
  {
    name: "Makki Al Hijazi",
    topic: "Stories of kasasul ambiya, seerat un nabi and shaba shabiyat",
    initials: "MH",
    avatar: "scholars/makki-al-hijazi/assets/makki-al-hijazi.jpg",
    url: null //"scholars/makki-al-hijazi/index.html"
  },
  {
    name: "Qazi-e-Shahar Bhopal Mushtaq Ali Nadwi Sahib DB",
    topic: "Eham Naseehaten",
    initials: "MN",
    avatar: "scholars/qazi-mushtaq-ali-nadwi/assets/Icon-shahar-kazi-bhopal.jpg",
    url: "scholars/qazi-mushtaq-ali-nadwi/index.html"
  }
];

let isNavigating = false;

/**
 * Animates the clicked node toward the center while increasing its size,
 * then navigates to the target page.
 */
function handleNodeTransition(event, targetUrl, nodeElement) {
  event.preventDefault();
  if (isNavigating) return;
  isNavigating = true;

  // Dim center coin and fade out all other nodes
  const coinStage = document.getElementById("coinStage");
  if (coinStage) coinStage.classList.add("dimmed");

  document.querySelectorAll(".scholar-node").forEach((el) => {
    if (el !== nodeElement) {
      el.classList.add("fade-out");
    }
  });

  document.querySelectorAll(".connector-path").forEach((line) => {
    line.style.opacity = "0";
  });

  // Move clicked node to center and enlarge
  nodeElement.classList.add("moving-to-center");

  // Navigate after the 900ms center-zoom animation completes
  setTimeout(() => {
    window.location.href = targetUrl;
  }, 900);
}

function renderCircularHub() {
  const orbitContainer = document.getElementById("orbitNodes");
  const connectorGroup = document.getElementById("connectorGroup");
  const directoryList = document.getElementById("directoryList");

  if (!orbitContainer || !connectorGroup || !directoryList) return;

  orbitContainer.innerHTML = "";
  connectorGroup.innerHTML = "";
  directoryList.innerHTML = "";

  const total = scholarsData.length;
  const center = 340; // Matches SVG viewBox 680x680
  const radiusSVG = 255;
  const radiusPercent = 37.5;

  scholarsData.forEach((scholar, index) => {
    const angleDeg = -90 + (360 / total) * index;
    const angleRad = (angleDeg * Math.PI) / 180;

    const hasLink = Boolean(scholar.url && scholar.url.trim() !== "");

    // 1. Draw SVG Connector Line
    const x2 = center + radiusSVG * Math.cos(angleRad);
    const y2 = center + radiusSVG * Math.sin(angleRad);

    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", center);
    line.setAttribute("y1", center);
    line.setAttribute("x2", x2.toFixed(1));
    line.setAttribute("y2", y2.toFixed(1));
    line.setAttribute(
      "class",
      hasLink ? "connector-path" : "connector-path inactive-line"
    );
    connectorGroup.appendChild(line);

    // 2. Build Circular Node (<a> if active URL, <span> plain text if no URL)
    const nodeEl = document.createElement(hasLink ? "a" : "span");
    nodeEl.className = "scholar-node";

    const leftPct = 50 + radiusPercent * Math.cos(angleRad);
    const topPct = 50 + radiusPercent * Math.sin(angleRad);
    nodeEl.style.left = `${leftPct}%`;
    nodeEl.style.top = `${topPct}%`;

    // Circular Avatar with automatic monogram fallback if avatar.jpg is not present yet
    const avatarWrapper = document.createElement("div");
    avatarWrapper.className = "node-avatar";

    const img = document.createElement("img");
    img.src = scholar.avatar;
    img.alt = scholar.name;
    img.onerror = function () {
      avatarWrapper.innerHTML = `<div class="avatar-fallback">${scholar.initials}</div>`;
    };
    avatarWrapper.appendChild(img);

    // Name & Topic Label
    const labelDiv = document.createElement("div");
    labelDiv.className = "node-label";
    labelDiv.innerHTML = `
      <div class="node-name">${scholar.name}</div>
      <div class="node-topic">${scholar.topic}</div>
    `;

    nodeEl.appendChild(avatarWrapper);
    nodeEl.appendChild(labelDiv);

    if (hasLink) {
      nodeEl.href = scholar.url;
      nodeEl.title = `Enter ${scholar.name} — ${scholar.topic}`;
      nodeEl.addEventListener("click", (e) =>
        handleNodeTransition(e, scholar.url, nodeEl)
      );
    }

    orbitContainer.appendChild(nodeEl);

    // 3. Populate Right-Hand Directory Panel
    const listItem = document.createElement("li");
    if (hasLink) {
      const sideLink = document.createElement("a");
      sideLink.href = scholar.url;
      sideLink.innerHTML = `<span>${scholar.name}</span> <strong>&rarr;</strong>`;
      sideLink.addEventListener("click", (e) =>
        handleNodeTransition(e, scholar.url, nodeEl)
      );
      listItem.appendChild(sideLink);
    } else {
      listItem.innerHTML = `<span>${scholar.name} <small>(Soon)</small></span>`;
    }
    directoryList.appendChild(listItem);
  });
}

// Execute immediately so nodes always appear reliably
renderCircularHub();