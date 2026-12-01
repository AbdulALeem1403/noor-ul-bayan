/**
 * NoorUlBayan Master Text-to-Speech (TTS) Reader
 * Supports: English, Arabic, Urdu, Malayalam
 * Modes: Full Page text or Selected text
 */
(function () {
  if (window.__noorTtsInitialized) return;
  window.__noorTtsInitialized = true;

  const LANG_MAP = {
    English: { codes: ["en-IN", "en-US", "en-GB", "en"], label: "English" },
    Arabic: { codes: ["ar-SA", "ar-EG", "ar"], label: "Arabic (العربية)" },
    Urdu: { codes: ["ur-PK", "ur-IN", "ur"], label: "Urdu (اردو)" },
    Malayalam: { codes: ["ml-IN", "ml"], label: "Malayalam (മലയാളം)" }
  };

  let isSpeaking = false;
  let speechQueue = [];
  let activeLangKey = detectPageLanguage();

  function detectPageLanguage() {
    const htmlLang = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (htmlLang.startsWith("ml")) return "Malayalam";
    if (htmlLang.startsWith("ur")) return "Urdu";
    if (htmlLang.startsWith("ar")) return "Arabic";
    if (htmlLang.startsWith("en")) return "English";

    const sampleText = (document.body ? document.body.innerText : "").slice(0, 1500);
    if (/[\u0D00-\u0D7F]/.test(sampleText)) return "Malayalam";
    if (/[\u0600-\u06FF]/.test(sampleText)) {
      return document.documentElement.dir === "rtl" ? "Arabic" : "Urdu";
    }
    return "English";
  }

  function pickVoice(langKey) {
    const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
    if (!voices.length) return null;

    const preferredCodes = (LANG_MAP[langKey] && LANG_MAP[langKey].codes) || ["en"];
    for (const code of preferredCodes) {
      const lower = code.toLowerCase();
      const exact = voices.find((v) => v.lang.toLowerCase() === lower);
      if (exact) return exact;
      const prefix = voices.find((v) => v.lang.toLowerCase().startsWith(lower.split("-")[0]));
      if (prefix) return prefix;
    }
    return null;
  }

  function splitIntoChunks(text, maxLen = 220) {
    const cleaned = text.replace(/\s+/g, " ").trim();
    if (!cleaned) return [];

    const sentences = cleaned.match(/[^.!?؟۔\n]+[.!?؟۔\n]*|[^.!?؟۔\n]+$/g) || [cleaned];
    const chunks = [];
    let current = "";

    for (const raw of sentences) {
      const part = raw.trim();
      if (!part) continue;
      if ((current + " " + part).trim().length <= maxLen) {
        current = (current + " " + part).trim();
      } else {
        if (current) chunks.push(current);
        if (part.length <= maxLen) {
          current = part;
        } else {
          for (let i = 0; i < part.length; i += maxLen) {
            chunks.push(part.slice(i, i + maxLen));
          }
          current = "";
        }
      }
    }
    if (current) chunks.push(current);
    return chunks;
  }

  function getFullPageText() {
    const container =
      document.querySelector("main") ||
      document.querySelector("article") ||
      document.body;
    if (!container) return "";

    const clone = container.cloneNode(true);
    clone
      .querySelectorAll("script, style, noscript, nav, footer, #noor-tts-bar")
      .forEach((el) => el.remove());

    return (clone.innerText || clone.textContent || "").replace(/\s+/g, " ").trim();
  }

  function getSelectedPageText() {
    const sel = window.getSelection ? window.getSelection().toString() : "";
    return sel.replace(/\s+/g, " ").trim();
  }

  function stopSpeaking(setStatusText) {
    speechQueue = [];
    isSpeaking = false;
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (setStatusText) {
      updateStatus(setStatusText);
    } else {
      updateStatus("Stopped");
    }
  }

  function speakNextChunk(langKey) {
    if (!isSpeaking || speechQueue.length === 0) {
      isSpeaking = false;
      updateStatus("Finished");
      return;
    }

    const textChunk = speechQueue.shift();
    const utterance = new SpeechSynthesisUtterance(textChunk);
    const langInfo = LANG_MAP[langKey] || LANG_MAP.English;
    const voice = pickVoice(langKey);

    utterance.lang = voice ? voice.lang : langInfo.codes[0];
    if (voice) utterance.voice = voice;

    utterance.onend = () => {
      if (isSpeaking) speakNextChunk(langKey);
    };

    utterance.onerror = () => {
      if (isSpeaking) speakNextChunk(langKey);
    };

    window.speechSynthesis.speak(utterance);
  }

  function startSpeakingText(text, modeLabel) {
    if (!("speechSynthesis" in window)) {
      updateStatus("Speech not supported in this browser");
      return;
    }

    const cleanText = (text || "").trim();
    if (!cleanText) {
      updateStatus(
        modeLabel === "Selected"
          ? "Highlight text on the page first"
          : "No readable text found on page"
      );
      return;
    }

    stopSpeaking();
    speechQueue = splitIntoChunks(cleanText);
    isSpeaking = true;
    updateStatus(`Reading ${modeLabel} (${activeLangKey})...`);
    speakNextChunk(activeLangKey);
  }

  function updateStatus(msg) {
    const el = document.getElementById("noor-tts-status");
    if (el) el.textContent = msg;
  }

  function injectStyles() {
    if (document.getElementById("noor-tts-style")) return;
    const style = document.createElement("style");
    style.id = "noor-tts-style";
    style.textContent = `
      .title-band #noor-tts-bar {
        grid-column: 1 / -1;
        justify-self: start;
        margin-top: 8px;
      }
      #noor-tts-bar {
        position: fixed;
        bottom: 16px;
        right: 16px;
        z-index: 99999;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        padding: 10px 14px;
        border-radius: 12px;
        background: #0b241b;
        color: #f8f4e8;
        border: 1px solid #d4af37;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 13px;
      }
      #noor-tts-bar select,
      #noor-tts-bar button {
        border-radius: 8px;
        border: 1px solid #d4af37;
        padding: 6px 10px;
        font-size: 13px;
        cursor: pointer;
      }
      #noor-tts-bar select {
        background: #133629;
        color: #f8f4e8;
      }
      #noor-tts-bar button {
        background: #d4af37;
        color: #071711;
        font-weight: 700;
      }
      #noor-tts-bar button.noor-tts-stop {
        background: transparent;
        color: #f8f4e8;
      }
      #noor-tts-bar button:hover {
        filter: brightness(1.08);
      }
      #noor-tts-status {
        font-size: 12px;
        color: #e6d59c;
        padding-left: 4px;
      }
    `;
    document.head.appendChild(style);
  }

  function injectToolbar() {
    if (document.getElementById("noor-tts-bar")) return;
    injectStyles();

    const headerTarget =
      document.querySelector("header .title-inner") ||
      document.querySelector("header");

    const bar = document.createElement("div");
    bar.id = "noor-tts-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Text to Speech Controls");

    const optionsHtml = Object.keys(LANG_MAP)
      .map(
        (key) =>
          `<option value="${key}" ${key === activeLangKey ? "selected" : ""}>${LANG_MAP[key].label}</option>`
      )
      .join("");

    bar.innerHTML = `
      <select id="noor-tts-lang" title="Select Language">${optionsHtml}</select>
      <button type="button" id="noor-tts-full">Listen Full Page</button>
      <button type="button" id="noor-tts-selected">Listen Selected Text</button>
      <button type="button" id="noor-tts-stop" class="noor-tts-stop">Stop</button>
      <span id="noor-tts-status">Ready</span>
    `;

    document.body.appendChild(bar);

    document.getElementById("noor-tts-lang").addEventListener("change", (e) => {
      activeLangKey = e.target.value;
      if (isSpeaking) {
        const currentText = speechQueue.join(" ");
        startSpeakingText(currentText, "Continued");
      }
    });

    document.getElementById("noor-tts-full").addEventListener("click", () => {
      startSpeakingText(getFullPageText(), "Full Page");
    });

    document.getElementById("noor-tts-selected").addEventListener("click", () => {
      startSpeakingText(getSelectedPageText(), "Selected");
    });

    document.getElementById("noor-tts-stop").addEventListener("click", () => {
      stopSpeaking("Stopped");
    });

    if (window.speechSynthesis && typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
      window.speechSynthesis.onvoiceschanged = () => {};
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectToolbar);
  } else {
    injectToolbar();
  }
})();