/* Wordlight hover card, shortcuts & phrase helpers */
function wlBuildPhrase(cueText, idxA, idxB) {
  if (typeof cueText !== "string") return null;
  const tokens = {{TOK_FN}}(cueText);
  const lo = Math.max(0, Math.min(idxA, idxB));
  const hi = Math.min(tokens.length - 1, Math.max(idxA, idxB));
  let slice = tokens.slice(lo, hi + 1);
  while (slice.length && !slice[0].word) slice.shift();
  while (slice.length && !slice[slice.length - 1].word) slice.pop();
  const wordCount = slice.filter((t) => t.word).length;
  if (wordCount < 2) return null;
  if (wordCount > 8) {
    let count = 0;
    const capped = [];
    for (const tok of slice) {
      if (tok.word) {
        if (count >= 8) break;
        count++;
      }
      capped.push(tok);
    }
    while (capped.length && !capped[capped.length - 1].word) capped.pop();
    slice = capped;
  }
  const out = slice.map((t) => t.text).join("").replace(/\s+/g, " ").trim();
  return out.length >= 3 && out.length <= 90 ? out : null;
}
function wlParseHoverDefs(translation) {
  if (typeof translation !== "string" || !translation.trim()) return [];
  return translation
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 4)
    .map((line) => {
      const m = line.match(/^([a-z]{1,5}\.|\[[^\]]{1,8}\])\s*(.+)$/i);
      return m ? { pos: m[1], text: m[2] } : { pos: "", text: line };
    });
}
function WlHoverCard({ hover, style, isSaved, onSave, onDetail }) {
  if (!hover) return null;
  const displayWord = hover.word || hover.lemma;
  const showLemma =
    hover.lemma &&
    displayWord &&
    hover.lemma.toLowerCase() !== displayWord.toLowerCase();
  const defs = wlParseHoverDefs(hover.entry?.translation);
  return (0, y.jsxs)("div", {
    className: "hover-card wl-hover-card-v2",
    style,
    "data-testid": "hover-card",
    children: [
      (0, y.jsxs)("div", {
        className: "wl-hc-head",
        children: [
          (0, y.jsxs)("div", {
            className: "wl-hc-word-wrap",
            children: [
              (0, y.jsx)("strong", { className: "wl-hc-word", lang: "en", children: displayWord }),
              showLemma &&
                (0, y.jsx)("span", {
                  className: "wl-hc-lemma",
                  children: `→ ${hover.lemma}`,
                }),
            ],
          }),
          (0, y.jsx)("span", {
            className: `wl-hc-badge${isSaved ? " is-saved" : ""}`,
            children: isSaved ? "已收藏" : "离线词典",
          }),
        ],
      }),
      (0, y.jsx)({{PRON_COMP}}, {
        word: displayWord,
        phonetic: hover.entry?.phonetic,
      }),
      (0, y.jsx)("div", {
        className: "wl-hc-defs",
        children: defs.length
          ? defs.map((row, idx) =>
              (0, y.jsxs)(
                "div",
                {
                  className: "wl-hc-def-row",
                  children: [
                    row.pos
                      ? (0, y.jsx)("span", { className: "wl-hc-pos", children: row.pos })
                      : (0, y.jsx)("span", { className: "wl-hc-dot" }),
                    (0, y.jsx)("span", { className: "wl-hc-meaning", children: row.text }),
                  ],
                },
                idx,
              ),
            )
          : (0, y.jsx)("p", {
              className: "wl-hc-empty",
              children: "离线词典暂未收录，点击右侧查看 AI 语境精讲。",
            }),
      }),
      (0, y.jsxs)("div", {
        className: "wl-hc-actions",
        children: [
          (0, y.jsxs)("button", {
            type: "button",
            className: `wl-hc-btn wl-hc-save${isSaved ? " is-saved" : ""}`,
            onClick: () => onSave(hover),
            children: [
              isSaved ? (0, y.jsx)({{SAVED_ICON}}, { size: 13 }) : (0, y.jsx)({{SAVE_ICON}}, { size: 13 }),
              isSaved ? "存本句语境" : "收藏",
            ],
          }),
          (0, y.jsxs)("button", {
            type: "button",
            className: "wl-hc-btn wl-hc-detail",
            onClick: () => onDetail(hover),
            children: ["AI 精讲", (0, y.jsx)({{ARROW_ICON}}, { size: 13 })],
          }),
        ],
      }),
    ],
  });
}
function WlShortcutsPopover({ speed, popoverRef, onClose }) {
  const boostSym = typeof wlBoostKeySymbol === "function" ? wlBoostKeySymbol(speed?.boostKey) : "→";
  const stepVal = speed?.stepRate || 0.25;
  const sections = [
    {
      title: "字幕与精听",
      rows: [
        [["A", "D"], "上一句 / 下一句"],
        [["S"], "重播当前句"],
        [["W"], "播放 / 暂停"],
        [["Q"], "句末自动暂停"],
        [["L"], "单句循环开关"],
      ],
    },
    {
      title: "倍速控制",
      rows: [
        [[`长按 ${boostSym}`], "临时倍速，松手恢复"],
        [["1"], "恢复 1.0x / 切回上次倍速"],
        [["2", "3"], "快速切至 2.0x / 3.0x"],
        [["-", "="], `微调倍速（±${stepVal}x）`],
      ],
    },
    {
      title: "查词与短语",
      rows: [
        [["悬停单词"], "词卡预览并句末暂停"],
        [["点击单词"], "打开 AI 语境精讲"],
        [["拖选 / Shift+点"], "选中连续词做短语精讲"],
      ],
    },
  ];
  return (0, y.jsxs)("div", {
    className: "wl-shortcuts-popover",
    ref: popoverRef,
    role: "dialog",
    "aria-label": "快捷键速查",
    children: [
      (0, y.jsxs)("div", {
        className: "wl-sc-head",
        children: [
          (0, y.jsx)("strong", { children: "快捷键速查" }),
          (0, y.jsx)("button", {
            type: "button",
            className: "wl-sp-close",
            "aria-label": "关闭快捷键速查",
            onClick: onClose,
            children: (0, y.jsx)({{CLOSE_ICON}}, { size: 14 }),
          }),
        ],
      }),
      (0, y.jsx)("div", {
        className: "wl-sc-body",
        children: sections.map((sec) =>
          (0, y.jsxs)(
            "div",
            {
              className: "wl-sc-group",
              children: [
                (0, y.jsx)("div", { className: "wl-sc-group-title", children: sec.title }),
                (0, y.jsx)("div", {
                  className: "wl-sc-rows",
                  children: sec.rows.map(([keys, desc], i) =>
                    (0, y.jsxs)(
                      "div",
                      {
                        className: "wl-sc-row",
                        children: [
                          (0, y.jsx)("span", { className: "wl-sc-desc", children: desc }),
                          (0, y.jsx)("span", {
                            className: "wl-sc-keys",
                            children: keys.map((k, j) => (0, y.jsx)("kbd", { children: k }, j)),
                          }),
                        ],
                      },
                      i,
                    ),
                  ),
                }),
              ],
            },
            sec.title,
          ),
        ),
      }),
    ],
  });
}
/* Wordlight hover card, shortcuts & phrase helpers end */
