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
