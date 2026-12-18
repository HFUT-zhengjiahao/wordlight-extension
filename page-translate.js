/* Wordlight Immersive Webpage Translation Content Script (Vanilla JS, Zero-React) */
/* Wordlight immersive DOM walker v1 */
const WL_PT_SKIP_TAGS = new Set([
  "SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "TEXTAREA", "INPUT", "SELECT", "OPTION",
  "CODE", "PRE", "KBD", "SAMP", "VAR", "SVG", "CANVAS", "IFRAME", "OBJECT", "EMBED",
  "VIDEO", "AUDIO", "MATH", "HEAD", "META", "LINK", "TITLE", "MAP", "AREA", "PICTURE", "SOURCE",
]);

const WL_PT_INLINE_ATOM_TAGS = new Set(["CODE", "KBD", "SAMP", "VAR", "MATH"]);

const WL_PT_BLOCK_TAGS = new Set([
  "P", "H1", "H2", "H3", "H4", "H5", "H6", "BLOCKQUOTE", "LI", "DT", "DD",
  "FIGCAPTION", "CAPTION", "TD", "TH", "SUMMARY", "YT-FORMATTED-STRING",
]);

const WL_PT_STRUCTURAL_BLOCK_TAGS = new Set([
  "ADDRESS", "ARTICLE", "ASIDE", "BLOCKQUOTE", "DD", "DETAILS", "DIALOG", "DIV", "DL", "DT",
  "FIELDSET", "FIGCAPTION", "FIGURE", "FOOTER", "FORM", "H1", "H2", "H3", "H4", "H5", "H6",
  "HEADER", "HGROUP", "HR", "LI", "MAIN", "NAV", "OL", "P", "PRE", "SECTION", "TABLE",
  "TBODY", "TD", "TFOOT", "TH", "THEAD", "TR", "UL", "YT-FORMATTED-STRING",
]);

const WL_PT_CHROME_SELECTOR =
  "nav, header, footer, button, [role='button'], [role='navigation'], [role='menu'], [role='menubar'], [role='toolbar'], [role='tab'], ytd-masthead, #masthead-container, ytd-mini-guide-renderer, ytd-guide-renderer";

const WL_PT_METADATA_SELECTOR =
  "#channel-name, ytd-channel-name, #metadata-line, .ytd-video-meta-block, .yt-content-metadata-view-model__metadata-row, yt-content-metadata-view-model, .shortsLockupViewModelHostMetadataSubhead, #author-text, .ytd-comment-view-model #header-author, ytd-rich-shelf-renderer #title, ytd-expandable-metadata-renderer #collapsed-title, ytd-expandable-metadata-renderer #header, ytd-expandable-metadata-renderer:not([expanded]), ytd-thumbnail, yt-thumbnail-view-model";

const WL_PT_BLOCKED_SELECTOR =
  "#wordlight-root, #wl-pt-hud-host, #movie_player, .html5-video-player, ytd-player, #player-container, #player-full-bleed-container, .ytp-caption-window-container, [contenteditable='true'], [contenteditable=''], [translate='no'], .notranslate, .katex, .MathJax, .mjx-container, .wl-pt-wrap, [data-wl-pt-ignore]";

function wlPtHasMarkedRelation(el) {
  if (!el || el.nodeType !== 1) return true;
  if (el.dataset?.wlPtId || el.dataset?.wlPtObserved) return true;
  if (typeof el.closest === "function" && el.closest("[data-wl-pt-id], [data-wl-pt-observed], .wl-pt-wrap")) return true;
  if (typeof el.querySelector === "function" && el.querySelector("[data-wl-pt-id], [data-wl-pt-observed], .wl-pt-wrap")) return true;
  return false;
}

function wlPtIsBlockedElement(el) {
  if (!el || el.nodeType !== 1) return true;
  if (WL_PT_SKIP_TAGS.has(el.tagName)) return true;
  if (el.isContentEditable) return true;
  if (el.classList?.contains("wl-pt-wrap")) return true;
  if (el.id === "wordlight-root" || el.id === "wl-pt-hud-host" || el.id === "movie_player") return true;
  if (el.getAttribute?.("translate") === "no") return true;
  if (typeof el.closest === "function" && el.closest(WL_PT_BLOCKED_SELECTOR)) return true;
  return false;
}

function wlPtIsInlineAtom(el) {
  if (!el || el.nodeType !== 1) return false;
  if (WL_PT_INLINE_ATOM_TAGS.has(el.tagName)) return true;
  const cls = el.classList;
  if (cls && (cls.contains("katex") || cls.contains("MathJax") || cls.contains("mjx-container"))) return true;
  return false;
}

function wlPtShouldTranslateText(rawText, { inChrome = false, forceHover = false } = {}) {
  const withoutTokens = String(rawText || "").replace(/⟦C\d+⟧/g, " ").replace(/\s+/g, " ").trim();
  if (withoutTokens.length < 2 || withoutTokens.length > 4500) return false;
  // Skip URLs, emails, handles, file paths, pure numbers/timestamps
  if (/^(?:https?:\/\/|www\.|mailto:|@[\w.-]+|#[\w-]+)[^\s]*$/i.test(withoutTokens)) return false;
  if (/^[\d\s.,:%+\-–—/()[\]{}|•·$€£¥#@!?]+$/.test(withoutTokens)) return false;
  // Skip single code-like identifier (snake_case, foo.bar, camelCase without spaces)
  if (!/\s/.test(withoutTokens) && (/[_./\\()=>[\]{}]/.test(withoutTokens) || /^[a-z]+[A-Z][a-zA-Z0-9]*$/.test(withoutTokens))) {
    return false;
  }

  const cjkMatches = withoutTokens.match(/[\u4e00-\u9fff]/g);
  const cjkCount = cjkMatches ? cjkMatches.length : 0;
  const kanaCount = (withoutTokens.match(/[\u3040-\u30ff]/g) || []).length;
  const hangulCount = (withoutTokens.match(/[\uac00-\ud7af]/g) || []).length;
  const foreignMatches = withoutTokens.match(/[A-Za-z\u00c0-\u024f\u0370-\u03ff\u0400-\u04ff\u0590-\u06ff\u0e00-\u0e7f\u3040-\u30ff\uac00-\ud7af]/g);
  const foreignCount = foreignMatches ? foreignMatches.length : 0;

  if (foreignCount < 2) return false;
  // Already predominantly Chinese -> skip! (Never misclassify Japanese Kanji+Kana or Korean Hanja+Hangul as Chinese)
  if (kanaCount < 2 && hangulCount < 2 && cjkCount >= 4 && cjkCount / (cjkCount + foreignCount) >= 0.3) return false;

  // Skip YouTube-style view counts and relative timestamps during whole-page scan
  if (!forceHover) {
    if (/^\d+(?:[.,]\d+)?\s*[KMB]?\s+(?:views?|watching|subscribers?|likes?|comments?|replies?)$/i.test(withoutTokens)) return false;
    if (/^(?:streamed\s+|premiered\s+)?\d+\s*(?:s|sec|secs|second|seconds|m|min|mins|minute|minutes|h|hr|hrs|hour|hours|d|day|days|w|wk|wks|week|weeks|mo|mos|month|months|y|yr|yrs|year|years)\s+ago$/i.test(withoutTokens)) return false;
  }

  // Avoid cluttering short chrome/nav/toolbar labels during whole-page scan
  if (inChrome && !forceHover && withoutTokens.length < 28) return false;

  return true;
}

function wlPtExtractTextWithAtoms(el) {
  const atoms = [];
  let out = "";

  const visit = (node) => {
    if (!node) return;
    if (node.nodeType === 3) {
      out += node.nodeValue || "";
      return;
    }
    if (node.nodeType !== 1) return;
    if (node.classList?.contains("wl-pt-wrap") || node.classList?.contains("wl-pt-loading")) return;
    if (WL_PT_SKIP_TAGS.has(node.tagName)) {
      if (wlPtIsInlineAtom(node)) {
        const idx = atoms.length;
        const txt = (node.textContent || "").trim();
        if (txt) {
          atoms.push({ token: `⟦C${idx}⟧`, node });
          out += ` ⟦C${idx}⟧ `;
        }
      }
      return;
    }
    if (wlPtIsInlineAtom(node)) {
      const idx = atoms.length;
      const txt = (node.textContent || "").trim();
      if (txt) {
        atoms.push({ token: `⟦C${idx}⟧`, node });
        out += ` ⟦C${idx}⟧ `;
      }
      return;
    }
    if (node.tagName === "BR") {
      out += " ";
      return;
    }
    for (let child = node.firstChild; child; child = child.nextSibling) {
      visit(child);
    }
  };

  visit(el);
  const text = out.replace(/\s+/g, " ").trim();
  return { text, atoms };
}

function wlPtHasNestedBlockContent(el) {
  for (let child = el.firstElementChild; child; child = child.nextElementSibling) {
    if (child.classList?.contains("wl-pt-wrap")) continue;
    if (WL_PT_SKIP_TAGS.has(child.tagName)) continue;
    if (WL_PT_STRUCTURAL_BLOCK_TAGS.has(child.tagName)) {
      if ((child.textContent || "").trim().length >= 2) return true;
    }
    if (child.firstElementChild && wlPtHasNestedBlockContent(child)) return true;
  }
  return false;
}

function wlPtIsVisible(el) {
  if (!el || !el.isConnected) return false;
  if (el.getAttribute?.("aria-hidden") === "true" && el.id !== "video-title") return false;
  const rects = el.getClientRects?.();
  if (rects && rects.length) {
    for (let i = 0; i < rects.length; i++) {
      if (rects[i].width > 0 && rects[i].height > 0) return true;
    }
    return false;
  }
  if (typeof getComputedStyle === "function") {
    const cs = getComputedStyle(el);
    if (cs.display === "contents" && cs.visibility !== "hidden") {
      for (let child = el.firstElementChild; child; child = child.nextElementSibling) {
        if (wlPtIsVisible(child)) return true;
      }
    }
  }
  return false;
}

function wlPtIsInlineCompositionLeaf(el) {
  if (!el || (el.tagName !== "DIV" && el.tagName !== "A" && el.tagName !== "SPAN")) return false;
  if (el.querySelector?.("button, input, select, textarea, [role='button'], [role='tab']")) return false;
  // Never merge a pure link strip like <div><a href>Home</a><a href>Docs</a></div> into one block
  if (el.tagName === "DIV") {
    let directLinks = 0;
    let nonLinkTextLen = 0;
    for (let n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 1 && n.tagName === "A") directLinks++;
      else nonLinkTextLen += (n.textContent || "").trim().length;
    }
    if (directLinks >= 2 && nonLinkTextLen < 4) return false;
  }
  // For SPAN without direct text, only claim it if it actually composes multiple inline children
  // (single-child <span><span>text</span></span> lets the inner element own it cleanly)
  if (el.tagName === "SPAN") {
    let inlineChildren = 0;
    for (let c = el.firstElementChild; c; c = c.nextElementSibling) {
      if (!c.classList?.contains("wl-pt-wrap") && (c.textContent || "").trim()) inlineChildren++;
    }
    return inlineChildren >= 2;
  }
  return Boolean(el.firstElementChild);
}

function wlPtIsCandidateElement(el, forceHover = false) {
  if (!el || el.nodeType !== 1) return false;
  if (wlPtIsBlockedElement(el)) return false;
  if (wlPtHasMarkedRelation(el)) return false;
  if (!wlPtIsVisible(el)) return false;

  // Never pick huge page wrappers
  if (el === document.body || el === document.documentElement || el.tagName === "MAIN" || el.tagName === "ARTICLE" || el.tagName === "SECTION") {
    return false;
  }

  // Skip YouTube channel names, view counts & relative timestamps during whole-page scan
  if (!forceHover && typeof el.closest === "function" && el.closest(WL_PT_METADATA_SELECTOR)) {
    return false;
  }

  const isCanonical = WL_PT_BLOCK_TAGS.has(el.tagName);
  const isTitleLink =
    el.tagName === "A" &&
    (el.id === "video-title" ||
      el.classList.contains("yt-lockup-metadata-view-model__title") ||
      Boolean(el.closest(".titleline, [data-testid='post-title']")));
  const isLeafContainer = el.tagName === "DIV" || el.tagName === "SPAN" || el.tagName === "A";

  if (!isCanonical && !isTitleLink && !isLeafContainer) return false;

  // If element contains child block paragraphs/headings/lists, let traversal visit those children instead
  if (wlPtHasNestedBlockContent(el)) return false;

  // Never pick an inner <a>/<span>/<div> if an enclosing heading or canonical block (e.g. <h3><a><span>Title</span></a></h3>) owns the text
  if (!isCanonical) {
    const ancestorBlock = el.parentElement?.closest("p, h1, h2, h3, h4, h5, h6, blockquote, li, dt, dd, figcaption, td, th, yt-formatted-string");
    if (ancestorBlock && !wlPtIsBlockedElement(ancestorBlock) && !wlPtHasNestedBlockContent(ancestorBlock)) {
      return false;
    }
  }

  // For generic inline/div containers without canonical semantics, accept direct text
  // OR clean inline-composition leaf containers (e.g. <div><span>Hello </span><strong>world</strong></div>, <a><span>Headline</span></a>)
  if (!isCanonical && !isTitleLink) {
    let hasDirectText = false;
    for (let n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3 && (n.nodeValue || "").trim().length >= 2) {
        hasDirectText = true;
        break;
      }
    }
    if (!hasDirectText && !forceHover && !wlPtIsInlineCompositionLeaf(el)) return false;
  }

  // Skip non-heading single-line clipped teaser strips (e.g. collapsed chapter summaries / fixed 18px rows)
  // so we never waste translation calls on invisible clipped text or blow up fixed-height cards
  const isHeadingTag = /^H[1-6]$/.test(el.tagName) || el.id === "video-title";
  if (!forceHover && !isHeadingTag && typeof getComputedStyle === "function") {
    const checkClip = (box) => {
      if (!box) return false;
      const bcs = getComputedStyle(box);
      const ov = bcs.overflowY || bcs.overflow || "";
      if (ov !== "hidden" && ov !== "clip") return false;
      const clamp = bcs.webkitLineClamp || bcs.getPropertyValue?.("-webkit-line-clamp") || "";
      if (clamp === "1" && (box.scrollHeight > box.clientHeight + 4 || box.scrollWidth > box.clientWidth + 12)) return true;
      const mh = parseFloat(bcs.maxHeight);
      if (Number.isFinite(mh) && mh > 0 && mh <= 28) return true;
      return false;
    };
    if (checkClip(el) || checkClip(el.parentElement)) return false;
  }

  // Article headings (<h1>..<h6> inside <article><header>) must never be skipped as short nav chrome
  const inChrome = !isHeadingTag && !isTitleLink && Boolean(el.closest(WL_PT_CHROME_SELECTOR));
  const { text } = wlPtExtractTextWithAtoms(el);
  if (!wlPtShouldTranslateText(text, { inChrome, forceHover })) return false;

  return true;
}

function wlPtDetectToneFromColor(colorStr) {
  const m = String(colorStr || "").match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if (!m) return "light";
  const lum = (0.299 * Number(m[1]) + 0.587 * Number(m[2]) + 0.114 * Number(m[3])) / 255;
  return lum > 0.58 ? "dark" : "light";
}

function wlPtMeasureEffectiveFontPx(el, cs) {
  const selfPx = cs ? parseFloat(cs.fontSize) || 0 : 0;
  let maxPx = selfPx;
  if (typeof getComputedStyle === "function") {
    let cur = el.firstElementChild;
    let depth = 0;
    while (cur && depth < 3) {
      if (!cur.classList?.contains("wl-pt-wrap") && (cur.textContent || "").trim()) {
        const cpx = parseFloat(getComputedStyle(cur).fontSize) || 0;
        if (cpx > maxPx) maxPx = cpx;
      }
      cur = cur.firstElementChild;
      depth++;
    }
  }
  return maxPx > selfPx + 0.8 ? Math.round(maxPx * 10) / 10 : 0;
}

function wlPtClassifyLayout(el, text) {
  const tag = el.tagName;
  const cs = typeof getComputedStyle === "function" ? getComputedStyle(el) : null;
  const parentCs = el.parentElement && typeof getComputedStyle === "function" ? getComputedStyle(el.parentElement) : null;
  const tone = cs ? wlPtDetectToneFromColor(cs.color) : "light";
  const baseFontPx = wlPtMeasureEffectiveFontPx(el, cs);

  const isHeading = /^H[1-6]$/.test(tag) || el.id === "video-title" || Boolean(el.closest("h1, h2, h3, h4"));
  const clampVal = cs ? (cs.webkitLineClamp || cs.getPropertyValue?.("-webkit-line-clamp") || "") : "";
  const rawClamped = Boolean(clampVal && clampVal !== "none" && clampVal !== "0");
  const parentClampVal = parentCs ? (parentCs.webkitLineClamp || parentCs.getPropertyValue?.("-webkit-line-clamp") || "") : "";
  const rawParentClamped = Boolean(parentClampVal && parentClampVal !== "none" && parentClampVal !== "0");

  // Only ever unclamp short headings (e.g. 2-line video titles), NEVER long collapsed snippets or fixed-height accordions
  const safeUnclampHeading = isHeading && text.length <= 160 && !el.closest("ytd-expandable-metadata-renderer");
  const isClamped = safeUnclampHeading && rawClamped;
  const parentClamped = safeUnclampHeading && rawParentClamped;

  // Single-line nowrap or horizontal inline flex span -> keep inline so layout never shatters
  if (
    cs &&
    !isHeading &&
    !isClamped &&
    !parentClamped &&
    (cs.whiteSpace === "nowrap" ||
      (cs.display === "inline" &&
        parentCs &&
        parentCs.display.includes("flex") &&
        parentCs.flexDirection.startsWith("row") &&
        text.length < 70))
  ) {
    return { layout: "inline", isHeading: false, isClamped: false, parentClamped: false, headingLevel: 0, tone, baseFontPx };
  }

  if (isHeading) {
    const match = tag.match(/^H([1-6])$/);
    const level = match ? Number(match[1]) : 3;
    return { layout: "compact", isHeading: true, isClamped, parentClamped, headingLevel: level, tone, baseFontPx };
  }

  if (tag === "TD" || tag === "TH" || tag === "A" || tag === "SUMMARY" || (tag === "LI" && text.length < 95) || (tag === "DIV" && text.length < 48) || isClamped || parentClamped) {
    return { layout: "compact", isHeading: false, isClamped, parentClamped, headingLevel: 0, tone, baseFontPx };
  }

  return { layout: "block", isHeading: false, isClamped: false, parentClamped: false, headingLevel: 0, tone, baseFontPx };
}

function wlPtFindHoveredCandidate(startEl) {
  let cur = startEl && startEl.nodeType === 3 ? startEl.parentElement : startEl;
  let depth = 0;
  while (cur && cur !== document.body && cur !== document.documentElement && depth < 10) {
    if (cur.dataset?.wlPtId) return cur;
    if (cur.classList?.contains("wl-pt-wrap")) {
      const host = cur.parentElement;
      if (host?.dataset?.wlPtId) return host;
    }
    if (!wlPtIsBlockedElement(cur) && wlPtIsCandidateElement(cur, true)) {
      return cur;
    }
    cur = cur.parentElement;
    depth++;
  }
  return null;
}

function wlPtWalkCandidatesChunked(root, onFound, onDone, isCancelled) {
  if (!root || (root.nodeType !== 1 && root.nodeType !== 9)) {
    onDone?.();
    return;
  }
  const base = root.nodeType === 9 ? root.body : root;
  if (!base) {
    onDone?.();
    return;
  }
  const walker = document.createTreeWalker(base, NodeFilter.SHOW_ELEMENT, {
    acceptNode(node) {
      if (wlPtIsBlockedElement(node)) return NodeFilter.FILTER_REJECT;
      if (node.dataset?.wlPtId || node.dataset?.wlPtObserved) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  // Also test the root element itself (important for MutationObserver appended blocks)
  if (root.nodeType === 1 && !wlPtIsBlockedElement(root) && wlPtIsCandidateElement(root, false)) {
    onFound(root);
    onDone?.();
    return;
  }

  const SLICE_MS = 6;
  const step = () => {
    if (isCancelled?.()) return;
    const t0 = performance.now();
    let node;
    while ((node = walker.nextNode())) {
      if (wlPtIsCandidateElement(node, false)) {
        onFound(node);
      }
      if (performance.now() - t0 >= SLICE_MS) {
        if (typeof requestIdleCallback === "function") {
          requestIdleCallback(step, { timeout: 120 });
        } else {
          setTimeout(step, 8);
        }
        return;
      }
    }
    onDone?.();
  };

  step();
}
/* Wordlight immersive DOM walker v1 end */
const WL_PT_ACCENTS = {"cobalt":{"light":"#484bc1","dark":"#b3baff","soft":"#eaeaff"}};
/* Wordlight immersive renderer & micro-HUD v3 (8 bespoke styles + font-size scaling) */
const WL_PT_STYLE_ID = "wl-pt-inline-style";
const WL_PT_HUD_ID = "wl-pt-hud-host";

const WL_PT_STYLE_LIST = [
  ["harmony", "极简无框", "纯净素雅，零装饰融入"],
  ["highlight", "暖黄荧光笔", "手绘半涂荧光划重点"],
  ["aurora", "极光渐变字", "流光炫彩文字，无底框"],
  ["vivid", "主题引用条", "粗强调竖条 + 鲜明色块"],
  ["glass", "暖纸手账卡", "复古米黄便签纸卡片"],
  ["underline", "珊瑚波浪线", "鲜明珊瑚橙波浪下划线"],
  ["ink", "翡翠虚线框", "青绿虚线批注框 + 宋体"],
  ["mist", "雾纱盲听罩", "磨砂遮罩，悬停丝滑显影"],
];

const WL_PT_PAGE_CSS = `
/* Wordlight Editorial Collection v4.1 — High-Specificity Isolated Bilingual Styles (Beats Site CSS Resets) */
[data-wl-pt-unclamp="1"] {
  -webkit-line-clamp: unset !important;
  line-clamp: unset !important;
  max-height: none !important;
}

.wl-pt-wrap {
  position: relative;
  font-family: 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  font-style: normal;
  text-transform: none;
  text-indent: 0;
  overflow-wrap: anywhere;
  word-break: normal;
  user-select: text;
  -webkit-user-select: text;
  box-sizing: border-box;
  transition: opacity 0.18s ease, filter 0.22s ease;
  animation: wl-pt-fade 0.18s ease-out;
}

.wl-pt-wrap > .wl-pt-text {
  display: inline;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}

@keyframes wl-pt-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

.wl-pt-wrap.wl-pt-block {
  display: block;
  margin-top: 0.4em;
  margin-bottom: 0.1em;
  font-size: calc(var(--wl-pt-scale, 0.94) * var(--wl-pt-base-fs, 1em));
  line-height: 1.62;
  letter-spacing: 0.014em;
  font-weight: 400;
}

.wl-pt-wrap.wl-pt-compact {
  display: block;
  margin-top: 0.24em;
  margin-bottom: 0.02em;
  font-size: calc(var(--wl-pt-scale, 0.94) * 0.94 * var(--wl-pt-base-fs, 1em));
  line-height: 1.48;
  letter-spacing: 0.01em;
  font-weight: 450;
}

.wl-pt-wrap.wl-pt-heading {
  display: block;
  margin-top: 0.26em;
  margin-bottom: 0.06em;
  font-size: calc(var(--wl-pt-scale, 0.94) * 0.88 * var(--wl-pt-base-fs, 1em));
  line-height: 1.45;
  letter-spacing: 0.012em;
  font-weight: 500;
}

.wl-pt-wrap.wl-pt-inline {
  display: inline;
  margin-left: 0.45em;
  font-size: calc(var(--wl-pt-scale, 0.94) * 0.98 * var(--wl-pt-base-fs, 1em));
  font-weight: 400;
}
.wl-pt-wrap.wl-pt-inline::before {
  content: "· ";
  opacity: 0.46;
}

/* ===== 1. Harmony — 极简无框 (Pure quiet adaptive ink, zero chrome) ===== */
html[data-wl-pt-style="harmony"] .wl-pt-wrap,
.wl-pt-wrap {
  color: color-mix(in srgb, currentColor 72%, transparent);
}
html[data-wl-pt-style="harmony"] [data-wl-pt-id]:hover > .wl-pt-wrap {
  color: color-mix(in srgb, currentColor 94%, transparent);
}

/* ===== 2. Highlight — 暖黄荧光笔 (Authentic per-line hand-drawn marker stroke!) ===== */
html[data-wl-pt-style="highlight"] [data-wl-pt-tone="light"] > .wl-pt-wrap,
html[data-wl-pt-style="highlight"] .wl-pt-wrap {
  color: #1c1704;
  font-weight: 500;
}
html[data-wl-pt-style="highlight"] [data-wl-pt-tone="light"] > .wl-pt-wrap > .wl-pt-text,
html[data-wl-pt-style="highlight"] .wl-pt-wrap > .wl-pt-text {
  padding: 0.04em 0.24em 0.06em;
  border-radius: 3px;
  background-color: transparent;
  background-image: linear-gradient(
    180deg,
    transparent 38%,
    rgba(253, 224, 71, 0.78) 38%,
    rgba(250, 204, 21, 0.72) 92%,
    transparent 92%
  );
}
html[data-wl-pt-style="highlight"] [data-wl-pt-tone="dark"] > .wl-pt-wrap {
  color: #fef9c3;
  font-weight: 500;
}
html[data-wl-pt-style="highlight"] [data-wl-pt-tone="dark"] > .wl-pt-wrap > .wl-pt-text {
  padding: 0.04em 0.24em 0.06em;
  border-radius: 3px;
  background-color: transparent;
  background-image: linear-gradient(
    180deg,
    transparent 36%,
    rgba(234, 179, 8, 0.44) 36%,
    rgba(202, 138, 4, 0.36) 92%,
    transparent 92%
  );
}

/* ===== 3. Aurora — 极光渐变字 (Vibrant multi-hue gradient typography, zero box!) ===== */
html[data-wl-pt-style="aurora"] [data-wl-pt-tone="light"] > .wl-pt-wrap > .wl-pt-text,
html[data-wl-pt-style="aurora"] .wl-pt-wrap > .wl-pt-text {
  background-image: linear-gradient(92deg, #1d4ed8 0%, #7c3aed 48%, #db2777 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  font-weight: 600;
}
html[data-wl-pt-style="aurora"] [data-wl-pt-tone="dark"] > .wl-pt-wrap > .wl-pt-text {
  background-image: linear-gradient(92deg, #38bdf8 0%, #c084fc 50%, #f472b6 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  font-weight: 550;
}
html[data-wl-pt-style="aurora"] [data-wl-pt-tone="light"] .wl-pt-atom,
html[data-wl-pt-style="aurora"] .wl-pt-atom {
  -webkit-text-fill-color: #312e81;
  color: #312e81;
  background: rgba(99, 102, 241, 0.12);
}
html[data-wl-pt-style="aurora"] [data-wl-pt-tone="dark"] .wl-pt-atom {
  -webkit-text-fill-color: #e0e7ff;
  color: #e0e7ff;
  background: rgba(165, 180, 252, 0.16);
}

/* ===== 4. Vivid — 主题引用条 (Bold 4px solid accent bar + rich tinted callout block) ===== */
html[data-wl-pt-style="vivid"] [data-wl-pt-tone="light"] > .wl-pt-wrap,
html[data-wl-pt-style="vivid"] .wl-pt-wrap {
  color: var(--wl-pt-accent-light, #1d4ed8);
  font-weight: 500;
}
html[data-wl-pt-style="vivid"] [data-wl-pt-tone="dark"] > .wl-pt-wrap {
  color: var(--wl-pt-accent-dark, #7dd3fc);
  font-weight: 450;
}
html[data-wl-pt-style="vivid"] .wl-pt-wrap.wl-pt-block {
  padding: 0.36em 0.72em 0.36em 0.92em;
  border-radius: 0 9px 9px 0;
}
html[data-wl-pt-style="vivid"] .wl-pt-wrap.wl-pt-heading,
html[data-wl-pt-style="vivid"] .wl-pt-wrap.wl-pt-compact {
  padding: 0.24em 0.58em 0.24em 0.78em;
  border-radius: 0 7px 7px 0;
}
html[data-wl-pt-style="vivid"] [data-wl-pt-tone="light"] > .wl-pt-wrap:not(.wl-pt-inline),
html[data-wl-pt-style="vivid"] .wl-pt-wrap:not(.wl-pt-inline) {
  background: color-mix(in srgb, var(--wl-pt-accent-light, #1d4ed8) 10%, transparent);
}
html[data-wl-pt-style="vivid"] [data-wl-pt-tone="dark"] > .wl-pt-wrap:not(.wl-pt-inline) {
  background: color-mix(in srgb, var(--wl-pt-accent-dark, #7dd3fc) 13%, transparent);
}
html[data-wl-pt-style="vivid"] .wl-pt-wrap:not(.wl-pt-inline)::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  border-radius: 4px 0 0 4px;
  background: var(--wl-pt-accent-light, #1d4ed8);
}
html[data-wl-pt-style="vivid"] [data-wl-pt-tone="dark"] > .wl-pt-wrap:not(.wl-pt-inline)::before {
  background: var(--wl-pt-accent-dark, #7dd3fc);
}
html[data-wl-pt-style="vivid"] blockquote[data-wl-pt-id] > .wl-pt-wrap:not(.wl-pt-inline) {
  padding: 0.24em 0.62em;
  border-radius: 7px;
}
html[data-wl-pt-style="vivid"] blockquote[data-wl-pt-id] > .wl-pt-wrap:not(.wl-pt-inline)::before {
  content: none;
}

/* ===== 5. Glass — 暖纸手账卡 (Warm cream editorial sticky-note card with crisp shadow) ===== */
html[data-wl-pt-style="glass"] [data-wl-pt-tone="light"] > .wl-pt-wrap:not(.wl-pt-inline),
html[data-wl-pt-style="glass"] .wl-pt-wrap:not(.wl-pt-inline) {
  color: #3f2d18;
  background: linear-gradient(180deg, #fffdf5 0%, #fcf4e1 100%);
  border: 1px solid #e7d3ad;
  border-radius: 10px;
  padding: 0.44em 0.78em;
  box-shadow: 0 2px 8px rgba(146, 102, 42, 0.11), inset 0 1px 0 rgba(255, 255, 255, 0.9);
}
html[data-wl-pt-style="glass"] [data-wl-pt-tone="light"] > .wl-pt-wrap.wl-pt-heading,
html[data-wl-pt-style="glass"] [data-wl-pt-tone="light"] > .wl-pt-wrap.wl-pt-compact {
  padding: 0.26em 0.6em;
  border-radius: 8px;
}
html[data-wl-pt-style="glass"] [data-wl-pt-tone="dark"] > .wl-pt-wrap:not(.wl-pt-inline) {
  color: #f4e8d1;
  background: linear-gradient(180deg, #27211a 0%, #1e1913 100%);
  border: 1px solid rgba(217, 179, 124, 0.34);
  border-radius: 10px;
  padding: 0.44em 0.78em;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 232, 198, 0.08);
}
html[data-wl-pt-style="glass"] [data-wl-pt-tone="dark"] > .wl-pt-wrap.wl-pt-heading,
html[data-wl-pt-style="glass"] [data-wl-pt-tone="dark"] > .wl-pt-wrap.wl-pt-compact {
  padding: 0.26em 0.6em;
  border-radius: 8px;
}
html[data-wl-pt-style="glass"] .wl-pt-wrap.wl-pt-inline {
  color: #784c18;
  background: #fcf4e1;
  border: 1px solid #e7d3ad;
  border-radius: 5px;
  padding: 0.04em 0.35em;
}

/* ===== 6. Underline — 珊瑚波浪线 (Expressive coral wavy underline, zero box/indent) ===== */
html[data-wl-pt-style="underline"] [data-wl-pt-tone="light"] > .wl-pt-wrap,
html[data-wl-pt-style="underline"] .wl-pt-wrap {
  color: #1f2937;
}
html[data-wl-pt-style="underline"] [data-wl-pt-tone="dark"] > .wl-pt-wrap {
  color: #f1f5f9;
}
html[data-wl-pt-style="underline"] [data-wl-pt-tone="light"] > .wl-pt-wrap > .wl-pt-text,
html[data-wl-pt-style="underline"] .wl-pt-wrap > .wl-pt-text {
  text-decoration-line: underline;
  text-decoration-style: wavy;
  text-decoration-thickness: 1.8px;
  text-decoration-color: #f97316;
  text-underline-offset: 0.32em;
  text-decoration-skip-ink: none;
}
html[data-wl-pt-style="underline"] [data-wl-pt-tone="dark"] > .wl-pt-wrap > .wl-pt-text {
  text-decoration-line: underline;
  text-decoration-style: wavy;
  text-decoration-thickness: 1.8px;
  text-decoration-color: #fb923c;
  text-underline-offset: 0.32em;
  text-decoration-skip-ink: none;
}

/* ===== 7. Ink — 翡翠虚线框 (Crisp emerald dashed sketch frame + literary Songti serif!) ===== */
html[data-wl-pt-style="ink"] .wl-pt-wrap {
  font-family: 'Wordlight Noto Serif SC', 'Songti SC', 'STSong', 'Noto Serif SC', 'Source Han Serif SC', Georgia, serif;
  letter-spacing: 0.025em;
}
html[data-wl-pt-style="ink"] [data-wl-pt-tone="light"] > .wl-pt-wrap:not(.wl-pt-inline),
html[data-wl-pt-style="ink"] .wl-pt-wrap:not(.wl-pt-inline) {
  color: #065f46;
  border: 1.5px dashed #10b981;
  background: rgba(16, 185, 129, 0.06);
  border-radius: 8px;
  padding: 0.38em 0.72em;
  line-height: 1.66;
}
html[data-wl-pt-style="ink"] [data-wl-pt-tone="light"] > .wl-pt-wrap.wl-pt-heading,
html[data-wl-pt-style="ink"] [data-wl-pt-tone="light"] > .wl-pt-wrap.wl-pt-compact {
  padding: 0.22em 0.56em;
  border-radius: 6px;
}
html[data-wl-pt-style="ink"] [data-wl-pt-tone="dark"] > .wl-pt-wrap:not(.wl-pt-inline) {
  color: #a7f3d0;
  border: 1.5px dashed #34d399;
  background: rgba(16, 185, 129, 0.1);
  border-radius: 8px;
  padding: 0.38em 0.72em;
  line-height: 1.66;
}
html[data-wl-pt-style="ink"] [data-wl-pt-tone="dark"] > .wl-pt-wrap.wl-pt-heading,
html[data-wl-pt-style="ink"] [data-wl-pt-tone="dark"] > .wl-pt-wrap.wl-pt-compact {
  padding: 0.22em 0.56em;
  border-radius: 6px;
}
html[data-wl-pt-style="ink"] .wl-pt-wrap.wl-pt-inline {
  color: #059669;
  border: 1px dashed #10b981;
  border-radius: 4px;
  padding: 0.02em 0.3em;
}

/* ===== 8. Mist — 雾纱盲听罩 (Interactive frosted study veil, crisply reveals on hover!) ===== */
html[data-wl-pt-style="mist"] [data-wl-pt-id] > .wl-pt-wrap:not(.wl-pt-inline),
html[data-wl-pt-style="mist"] .wl-pt-wrap:not(.wl-pt-inline) {
  padding: 0.32em 0.64em;
  border-radius: 8px;
  border: 1px solid color-mix(in srgb, currentColor 16%, transparent);
  background: repeating-linear-gradient(
    -45deg,
    color-mix(in srgb, currentColor 5%, transparent) 0 6px,
    color-mix(in srgb, currentColor 10%, transparent) 6px 12px
  );
  cursor: pointer;
}
html[data-wl-pt-style="mist"] [data-wl-pt-id] > .wl-pt-wrap.wl-pt-heading,
html[data-wl-pt-style="mist"] [data-wl-pt-id] > .wl-pt-wrap.wl-pt-compact {
  padding: 0.22em 0.54em;
  border-radius: 6px;
}
html[data-wl-pt-style="mist"] .wl-pt-wrap > .wl-pt-text {
  color: color-mix(in srgb, currentColor 86%, transparent);
  filter: blur(5.2px);
  opacity: 0.72;
  transition: filter 0.2s ease, opacity 0.2s ease;
}
html[data-wl-pt-style="mist"] [data-wl-pt-id]:hover > .wl-pt-wrap,
html[data-wl-pt-style="mist"] .wl-pt-wrap:hover {
  background: color-mix(in srgb, currentColor 4%, transparent);
  border-color: color-mix(in srgb, var(--wl-pt-accent, #2563eb) 36%, transparent);
}
html[data-wl-pt-style="mist"] [data-wl-pt-id]:hover > .wl-pt-wrap > .wl-pt-text,
html[data-wl-pt-style="mist"] .wl-pt-wrap:hover > .wl-pt-text {
  filter: blur(0);
  opacity: 1;
}

/* Translation-only (replace) mode: pure native text with optional user size scale */
html[data-wl-pt-mode="replace"] [data-wl-pt-id] > .wl-pt-wrap.wl-pt-block,
html[data-wl-pt-mode="replace"] [data-wl-pt-id] > .wl-pt-wrap.wl-pt-compact,
html[data-wl-pt-mode="replace"] [data-wl-pt-id] > .wl-pt-wrap.wl-pt-heading {
  margin-top: 0 !important;
  color: inherit !important;
  font-size: calc(var(--wl-pt-scale, 0.94) / 0.94 * var(--wl-pt-base-fs, 1em)) !important;
  border: none !important;
  padding: 0 !important;
  background: none !important;
  box-shadow: none !important;
  text-decoration: none !important;
  filter: none !important;
  opacity: 1 !important;
}
html[data-wl-pt-mode="replace"] [data-wl-pt-id] > .wl-pt-wrap::before {
  content: none !important;
}
html[data-wl-pt-mode="replace"] [data-wl-pt-id] > .wl-pt-wrap > .wl-pt-text {
  background: none !important;
  color: inherit !important;
  -webkit-text-fill-color: currentColor !important;
  text-decoration: none !important;
  filter: none !important;
  opacity: 1 !important;
  padding: 0 !important;
}
html[data-wl-pt-mode="replace"] [data-wl-pt-id] > .wl-pt-wrap.wl-pt-inline {
  margin-left: 0 !important;
  color: inherit !important;
  font-size: 1em !important;
  background: none !important;
  border: none !important;
  padding: 0 !important;
  text-decoration: none !important;
  filter: none !important;
  opacity: 1 !important;
}

/* Inline code / formula atoms preserved inside translations */
.wl-pt-atom {
  display: inline;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.89em;
  padding: 0.05em 0.34em;
  border-radius: 4px;
  background: color-mix(in srgb, currentColor 9%, transparent);
  color: inherit;
}

/* Whisper-quiet breathing loading indicator (zero layout jump) */
.wl-pt-dots {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  vertical-align: middle;
  height: 1em;
  opacity: 0.55;
}
.wl-pt-dots > i {
  display: inline-block;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: currentColor;
  animation: wl-pt-pulse 1.05s ease-in-out infinite;
}
.wl-pt-dots > i:nth-child(2) { animation-delay: 0.16s; }
.wl-pt-dots > i:nth-child(3) { animation-delay: 0.32s; }

@keyframes wl-pt-pulse {
  0%, 80%, 100% { opacity: 0.22; transform: scale(0.85); }
  40% { opacity: 0.85; transform: scale(1); }
}

.wl-pt-src-hide {
  display: none !important;
}
`;

function wlPtEnsureStyles(prefs) {
  if (!document.getElementById(WL_PT_STYLE_ID)) {
    const st = document.createElement("style");
    st.id = WL_PT_STYLE_ID;
    st.textContent = WL_PT_PAGE_CSS;
    (document.head || document.documentElement).appendChild(st);
  }
  wlPtSyncHtmlAttrs(prefs);
}

function wlPtSyncHtmlAttrs(prefs) {
  let style = prefs?.pageTranslate?.style || "harmony";
  if (style === "silk") style = "aurora";
  const mode = prefs?.pageTranslate?.mode || "bilingual";
  const scale = Math.max(75, Math.min(125, Number(prefs?.pageTranslate?.scale ?? 94) || 94));
  const palette = prefs?.uiPalette || "cobalt";
  const theme = prefs?.uiTheme === "dark" ? "dark" : "light";
  const accentSet = WL_PT_ACCENTS[palette] || WL_PT_ACCENTS.cobalt;
  document.documentElement.dataset.wlPtStyle = style;
  document.documentElement.dataset.wlPtMode = mode;
  document.documentElement.style.setProperty("--wl-pt-accent", theme === "dark" ? accentSet.dark : accentSet.light);
  document.documentElement.style.setProperty("--wl-pt-accent-light", accentSet.light);
  document.documentElement.style.setProperty("--wl-pt-accent-dark", accentSet.dark);
  document.documentElement.style.setProperty("--wl-pt-scale", String((scale / 100).toFixed(2)));
}

function wlPtClearHtmlAttrs() {
  delete document.documentElement.dataset.wlPtStyle;
  delete document.documentElement.dataset.wlPtMode;
  document.documentElement.style.removeProperty("--wl-pt-accent");
  document.documentElement.style.removeProperty("--wl-pt-accent-light");
  document.documentElement.style.removeProperty("--wl-pt-accent-dark");
  document.documentElement.style.removeProperty("--wl-pt-scale");
}

function wlPtBuildFragment(translatedText, atoms) {
  const frag = document.createDocumentFragment();
  if (!atoms || !atoms.length) {
    frag.appendChild(document.createTextNode(translatedText));
    return frag;
  }
  const parts = String(translatedText || "").split(/(⟦C\d+⟧)/g);
  for (const part of parts) {
    if (!part) continue;
    const m = part.match(/^⟦C(\d+)⟧$/);
    if (m) {
      const atom = atoms[Number(m[1])];
      if (atom?.node) {
        const isMath = atom.node.tagName === "MATH" || atom.node.classList?.contains("katex") || atom.node.classList?.contains("MathJax") || atom.node.classList?.contains("mjx-container");
        if (isMath) {
          const clone = atom.node.cloneNode(true);
          clone.setAttribute?.("translate", "no");
          frag.appendChild(clone);
        } else {
          const code = document.createElement("code");
          code.className = "wl-pt-atom";
          code.textContent = (atom.node.textContent || "").trim();
          frag.appendChild(code);
        }
        continue;
      }
    }
    frag.appendChild(document.createTextNode(part));
  }
  return frag;
}

function wlPtCreateWrap(layoutInfo, isLoading) {
  const span = document.createElement("span");
  span.className = `wl-pt-wrap ${
    layoutInfo.layout === "inline"
      ? "wl-pt-inline"
      : layoutInfo.isHeading
        ? "wl-pt-heading"
        : layoutInfo.layout === "compact"
          ? "wl-pt-compact"
          : "wl-pt-block"
  }`;
  span.setAttribute("lang", "zh-Hans");
  span.setAttribute("translate", "no");
  if (layoutInfo.baseFontPx > 0) {
    span.style.setProperty("--wl-pt-base-fs", `${layoutInfo.baseFontPx}px`);
  }
  if (isLoading) {
    const dots = document.createElement("span");
    dots.className = "wl-pt-dots";
    dots.setAttribute("aria-label", "翻译中");
    dots.append(document.createElement("i"), document.createElement("i"), document.createElement("i"));
    span.appendChild(dots);
  }
  return span;
}

function wlPtApplyReplaceVisibility(record, replaceMode) {
  const el = record.el;
  if (!el || !el.isConnected) return;
  if (replaceMode) {
    if (record.origHidden) return;
    record.origHidden = true;
    record.wrappedTextSpans = [];
    record.hiddenChildren = [];
    for (let child = el.firstChild; child; ) {
      const next = child.nextSibling;
      if (child === record.wrap) {
        child = next;
        continue;
      }
      if (child.nodeType === 3) {
        if ((child.nodeValue || "").trim()) {
          const holder = document.createElement("span");
          holder.className = "wl-pt-src-hide";
          holder.setAttribute("data-wl-pt-src-wrap", "1");
          el.insertBefore(holder, child);
          holder.appendChild(child);
          record.wrappedTextSpans.push(holder);
        }
      } else if (child.nodeType === 1) {
        child.classList.add("wl-pt-src-hide");
        record.hiddenChildren.push(child);
      }
      child = next;
    }
  } else {
    if (!record.origHidden) return;
    record.origHidden = false;
    if (record.hiddenChildren) {
      for (const ch of record.hiddenChildren) {
        ch.classList?.remove("wl-pt-src-hide");
      }
      record.hiddenChildren = [];
    }
    if (record.wrappedTextSpans) {
      for (const holder of record.wrappedTextSpans) {
        if (holder.parentNode) {
          while (holder.firstChild) holder.parentNode.insertBefore(holder.firstChild, holder);
          holder.remove();
        }
      }
      record.wrappedTextSpans = [];
    }
  }
}

function wlPtRestoreRecord(record) {
  if (!record) return;
  wlPtApplyReplaceVisibility(record, false);
  if (record.wrap && record.wrap.parentNode) {
    record.wrap.remove();
  }
  if (record.el) {
    delete record.el.dataset.wlPtId;
    delete record.el.dataset.wlPtUnclamp;
    delete record.el.dataset.wlPtTone;
  }
  if (record.unclampedParent) {
    delete record.unclampedParent.dataset.wlPtUnclamp;
  }
}

/* ---------- Isolated Shadow DOM Floating Micro-HUD with 8-Style + Size Popover ---------- */
function wlPtCreateHud(handlers) {
  let host = document.getElementById(WL_PT_HUD_ID);
  if (host) host.remove();

  host = document.createElement("div");
  host.id = WL_PT_HUD_ID;
  host.setAttribute("translate", "no");
  // Keep this button in the same application stacking context as YouTube's menus.
  const youtube = location.hostname === "www.youtube.com";
  host.style.cssText = "position:fixed;bottom:18px;right:18px;pointer-events:none;";
  host.style.zIndex = youtube ? "3" : "2147483635";

  const shadow = host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = `
    :host { all: initial; }
    .shell {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 8px;
      font-family: 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    }
    .hud {
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      line-height: 1;
      color: var(--hud-ink, #0f172a);
      background: var(--hud-bg, rgba(255, 255, 255, 0.92));
      border: 1.5px solid var(--hud-border, rgba(37, 99, 235, 0.28));
      border-radius: 999px;
      padding: 5px 10px 5px 9px;
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.14), 0 1px 3px rgba(15, 23, 42, 0.08);
      -webkit-backdrop-filter: blur(14px) saturate(160%);
      backdrop-filter: blur(14px) saturate(160%);
      transition: opacity 0.18s ease, transform 0.18s ease;
      user-select: none;
    }
    .hud.is-hidden {
      opacity: 0;
      transform: translateY(8px);
      pointer-events: none;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-weight: 700;
      white-space: nowrap;
      cursor: pointer;
    }
    .dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--hud-accent, #2563eb);
      flex-shrink: 0;
    }
    .dot.is-busy {
      animation: pulse 1s ease-in-out infinite;
    }
    @keyframes pulse {
      0%, 100% { opacity: 0.35; transform: scale(0.85); }
      50% { opacity: 1; transform: scale(1.1); }
    }
    .controls {
      display: none;
      align-items: center;
      gap: 4px;
      margin-left: 2px;
      padding-left: 6px;
      border-left: 1px solid var(--hud-sep, rgba(15, 23, 42, 0.14));
    }
    .hud:hover .controls,
    .hud.is-expanded .controls {
      display: inline-flex;
    }
    .seg {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 2px;
      border-radius: 999px;
      background: var(--hud-well, rgba(15, 23, 42, 0.06));
    }
    button {
      appearance: none;
      border: 0;
      background: transparent;
      color: var(--hud-sub, #475569);
      font: inherit;
      font-size: 11px;
      font-weight: 650;
      padding: 4px 7px;
      border-radius: 999px;
      cursor: pointer;
      white-space: nowrap;
      transition: background-color 0.12s ease, color 0.12s ease;
    }
    button:hover {
      color: var(--hud-ink, #0f172a);
      background: var(--hud-hover, rgba(15, 23, 42, 0.08));
    }
    button.is-active {
      background: var(--hud-accent, #2563eb);
      color: var(--hud-accent-ink, #ffffff);
    }
    .style-trigger {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 8px;
      background: var(--hud-well, rgba(15, 23, 42, 0.06));
      color: var(--hud-ink, #0f172a);
    }
    .style-trigger.is-open {
      background: var(--hud-accent, #2563eb);
      color: var(--hud-accent-ink, #ffffff);
    }
    .style-pop {
      pointer-events: auto;
      display: none;
      flex-direction: column;
      gap: 8px;
      width: 296px;
      padding: 10px;
      border-radius: 14px;
      background: var(--hud-bg, rgba(255, 255, 255, 0.96));
      border: 1.5px solid var(--hud-border, rgba(37, 99, 235, 0.28));
      box-shadow: 0 14px 34px rgba(15, 23, 42, 0.2), 0 2px 6px rgba(15, 23, 42, 0.08);
      -webkit-backdrop-filter: blur(16px) saturate(165%);
      backdrop-filter: blur(16px) saturate(165%);
      color: var(--hud-ink, #0f172a);
    }
    .style-pop.is-open {
      display: flex;
    }
    .style-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 5px;
    }
    .style-opt {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
      padding: 6px 8px;
      border-radius: 9px;
      background: var(--hud-well, rgba(15, 23, 42, 0.05));
      color: var(--hud-ink, #0f172a);
      text-align: left;
    }
    .style-opt strong {
      font-size: 11px;
      font-weight: 750;
      line-height: 1.2;
    }
    .style-opt small {
      font-size: 9.5px;
      opacity: 0.72;
      line-height: 1.25;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }
    .style-opt.is-active {
      background: var(--hud-accent, #2563eb);
      color: var(--hud-accent-ink, #ffffff);
    }
    .style-opt.is-active small {
      opacity: 0.88;
    }
    .size-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding-top: 7px;
      border-top: 1px solid var(--hud-sep, rgba(15, 23, 42, 0.12));
      font-size: 11px;
      font-weight: 650;
    }
    .size-ctrl {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .size-val {
      min-width: 36px;
      text-align: center;
      font-variant-numeric: tabular-nums;
      font-size: 11px;
      font-weight: 750;
    }
    .size-btn {
      padding: 3px 8px;
      background: var(--hud-well, rgba(15, 23, 42, 0.07));
      color: var(--hud-ink, #0f172a);
    }
    .close-btn {
      width: 22px;
      height: 22px;
      padding: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      margin-left: 2px;
    }
    .toast-only .controls {
      display: none !important;
    }
  `;

  const shell = document.createElement("div");
  shell.className = "shell";

  const stylePop = document.createElement("div");
  stylePop.className = "style-pop";
  const styleGrid = document.createElement("div");
  styleGrid.className = "style-grid";

  const styleBtnMap = new Map();
  for (const [key, name, tip] of WL_PT_STYLE_LIST) {
    const opt = document.createElement("button");
    opt.type = "button";
    opt.className = "style-opt";
    const strong = document.createElement("strong");
    strong.textContent = name;
    const small = document.createElement("small");
    small.textContent = tip;
    opt.title = tip;
    opt.append(strong, small);
    opt.addEventListener("click", (e) => {
      e.stopPropagation();
      handlers.onStyle?.(key);
    });
    styleBtnMap.set(key, opt);
    styleGrid.appendChild(opt);
  }

  let currentScale = 94;
  const sizeRow = document.createElement("div");
  sizeRow.className = "size-row";
  const sizeLabel = document.createElement("span");
  sizeLabel.textContent = "译文字号比例";
  const sizeCtrl = document.createElement("div");
  sizeCtrl.className = "size-ctrl";
  const btnMinus = document.createElement("button");
  btnMinus.type = "button";
  btnMinus.className = "size-btn";
  btnMinus.textContent = "A-";
  btnMinus.addEventListener("click", (e) => {
    e.stopPropagation();
    handlers.onScale?.(Math.max(75, currentScale - 6));
  });
  const sizeVal = document.createElement("span");
  sizeVal.className = "size-val";
  sizeVal.textContent = "94%";
  const btnPlus = document.createElement("button");
  btnPlus.type = "button";
  btnPlus.className = "size-btn";
  btnPlus.textContent = "A+";
  btnPlus.addEventListener("click", (e) => {
    e.stopPropagation();
    handlers.onScale?.(Math.min(125, currentScale + 6));
  });
  sizeCtrl.append(btnMinus, sizeVal, btnPlus);
  sizeRow.append(sizeLabel, sizeCtrl);
  stylePop.append(styleGrid, sizeRow);

  const hud = document.createElement("div");
  hud.className = "hud is-hidden";

  const badge = document.createElement("span");
  badge.className = "badge";
  badge.title = "Option+A 开关整页翻译 · Option+S 悬停单段速译";
  const dot = document.createElement("i");
  dot.className = "dot";
  const label = document.createElement("span");
  label.textContent = "语光译文";
  badge.append(dot, label);
  badge.addEventListener("click", () => {
    hud.classList.toggle("is-expanded");
    if (!hud.classList.contains("is-expanded")) {
      stylePop.classList.remove("is-open");
      styleTrigger.classList.remove("is-open");
    }
  });

  const controls = document.createElement("div");
  controls.className = "controls";

  const mkSeg = (items, onPick) => {
    const wrap = document.createElement("div");
    wrap.className = "seg";
    const map = new Map();
    for (const [val, txt, title] of items) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = txt;
      if (title) btn.title = title;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        onPick(val);
      });
      map.set(val, btn);
      wrap.appendChild(btn);
    }
    return { wrap, map };
  };

  const modeSeg = mkSeg(
    [["bilingual", "双语", "中英双语对照"], ["replace", "仅译", "仅显示中文译文"]],
    (v) => handlers.onMode?.(v),
  );

  const styleTrigger = document.createElement("button");
  styleTrigger.type = "button";
  styleTrigger.className = "style-trigger";
  styleTrigger.textContent = "极简无框 ▾";
  styleTrigger.title = "切换 8 套译文样式与字号大小";
  styleTrigger.addEventListener("click", (e) => {
    e.stopPropagation();
    hud.classList.add("is-expanded");
    const open = stylePop.classList.toggle("is-open");
    styleTrigger.classList.toggle("is-open", open);
  });

  const engineSeg = mkSeg(
    [["google", "免费", "免费极速（Edge / Google 自动容灾）"], ["ai", "AI", "复用已配置的 DeepSeek 模型"]],
    (v) => handlers.onEngine?.(v),
  );

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "close-btn";
  closeBtn.textContent = "×";
  closeBtn.title = "关闭网页翻译 (Option+A)";
  closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    stylePop.classList.remove("is-open");
    styleTrigger.classList.remove("is-open");
    handlers.onClose?.();
  });

  controls.append(modeSeg.wrap, styleTrigger, engineSeg.wrap, closeBtn);
  hud.append(badge, controls);
  shell.append(stylePop, hud);
  shadow.append(style, shell);

  let toastTimer = null;

  const syncPosition = () => {
    const wlRoot = document.getElementById("wordlight-root");
    const panel = wlRoot?.shadowRoot?.querySelector(".learning-panel");
    if (panel) {
      const rect = panel.getBoundingClientRect();
      if (rect.width > 120 && rect.right > window.innerWidth - 20) {
        host.style.right = `${Math.round(rect.width + 16)}px`;
        return;
      }
    }
    host.style.right = "18px";
  };

  const applyTheme = (prefs) => {
    const dark = prefs?.uiTheme === "dark";
    const pal = prefs?.uiPalette || "cobalt";
    const accent = (WL_PT_ACCENTS[pal] || WL_PT_ACCENTS.cobalt)[dark ? "dark" : "light"];
    const accentInk = dark ? "#101c25" : "#ffffff";
    shell.style.setProperty("--hud-accent", accent);
    shell.style.setProperty("--hud-accent-ink", accentInk);
    if (dark) {
      shell.style.setProperty("--hud-bg", "rgba(18, 22, 34, 0.92)");
      shell.style.setProperty("--hud-ink", "#f8fafc");
      shell.style.setProperty("--hud-sub", "#cbd5e1");
      shell.style.setProperty("--hud-border", "rgba(255, 255, 255, 0.16)");
      shell.style.setProperty("--hud-sep", "rgba(255, 255, 255, 0.14)");
      shell.style.setProperty("--hud-well", "rgba(255, 255, 255, 0.08)");
      shell.style.setProperty("--hud-hover", "rgba(255, 255, 255, 0.12)");
    } else {
      shell.style.setProperty("--hud-bg", "rgba(255, 255, 255, 0.94)");
      shell.style.setProperty("--hud-ink", "#0f172a");
      shell.style.setProperty("--hud-sub", "#475569");
      shell.style.setProperty("--hud-border", `color-mix(in srgb, ${accent} 32%, rgba(15,23,42,0.12))`);
      shell.style.setProperty("--hud-sep", "rgba(15, 23, 42, 0.12)");
      shell.style.setProperty("--hud-well", "rgba(15, 23, 42, 0.055)");
      shell.style.setProperty("--hud-hover", "rgba(15, 23, 42, 0.08)");
    }
    const pt = prefs?.pageTranslate || {};
    let curStyle = pt.style || "harmony";
    if (curStyle === "silk") curStyle = "aurora";
    currentScale = Math.max(75, Math.min(125, Number(pt.scale ?? 94) || 94));
    sizeVal.textContent = `${currentScale}%`;
    for (const [k, b] of modeSeg.map) b.classList.toggle("is-active", k === (pt.mode || "bilingual"));
    for (const [k, b] of styleBtnMap) b.classList.toggle("is-active", k === curStyle);
    const hit = WL_PT_STYLE_LIST.find(([k]) => k === curStyle) || WL_PT_STYLE_LIST[0];
    styleTrigger.textContent = `${hit[1]} ▾`;
    for (const [k, b] of engineSeg.map) b.classList.toggle("is-active", k === (pt.engine || "google"));
    const aiBtn = engineSeg.map.get("ai");
    if (aiBtn) {
      aiBtn.title = prefs?.aiConfigured ? "复用已配置的 AI 模型精译" : "请先在 Wordlight 设置中配置 AI Key（未配置时自动使用免费通道）";
    }
  };

  const ensureMounted = () => {
    if (!host.isConnected && document.documentElement) {
      const parent = youtube && document.querySelector("ytd-app");
      (parent || document.documentElement).appendChild(host);
    }
    syncPosition();
  };

  return {
    show(text, { busy = false, prefs = null, toastMs = 0 } = {}) {
      ensureMounted();
      if (prefs) applyTheme(prefs);
      clearTimeout(toastTimer);
      label.textContent = text;
      dot.classList.toggle("is-busy", Boolean(busy));
      hud.classList.toggle("toast-only", toastMs > 0);
      hud.classList.remove("is-hidden");
      if (toastMs > 0) {
        hud.classList.remove("is-expanded");
        stylePop.classList.remove("is-open");
        styleTrigger.classList.remove("is-open");
        toastTimer = setTimeout(() => {
          hud.classList.add("is-hidden");
        }, toastMs);
      }
    },
    hide() {
      clearTimeout(toastTimer);
      hud.classList.add("is-hidden");
      hud.classList.remove("is-expanded");
      stylePop.classList.remove("is-open");
      styleTrigger.classList.remove("is-open");
    },
    destroy() {
      clearTimeout(toastTimer);
      host.remove();
    },
    applyTheme,
    syncPosition,
  };
}
/* Wordlight immersive renderer & micro-HUD v3 end */
/* Wordlight immersive webpage controller v1 */
(() => {
  if (globalThis.__wlPageTranslateLoaded) return;
  globalThis.__wlPageTranslateLoaded = true;

  const DEFAULT_PREFS = {
    pageTranslate: { enabled: true, autoTranslate: false, engine: "google", mode: "bilingual", style: "harmony", scale: 94, hoverShortcut: true },
    uiTheme: "light",
    uiPalette: "cobalt",
    aiConfigured: false,
  };

  let prefs = DEFAULT_PREFS;
  let active = false;
  let sessionId = 0;
  let nextRecordId = 1;
  let ptrX = -1;
  let ptrY = -1;
  let lastUrl = location.href;

  // Lightweight local LRU cache so toggling mode / off->on is instantaneous with zero network requests
  const LOCAL_CACHE_MAX = 1200;
  const localCache = new Map();
  const records = new Map(); // id -> { id, el, text, atoms, layoutInfo, wrap, state, translated, origHidden, unclampedParent }
  let observedEls = new WeakSet();
  let failedCounts = new WeakMap();
  const observedMarked = new Set();
  const visiblePending = [];
  let inFlightBatches = 0;
  let flushTimer = null;
  let mutationTimer = null;
  let sweepTimer = null;
  let pendingMutationRoots = new Set();
  let intersectionObserver = null;
  let mutationObserver = null;
  let hud = null;
  let totalCount = 0;
  let doneCount = 0;
  let errorToastUntil = 0;
  let errorResetTimer = null;

  function cacheKey(engine, text) {
    return JSON.stringify([engine, location.origin, location.pathname, text]);
  }

  function cacheGet(engine, text) {
    if (engine === "ai") return; // The worker also keys AI hits by private model configuration.
    const k = cacheKey(engine, text);
    if (!localCache.has(k)) return undefined;
    const v = localCache.get(k);
    localCache.delete(k);
    localCache.set(k, v);
    return v;
  }

  function cacheSet(engine, text, val) {
    if (!val || engine === "ai") return;
    const k = cacheKey(engine, text);
    if (localCache.has(k)) localCache.delete(k);
    localCache.set(k, val);
    while (localCache.size > LOCAL_CACHE_MAX) {
      localCache.delete(localCache.keys().next().value);
    }
  }

  function sendBg(msg) {
    return new Promise((resolve, reject) => {
      if (typeof chrome === "undefined" || !chrome.runtime?.sendMessage) {
        reject(new Error("扩展上下文不可用"));
        return;
      }
      try {
        chrome.runtime.sendMessage(msg, (res) => {
          if (chrome.runtime.lastError) {
            const raw = chrome.runtime.lastError.message || "";
            reject(new Error(/invalidated/i.test(raw) ? "扩展已更新，请刷新当前网页后再试" : raw || "扩展连接已断开，请刷新页面"));
            return;
          }
          if (!res?.ok) {
            reject(new Error(res?.error || "请求失败"));
            return;
          }
          resolve(res.data);
        });
      } catch (err) {
        const raw = err?.message || "";
        reject(new Error(/invalidated/i.test(raw) ? "扩展已更新，请刷新当前网页后再试" : raw || "扩展连接已断开"));
      }
    });
  }

  async function refreshPrefs() {
    try {
      const data = await sendBg({ type: "page:prefs:get" });
      if (data?.pageTranslate) {
        prefs = { ...DEFAULT_PREFS, ...data, pageTranslate: { ...DEFAULT_PREFS.pageTranslate, ...data.pageTranslate } };
        if (active || records.size > 0) {
          wlPtSyncHtmlAttrs(prefs);
          hud?.applyTheme(prefs);
        }
      }
    } catch {}
    return prefs;
  }

  async function updatePagePrefs(patch) {
    prefs = { ...prefs, pageTranslate: { ...prefs.pageTranslate, ...patch } };
    wlPtSyncHtmlAttrs(prefs);
    hud?.applyTheme(prefs);
    try {
      const data = await sendBg({ type: "page:prefs:set", patch });
      if (data?.pageTranslate) {
        prefs = { ...DEFAULT_PREFS, ...data, pageTranslate: { ...DEFAULT_PREFS.pageTranslate, ...data.pageTranslate } };
        wlPtSyncHtmlAttrs(prefs);
        hud?.applyTheme(prefs);
      }
    } catch {}
  }

  function ensureHud() {
    if (!hud) {
      hud = wlPtCreateHud({
        onMode: (mode) => {
          updatePagePrefs({ mode });
          const isReplace = mode === "replace";
          for (const rec of records.values()) {
            if (rec.state === "done") wlPtApplyReplaceVisibility(rec, isReplace);
          }
          updateHudStatus();
        },
        onStyle: (style) => {
          updatePagePrefs({ style });
        },
        onScale: (scale) => {
          updatePagePrefs({ scale });
        },
        onEngine: async (engine) => {
          if (prefs.pageTranslate.engine === engine) return;
          if (engine === "ai" && !prefs.aiConfigured) {
            hud.show("未配置 AI Key，仍使用免费翻译", { prefs, toastMs: 2200 });
            return;
          }
          await updatePagePrefs({ engine });
          if (active) {
            // Re-translate current page with newly selected engine
            disableWholePage(true);
            enableWholePage();
          }
        },
        onClose: () => {
          if (active) disableWholePage(false);
          else clearAllSingleRecords(true);
        },
      });
    }
    return hud;
  }

  function updateHudStatus() {
    if (!active) return;
    if (Date.now() < errorToastUntil) return;
    const h = ensureHud();
    const busy = inFlightBatches > 0 || visiblePending.length > 0;
    const engineTag = prefs.pageTranslate.engine === "ai" && prefs.aiConfigured ? "AI" : "双语";
    if (busy && totalCount > 0) {
      h.show(`译文中 ${doneCount}/${totalCount}`, { busy: true, prefs });
    } else {
      const modeTag = prefs.pageTranslate.mode === "replace" ? "仅译文" : engineTag;
      h.show(doneCount > 0 ? `已译 ${doneCount} 段 · ${modeTag}` : `语光 · ${modeTag}`, { busy: false, prefs });
    }
  }

  function registerRecord(el) {
    if (!el || !el.isConnected || el.dataset?.wlPtId) return null;
    if (el.closest("[data-wl-pt-id], .wl-pt-wrap") || el.querySelector("[data-wl-pt-id], .wl-pt-wrap")) return null;
    const { text, atoms } = wlPtExtractTextWithAtoms(el);
    if (!text) return null;
    const layoutInfo = wlPtClassifyLayout(el, text);
    const id = `p${nextRecordId++}`;
    el.dataset.wlPtId = id;
    el.dataset.wlPtTone = layoutInfo.tone || "light";
    delete el.dataset.wlPtObserved;
    observedMarked.delete(el);
    if (layoutInfo.isClamped) el.dataset.wlPtUnclamp = "1";
    let unclampedParent = null;
    if (layoutInfo.parentClamped && el.parentElement && !el.parentElement.dataset.wlPtUnclamp) {
      el.parentElement.dataset.wlPtUnclamp = "1";
      unclampedParent = el.parentElement;
    }

    const rec = {
      id,
      el,
      text,
      atoms,
      layoutInfo,
      wrap: null,
      state: "queued",
      translated: "",
      origHidden: false,
      unclampedParent,
    };
    records.set(id, rec);
    return rec;
  }

  function renderTranslated(rec, translatedText) {
    if (!rec || !rec.el || !rec.el.isConnected) return;
    rec.translated = translatedText;
    rec.state = "done";
    if (!rec.wrap) {
      rec.wrap = wlPtCreateWrap(rec.layoutInfo, false);
      rec.el.appendChild(rec.wrap);
    } else {
      rec.wrap.textContent = "";
    }
    const textSpan = document.createElement("span");
    textSpan.className = "wl-pt-text";
    textSpan.appendChild(wlPtBuildFragment(translatedText, rec.atoms));
    rec.wrap.appendChild(textSpan);
    if (prefs.pageTranslate.mode === "replace") {
      wlPtApplyReplaceVisibility(rec, true);
    }
  }

  function enqueueForTranslation(rec) {
    if (!rec || rec.state === "done" || rec.state === "inflight") return;
    const engine = prefs.pageTranslate.engine === "ai" && prefs.aiConfigured ? "ai" : "google";
    const cached = cacheGet(engine, rec.text);
    if (cached) {
      totalCount++;
      doneCount++;
      renderTranslated(rec, cached);
      updateHudStatus();
      return;
    }
    if (rec.state === "pending") return;
    rec.state = "pending";
    totalCount++;
    if (!rec.wrap) {
      rec.wrap = wlPtCreateWrap(rec.layoutInfo, true);
      rec.el.appendChild(rec.wrap);
    }
    visiblePending.push(rec);
    scheduleFlush();
    updateHudStatus();
  }

  function scheduleFlush() {
    if (flushTimer) return;
    flushTimer = setTimeout(() => {
      flushTimer = null;
      drainBatches();
    }, 55);
  }

  function isNearViewport(el) {
    if (!el || !el.isConnected) return false;
    const r = el.getBoundingClientRect();
    return r.bottom >= -260 && r.top <= window.innerHeight + 360;
  }

  function drainBatches() {
    const mySession = sessionId;
    const MAX_CONCURRENCY = 2;
    const MAX_BATCH_ITEMS = 10;
    const MAX_BATCH_CHARS = 2000;

    while (inFlightBatches < MAX_CONCURRENCY && visiblePending.length > 0) {
      // Prioritize items currently inside/near the viewport so fast scrolling feels instant
      visiblePending.sort((a, b) => {
        const av = isNearViewport(a.el) ? 0 : 1;
        const bv = isNearViewport(b.el) ? 0 : 1;
        if (av !== bv) return av - bv;
        return (a.el?.getBoundingClientRect?.().top || 0) - (b.el?.getBoundingClientRect?.().top || 0);
      });

      const batch = [];
      let chars = 0;
      while (visiblePending.length > 0 && batch.length < MAX_BATCH_ITEMS) {
        const next = visiblePending[0];
        if (!next.el || !next.el.isConnected) {
          visiblePending.shift();
          continue;
        }
        if (batch.length > 0 && chars + next.text.length > MAX_BATCH_CHARS) break;
        visiblePending.shift();
        next.state = "inflight";
        batch.push(next);
        chars += next.text.length;
      }

      if (!batch.length) break;
      inFlightBatches++;
      updateHudStatus();

      const engine = prefs.pageTranslate.engine === "ai" && prefs.aiConfigured ? "ai" : "google";
      const routeKey = location.origin + location.pathname;
      sendBg({
        type: "page:translate",
        engine,
        pageTitle: document.title || "",
        items: batch.map((r) => ({ id: r.id, text: r.text })),
      })
        .then((res) => {
          if (mySession !== sessionId || routeKey !== location.origin + location.pathname) return;
          const map = res?.translations || {};
          const used = res?.engineUsed || engine;
          for (const rec of batch) {
            const tr = map[rec.id];
            if (tr) {
              failedCounts.delete(rec.el);
              cacheSet(used, rec.text, tr);
              doneCount++;
              renderTranslated(rec, tr);
            } else {
              // Remove empty loading dots gracefully without littering the DOM
              const protectedSkip = Boolean(res?.protectedMissing && rec.text.includes("⟦"));
              const nextFails = protectedSkip ? 2 : (failedCounts.get(rec.el) || 0) + 1;
              failedCounts.set(rec.el, nextFails);
              wlPtRestoreRecord(rec);
              records.delete(rec.id);
              observedEls.delete(rec.el);
              totalCount = Math.max(doneCount, totalCount - 1);
              if (nextFails < 2 && rec.el?.isConnected) {
                const retryEl = rec.el;
                setTimeout(() => {
                  if (active && mySession === sessionId && retryEl.isConnected) observeElement(retryEl);
                }, 1500);
              }
            }
          }
          if ((res?.fallbackFromAi || res?.protectedMissing) && active) {
            errorToastUntil = Date.now() + 2400;
            ensureHud().show(res.protectedMissing ? "部分公式或代码未能完整保留，已显示原文" : "AI 未配置，已自动切换免费翻译", { busy: false, prefs });
            clearTimeout(errorResetTimer);
            errorResetTimer = setTimeout(() => {
              errorToastUntil = 0;
              updateHudStatus();
            }, 2400);
          }
        })
        .catch((err) => {
          if (mySession !== sessionId) return;
          for (const rec of batch) {
            const nextFails = (failedCounts.get(rec.el) || 0) + 1;
            failedCounts.set(rec.el, nextFails);
            wlPtRestoreRecord(rec);
            records.delete(rec.id);
            observedEls.delete(rec.el);
            totalCount = Math.max(doneCount, totalCount - 1);
            if (nextFails < 2 && rec.el?.isConnected) {
              const retryEl = rec.el;
              setTimeout(() => {
                if (active && mySession === sessionId && retryEl.isConnected) observeElement(retryEl);
              }, 2200);
            }
          }
          errorToastUntil = Date.now() + 3400;
          ensureHud().show(err?.message || "翻译请求失败，请重试", { busy: false, prefs });
          clearTimeout(errorResetTimer);
          errorResetTimer = setTimeout(() => {
            errorToastUntil = 0;
            updateHudStatus();
          }, 3400);
        })
        .finally(() => {
          inFlightBatches = Math.max(0, inFlightBatches - 1);
          if (mySession !== sessionId) return;
          updateHudStatus();
          if (visiblePending.length > 0) scheduleFlush();
        });
    }
  }

  function observeElement(el) {
    if (!active || !el || !el.isConnected || observedEls.has(el) || wlPtHasMarkedRelation(el)) return;
    if ((failedCounts.get(el) || 0) >= 2) return;
    observedEls.add(el);
    el.dataset.wlPtObserved = "1";
    observedMarked.add(el);
    if (intersectionObserver) {
      intersectionObserver.observe(el);
    } else {
      const rec = registerRecord(el);
      if (rec) enqueueForTranslation(rec);
    }
  }

  function scheduleViewportSweep(delay = 750) {
    if (!active || sweepTimer) return;
    const mySession = sessionId;
    sweepTimer = setTimeout(() => {
      sweepTimer = null;
      if (!active || mySession !== sessionId || !document.body) return;
      scanRoot(document.body);
    }, delay);
  }

  function scanRoot(root) {
    const mySession = sessionId;
    wlPtWalkCandidatesChunked(
      root,
      (el) => {
        if (!active || mySession !== sessionId) return;
        observeElement(el);
      },
      () => {
        if (!active || mySession !== sessionId) return;
        updateHudStatus();
      },
      () => !active || mySession !== sessionId,
    );
  }

  async function enableWholePage(quietDisabled = false) {
    await refreshPrefs();
    if (prefs.pageTranslate.enabled === false) {
      if (!quietDisabled) ensureHud().show("网页沉浸式翻译已在设置中关闭", { prefs, toastMs: 2000 });
      return;
    }

    active = true;
    sessionId++;
    errorToastUntil = 0;
    clearTimeout(errorResetTimer);
    errorResetTimer = null;
    lastUrl = location.href;
    totalCount = records.size;
    doneCount = [...records.values()].filter((r) => r.state === "done").length;

    wlPtEnsureStyles(prefs);
    ensureHud().show("正在识别页面段落…", { busy: true, prefs });

    intersectionObserver = new IntersectionObserver(
      (entries) => {
        if (!active) return;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          intersectionObserver?.unobserve(el);
          if (el.dataset?.wlPtId) continue;
          const rec = registerRecord(el);
          if (rec) enqueueForTranslation(rec);
        }
      },
      { rootMargin: "240px 0px", threshold: 0 },
    );

    scanRoot(document.body);

    // Lightweight MutationObserver for infinite scroll, delayed text hydration, and recycled SPA cards
    mutationObserver = new MutationObserver((muts) => {
      if (!active) return;
      if (location.href !== lastUrl) {
        // SPA navigation detected: restart cleanly on the new route
        lastUrl = location.href;
        disableWholePage(true);
        setTimeout(() => {
          if (document.body) enableWholePage();
        }, 350);
        return;
      }
      const isInternal = (el) =>
        !el ||
        el.nodeType !== 1 ||
        el.classList?.contains("wl-pt-wrap") ||
        el.id === WL_PT_HUD_ID ||
        el.id === "wordlight-root" ||
        Boolean(el.closest?.(".wl-pt-wrap, #wl-pt-hud-host, #wordlight-root"));

      for (const m of muts) {
        if (m.type === "characterData") {
          const host = m.target?.parentElement;
          if (!isInternal(host)) pendingMutationRoots.add(host);
          continue;
        }
        for (const node of m.addedNodes) {
          if (node.nodeType === 3) {
            if ((node.nodeValue || "").trim().length >= 2 && !isInternal(m.target)) {
              pendingMutationRoots.add(m.target);
            }
            continue;
          }
          if (isInternal(node)) continue;
          pendingMutationRoots.add(node);
        }
      }
      if (!pendingMutationRoots.size || mutationTimer) return;
      mutationTimer = setTimeout(() => {
        mutationTimer = null;
        if (!active) {
          pendingMutationRoots.clear();
          return;
        }
        const roots = [...pendingMutationRoots];
        pendingMutationRoots.clear();
        const handled = new Set();
        for (const r of roots) {
          if (!r?.isConnected || wlPtIsBlockedElement(r)) continue;
          // If an SPA recycled an already-translated element with new text, refresh it cleanly
          const existingHost = r.closest?.("[data-wl-pt-id]");
          if (existingHost) {
            if (handled.has(existingHost)) continue;
            handled.add(existingHost);
            const oldRec = records.get(existingHost.dataset.wlPtId);
            if (oldRec && oldRec.state === "done") {
              const freshText = wlPtExtractTextWithAtoms(existingHost).text;
              if (freshText && freshText !== oldRec.text) {
                wlPtRestoreRecord(oldRec);
                records.delete(oldRec.id);
                observedEls.delete(existingHost);
                failedCounts.delete(existingHost);
                doneCount = Math.max(0, doneCount - 1);
                totalCount = Math.max(doneCount, totalCount - 1);
                scanRoot(existingHost);
              }
            }
            continue;
          }
          // Promote newly hydrated inline children to their enclosing heading/block so owners stay clean
          const scanTarget =
            (r.tagName === "SPAN" || r.tagName === "A" || r.tagName === "STRONG" || r.tagName === "EM")
              ? (r.closest("h1, h2, h3, h4, h5, h6, p, li, blockquote, yt-formatted-string") || r)
              : r;
          if (handled.has(scanTarget) || wlPtIsBlockedElement(scanTarget)) continue;
          handled.add(scanTarget);
          scanRoot(scanTarget);
        }
      }, 360);
    });

    if (document.body) {
      mutationObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }

  function clearAllSingleRecords(showToast) {
    sessionId++;
    clearTimeout(flushTimer);
    flushTimer = null;
    visiblePending.length = 0;
    for (const rec of records.values()) wlPtRestoreRecord(rec);
    records.clear();
    for (const el of observedMarked) {
      if (el?.dataset) delete el.dataset.wlPtObserved;
    }
    observedMarked.clear();
    observedEls = new WeakSet();
    failedCounts = new WeakMap();
    clearTimeout(sweepTimer);
    sweepTimer = null;
    totalCount = 0;
    doneCount = 0;
    wlPtClearHtmlAttrs();
    if (showToast && hud) hud.show("已恢复原文", { prefs, toastMs: 1400 });
    else hud?.hide();
  }

  function disableWholePage(silent) {
    active = false;
    sessionId++;
    errorToastUntil = 0;
    clearTimeout(errorResetTimer);
    errorResetTimer = null;
    clearTimeout(flushTimer);
    flushTimer = null;
    clearTimeout(mutationTimer);
    mutationTimer = null;
    clearTimeout(sweepTimer);
    sweepTimer = null;
    pendingMutationRoots.clear();
    visiblePending.length = 0;
    inFlightBatches = 0;

    if (intersectionObserver) {
      intersectionObserver.disconnect();
      intersectionObserver = null;
    }
    if (mutationObserver) {
      mutationObserver.disconnect();
      mutationObserver = null;
    }

    for (const rec of records.values()) wlPtRestoreRecord(rec);
    records.clear();
    for (const el of observedMarked) {
      if (el?.dataset) delete el.dataset.wlPtObserved;
    }
    observedMarked.clear();
    observedEls = new WeakSet();
    failedCounts = new WeakMap();
    totalCount = 0;
    doneCount = 0;
    wlPtClearHtmlAttrs();

    if (!silent) {
      ensureHud().show("已关闭沉浸式翻译", { prefs, toastMs: 1400 });
    } else {
      hud?.hide();
    }
  }

  function toggleWholePage() {
    if (active) disableWholePage(false);
    else enableWholePage();
  }

  async function toggleHoveredParagraph() {
    await refreshPrefs();
    if (prefs.pageTranslate.enabled === false || prefs.pageTranslate.hoverShortcut === false) return;
    if (ptrX < 0 || ptrY < 0) return;

    const hit = document.elementFromPoint(ptrX, ptrY);
    if (!hit) return;
    const candidate = wlPtFindHoveredCandidate(hit);
    if (!candidate) {
      ensureHud().show("未检测到可翻译的外语段落", { prefs, toastMs: 1500 });
      return;
    }

    // If this paragraph is already translated, toggle it OFF cleanly!
    const existingId = candidate.dataset?.wlPtId;
    if (existingId && records.has(existingId)) {
      const rec = records.get(existingId);
      wlPtRestoreRecord(rec);
      records.delete(existingId);
      if (!active && records.size === 0) wlPtClearHtmlAttrs();
      if (!active) ensureHud().show("已恢复该段原文", { prefs, toastMs: 1200 });
      return;
    }

    wlPtEnsureStyles(prefs);
    const rec = registerRecord(candidate);
    if (!rec) return;

    const engine = prefs.pageTranslate.engine === "ai" && prefs.aiConfigured ? "ai" : "google";
    const cached = cacheGet(engine, rec.text);
    if (cached) {
      renderTranslated(rec, cached);
      if (!active) ensureHud().show("单段已译 · Option+S 还原", { prefs, toastMs: 1600 });
      return;
    }

    rec.state = "inflight";
    rec.wrap = wlPtCreateWrap(rec.layoutInfo, true);
    rec.el.appendChild(rec.wrap);
    if (!active) ensureHud().show("正在翻译悬停段落…", { busy: true, prefs });

    const mySession = sessionId;
    const routeKey = location.origin + location.pathname;
    try {
      const res = await sendBg({
        type: "page:translate",
        engine,
        pageTitle: document.title || "",
        items: [{ id: rec.id, text: rec.text }],
      });
      if (mySession !== sessionId || routeKey !== location.origin + location.pathname || !records.has(rec.id)) return;
      const tr = res?.translations?.[rec.id];
      if (tr) {
        cacheSet(res?.engineUsed || engine, rec.text, tr);
        renderTranslated(rec, tr);
        if (!active) ensureHud().show("单段已译 · Option+S 还原", { prefs, toastMs: 1600 });
      } else {
        wlPtRestoreRecord(rec);
        records.delete(rec.id);
        if (res?.protectedMissing || !active) ensureHud().show(res?.protectedMissing ? "公式或代码不完整，已显示原文" : "未能获取该段译文", { prefs, toastMs: 1800 });
      }
    } catch (err) {
      wlPtRestoreRecord(rec);
      records.delete(rec.id);
      if (!active) ensureHud().show(err?.message || "翻译失败", { prefs, toastMs: 2200 });
    }
  }

  function isEditableTarget(target) {
    if (!target || target.nodeType !== 1) return false;
    const tag = target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
    if (target.isContentEditable) return true;
    return Boolean(target.closest?.("[contenteditable='true'], [contenteditable='']"));
  }

  // Ultra-cheap passive coordinate capture (2 integers only, zero DOM reads during mouse movement!)
  window.addEventListener(
    "pointermove",
    (e) => {
      ptrX = e.clientX;
      ptrY = e.clientY;
    },
    { passive: true },
  );

  // Option+A (whole page toggle) & Option+S (hover single-paragraph toggle)
  window.addEventListener(
    "keydown",
    (e) => {
      if (e.isComposing || e.repeat) return;
      if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (isEditableTarget(e.target)) return;

      if (e.code === "KeyA") {
        e.preventDefault();
        e.stopPropagation();
        toggleWholePage();
      } else if (e.code === "KeyS") {
        e.preventDefault();
        e.stopPropagation();
        toggleHoveredParagraph();
      }
    },
    true,
  );

  // Sync messages from Popup toggle button or Options page updates
  if (typeof chrome !== "undefined" && chrome.runtime?.onMessage) {
    chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
      if (msg?.type === "wordlight:page-toggle") {
        toggleWholePage();
        sendResponse?.({ ok: true, active });
        return;
      }
      if (msg?.type === "wordlight:page-prefs-changed") {
        const wasAuto = prefs.pageTranslate.autoTranslate === true;
        const previousMode = prefs.pageTranslate.mode;
        refreshPrefs().then(() => {
          const enabled = prefs.pageTranslate.enabled !== false;
          const autoNow = enabled && prefs.pageTranslate.autoTranslate === true;
          if (!enabled) {
            if (active) disableWholePage(true);
            return;
          }
          if (!wasAuto && autoNow && !active) {
            enableWholePage(true);
            return;
          }
          if (wasAuto && !autoNow && active) {
            disableWholePage(true);
            return;
          }
          if (!active && records.size === 0) return;
          // A palette change is applied by CSS. Only a mode switch needs to touch every paragraph.
          if (previousMode === prefs.pageTranslate.mode) {
            updateHudStatus();
            return;
          }
          const isReplace = prefs.pageTranslate.mode === "replace";
          for (const rec of records.values()) {
            if (rec.state === "done") wlPtApplyReplaceVisibility(rec, isReplace);
          }
          updateHudStatus();
        });
      }
    });
  }

  // Keep HUD cleanly clear of YouTube sidebar if window resizes
  window.addEventListener(
    "resize",
    () => {
      if (hud) hud.syncPosition();
    },
    { passive: true },
  );

  // When active, catch tabs/accordions revealed via CSS toggles or lazy content-visibility on scroll/click
  window.addEventListener("scroll", () => { if (active) scheduleViewportSweep(750); }, { passive: true });
  document.addEventListener("click", (e) => {
    if (!active) return;
    if (e.target?.closest?.("#wl-pt-hud-host, #wordlight-root")) return;
    scheduleViewportSweep(520);
  }, { passive: true });

  // Stay completely idle by default (zero DOM/network overhead) until Option+A / Option+S,
  // unless the user explicitly opts into automatic whole-page translation in Settings.
  async function maybeAutoTranslate() {
    await refreshPrefs();
    if (!active && prefs.pageTranslate.enabled !== false && prefs.pageTranslate.autoTranslate === true) {
      enableWholePage(true);
    }
  }
  maybeAutoTranslate();
})();
/* Wordlight immersive webpage controller v1 end */
