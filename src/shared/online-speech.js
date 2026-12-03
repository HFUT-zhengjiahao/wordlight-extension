/* Wordlight online speech */
let wlAudioEl = null;
let wlAudioSeq = 0;
let wlLastAccent = "us";

function wlStopAudio() {
  wlAudioSeq++;
  if (typeof window !== "undefined" && typeof window.__wlInterruptDub === "function") {
    try { window.__wlInterruptDub(); } catch {}
  }
  if (wlAudioEl) {
    try {
      wlAudioEl.pause();
      wlAudioEl.removeAttribute("src");
      wlAudioEl.load();
    } catch {}
    wlAudioEl = null;
  }
  if (typeof speechSynthesis !== "undefined") {
    try { speechSynthesis.cancel(); } catch {}
  }
}

function wlFallbackSpeech(text, accent) {
  if (
    !text ||
    typeof speechSynthesis === "undefined" ||
    typeof SpeechSynthesisUtterance === "undefined"
  ) {
    return;
  }
  try {
    speechSynthesis.cancel();
    const targetLang = accent === "uk" ? "en-GB" : "en-US";
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = targetLang;
    utter.rate = text.includes(" ") ? 0.92 : 0.88;
    const voices = speechSynthesis.getVoices?.() || [];
    const preferredNames =
      accent === "uk"
        ? [/Google UK English/i, /Daniel/i, /Serena/i, /Martha/i, /Libby/i, /Sonia/i]
        : [/Google US English/i, /Samantha/i, /Ava/i, /Aria/i, /Guy/i, /Alex/i];
    const matching = voices.filter((v) =>
      (v.lang || "").toLowerCase().startsWith(targetLang.toLowerCase()),
    );
    let chosen = null;
    for (const pattern of preferredNames) {
      chosen = matching.find((v) => pattern.test(v.name));
      if (chosen) break;
    }
    if (chosen || matching[0]) utter.voice = chosen || matching[0];
    speechSynthesis.speak(utter);
  } catch {}
}

function wlPlaySrc(src, seq, onFail) {
  if (seq !== wlAudioSeq || typeof Audio === "undefined") return;
  const audio = new Audio();
  audio.preload = "none";
  wlAudioEl = audio;
  const cleanup = () => {
    if (wlAudioEl === audio) wlAudioEl = null;
    try {
      audio.removeAttribute("src");
    } catch {}
  };
  audio.addEventListener("ended", cleanup, { once: true });
  audio.addEventListener(
    "error",
    () => {
      cleanup();
      if (seq === wlAudioSeq) onFail();
    },
    { once: true },
  );
  audio.src = src;
  const p = audio.play();
  if (p && typeof p.catch === "function") {
    p.catch(() => {
      cleanup();
      if (seq === wlAudioSeq) onFail();
    });
  }
}

function {{SPEAK_FN}}(rawText, accent) {
  const clean = typeof rawText === "string"
    ? rawText.replace(/\s+/g, " ").trim().slice(0, 260)
    : "";
  if (!clean) return;
  const resolvedAccent = accent === "uk" || accent === "us" ? accent : wlLastAccent;
  if (accent === "uk" || accent === "us") wlLastAccent = accent;

  wlStopAudio();
  const seq = wlAudioSeq;
  const fallback = () => {
    if (seq === wlAudioSeq) wlFallbackSpeech(clean, resolvedAccent);
  };

  if ((typeof chrome<"u"&&!!chrome.runtime?.id)) {
    {{SEND_FN}}({ type: "audio:fetch", text: clean, accent: resolvedAccent })
      .then((res) => {
        if (seq !== wlAudioSeq) return;
        if (res?.dataUrl) wlPlaySrc(res.dataUrl, seq, fallback);
        else fallback();
      })
      .catch(fallback);
    return;
  }

  // Webpage / local preview direct zero-cache streaming
  const isShortPhrase =
    clean.length <= 45 &&
    !/[.!?。！？]/.test(clean) &&
    clean.split(/\s+/).length <= 4;
  const isUk = resolvedAccent === "uk";
  const primaryUrl = isShortPhrase
    ? `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(clean)}&type=${isUk ? 1 : 2}`
    : `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=${isUk ? "en-GB" : "en-US"}&q=${encodeURIComponent(clean.slice(0, 200))}`;
  wlPlaySrc(primaryUrl, seq, fallback);
}

function {{COMP_FN}}({ word: e, phonetic: a }) {
  const speakerSvg = (0, {{JSX_NS}}.jsxs)("svg", {
    viewBox: "0 0 24 24",
    width: 12,
    height: 12,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    children: [
      (0, {{JSX_NS}}.jsx)("polygon", { points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5" }),
      (0, {{JSX_NS}}.jsx)("path", { d: "M15.54 8.46a5 5 0 0 1 0 7.07" }),
    ],
  });
  return (0, {{JSX_NS}}.jsxs)("div", {
    className: "pronunciation",
    children: [
      a && (0, {{JSX_NS}}.jsxs)("span", { className: "wl-phonetic", children: ["/", a, "/"] }),
      (0, {{JSX_NS}}.jsxs)("span", {
        className: "wl-accent-group",
        children: [
          (0, {{JSX_NS}}.jsxs)("button", {
            type: "button",
            className: "wl-accent-btn",
            title: `美式在线发音 ${e}`,
            "aria-label": `美式发音 ${e}`,
            onClick: (ev) => {
              ev.stopPropagation();
              {{SPEAK_FN}}(e, "us");
            },
            children: [speakerSvg, "美"],
          }),
          (0, {{JSX_NS}}.jsxs)("button", {
            type: "button",
            className: "wl-accent-btn",
            title: `英式在线发音 ${e}`,
            "aria-label": `英式发音 ${e}`,
            onClick: (ev) => {
              ev.stopPropagation();
              {{SPEAK_FN}}(e, "uk");
            },
            children: [speakerSvg, "英"],
          }),
        ],
      }),
    ],
  });
}
/* Wordlight online speech end */
