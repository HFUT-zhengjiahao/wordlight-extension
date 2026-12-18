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
