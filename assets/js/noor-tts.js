/**
 * NoorUlBayan Master Text-to-Speech (TTS) Reader
 * Supports: English, Arabic, Urdu, Malayalam
 * Modes: Full Page text or Selected text
 * Features:
 * - Docks cleanly inside header / .title-inner when present (or top bar fallback)
 * - Uses native voices when installed on the user's device
 * - Automatically falls back when Urdu/Malayalam voices are missing, including
 *   Urdu Perso-Arabic -> Devanagari/Roman transliteration for non-Urdu voices
 * - Safe speechSynthesis.cancel() timing and retry fallback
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
  let cachedVoices = [];
  let cancelTimer = null;
  let speakTimer = null;
  let activeLangKey = detectPageLanguage();

  function refreshVoices() {
    if ("speechSynthesis" in window) {
      const list = window.speechSynthesis.getVoices();
      if (Array.isArray(list) && list.length > 0) {
        cachedVoices = list;
      }
    }
    return cachedVoices;
  }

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
    const voices = refreshVoices();
    if (!voices.length) {
      return { voice: null, matchedLang: false };
    }

    const preferredCodes = (LANG_MAP[langKey] && LANG_MAP[langKey].codes) || ["en"];

    for (const code of preferredCodes) {
      const normalizedTarget = code.toLowerCase().replace("_", "-");
      const exact = voices.find(
        (v) => (v.lang || "").toLowerCase().replace("_", "-") === normalizedTarget
      );
      if (exact) return { voice: exact, matchedLang: true };
    }

    for (const code of preferredCodes) {
      const prefix = code.toLowerCase().split("-")[0];
      const prefixMatch = voices.find((v) => {
        const vLang = (v.lang || "").toLowerCase().replace("_", "-");
        return vLang === prefix || vLang.startsWith(prefix + "-");
      });
      if (prefixMatch) return { voice: prefixMatch, matchedLang: true };
    }

    let fallback = null;
    if (langKey === "Malayalam" || langKey === "Urdu") {
      fallback =
        voices.find((v) => (v.lang || "").toLowerCase().startsWith("hi")) ||
        voices.find((v) => (v.lang || "").toLowerCase().startsWith("en")) ||
        voices.find((v) => (v.lang || "").toLowerCase().startsWith("ar")) ||
        voices[0];
    } else {
      fallback =
        voices.find((v) => (v.lang || "").toLowerCase().startsWith("en")) ||
        voices.find((v) => (v.lang || "").toLowerCase().startsWith("ar")) ||
        voices[0];
    }

    return { voice: fallback || null, matchedLang: false };
  }

  // Transliterate Urdu Perso-Arabic script to Devanagari so hi-IN voices can read it
  function urduToDevanagari(text) {
    const map = {
      "آ": "आ", "ا": "अ", "أ": "अ", "إ": "इ", "ب": "ब", "پ": "प",
      "ت": "त", "ٹ": "ट", "ث": "स", "ج": "ज", "چ": "च", "ح": "ह",
      "خ": "ख़", "د": "द", "ڈ": "ड", "ذ": "ज़", "ر": "र", "ڑ": "ड़",
      "ز": "ज़", "ژ": "झ़", "س": "स", "ش": "श", "ص": "स", "ض": "ज़",
      "ط": "त", "ظ": "ज़", "ع": "अ", "غ": "ग़", "ف": "फ़", "ق": "क़",
      "ک": "क", "ك": "क", "گ": "ग", "ل": "ल", "م": "म", "ن": "न",
      "ں": "ं", "و": "व", "ؤ": "ओ", "ہ": "ह", "ھ": "ह", "ۂ": "ह",
      "ء": "", "ی": "य", "ي": "य", "ئ": "इ", "ے": "े", "۔": "।", "،": ","
    };
    const stripDiacritics = /[\u064B-\u065F\u0670]/g;
    let out = "";
    const cleaned = text.replace(stripDiacritics, "");
    for (const ch of cleaned) {
      out += Object.prototype.hasOwnProperty.call(map, ch) ? map[ch] : ch;
    }
    return out.replace(/\s+/g, " ").trim();
  }

  // Transliterate Urdu Perso-Arabic script to Roman Urdu for en-* fallback voices
  function urduToRoman(text) {
    const map = {
      "آ": "aa", "ا": "a", "أ": "a", "إ": "i", "ب": "b", "پ": "p",
      "ت": "t", "ٹ": "t", "ث": "s", "ج": "j", "چ": "ch", "ح": "h",
      "خ": "kh", "د": "d", "ڈ": "d", "ذ": "z", "ر": "r", "ڑ": "r",
      "ز": "z", "ژ": "zh", "س": "s", "ش": "sh", "ص": "s", "ض": "z",
      "ط": "t", "ظ": "z", "ع": "a", "غ": "gh", "ف": "f", "ق": "q",
      "ک": "k", "ك": "k", "گ": "g", "ل": "l", "م": "m", "ن": "n",
      "ں": "n", "و": "o", "ؤ": "o", "ہ": "h", "ھ": "h", "ۂ": "h",
      "ء": "", "ی": "i", "ي": "i", "ئ": "i", "ے": "e", "۔": ".", "،": ","
    };
    const stripDiacritics = /[\u064B-\u065F\u0670]/g;
    let out = "";
    const cleaned = text.replace(stripDiacritics, "");
    for (const ch of cleaned) {
      out += Object.prototype.hasOwnProperty.call(map, ch) ? map[ch] : ch;
    }
    return out.replace(/\s+/g, " ").trim();
  }

  function prepareChunkForVoice(chunk, langKey, voice, matchedLang) {
    if (langKey !== "Urdu" || matchedLang || !voice) return chunk;
    const vLang = (voice.lang || "").toLowerCase();
    if (vLang.startsWith("hi")) {
      return urduToDevanagari(chunk);
    }
    if (vLang.startsWith("en")) {
      return urduToRoman(chunk);
    }
    return chunk;
  }

  function splitIntoChunks(text, maxLen = 200) {
    const cleaned = text.replace(/\s+/g, " ").trim();
    if (!cleaned) return [];

    const sentences =
      cleaned.match(/[^.!?؟۔\n]+[.!?؟۔\n]*|[^.!?؟۔\n]+$/g) || [cleaned];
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

  function updateStatus(msg) {
    const el = document.getElementById("noor-tts-status");
    if (el) el.textContent = msg;
  }

  function clearTimers() {
    if (cancelTimer) {
      clearTimeout(cancelTimer);
      cancelTimer = null;
    }
    if (speakTimer) {
      clearTimeout(speakTimer);
      speakTimer = null;
    }
  }

  function stopSpeaking(statusMessage = "Stopped") {
    clearTimers();
    speechQueue = [];
    isSpeaking = false;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    updateStatus(statusMessage);
  }

  function speakNextChunk(langKey, isRetry = false, forcedVoice = null) {
    if (!isSpeaking || speechQueue.length === 0) {
      isSpeaking = false;
      updateStatus("Finished");
      return;
    }

    const rawChunk = speechQueue[0];
    const picked = pickVoice(langKey);
    const voice = forcedVoice || picked.voice;
    const matchedLang = forcedVoice ? false : picked.matchedLang;
    const speakableText = prepareChunkForVoice(rawChunk, langKey, voice, matchedLang);

    const utterance = new SpeechSynthesisUtterance(speakableText);
    const langInfo = LANG_MAP[langKey] || LANG_MAP.English;

    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = langInfo.codes[0];
    }

    utterance.onstart = () => {
      if (isSpeaking) {
        updateStatus(
          matchedLang
            ? `Speaking (${langKey})...`
            : `Speaking (${langKey} via ${utterance.lang})...`
        );
      }
    };

    utterance.onend = () => {
      if (!isSpeaking) return;
      speechQueue.shift();
      speakNextChunk(langKey, false, null);
    };

    utterance.onerror = (event) => {
      if (!isSpeaking) return;
      if (!isRetry) {
        const voices = refreshVoices();
        const altVoice =
          voices.find((v) => v !== voice && (v.lang || "").toLowerCase().startsWith("en")) ||
          voices.find((v) => v !== voice && (v.lang || "").toLowerCase().startsWith("ar")) ||
          voices.find((v) => v !== voice) ||
          null;

        if (altVoice) {
          updateStatus(`Retrying with ${altVoice.lang}...`);
          speakTimer = setTimeout(() => {
            if (isSpeaking) speakNextChunk(langKey, true, altVoice);
          }, 60);
          return;
        }
      }
      speechQueue.shift();
      updateStatus(`Speech error: ${event && event.error ? event.error : "skipped"}`);
      speakNextChunk(langKey, false, null);
    };

    window.speechSynthesis.speak(utterance);
  }

  function startSpeakingText(text, modeLabel) {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      updateStatus("Audio reader not supported on this browser");
      return;
    }

    const cleanText = (text || "").trim();
    if (!cleanText) {
      updateStatus(
        modeLabel === "Selected"
          ? "Select some text first"
          : "No text found to read"
      );
      return;
    }

    clearTimers();
    speechQueue = [];
    isSpeaking = false;
    window.speechSynthesis.cancel();

    const { matchedLang } = pickVoice(activeLangKey);
    speechQueue = splitIntoChunks(cleanText);
    isSpeaking = true;

    updateStatus(
      matchedLang
        ? `Reading ${modeLabel} (${activeLangKey})...`
        : `Reading ${modeLabel} (${activeLangKey} · fallback voice)...`
    );

    cancelTimer = setTimeout(() => {
      if (isSpeaking) {
        speakNextChunk(activeLangKey, false, null);
      }
    }, 60);
  }

  function injectStyles() {
    if (document.getElementById("noor-tts-style")) return;
    const style = document.createElement("style");
    style.id = "noor-tts-style";
    style.textContent = `
      #noor-tts-bar {
        display: inline-flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        padding: 8px 12px;
        border-radius: 10px;
        background: #0b241b;
        color: #f8f4e8;
        border: 1px solid #d4af37;
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 13px;
        line-height: 1.3;
        z-index: 99999;
      }
      .title-band #noor-tts-bar {
        grid-column: 1 / -1;
        justify-self: start;
        margin-top: 6px;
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
        padding-inline: 4px;
      }
    `;
    document.head.appendChild(style);
  }

  function injectToolbar() {
    if (document.getElementById("noor-tts-bar")) return;
    injectStyles();
    refreshVoices();

    const headerTarget =
      document.querySelector("header .title-inner") ||
      document.querySelector("header");

    const bar = document.createElement("div");
    bar.id = "noor-tts-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Audio Reader Controls");

    if (!headerTarget) {
      bar.style.position = "fixed";
      bar.style.top = "12px";
      bar.style.right = "16px";
    }

    const optionsHtml = Object.keys(LANG_MAP)
      .map(
        (key) =>
          `<option value="${key}" ${key === activeLangKey ? "selected" : ""}>${LANG_MAP[key].label}</option>`
      )
      .join("");

    bar.innerHTML = `
      <select id="noor-tts-lang" title="Choose Language">${optionsHtml}</select>
      <button type="button" id="noor-tts-full">Listen Full Page</button>
      <button type="button" id="noor-tts-selected">Listen Selected Text</button>
      <button type="button" id="noor-tts-stop" class="noor-tts-stop">Stop</button>
      <span id="noor-tts-status">Ready</span>
    `;

    (headerTarget || document.body).appendChild(bar);

    document.getElementById("noor-tts-lang").addEventListener("change", (e) => {
      activeLangKey = e.target.value;
      if (isSpeaking) {
        const remainingText = speechQueue.join(" ");
        startSpeakingText(remainingText, "Continued");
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

    if ("speechSynthesis" in window) {
      window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectToolbar);
  } else {
    injectToolbar();
  }
})();