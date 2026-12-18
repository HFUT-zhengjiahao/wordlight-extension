/* Wordlight Vocabulary Library, Word Detail Drawer, Add Word Modal & Review Modal */
const { Ux, Fx } = (function () {
  const h = va.createElement;
  const { Fragment, useState, useEffect, useMemo, useRef, useCallback } = va;

  const WL_STATUS_LABEL = {
    learning: "学习中",
    known: "已掌握",
    ignored: "已忽略",
  };

  const WL_LIB_ICONS = {
    play: "M6 4.8a1 1 0 0 1 1.5-.86l11.2 6.66a1 1 0 0 1 0 1.72L7.5 19a1 1 0 0 1-1.5-.86Z",
    plus: "M12 5v14M5 12h14",
    volume: "M11 5 6 9H3v6h3l5 4V5Zm4.5 3.8a4.5 4.5 0 0 1 0 6.4M18.3 6a8.2 8.2 0 0 1 0 12",
    check: "m5 12.5 4.5 4.5L19 7.5",
    checkCircle: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM8.5 12.3l2.4 2.4 4.8-5",
    trash: "M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m2 0-1 12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 7m5 4v6m4-6v6",
    search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2.2 5.3L21 21",
    x: "M18 6 6 18M6 6l12 12",
    eye: "M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Zm9.5 2.8a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6Z",
    eyeOff: "M3 3l18 18M10.6 10.6a2.5 2.5 0 0 0 3.4 3.4M6.8 6.9C4.4 8.4 2.8 10.8 2.5 12c.8 2.3 4.1 6.5 9.5 6.5 1.9 0 3.5-.5 4.9-1.2M9.8 5.7A9.6 9.6 0 0 1 12 5.5c5.4 0 8.7 4.2 9.5 6.5-.4 1.1-1.3 2.5-2.6 3.7",
    grid: "M4 4h6.5v6.5H4V4Zm9.5 0H20v6.5h-6.5V4ZM4 13.5h6.5V20H4v-6.5Zm9.5 0H20V20h-6.5v-6.5Z",
    list: "M4 6h16M4 12h16M4 18h16",
    upload: "M12 15V4m0 0-4 4m4-4 4 4M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2",
    download: "M12 4v11m0 0-4-4m4 4 4-4M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2",
    more: "M6 12h.01M12 12h.01M18 12h.01",
    manage: "M4 7h10M4 12h16M4 17h12m4-10-2 2-1-1",
    video: "M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Zm7 2.8 4.2 2.2-4.2 2.2V8.8ZM8 21h8",
    tag: "M4 10.5V5a1 1 0 0 1 1-1h5.5l9 9-5.5 5.5-9-9ZM8.5 8.5h.01",
    external: "M14 5h5v5m0-5-8 8M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
    rotate: "M4 12a8 8 0 1 1 2.3 5.6M4 12V7m0 5h5",
    sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
    moon: "M20.5 14A9 9 0 0 1 10 3.5a9 9 0 1 0 10.5 10.5Z",
    book: "M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 22V5.5ZM20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5a2.5 2.5 0 0 1 2.5 2V5.5Z",
    spark: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z",
    edit: "M15.5 4.5l4 4L9 19H5v-4L15.5 4.5Z",
    chevronDown: "m6 9 6 6 6-6",
  };

  function WlLibIcon({ name, size = 15, fill = "none", className = "" }) {
    return h(
      "svg",
      {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill,
        stroke: "currentColor",
        strokeWidth: name === "more" ? 2.6 : 1.85,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className: className || undefined,
        "aria-hidden": true,
      },
      h("path", { d: WL_LIB_ICONS[name] || "" })
    );
  }

  function WlHighlightedText({ sentence, lemma, word }) {
    const clean = wlCleanSentence(sentence);
    const parts = useMemo(
      () => wlSplitHighlightParts(clean, lemma, word),
      [clean, lemma, word]
    );
    return h(
      Fragment,
      null,
      parts.map((part, idx) =>
        part.hit
          ? h("mark", { key: idx, className: "wl-lib-hit" }, part.text)
          : h(Fragment, { key: idx }, part.text)
      )
    );
  }

  function WlMasteryDots({ word, now }) {
    const count = word.status === "known" ? 5 : Math.min(5, Math.max(0, Number(word.reviewCount) || 0));
    const hint = wlFormatReviewHint(word, now);
    const title =
      word.status === "known"
        ? "已掌握"
        : word.status === "ignored"
          ? "已忽略"
          : `掌握度 ${count}/5 · ${hint.label}`;
    return h(
      "span",
      { className: `wl-lib-dots is-${word.status}`, title, "aria-label": title },
      [0, 1, 2, 3, 4].map((idx) =>
        h("i", { key: idx, className: idx < count ? "is-on" : undefined })
      )
    );
  }

  function WlDefinitionPreview({ definition, masked, peeked, onPeek, compact = false }) {
    const parsed = useMemo(() => wlFormatDefinition(definition), [definition]);
    const lines = compact ? parsed.lines.slice(0, 1) : parsed.lines.slice(0, 2);
    const hidden = masked && !peeked;

    if (!lines.length) {
      return h("p", { className: "wl-lib-def is-empty" }, "等待补充释义");
    }

    return h(
      "div",
      {
        className: `wl-lib-def${hidden ? " is-masked" : ""}${compact ? " is-compact" : ""}`,
        onClick: hidden
          ? (ev) => {
              ev.stopPropagation();
              onPeek?.();
            }
          : undefined,
        title: hidden ? "点击或悬停查看释义" : undefined,
      },
      lines.map((line, idx) =>
        h(
          "div",
          { key: idx, className: "wl-lib-def-line" },
          line.pos &&
            h(
              "span",
              { className: `wl-lib-pos${line.isDomain ? " is-domain" : ""}` },
              line.pos
            ),
          h("span", { className: "wl-lib-def-text" }, line.text)
        )
      )
    );
  }

  function hasValidContextUrl(ctx) {
    if (!ctx?.source?.url) return false;
    const href = ds(ctx);
    return href && href !== "#";
  }

  function WlLibSelect({ label, value, options, onChange, active = false, align = "right", wide = false }) {
    const [open, setOpen] = useState(false);
    const wrapRef = useRef(null);
    const btnRef = useRef(null);

    const selected = options.find((opt) => opt.value === value) || options[0];

    useEffect(() => {
      if (!open) return;
      const onPointerDown = (ev) => {
        if (!wrapRef.current?.contains(ev.target)) setOpen(false);
      };
      const onKey = (ev) => {
        if (ev.key === "Escape") {
          ev.stopPropagation();
          setOpen(false);
          btnRef.current?.focus();
        }
      };
      document.addEventListener("pointerdown", onPointerDown);
      document.addEventListener("keydown", onKey);
      return () => {
        document.removeEventListener("pointerdown", onPointerDown);
        document.removeEventListener("keydown", onKey);
      };
    }, [open]);

    function handleTriggerKeyDown(ev) {
      if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
        ev.preventDefault();
        if (!open) {
          setOpen(true);
          return;
        }
        const curIdx = Math.max(0, options.findIndex((o) => o.value === value));
        const delta = ev.key === "ArrowDown" ? 1 : -1;
        const nextOpt = options[(curIdx + delta + options.length) % options.length];
        if (nextOpt) onChange(nextOpt.value);
      }
    }

    return h(
      "div",
      { className: `wl-lib-select-wrap${open ? " is-open" : ""}`, ref: wrapRef },
      h(
        "button",
        {
          ref: btnRef,
          type: "button",
          className: `wl-lib-select-btn${active ? " is-filtered" : ""}${open ? " is-open" : ""}`,
          "aria-label": label,
          "aria-haspopup": "listbox",
          "aria-expanded": open,
          title: selected?.label || label,
          onClick: () => setOpen((v) => !v),
          onKeyDown: handleTriggerKeyDown,
        },
        h("span", { className: "wl-lib-select-label" }, selected?.label || label),
        h(WlLibIcon, { name: "chevronDown", size: 14, className: "wl-lib-select-chevron" })
      ),
      open &&
        h(
          "div",
          {
            className: `wl-lib-select-menu is-${align}${wide ? " is-wide" : ""}`,
            role: "listbox",
            "aria-label": label,
          },
          options.map((opt) => {
            const isSel = opt.value === value;
            return h(
              "button",
              {
                key: opt.value,
                type: "button",
                role: "option",
                "aria-selected": isSel,
                className: `wl-lib-select-opt${isSel ? " is-selected" : ""}`,
                title: opt.label,
                onClick: () => {
                  onChange(opt.value);
                  setOpen(false);
                },
              },
              h("span", { className: "wl-lib-select-opt-text" }, opt.label),
              opt.count != null &&
                h("span", { className: "wl-lib-select-opt-count" }, opt.count),
              isSel && h(WlLibIcon, { name: "check", size: 13, className: "wl-lib-select-opt-check" })
            );
          })
        )
    );
  }

  function WlConfirmDialog({ state, close }) {
    const cancelRef = useRef(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
      cancelRef.current?.focus();
      const onKey = (ev) => {
        if (ev.key === "Escape" && !busy) close();
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }, [busy, close]);

    async function confirm() {
      setBusy(true);
      setError("");
      try {
        await state.run();
        close();
      } catch (err) {
        setError(err?.message || "操作未完成");
      } finally {
        setBusy(false);
      }
    }

    return h(
      "div",
      {
        className: "wl-lib-backdrop wl-lib-confirm-backdrop",
        onPointerDown: (ev) => {
          if (ev.target === ev.currentTarget && !busy) close();
        },
      },
      h(
        "section",
        {
          className: "wl-lib-modal wl-lib-confirm",
          role: "alertdialog",
          "aria-modal": "true",
          "aria-labelledby": "wl-confirm-title",
          "aria-describedby": "wl-confirm-detail",
        },
        h(
          "div",
          { className: "wl-lib-confirm-icon" },
          h(WlLibIcon, { name: "trash", size: 20 })
        ),
        h("h2", { id: "wl-confirm-title" }, state.title),
        h("p", { id: "wl-confirm-detail" }, state.detail),
        error && h("p", { className: "wl-lib-form-error" }, error),
        h(
          "div",
          { className: "wl-lib-modal-actions" },
          h(
            "button",
            {
              ref: cancelRef,
              type: "button",
              className: "wl-lib-btn wl-lib-btn-secondary",
              onClick: close,
              disabled: busy,
            },
            "取消"
          ),
          h(
            "button",
            {
              type: "button",
              className: "wl-lib-btn wl-lib-btn-danger",
              onClick: confirm,
              disabled: busy,
            },
            busy ? "处理中…" : state.confirmLabel
          )
        )
      )
    );
  }

  function WlAddWordModal({ existingWords, allTags, onSave, close }) {
    const inputRef = useRef(null);
    const [word, setWord] = useState("");
    const [phonetic, setPhonetic] = useState("");
    const [definition, setDefinition] = useState("");
    const [sentence, setSentence] = useState("");
    const [translation, setTranslation] = useState("");
    const [tagsInput, setTagsInput] = useState("");
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
      inputRef.current?.focus();
      const onKey = (ev) => {
        if (ev.key === "Escape" && !saving) close();
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }, [saving, close]);

    const normalizedId = word.trim().toLowerCase().replace(/’/g, "'");
    const duplicate = useMemo(
      () => (normalizedId ? existingWords.find((w) => w.id === normalizedId) : null),
      [existingWords, normalizedId]
    );

    const appendTag = (tag) => {
      const current = tagsInput
        .split(/[,，]/)
        .map((t) => t.trim())
        .filter(Boolean);
      if (!current.includes(tag)) {
        setTagsInput([...current, tag].join(", "));
      }
    };

    async function submit(ev) {
      ev.preventDefault();
      setError("");
      let built;
      try {
        built = wlBuildManualWord({
          word,
          phonetic,
          definition,
          sentence,
          translation,
          tags: tagsInput,
        });
      } catch (err) {
        setError(err?.message || "请检查输入内容");
        return;
      }

      setSaving(true);
      try {
        const merged = duplicate
          ? {
              ...duplicate,
              phonetic: built.phonetic || duplicate.phonetic,
              definition: built.definition || duplicate.definition,
              tags: [...new Set([...duplicate.tags, ...built.tags])].slice(0, 20),
              contexts: built.contexts,
              updatedAt: Date.now(),
            }
          : built;
        await onSave(merged, !!duplicate);
        close();
      } catch (err) {
        setError(err?.message || "保存失败");
      } finally {
        setSaving(false);
      }
    }

    return h(
      "div",
      {
        className: "wl-lib-backdrop",
        onPointerDown: (ev) => {
          if (ev.target === ev.currentTarget && !saving) close();
        },
      },
      h(
        "section",
        {
          className: "wl-lib-modal wl-lib-add-modal",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "wl-add-word-title",
        },
        h(
          "header",
          { className: "wl-lib-modal-head" },
          h(
            "div",
            null,
            h("h2", { id: "wl-add-word-title" }, "添加生词"),
            h("p", null, "记录阅读或日常中遇见的单词、短语和例句。")
          ),
          h(
            "button",
            {
              type: "button",
              className: "wl-lib-icon-btn",
              onClick: close,
              disabled: saving,
              "aria-label": "关闭添加生词弹窗",
            },
            h(WlLibIcon, { name: "x", size: 18 })
          )
        ),
        h(
          "form",
          { className: "wl-lib-form", onSubmit: submit },
          h(
            "div",
            { className: "wl-lib-form-row" },
            h(
              "label",
              { className: "wl-lib-field" },
              h("span", null, "单词或短语 ", h("b", { className: "wl-lib-req" }, "*")),
              h("input", {
                ref: inputRef,
                type: "text",
                value: word,
                placeholder: "例如 rudimentary 或 figure out",
                maxLength: 96,
                onChange: (ev) => setWord(ev.target.value),
              })
            ),
            h(
              "label",
              { className: "wl-lib-field" },
              h("span", null, "音标（可选）"),
              h("input", {
                type: "text",
                value: phonetic,
                placeholder: "例如 ruːdɪˈmentəri",
                maxLength: 80,
                onChange: (ev) => setPhonetic(ev.target.value),
              })
            )
          ),
          duplicate &&
            h(
              "p",
              { className: "wl-lib-form-tip" },
              `“${duplicate.lemma}” 已在生词本中，保存后将合并新填写的释义、标签与例句。`
            ),
          h(
            "label",
            { className: "wl-lib-field" },
            h("span", null, "释义"),
            h("textarea", {
              rows: 2,
              value: definition,
              placeholder: "例如 adj. 基本的，初步的，未充分发展的",
              onChange: (ev) => setDefinition(ev.target.value),
            })
          ),
          h(
            "label",
            { className: "wl-lib-field" },
            h("span", null, "英文例句（可选）"),
            h("textarea", {
              rows: 2,
              value: sentence,
              placeholder: "粘贴一句包含这个词的真实语境…",
              onChange: (ev) => setSentence(ev.target.value),
            })
          ),
          sentence.trim() &&
            h(
              "label",
              { className: "wl-lib-field" },
              h("span", null, "例句中文翻译（可选）"),
              h("input", {
                type: "text",
                value: translation,
                placeholder: "对应的中文意思…",
                onChange: (ev) => setTranslation(ev.target.value),
              })
            ),
          h(
            "label",
            { className: "wl-lib-field" },
            h("span", null, "标签（可选，逗号分隔）"),
            h("input", {
              type: "text",
              value: tagsInput,
              placeholder: "日常表达, 科技, 值得复习",
              onChange: (ev) => setTagsInput(ev.target.value),
            }),
            allTags.length > 0 &&
              h(
                "div",
                { className: "wl-lib-tag-suggestions" },
                allTags.slice(0, 6).map((tag) =>
                  h(
                    "button",
                    {
                      key: tag,
                      type: "button",
                      className: "wl-lib-tag-suggest",
                      onClick: () => appendTag(tag),
                    },
                    `+ #${tag}`
                  )
                )
              )
          ),
          error && h("p", { className: "wl-lib-form-error" }, error),
          h(
            "div",
            { className: "wl-lib-modal-actions" },
            h(
              "button",
              {
                type: "button",
                className: "wl-lib-btn wl-lib-btn-secondary",
                onClick: close,
                disabled: saving,
              },
              "取消"
            ),
            h(
              "button",
              {
                type: "submit",
                className: "wl-lib-btn wl-lib-btn-primary",
                disabled: saving || !word.trim(),
              },
              saving ? "保存中…" : duplicate ? "合并保存" : "添加到生词本"
            )
          )
        )
      )
    );
  }

  function WlWordDrawer({ word, allTags, close, save, notify, requestDelete, hasConfirmOpen }) {
    const [notes, setNotes] = useState(word.notes || "");
    const [definition, setDefinition] = useState(word.definition || "");
    const [phonetic, setPhonetic] = useState(wlNormalizePhonetic(word.phonetic));
    const [editingPhonetic, setEditingPhonetic] = useState(false);
    const [tags, setTags] = useState(word.tags || []);
    const [tagDraft, setTagDraft] = useState("");
    const [saveState, setSaveState] = useState("saved");
    const [addingCtx, setAddingCtx] = useState(false);
    const [ctxSentence, setCtxSentence] = useState("");
    const [ctxTranslation, setCtxTranslation] = useState("");
    const seqRef = useRef(0);

    useEffect(() => {
      setNotes(word.notes || "");
      setDefinition(word.definition || "");
      setPhonetic(wlNormalizePhonetic(word.phonetic));
      setEditingPhonetic(false);
      setTags(word.tags || []);
      setTagDraft("");
      setSaveState("saved");
      setAddingCtx(false);
      setCtxSentence("");
      setCtxTranslation("");
    }, [word.id]);

    const handleClose = useCallback(() => {
      if (saveState === "dirty") {
        persist();
      }
      close();
    }, [saveState, close, notes, definition, phonetic, tags, word]);

    useEffect(() => {
      const onKey = (ev) => {
        if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === "s") {
          ev.preventDefault();
          persist();
          return;
        }
        if (ev.key === "Escape" && !hasConfirmOpen) {
          handleClose();
        }
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }, [handleClose, hasConfirmOpen]);

    async function persist(patch = {}) {
      const seq = ++seqRef.current;
      setSaveState("saving");
      try {
        await save({
          ...word,
          notes,
          definition,
          phonetic: wlNormalizePhonetic(phonetic),
          tags,
          ...patch,
        });
        if (seq === seqRef.current) setSaveState("saved");
      } catch (err) {
        if (seq === seqRef.current) setSaveState("dirty");
        notify(err?.message || "保存失败");
      }
    }

    function commitTag(raw) {
      const pieces = String(raw || "")
        .split(/[,，]/)
        .map((t) => t.trim())
        .filter(Boolean);
      if (!pieces.length) return;
      const next = [...new Set([...tags, ...pieces])].slice(0, 20);
      setTags(next);
      setTagDraft("");
      persist({ tags: next });
    }

    function removeTag(target) {
      const next = tags.filter((t) => t !== target);
      setTags(next);
      persist({ tags: next });
    }

    async function saveNewContext(ev) {
      ev.preventDefault();
      const sent = ctxSentence.trim();
      if (!sent) return;
      const now = Date.now();
      const ctx = {
        id: `manual:${now}:${Math.random().toString(36).slice(2, 7)}`,
        sentence: sent,
        translation: ctxTranslation.trim(),
        start: 0,
        end: 0,
        addedAt: now,
        source: {
          id: "manual",
          title: "手动添加",
          url: "",
          platform: "demo",
        },
      };
      await persist({ contexts: [ctx] });
      setCtxSentence("");
      setCtxTranslation("");
      setAddingCtx(false);
      notify("已添加一条新例句");
    }

    const reviewHint = wlFormatReviewHint(word);
    const suggestedTags = allTags.filter((t) => !tags.includes(t)).slice(0, 6);
    const cleanPhonetic = wlNormalizePhonetic(phonetic);

    return h(
      "div",
      {
        className: "wl-lib-backdrop wl-drawer-backdrop",
        onClick: handleClose,
      },
      h(
        "section",
        {
          className: "wl-drawer word-drawer",
          role: "dialog",
          "aria-modal": "true",
          "aria-label": `${word.lemma} 详情`,
          onClick: (ev) => ev.stopPropagation(),
        },
        h(
          "div",
          { className: "wl-drawer-head" },
          h(
            "div",
            { className: "wl-drawer-meta" },
            h("span", { className: `wl-lib-status is-${word.status}` }, WL_STATUS_LABEL[word.status]),
            h(
              "span",
              { className: "wl-drawer-date" },
              `收藏于 ${new Date(word.createdAt).toLocaleDateString("zh-CN")}`
            )
          ),
          h(
            "div",
            { className: "wl-drawer-head-actions" },
            h(
              "button",
              {
                type: "button",
                className: "wl-lib-icon-btn is-danger",
                title: `移出生词本：${word.lemma}`,
                "aria-label": `移出 ${word.lemma}`,
                onClick: () => requestDelete([word]),
              },
              h(WlLibIcon, { name: "trash", size: 16 })
            ),
            h(
              "button",
              {
                type: "button",
                className: "wl-lib-icon-btn",
                title: "关闭详情 (Esc)",
                "aria-label": "关闭单词详情",
                onClick: handleClose,
              },
              h(WlLibIcon, { name: "x", size: 18 })
            )
          )
        ),
        h(
          "div",
          { className: "wl-drawer-body" },
          h(
            "div",
            { className: "wl-drawer-hero" },
            h("h1", null, word.lemma),
            h(
              "div",
              { className: "wl-drawer-speech-row" },
              h(Yd, { word: word.lemma, phonetic: cleanPhonetic }),
              !editingPhonetic
                ? h(
                    "button",
                    {
                      type: "button",
                      className: "wl-drawer-phonetic-edit",
                      onClick: () => setEditingPhonetic(true),
                    },
                    h(WlLibIcon, { name: "edit", size: 12 }),
                    cleanPhonetic ? "改音标" : "补音标"
                  )
                : h(
                    "div",
                    { className: "wl-drawer-phonetic-box" },
                    h("input", {
                      type: "text",
                      value: phonetic,
                      autoFocus: true,
                      placeholder: "输入音标…",
                      onChange: (ev) => {
                        setPhonetic(ev.target.value);
                        setSaveState("dirty");
                      },
                      onBlur: () => {
                        setEditingPhonetic(false);
                        persist();
                      },
                      onKeyDown: (ev) => {
                        if (ev.key === "Enter") {
                          ev.preventDefault();
                          setEditingPhonetic(false);
                          persist();
                        }
                      },
                    })
                  )
            ),
            h(
              "div",
              { className: "wl-drawer-progress-card" },
              h(
                "div",
                { className: "wl-drawer-progress-info" },
                h(WlMasteryDots, { word }),
                h(
                  "span",
                  null,
                  `已复习 ${word.reviewCount || 0} / 5 次 · ${reviewHint.label}`
                )
              ),
              h(
                "div",
                { className: "wl-drawer-status-seg", role: "group", "aria-label": "掌握状态" },
                [
                  ["learning", "学习中"],
                  ["known", "已掌握"],
                  ["ignored", "已忽略"],
                ].map(([code, label]) =>
                  h(
                    "button",
                    {
                      key: code,
                      type: "button",
                      className: word.status === code ? "is-active" : undefined,
                      onClick: () => persist({ status: code }),
                    },
                    word.status === code && h(WlLibIcon, { name: "check", size: 12 }),
                    label
                  )
                )
              )
            )
          ),
          h(
            "label",
            { className: "wl-drawer-field" },
            h("span", { className: "wl-drawer-label" }, "释义"),
            h("textarea", {
              value: definition,
              rows: 2,
              placeholder: "添加或整理你更容易记住的中文释义…",
              onChange: (ev) => {
                setDefinition(ev.target.value);
                setSaveState("dirty");
              },
              onBlur: () => persist(),
            })
          ),
          h(
            "div",
            { className: "wl-drawer-contexts" },
            h(
              "div",
              { className: "wl-drawer-label-row" },
              h(
                "h3",
                null,
                "遇见的语境",
                h("span", { className: "wl-drawer-ctx-count" }, word.contexts.length)
              ),
              h(
                "button",
                {
                  type: "button",
                  className: "wl-drawer-add-ctx-btn",
                  onClick: () => setAddingCtx((v) => !v),
                },
                h(WlLibIcon, { name: addingCtx ? "x" : "plus", size: 13 }),
                addingCtx ? "取消" : "添加例句"
              )
            ),
            addingCtx &&
              h(
                "form",
                { className: "wl-drawer-add-ctx-form", onSubmit: saveNewContext },
                h("textarea", {
                  rows: 2,
                  value: ctxSentence,
                  autoFocus: true,
                  placeholder: "输入英文例句…",
                  onChange: (ev) => setCtxSentence(ev.target.value),
                }),
                h("input", {
                  type: "text",
                  value: ctxTranslation,
                  placeholder: "中文翻译（可选）…",
                  onChange: (ev) => setCtxTranslation(ev.target.value),
                }),
                h(
                  "div",
                  { className: "wl-drawer-add-ctx-actions" },
                  h(
                    "button",
                    {
                      type: "submit",
                      className: "wl-lib-btn wl-lib-btn-primary is-sm",
                      disabled: !ctxSentence.trim(),
                    },
                    "保存例句"
                  )
                )
              ),
            word.contexts.length
              ? word.contexts.map((ctx) => {
                  const cleanSent = wlCleanSentence(ctx.sentence);
                  const canJump = hasValidContextUrl(ctx);
                  return h(
                    "article",
                    { key: ctx.id, className: "wl-drawer-ctx-card" },
                    h(
                      "div",
                      { className: "wl-drawer-ctx-head" },
                      h(
                        "span",
                        { className: "wl-drawer-ctx-source" },
                        h(WlLibIcon, { name: canJump ? "video" : "book", size: 13 }),
                        h("span", null, ctx.source?.title || "手动添加")
                      ),
                      h(
                        "div",
                        { className: "wl-drawer-ctx-tools" },
                        cleanSent &&
                          h(
                            "button",
                            {
                              type: "button",
                              className: "wl-drawer-ctx-speak",
                              title: "朗读原句",
                              onClick: () => Y1(cleanSent, "us"),
                            },
                            h(WlLibIcon, { name: "volume", size: 12 }),
                            "朗读"
                          ),
                        canJump &&
                          h(
                            "a",
                            {
                              className: "wl-drawer-ctx-jump",
                              href: ds(ctx),
                              target: "_blank",
                              rel: "noreferrer",
                            },
                            h(WlLibIcon, { name: "play", size: 10, fill: "currentColor" }),
                            Ex(ctx.start),
                            h(WlLibIcon, { name: "external", size: 11 })
                          )
                      )
                    ),
                    h(
                      "p",
                      { className: "wl-drawer-ctx-en" },
                      h(WlHighlightedText, {
                        sentence: cleanSent,
                        lemma: word.lemma,
                        word: word.word,
                      })
                    ),
                    ctx.translation &&
                      h("p", { className: "wl-drawer-ctx-zh" }, ctx.translation)
                  );
                })
              : h(
                  "div",
                  { className: "wl-drawer-ctx-empty" },
                  "暂无关联视频语境，可以点击上方「添加例句」手动补充。"
                )
          ),
          h(
            "label",
            { className: "wl-drawer-field" },
            h("span", { className: "wl-drawer-label" }, "学习笔记"),
            h("textarea", {
              value: notes,
              rows: 2,
              placeholder: "记录词根联想、固定搭配、近义词辨析或自己的例句…",
              onChange: (ev) => {
                setNotes(ev.target.value);
                setSaveState("dirty");
              },
              onBlur: () => persist(),
            })
          ),
          h(
            "div",
            { className: "wl-drawer-field" },
            h(
              "div",
              { className: "wl-drawer-label-row" },
              h("span", { className: "wl-drawer-label" }, "标签"),
              h("small", null, "回车或逗号添加")
            ),
            h(
              "div",
              { className: "wl-drawer-tags-box" },
              tags.map((tag) =>
                h(
                  "span",
                  { key: tag, className: "wl-drawer-tag-chip" },
                  `#${tag}`,
                  h(
                    "button",
                    {
                      type: "button",
                      "aria-label": `移除标签 ${tag}`,
                      onClick: () => removeTag(tag),
                    },
                    h(WlLibIcon, { name: "x", size: 11 })
                  )
                )
              ),
              h("input", {
                type: "text",
                className: "wl-drawer-tag-input",
                value: tagDraft,
                placeholder: tags.length ? "继续添加…" : "输入标签，按 Enter 添加…",
                onChange: (ev) => setTagDraft(ev.target.value),
                onKeyDown: (ev) => {
                  if (ev.nativeEvent.isComposing) return;
                  if (ev.key === "Enter" || ev.key === "," || ev.key === "，") {
                    ev.preventDefault();
                    commitTag(tagDraft);
                  } else if (ev.key === "Backspace" && !tagDraft && tags.length) {
                    removeTag(tags[tags.length - 1]);
                  }
                },
                onBlur: () => {
                  if (tagDraft.trim()) commitTag(tagDraft);
                },
              })
            ),
            suggestedTags.length > 0 &&
              h(
                "div",
                { className: "wl-lib-tag-suggestions" },
                suggestedTags.map((tag) =>
                  h(
                    "button",
                    {
                      key: tag,
                      type: "button",
                      className: "wl-lib-tag-suggest",
                      onClick: () => commitTag(tag),
                    },
                    `+ #${tag}`
                  )
                )
              )
          )
        ),
        h(
          "footer",
          { className: "wl-drawer-foot" },
          h(
            "span",
            { className: `wl-drawer-save-state is-${saveState}`, "aria-live": "polite" },
            saveState === "saving"
              ? "保存中…"
              : saveState === "dirty"
                ? "有未保存更改"
                : "已自动保存"
          ),
          saveState === "dirty" &&
            h(
              "button",
              {
                type: "button",
                className: "wl-lib-btn wl-lib-btn-primary is-sm",
                onClick: () => persist(),
              },
              "立即保存"
            )
        )
      )
    );
  }

  function Ux({ words, save, reload, notify, onReview, uiTheme, onToggleTheme }) {
    const [query, setQuery] = useState("");
    const [statusTab, setStatusTab] = useState("all");
    const [dueOnly, setDueOnly] = useState(false);
    const [viewMode, setViewMode] = useState("grid");
    const [sortBy, setSortBy] = useState("recent");
    const [sourceId, setSourceId] = useState("all");
    const [tagFilter, setTagFilter] = useState("all");
    const [maskMode, setMaskMode] = useState(false);
    const [peekedIds, setPeekedIds] = useState(() => new Set());
    const [activeWordId, setActiveWordId] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showExportMenu, setShowExportMenu] = useState(false);
    const [showMoreMenu, setShowMoreMenu] = useState(false);
    const [manageMode, setManageMode] = useState(false);
    const [selectedIds, setSelectedIds] = useState(() => new Set());
    const [confirmState, setConfirmState] = useState(null);

    const fileInputRef = useRef(null);
    const exportRef = useRef(null);
    const moreRef = useRef(null);
    const now = Date.now();

    const stats = useMemo(() => {
      const todayKey = new Date(now).toDateString();
      let learning = 0;
      let known = 0;
      let ignored = 0;
      let due = 0;
      let today = 0;
      const days = new Set();
      for (const w of words) {
        if (w.status === "learning") {
          learning += 1;
          if ((Number(w.nextReviewAt) || 0) <= now) due += 1;
        } else if (w.status === "known") {
          known += 1;
        } else if (w.status === "ignored") {
          ignored += 1;
        }
        const dayStr = new Date(w.createdAt).toDateString();
        days.add(dayStr);
        if (dayStr === todayKey) today += 1;
      }
      const activeTotal = Math.max(0, words.length - ignored);
      const masteryPct = activeTotal ? Math.round((known / activeTotal) * 100) : 0;
      return {
        total: words.length,
        learning,
        known,
        ignored,
        due,
        today,
        studyDays: days.size,
        masteryPct,
      };
    }, [words, now]);

    const sources = useMemo(() => {
      const map = new Map();
      for (const w of words) {
        const seenInWord = new Set();
        for (const ctx of w.contexts || []) {
          if (!ctx?.source?.id) continue;
          if (!map.has(ctx.source.id)) {
            map.set(ctx.source.id, { ...ctx.source, count: 0 });
          }
          if (!seenInWord.has(ctx.source.id)) {
            seenInWord.add(ctx.source.id);
            map.get(ctx.source.id).count += 1;
          }
        }
      }
      return [...map.values()];
    }, [words]);

    const tagEntries = useMemo(() => {
      const freq = new Map();
      for (const w of words) {
        for (const tag of w.tags || []) {
          freq.set(tag, (freq.get(tag) || 0) + 1);
        }
      }
      return [...freq.entries()]
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .map(([tag, count]) => ({ tag, count }));
    }, [words]);

    const allTags = useMemo(() => tagEntries.map((item) => item.tag), [tagEntries]);

    const filteredWords = useMemo(() => {
      const q = query.trim().toLowerCase();
      return words
        .filter((w) => {
          if (statusTab !== "all" && w.status !== statusTab) return false;
          if (dueOnly && (w.status !== "learning" || (Number(w.nextReviewAt) || 0) > now)) return false;
          if (sourceId !== "all" && !w.contexts.some((c) => c.source.id === sourceId)) return false;
          if (tagFilter !== "all" && !(w.tags || []).includes(tagFilter)) return false;
          if (q) {
            const haystack = [
              w.lemma,
              w.word,
              w.definition,
              w.notes,
              ...(w.tags || []),
              ...(w.contexts || []).flatMap((c) => [c.sentence, c.translation, c.source?.title || ""]),
            ]
              .join(" ")
              .toLowerCase();
            if (!haystack.includes(q)) return false;
          }
          return true;
        })
        .sort((a, b) => {
          if (sortBy === "alphabetical") return a.lemma.localeCompare(b.lemma);
          if (sortBy === "oldest") return a.createdAt - b.createdAt;
          if (sortBy === "due") {
            const aRank = a.status === "learning" ? ((Number(a.nextReviewAt) || 0) <= now ? 0 : 1) : 2;
            const bRank = b.status === "learning" ? ((Number(b.nextReviewAt) || 0) <= now ? 0 : 1) : 2;
            if (aRank !== bRank) return aRank - bRank;
            if (aRank < 2) return (Number(a.nextReviewAt) || 0) - (Number(b.nextReviewAt) || 0);
            return b.updatedAt - a.updatedAt;
          }
          return b.updatedAt - a.updatedAt;
        });
    }, [words, statusTab, dueOnly, sourceId, tagFilter, query, sortBy, now]);

    const activeWord = useMemo(
      () => words.find((w) => w.id === activeWordId) || null,
      [words, activeWordId]
    );
    const selectedWords = useMemo(
      () => words.filter((w) => selectedIds.has(w.id)),
      [words, selectedIds]
    );
    const allVisibleSelected =
      filteredWords.length > 0 && filteredWords.every((w) => selectedIds.has(w.id));
    const filteredLearning = useMemo(
      () => filteredWords.filter((w) => w.status === "learning"),
      [filteredWords]
    );
    const hasActiveFilter =
      !!query.trim() || sourceId !== "all" || tagFilter !== "all" || dueOnly;

    useEffect(() => {
      setSelectedIds(new Set());
    }, [statusTab, query, sourceId, tagFilter, dueOnly]);

    useEffect(() => {
      if (!maskMode) setPeekedIds(new Set());
    }, [maskMode]);

    useEffect(() => {
      if (tagFilter !== "all" && !allTags.includes(tagFilter)) setTagFilter("all");
    }, [allTags, tagFilter]);

    useEffect(() => {
      if (sourceId !== "all" && !sources.some((s) => s.id === sourceId)) setSourceId("all");
    }, [sources, sourceId]);

    useEffect(() => {
      if (!showExportMenu && !showMoreMenu) return;
      const onPointerDown = (ev) => {
        if (showExportMenu && !exportRef.current?.contains(ev.target)) setShowExportMenu(false);
        if (showMoreMenu && !moreRef.current?.contains(ev.target)) setShowMoreMenu(false);
      };
      const onKey = (ev) => {
        if (ev.key === "Escape") {
          setShowExportMenu(false);
          setShowMoreMenu(false);
        }
      };
      document.addEventListener("pointerdown", onPointerDown);
      document.addEventListener("keydown", onKey);
      return () => {
        document.removeEventListener("pointerdown", onPointerDown);
        document.removeEventListener("keydown", onKey);
      };
    }, [showExportMenu, showMoreMenu]);

    function undoRestoreAction(removedWords) {
      return {
        label: "撤销",
        run: async () => {
          try {
            await _e({ type: "words:import", words: removedWords });
            await reload();
            notify(
              removedWords.length === 1
                ? `已恢复 ${removedWords[0]?.lemma || "这个词"}`
                : `已恢复 ${removedWords.length} 个词`
            );
          } catch (err) {
            notify(err?.message || "恢复失败");
          }
        },
      };
    }

    async function deleteWordsNow(list) {
      const removed = await _e({
        type: "words:delete-many",
        ids: list.map((w) => w.id),
      });
      setActiveWordId(null);
      setSelectedIds(new Set());
      setManageMode(false);
      await reload();
      if (!removed.length) {
        notify("这些词已经不在生词本中");
        return;
      }
      notify(
        removed.length === 1
          ? `已移出 ${removed[0]?.lemma || "这个词"}`
          : `已移出 ${removed.length} 个词`,
        undoRestoreAction(removed)
      );
    }

    function requestDelete(list) {
      if (!list.length) return;
      setConfirmState({
        title:
          list.length === 1
            ? `移出 “${list[0]?.lemma}”？`
            : `移出选中的 ${list.length} 个单词？`,
        detail:
          list.length === 1
            ? `会同时移除它在 ${list[0]?.contexts?.length || 0} 段语境中的收藏。删除后 6 秒内可以撤销。`
            : "它们的语境、笔记和标签会一起从生词本移除。删除后 6 秒内可以撤销。",
        confirmLabel: list.length === 1 ? "移出单词" : `移出 ${list.length} 个词`,
        run: () => deleteWordsNow(list),
      });
    }

    function requestClearAll() {
      if (!words.length) return;
      const snapshot = [...words];
      setShowMoreMenu(false);
      setManageMode(false);
      setConfirmState({
        title: "清空整个生词本？",
        detail: `将移除全部 ${snapshot.length} 个单词以及所有语境、笔记和标签。清空后 6 秒内可以撤销。`,
        confirmLabel: `清空 ${snapshot.length} 个词`,
        run: async () => {
          const removed = await _e({ type: "words:clear" });
          setActiveWordId(null);
          setSelectedIds(new Set());
          await reload();
          notify(`已清空 ${removed.length} 个词`, undoRestoreAction(removed));
        },
      });
    }

    async function quickToggleMaster(word, ev) {
      ev?.stopPropagation();
      const prevStatus = word.status;
      const nextStatus = word.status === "known" ? "learning" : "known";
      try {
        await save({
          ...word,
          status: nextStatus,
          reviewCount: nextStatus === "known" ? Math.max(5, word.reviewCount || 0) : word.reviewCount || 0,
        });
        notify(
          nextStatus === "known"
            ? `已将 “${word.lemma}” 标记为已掌握`
            : `已将 “${word.lemma}” 恢复为学习中`,
          {
            label: "撤销",
            run: async () => {
              await save({ ...word, status: prevStatus });
            },
          }
        );
      } catch (err) {
        notify(err?.message || "状态更新失败");
      }
    }

    async function bulkSetStatus(nextStatus) {
      const ids = [...selectedIds];
      if (!ids.length) return;
      try {
        const count = await _e({ type: "words:set-status", ids, status: nextStatus });
        setSelectedIds(new Set());
        await reload();
        notify(
          count
            ? `已将 ${count} 个词标记为${WL_STATUS_LABEL[nextStatus]}`
            : "这些词已经是这个状态"
        );
      } catch (err) {
        notify(err?.message || "批量操作失败");
      }
    }

    function toggleSelect(id) {
      setSelectedIds((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });
    }

    function toggleSelectAllVisible() {
      setSelectedIds((prev) => {
        const next = new Set(prev);
        if (filteredWords.every((w) => next.has(w.id))) {
          filteredWords.forEach((w) => next.delete(w.id));
        } else {
          filteredWords.forEach((w) => next.add(w.id));
        }
        return next;
      });
    }

    function togglePeek(id) {
      setPeekedIds((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });
    }

    async function importJsonFile(file) {
      if (!file) return;
      try {
        if (file.size > 25e6) throw new Error("导入文件请小于 25MB");
        const parsed = JSON.parse(await file.text());
        const list = Array.isArray(parsed) ? parsed : parsed?.words;
        if (!Array.isArray(list) || !list.every(Ou)) {
          throw new Error("请选择 Wordlight 导出的生词 JSON 文件");
        }
        const total = await _e({ type: "words:import", words: list });
        setSelectedIds(new Set());
        setManageMode(false);
        await reload();
        notify(`导入完成，现有 ${total} 个词，重复词条已自动合并`);
      } catch (err) {
        notify(err?.message || "导入失败");
      }
    }

    function resetFilters() {
      setQuery("");
      setSourceId("all");
      setTagFilter("all");
      setDueOnly(false);
      setStatusTab("all");
    }

    function renderGridCard(word) {
      const ctx = word.contexts?.[0];
      const cleanSentence = ctx ? wlCleanSentence(ctx.sentence) : "";
      const cleanPhonetic = wlNormalizePhonetic(word.phonetic);
      const hint = wlFormatReviewHint(word, now);
      const isSelected = manageMode && selectedIds.has(word.id);
      const isPeeked = peekedIds.has(word.id);
      const canJump = hasValidContextUrl(ctx);
      const isKnown = word.status === "known";

      return h(
        "article",
        {
          key: word.id,
          className: `wl-lib-card${isSelected ? " is-selected" : ""}${maskMode && !isPeeked ? " is-masked-card" : ""}`,
        },
        h("button", {
          type: "button",
          className: "wl-lib-card-hit",
          "aria-label": manageMode ? `选择 ${word.lemma}` : `查看 ${word.lemma} 详情`,
          "aria-pressed": manageMode ? isSelected : undefined,
          onClick: () => (manageMode ? toggleSelect(word.id) : setActiveWordId(word.id)),
        }),
        h(
          "div",
          { className: "wl-lib-card-top" },
          h(
            "div",
            { className: "wl-lib-card-badges" },
            h("span", { className: `wl-lib-status is-${word.status}` }, WL_STATUS_LABEL[word.status]),
            word.status === "learning" &&
              hint.due &&
              h("span", { className: "wl-lib-due-pill" }, "待复习"),
            h(WlMasteryDots, { word, now })
          ),
          h(
            "div",
            { className: "wl-lib-card-actions" },
            manageMode
              ? h("input", {
                  type: "checkbox",
                  className: "wl-lib-checkbox",
                  checked: isSelected,
                  "aria-label": `选择 ${word.lemma}`,
                  onChange: () => toggleSelect(word.id),
                })
              : h(
                  Fragment,
                  null,
                  h(
                    "button",
                    {
                      type: "button",
                      className: "wl-lib-card-btn",
                      title: `朗读 ${word.lemma}`,
                      "aria-label": `朗读 ${word.lemma}`,
                      onClick: (ev) => {
                        ev.stopPropagation();
                        Y1(word.lemma, "us");
                      },
                    },
                    h(WlLibIcon, { name: "volume", size: 14 })
                  ),
                  h(
                    "button",
                    {
                      type: "button",
                      className: `wl-lib-card-btn${isKnown ? " is-known-on" : ""}`,
                      title: isKnown ? "恢复为学习中" : "标为已掌握",
                      "aria-label": isKnown
                        ? `将 ${word.lemma} 恢复为学习中`
                        : `将 ${word.lemma} 标为已掌握`,
                      onClick: (ev) => quickToggleMaster(word, ev),
                    },
                    h(WlLibIcon, { name: isKnown ? "checkCircle" : "check", size: 14 })
                  ),
                  h(
                    "button",
                    {
                      type: "button",
                      className: "wl-lib-card-btn is-danger is-reveal-hover",
                      title: "移出生词本",
                      "aria-label": `移出生词本：${word.lemma}`,
                      onClick: (ev) => {
                        ev.stopPropagation();
                        requestDelete([word]);
                      },
                    },
                    h(WlLibIcon, { name: "trash", size: 14 })
                  )
                )
          )
        ),
        h(
          "div",
          { className: "wl-lib-card-word-row" },
          h("h2", { className: "wl-lib-word" }, word.lemma),
          cleanPhonetic &&
            h("span", { className: "wl-lib-phonetic" }, `/${cleanPhonetic}/`)
        ),
        h(WlDefinitionPreview, {
          definition: word.definition,
          masked: maskMode,
          peeked: isPeeked,
          onPeek: () => togglePeek(word.id),
        }),
        cleanSentence
          ? h(
              "div",
              { className: "wl-lib-quote" },
              h(
                "p",
                { className: "wl-lib-quote-en" },
                h(WlHighlightedText, {
                  sentence: cleanSentence,
                  lemma: word.lemma,
                  word: word.word,
                })
              ),
              ctx.translation &&
                h(
                  "p",
                  {
                    className: `wl-lib-quote-zh${maskMode && !isPeeked ? " is-masked" : ""}`,
                    onClick:
                      maskMode && !isPeeked
                        ? (ev) => {
                            ev.stopPropagation();
                            togglePeek(word.id);
                          }
                        : undefined,
                  },
                  ctx.translation
                )
            )
          : h(
              "div",
              { className: "wl-lib-quote is-note" },
              h(
                "p",
                { className: "wl-lib-quote-note" },
                word.notes ? word.notes : "手动收藏 · 点击补充例句或学习笔记"
              )
            ),
        h(
          "div",
          { className: "wl-lib-card-foot" },
          canJump
            ? h(
                "a",
                {
                  className: "wl-lib-source-link",
                  href: ds(ctx),
                  target: "_blank",
                  rel: "noreferrer",
                  title: `${ctx.source.title} (${Ex(ctx.start)})`,
                  onClick: (ev) => ev.stopPropagation(),
                },
                h(WlLibIcon, { name: "video", size: 12 }),
                h("span", { className: "wl-lib-source-time" }, Ex(ctx.start)),
                h("span", { className: "wl-lib-source-title" }, ctx.source.title),
                word.contexts.length > 1 &&
                  h("b", { className: "wl-lib-ctx-more" }, `+${word.contexts.length - 1}`)
              )
            : h(
                "span",
                { className: "wl-lib-source-muted" },
                h(WlLibIcon, { name: ctx ? "video" : "book", size: 12 }),
                h("span", { className: "wl-lib-source-title" }, ctx?.source?.title || "手动添加"),
                word.contexts.length > 1 &&
                  h("b", { className: "wl-lib-ctx-more" }, `+${word.contexts.length - 1}`)
              ),
          h(
            "div",
            { className: "wl-lib-foot-right" },
            (word.tags || []).slice(0, 2).map((tag) =>
              h(
                "button",
                {
                  key: tag,
                  type: "button",
                  className: `wl-lib-tag-pill${tagFilter === tag ? " is-active" : ""}`,
                  onClick: (ev) => {
                    ev.stopPropagation();
                    setTagFilter((cur) => (cur === tag ? "all" : tag));
                  },
                },
                `#${tag}`
              )
            ),
            h("span", { className: "wl-lib-date" }, wlFormatShortDate(word.createdAt, now))
          )
        )
      );
    }

    function renderListRow(word) {
      const ctx = word.contexts?.[0];
      const cleanSentence = ctx ? wlCleanSentence(ctx.sentence) : "";
      const cleanPhonetic = wlNormalizePhonetic(word.phonetic);
      const isSelected = manageMode && selectedIds.has(word.id);
      const isPeeked = peekedIds.has(word.id);
      const isKnown = word.status === "known";

      return h(
        "div",
        {
          key: word.id,
          className: `wl-lib-row${isSelected ? " is-selected" : ""}${maskMode && !isPeeked ? " is-masked-card" : ""}`,
        },
        h("button", {
          type: "button",
          className: "wl-lib-card-hit",
          "aria-label": manageMode ? `选择 ${word.lemma}` : `查看 ${word.lemma} 详情`,
          onClick: () => (manageMode ? toggleSelect(word.id) : setActiveWordId(word.id)),
        }),
        h(
          "div",
          { className: "wl-lib-row-word" },
          manageMode &&
            h("input", {
              type: "checkbox",
              className: "wl-lib-checkbox",
              checked: isSelected,
              "aria-label": `选择 ${word.lemma}`,
              onChange: () => toggleSelect(word.id),
            }),
          !manageMode &&
            h(
              "button",
              {
                type: "button",
                className: "wl-lib-row-speak",
                title: `朗读 ${word.lemma}`,
                "aria-label": `朗读 ${word.lemma}`,
                onClick: (ev) => {
                  ev.stopPropagation();
                  Y1(word.lemma, "us");
                },
              },
              h(WlLibIcon, { name: "volume", size: 13 })
            ),
          h(
            "div",
            { className: "wl-lib-row-term" },
            h("strong", null, word.lemma),
            cleanPhonetic && h("small", null, `/${cleanPhonetic}/`)
          )
        ),
        h(
          "div",
          { className: "wl-lib-row-def" },
          h(WlDefinitionPreview, {
            definition: word.definition,
            masked: maskMode,
            peeked: isPeeked,
            onPeek: () => togglePeek(word.id),
            compact: true,
          })
        ),
        h(
          "div",
          { className: "wl-lib-row-ctx" },
          cleanSentence
            ? h(
                "p",
                { title: cleanSentence },
                h(WlHighlightedText, {
                  sentence: cleanSentence,
                  lemma: word.lemma,
                  word: word.word,
                })
              )
            : h("p", { className: "is-empty" }, word.notes || "—")
        ),
        h(
          "div",
          { className: "wl-lib-row-ops" },
          h("span", { className: `wl-lib-status is-${word.status}` }, WL_STATUS_LABEL[word.status]),
          h(WlMasteryDots, { word, now }),
          !manageMode &&
            h(
              "button",
              {
                type: "button",
                className: `wl-lib-card-btn${isKnown ? " is-known-on" : ""}`,
                title: isKnown ? "恢复为学习中" : "标为已掌握",
                "aria-label": isKnown
                  ? `将 ${word.lemma} 恢复为学习中`
                  : `将 ${word.lemma} 标为已掌握`,
                onClick: (ev) => quickToggleMaster(word, ev),
              },
              h(WlLibIcon, { name: isKnown ? "checkCircle" : "check", size: 14 })
            ),
          !manageMode &&
            h(
              "button",
              {
                type: "button",
                className: "wl-lib-card-btn is-danger is-reveal-hover",
                title: "移出生词本",
                "aria-label": `移出生词本：${word.lemma}`,
                onClick: (ev) => {
                  ev.stopPropagation();
                  requestDelete([word]);
                },
              },
              h(WlLibIcon, { name: "trash", size: 14 })
            )
        )
      );
    }

    return h(
      "div",
      { className: "wl-lib" },
      h(
        "header",
        { className: "wl-lib-head" },
        h(
          "div",
          { className: "wl-lib-head-title" },
          h("h1", null, "我的生词本"),
          h(
            "p",
            null,
            stats.total
              ? `共 ${stats.total} 词 · ${stats.due} 待复习 · 掌握率 ${stats.masteryPct}%`
              : "收藏看视频时遇见的词，连同你理解它的那一刻。"
          )
        ),
        h(
          "div",
          { className: "wl-lib-head-actions" },
          h(
            "button",
            {
              type: "button",
              className: "wl-lib-btn wl-lib-btn-secondary",
              onClick: () => setShowAddModal(true),
            },
            h(WlLibIcon, { name: "plus", size: 15 }),
            "添加生词"
          ),
          h(
            "button",
            {
              type: "button",
              className: "wl-lib-btn wl-lib-btn-primary",
              disabled: stats.learning === 0,
              onClick: () => onReview(),
            },
            h(WlLibIcon, { name: "play", size: 13, fill: "currentColor" }),
            "开始复习",
            stats.learning > 0 &&
              h("span", { className: "wl-lib-btn-badge" }, stats.due || stats.learning)
          ),
          typeof onToggleTheme === "function" &&
            h(
              "button",
              {
                type: "button",
                className: "wc-light",
                title: uiTheme === "dark" ? "切换到浅色模式" : "切换到深色模式",
                "aria-label": uiTheme === "dark" ? "切换到浅色模式" : "切换到深色模式",
                onClick: onToggleTheme,
              },
              h(WlLibIcon, { name: uiTheme === "dark" ? "sun" : "moon", size: 17 })
            )
        )
      ),

      stats.total > 0 &&
        h(
          "section",
          { className: "wl-lib-overview", "aria-label": "词汇学习概览" },
          h(
            "div",
            { className: "wl-lib-kpis" },
            h(
              "button",
              {
                type: "button",
                className: `wl-lib-kpi${statusTab === "all" && !dueOnly ? " is-active" : ""}`,
                onClick: () => {
                  setStatusTab("all");
                  setDueOnly(false);
                },
              },
              h("span", { className: "wl-lib-kpi-label" }, "全部词汇"),
              h("strong", null, stats.total),
              h("small", null, `${sources.length || 1} 个语境来源`)
            ),
            h(
              "button",
              {
                type: "button",
                className: `wl-lib-kpi${statusTab === "learning" ? " is-active" : ""}`,
                onClick: () => {
                  setStatusTab("learning");
                  setDueOnly(false);
                },
              },
              h("span", { className: "wl-lib-kpi-label" }, "正在学习"),
              h("strong", { className: stats.due > 0 ? "is-accent" : undefined }, stats.learning),
              h("small", null, stats.due > 0 ? `${stats.due} 个待复习` : "今日复习已完成")
            ),
            h(
              "button",
              {
                type: "button",
                className: `wl-lib-kpi${statusTab === "known" ? " is-active" : ""}`,
                onClick: () => {
                  setStatusTab("known");
                  setDueOnly(false);
                },
              },
              h("span", { className: "wl-lib-kpi-label" }, "已经掌握"),
              h("strong", { className: stats.known > 0 ? "is-success" : undefined }, stats.known),
              h("small", null, `掌握度 ${stats.masteryPct}%`)
            ),
            h(
              "div",
              { className: "wl-lib-kpi is-static" },
              h("span", { className: "wl-lib-kpi-label" }, "今日新增"),
              h("strong", null, `+${stats.today}`),
              h("small", null, `累计 ${stats.studyDays} 个学习日`)
            )
          ),
          h(
            "div",
            {
              className: "wl-lib-progress-rail",
              role: "progressbar",
              "aria-valuenow": stats.masteryPct,
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-label": `已掌握 ${stats.masteryPct}%`,
            },
            h("div", {
              className: "wl-lib-progress-fill",
              style: { width: `${stats.masteryPct}%` },
            })
          )
        ),

      h(
        "section",
        { className: "wl-lib-dock", "aria-label": "筛选与工具" },
        h(
          "div",
          { className: "wl-lib-dock-top" },
          h(
            "div",
            { className: "wl-lib-tabs", role: "tablist", "aria-label": "按状态筛选" },
            [
              ["all", "全部", stats.total],
              ["learning", "学习中", stats.learning],
              ["known", "已掌握", stats.known],
              ["ignored", "已忽略", stats.ignored],
            ].map(([code, label, count]) =>
              h(
                "button",
                {
                  key: code,
                  type: "button",
                  role: "tab",
                  "aria-selected": statusTab === code,
                  className: statusTab === code ? "is-active" : undefined,
                  onClick: () => {
                    setStatusTab(code);
                    if (code === "known" || code === "ignored") setDueOnly(false);
                  },
                },
                label,
                h("span", null, count)
              )
            ),
            stats.due > 0 &&
              (statusTab === "all" || statusTab === "learning") &&
              h(
                "button",
                {
                  type: "button",
                  className: `wl-lib-due-toggle${dueOnly ? " is-active" : ""}`,
                  onClick: () => setDueOnly((v) => !v),
                },
                h("i", { className: "wl-lib-due-dot" }),
                `待复习 ${stats.due}`
              )
          ),
          h(
            "div",
            { className: "wl-lib-tools" },
            stats.total > 0 &&
              h(
                "button",
                {
                  type: "button",
                  className: `wl-lib-tool-btn${maskMode ? " is-active" : ""}`,
                  title: maskMode ? "显示所有释义" : "遮挡释义用于自测，悬停或点击即可偷看",
                  onClick: () => setMaskMode((v) => !v),
                },
                h(WlLibIcon, { name: maskMode ? "eyeOff" : "eye", size: 14 }),
                maskMode ? "自测中" : "遮词自测"
              ),
            stats.total > 0 &&
              h(
                "button",
                {
                  type: "button",
                  className: `wl-lib-tool-btn${manageMode ? " is-active" : ""}`,
                  onClick: () => {
                    setManageMode((v) => !v);
                    setSelectedIds(new Set());
                    setShowMoreMenu(false);
                  },
                },
                h(WlLibIcon, { name: "manage", size: 14 }),
                manageMode ? "完成" : "管理"
              ),
            h(
              "button",
              {
                type: "button",
                className: "wl-lib-tool-btn",
                onClick: () => fileInputRef.current?.click(),
              },
              h(WlLibIcon, { name: "upload", size: 14 }),
              "导入"
            ),
            h(
              "div",
              { className: "wl-lib-menu-wrap", ref: exportRef },
              h(
                "button",
                {
                  type: "button",
                  className: `wl-lib-tool-btn${showExportMenu ? " is-active" : ""}`,
                  "aria-haspopup": "menu",
                  "aria-expanded": showExportMenu,
                  disabled: stats.total === 0,
                  onClick: () => {
                    setShowMoreMenu(false);
                    setShowExportMenu((v) => !v);
                  },
                },
                h(WlLibIcon, { name: "download", size: 14 }),
                "导出"
              ),
              showExportMenu &&
                h(
                  "div",
                  { className: "wl-lib-popover", role: "menu" },
                  h(
                    "button",
                    {
                      type: "button",
                      role: "menuitem",
                      onClick: () => {
                        ss(
                          "wordlight-vocabulary.json",
                          JSON.stringify(
                            {
                              version: 1,
                              exportedAt: new Date().toISOString(),
                              words: filteredWords,
                            },
                            null,
                            2
                          ),
                          "application/json"
                        );
                        setShowExportMenu(false);
                        notify(`已导出 ${filteredWords.length} 个词为 JSON 备份`);
                      },
                    },
                    h("strong", null, "JSON 完整备份"),
                    h("small", null, "保留全部语境、笔记和进度，可随时导入恢复")
                  ),
                  h(
                    "button",
                    {
                      type: "button",
                      role: "menuitem",
                      onClick: () => {
                        ss("wordlight-anki.tsv", wx(filteredWords), "text/tab-separated-values");
                        setShowExportMenu(false);
                        notify(`已导出 ${filteredWords.length} 个词为 Anki TSV`);
                      },
                    },
                    h("strong", null, "Anki 制卡文件 (TSV)"),
                    h("small", null, "制表符分隔，可直接导入 Anki 牌组")
                  ),
                  h(
                    "button",
                    {
                      type: "button",
                      role: "menuitem",
                      onClick: () => {
                        ss("wordlight-vocabulary.csv", wlBuildCsv(filteredWords), "text/csv");
                        setShowExportMenu(false);
                        notify(`已导出 ${filteredWords.length} 个词为 CSV 表格`);
                      },
                    },
                    h("strong", null, "通用表格 (CSV)"),
                    h("small", null, "适合 Excel、Numbers、Notion 导入查看")
                  )
                )
            ),
            stats.total > 0 &&
              h(
                "div",
                { className: "wl-lib-menu-wrap", ref: moreRef },
                h(
                  "button",
                  {
                    type: "button",
                    className: `wl-lib-tool-btn is-icon-only${showMoreMenu ? " is-active" : ""}`,
                    "aria-label": "更多操作",
                    "aria-haspopup": "menu",
                    "aria-expanded": showMoreMenu,
                    onClick: () => {
                      setShowExportMenu(false);
                      setShowMoreMenu((v) => !v);
                    },
                  },
                  h(WlLibIcon, { name: "more", size: 15 })
                ),
                showMoreMenu &&
                  h(
                    "div",
                    { className: "wl-lib-popover is-compact", role: "menu" },
                    h(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "is-danger",
                        onClick: requestClearAll,
                      },
                      h(WlLibIcon, { name: "trash", size: 14 }),
                      "清空全部生词"
                    )
                  )
              )
          )
        ),

        stats.total > 0 &&
          h(
            "div",
            { className: "wl-lib-filters" },
            h(
              "label",
              { className: "wl-lib-search" },
              h(WlLibIcon, { name: "search", size: 15 }),
              h("input", {
                type: "text",
                value: query,
                placeholder: "搜索单词、释义、原句、笔记或标签…",
                onChange: (ev) => setQuery(ev.target.value),
              }),
              query &&
                h(
                  "button",
                  {
                    type: "button",
                    className: "wl-lib-search-clear",
                    "aria-label": "清除搜索",
                    onClick: () => setQuery(""),
                  },
                  h(WlLibIcon, { name: "x", size: 13 })
                )
            ),
            sources.length > 0 &&
              h(WlLibSelect, {
                label: "按来源视频筛选",
                value: sourceId,
                active: sourceId !== "all",
                wide: true,
                onChange: setSourceId,
                options: [
                  { value: "all", label: "全部来源", count: words.length },
                  ...sources.map((src) => ({
                    value: src.id,
                    label: src.title,
                    count: src.count,
                  })),
                ],
              }),
            tagEntries.length > 0 &&
              h(WlLibSelect, {
                label: "按标签筛选",
                value: tagFilter,
                active: tagFilter !== "all",
                onChange: setTagFilter,
                options: [
                  { value: "all", label: "全部标签" },
                  ...tagEntries.map(({ tag, count }) => ({
                    value: tag,
                    label: `#${tag}`,
                    count,
                  })),
                ],
              }),
            h(WlLibSelect, {
              label: "排序方式",
              value: sortBy,
              onChange: setSortBy,
              options: [
                { value: "recent", label: "最近更新" },
                { value: "due", label: "待复习优先" },
                { value: "oldest", label: "最早收藏" },
                { value: "alphabetical", label: "字母 A–Z" },
              ],
            }),
            h(
              "div",
              { className: "wl-lib-view-seg", role: "group", "aria-label": "切换视图" },
              h(
                "button",
                {
                  type: "button",
                  className: viewMode === "grid" ? "is-active" : undefined,
                  title: "卡片视图",
                  "aria-label": "卡片视图",
                  onClick: () => setViewMode("grid"),
                },
                h(WlLibIcon, { name: "grid", size: 15 })
              ),
              h(
                "button",
                {
                  type: "button",
                  className: viewMode === "list" ? "is-active" : undefined,
                  title: "紧凑列表视图",
                  "aria-label": "紧凑列表视图",
                  onClick: () => setViewMode("list"),
                },
                h(WlLibIcon, { name: "list", size: 15 })
              )
            )
          ),

        hasActiveFilter &&
          stats.total > 0 &&
          h(
            "div",
            { className: "wl-lib-filter-bar" },
            h(
              "span",
              null,
              `已筛选出 ${filteredWords.length} / ${stats.total} 个单词`
            ),
            h(
              "div",
              { className: "wl-lib-filter-bar-actions" },
              filteredLearning.length > 0 &&
                filteredLearning.length !== stats.learning &&
                h(
                  "button",
                  {
                    type: "button",
                    className: "wl-lib-link-btn",
                    onClick: () => onReview(filteredLearning),
                  },
                  h(WlLibIcon, { name: "play", size: 11, fill: "currentColor" }),
                  `复习当前 ${filteredLearning.length} 词`
                ),
              h(
                "button",
                {
                  type: "button",
                  className: "wl-lib-link-btn is-muted",
                  onClick: resetFilters,
                },
                "清除筛选"
              )
            )
          )
      ),

      manageMode &&
        h(
          "div",
          { className: "wl-lib-bulk", role: "region", "aria-label": "批量管理" },
          h("span", null, "已选 ", h("b", null, selectedIds.size), " 个"),
          h(
            "button",
            {
              type: "button",
              onClick: toggleSelectAllVisible,
              disabled: !filteredWords.length,
            },
            allVisibleSelected ? "取消全选" : `全选当前 ${filteredWords.length} 个`
          ),
          h("span", { className: "wl-lib-bulk-sep" }),
          h(
            "button",
            {
              type: "button",
              disabled: !selectedIds.size,
              onClick: () => bulkSetStatus("learning"),
            },
            "标为学习中"
          ),
          h(
            "button",
            {
              type: "button",
              disabled: !selectedIds.size,
              onClick: () => bulkSetStatus("known"),
            },
            "标为已掌握"
          ),
          h(
            "button",
            {
              type: "button",
              disabled: !selectedIds.size,
              onClick: () => bulkSetStatus("ignored"),
            },
            "忽略"
          ),
          h(
            "button",
            {
              type: "button",
              className: "is-danger",
              disabled: !selectedIds.size,
              onClick: () => requestDelete(selectedWords),
            },
            h(WlLibIcon, { name: "trash", size: 13 }),
            "删除选中"
          )
        ),

      h("input", {
        ref: fileInputRef,
        hidden: true,
        type: "file",
        accept: ".json",
        onChange: (ev) => {
          importJsonFile(ev.target.files?.[0]);
          ev.target.value = "";
        },
      }),

      filteredWords.length > 0
        ? viewMode === "grid"
          ? h("div", { className: "wl-lib-grid" }, filteredWords.map(renderGridCard))
          : h(
              "div",
              { className: "wl-lib-list" },
              h(
                "div",
                { className: "wl-lib-list-head", "aria-hidden": true },
                h("span", null, "单词"),
                h("span", null, "释义"),
                h("span", null, "语境例句"),
                h("span", null, "进度与操作")
              ),
              filteredWords.map(renderListRow)
            )
        : h(
            "section",
            { className: "wl-lib-empty" },
            h(
              "div",
              { className: "wl-lib-empty-icon" },
              h(WlLibIcon, { name: words.length ? "search" : "book", size: 28 })
            ),
            h(
              "h2",
              null,
              words.length ? "没有匹配的单词" : "你的第一个生词，正在等你"
            ),
            h(
              "p",
              null,
              words.length
                ? "试试换个关键词，或清除当前的来源与标签筛选。"
                : "看英文 YouTube 视频时悬停查词并收藏，原句、译文与视频时间点会自动留在这里。"
            ),
            h(
              "div",
              { className: "wl-lib-empty-actions" },
              words.length
                ? h(
                    "button",
                    {
                      type: "button",
                      className: "wl-lib-btn wl-lib-btn-primary",
                      onClick: resetFilters,
                    },
                    "清除筛选条件"
                  )
                : h(
                    Fragment,
                    null,
                    h(
                      "a",
                      {
                        className: "wl-lib-btn wl-lib-btn-primary",
                        href: "https://www.youtube.com",
                        target: "_blank",
                        rel: "noreferrer",
                      },
                      h(WlLibIcon, { name: "play", size: 13, fill: "currentColor" }),
                      "打开 YouTube 开始学习"
                    ),
                    h(
                      "button",
                      {
                        type: "button",
                        className: "wl-lib-btn wl-lib-btn-secondary",
                        onClick: () => setShowAddModal(true),
                      },
                      h(WlLibIcon, { name: "plus", size: 14 }),
                      "手动添加第一个生词"
                    )
                  )
            )
          ),

      activeWord &&
        h(WlWordDrawer, {
          word: activeWord,
          allTags,
          close: () => setActiveWordId(null),
          save,
          notify,
          requestDelete,
          hasConfirmOpen: !!confirmState,
        }),

      showAddModal &&
        h(WlAddWordModal, {
          existingWords: words,
          allTags,
          close: () => setShowAddModal(false),
          onSave: async (newWord, wasMerge) => {
            await save(newWord);
            notify(
              wasMerge
                ? `已更新并合并 “${newWord.lemma}”`
                : `已将 “${newWord.lemma}” 添加到生词本`
            );
          },
        }),

      confirmState &&
        h(WlConfirmDialog, {
          state: confirmState,
          close: () => setConfirmState(null),
        })
    );
  }

  function Fx({ words, save, close }) {
    const initialQueue = useMemo(
      () =>
        [...words]
          .sort((a, b) => (Number(a.nextReviewAt) || 0) - (Number(b.nextReviewAt) || 0))
          .slice(0, 20),
      []
    );

    const [queue, setQueue] = useState(initialQueue);
    const [index, setIndex] = useState(0);
    const [revealed, setRevealed] = useState(false);
    const [saving, setSaving] = useState(false);
    const [autoSpeak, setAutoSpeak] = useState(false);
    const [rememberedCount, setRememberedCount] = useState(0);
    const [newlyMastered, setNewlyMastered] = useState(0);
    const [missedWords, setMissedWords] = useState([]);

    const current = queue[index] || null;
    const total = queue.length;
    const progressPct = total ? Math.round((Math.min(index, total) / total) * 100) : 100;

    useEffect(() => {
      if (autoSpeak && current?.lemma) {
        Y1(current.lemma, "us");
      }
    }, [autoSpeak, current?.id]);

    const grade = useCallback(
      async (remembered) => {
        if (!current || saving) return;
        setSaving(true);
        try {
          const nextCount = remembered ? (Number(current.reviewCount) || 0) + 1 : 0;
          const intervalDays = remembered
            ? [1, 3, 7, 14, 30][Math.min(4, nextCount - 1)]
            : 0.1;
          const nextStatus = nextCount >= 5 ? "known" : "learning";
          const updated = {
            ...current,
            reviewCount: nextCount,
            nextReviewAt: Date.now() + intervalDays * 864e5,
            status: nextStatus,
          };
          await save(updated);
          if (remembered) {
            setRememberedCount((c) => c + 1);
            if (nextStatus === "known" && current.status !== "known") {
              setNewlyMastered((c) => c + 1);
            }
          } else {
            setMissedWords((prev) =>
              prev.some((item) => item.id === updated.id) ? prev : [...prev, updated]
            );
          }
          setIndex((i) => i + 1);
          setRevealed(false);
        } finally {
          setSaving(false);
        }
      },
      [current, saving, save]
    );

    useEffect(() => {
      const onKey = (ev) => {
        if (ev.isComposing || ev.ctrlKey || ev.metaKey || ev.altKey) return;
        if (ev.target?.closest("input,textarea,select")) return;
        if (ev.key === "Escape") {
          ev.preventDefault();
          close();
          return;
        }
        if (!current) return;
        if (ev.key === " " || ev.key === "Enter") {
          if (!revealed) {
            ev.preventDefault();
            setRevealed(true);
          }
        } else if (ev.key === "r" || ev.key === "R") {
          ev.preventDefault();
          Y1(current.lemma, "us");
        } else if (revealed && !saving && ev.key === "1") {
          ev.preventDefault();
          grade(false);
        } else if (revealed && !saving && ev.key === "2") {
          ev.preventDefault();
          grade(true);
        }
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }, [current, revealed, saving, grade, close]);

    function retryMissed() {
      if (!missedWords.length) return;
      setQueue(missedWords);
      setIndex(0);
      setRevealed(false);
      setRememberedCount(0);
      setNewlyMastered(0);
      setMissedWords([]);
    }

    const ctx = current?.contexts?.[0];
    const cleanSentence = ctx ? wlCleanSentence(ctx.sentence) : "";
    const parsedDef = useMemo(
      () => wlFormatDefinition(current?.definition || ""),
      [current?.definition]
    );

    return h(
      "div",
      {
        className: "wl-lib-backdrop wl-review-backdrop",
        onPointerDown: (ev) => {
          if (ev.target === ev.currentTarget && !saving) close();
        },
      },
      h(
        "section",
        {
          className: "wl-review review-modal",
          role: "dialog",
          "aria-modal": "true",
          "aria-label": "生词复习",
        },
        h(
          "div",
          { className: "wl-review-rail" },
          h("div", {
            className: "wl-review-rail-fill",
            style: { width: `${progressPct}%` },
          })
        ),
        h(
          "header",
          { className: "wl-review-head" },
          h(
            "div",
            { className: "wl-review-title" },
            h("strong", null, "生词复习"),
            current &&
              h(
                "span",
                { className: "wl-review-counter" },
                `${index + 1} / ${total}`
              ),
            (rememberedCount > 0 || missedWords.length > 0) &&
              h(
                "span",
                { className: "wl-review-tally" },
                `记住 ${rememberedCount} · 巩固 ${missedWords.length}`
              )
          ),
          h(
            "div",
            { className: "wl-review-head-right" },
            current &&
              h(
                "button",
                {
                  type: "button",
                  className: `wl-review-auto-btn${autoSpeak ? " is-active" : ""}`,
                  onClick: () => setAutoSpeak((v) => !v),
                  title: "切词时自动朗读单词",
                },
                h(WlLibIcon, { name: "volume", size: 13 }),
                "自动朗读"
              ),
            h(
              "button",
              {
                type: "button",
                className: "wl-lib-icon-btn",
                onClick: close,
                "aria-label": "结束复习",
                title: "结束复习 (Esc)",
              },
              h(WlLibIcon, { name: "x", size: 18 })
            )
          )
        ),

        current
          ? h(
              "div",
              { className: "wl-review-body" },
              h(
                "div",
                { className: "wl-review-stage" },
                h(WlMasteryDots, { word: current }),
                h(
                  "span",
                  null,
                  `掌握度 ${Math.min(5, current.reviewCount || 0)} / 5`
                )
              ),
              h("h1", { className: "wl-review-word" }, current.lemma),
              h(
                "div",
                { className: "wl-review-speech" },
                h(Yd, {
                  word: current.lemma,
                  phonetic: wlNormalizePhonetic(current.phonetic),
                })
              ),
              cleanSentence &&
                h(
                  "div",
                  { className: "wl-review-quote" },
                  h(
                    "p",
                    null,
                    h(WlHighlightedText, {
                      sentence: cleanSentence,
                      lemma: current.lemma,
                      word: current.word,
                    })
                  ),
                  h(
                    "div",
                    { className: "wl-review-quote-meta" },
                    ctx?.source?.title && h("span", null, ctx.source.title),
                    h(
                      "button",
                      {
                        type: "button",
                        className: "wl-review-sent-speak",
                        onClick: () => Y1(cleanSentence, "us"),
                      },
                      h(WlLibIcon, { name: "volume", size: 12 }),
                      "听原句"
                    )
                  )
                ),
              revealed
                ? h(
                    "div",
                    { className: "wl-review-answer" },
                    parsedDef.lines.length
                      ? h(
                          "div",
                          { className: "wl-review-def-list" },
                          parsedDef.lines.map((line, i) =>
                            h(
                              "div",
                              { key: i, className: "wl-lib-def-line" },
                              line.pos &&
                                h(
                                  "span",
                                  {
                                    className: `wl-lib-pos${line.isDomain ? " is-domain" : ""}`,
                                  },
                                  line.pos
                                ),
                              h("span", { className: "wl-lib-def-text" }, line.text)
                            )
                          )
                        )
                      : h("p", { className: "wl-review-no-def" }, "暂无释义，可在生词本详情中补充。"),
                    ctx?.translation &&
                      h("p", { className: "wl-review-zh" }, ctx.translation),
                    current.notes &&
                      h(
                        "p",
                        { className: "wl-review-note" },
                        h("strong", null, "笔记："),
                        current.notes
                      ),
                    hasValidContextUrl(ctx) &&
                      h(
                        "a",
                        {
                          className: "wl-review-jump",
                          href: ds(ctx),
                          target: "_blank",
                          rel: "noreferrer",
                        },
                        h(WlLibIcon, { name: "play", size: 10, fill: "currentColor" }),
                        `跳转到原视频 ${Ex(ctx.start)}`,
                        h(WlLibIcon, { name: "external", size: 11 })
                      )
                  )
                : h(
                    "button",
                    {
                      type: "button",
                      className: "wl-review-reveal-btn",
                      onClick: () => setRevealed(true),
                    },
                    h(WlLibIcon, { name: "eye", size: 16 }),
                    "显示释义与译文",
                    h("kbd", null, "Space")
                  ),
              h(
                "div",
                { className: "wl-review-actions" },
                h(
                  "button",
                  {
                    type: "button",
                    className: "wl-lib-btn wl-lib-btn-secondary wl-review-again",
                    disabled: saving || !revealed,
                    onClick: () => grade(false),
                  },
                  h(WlLibIcon, { name: "rotate", size: 14 }),
                  "再学一次",
                  h("kbd", null, "1")
                ),
                h(
                  "button",
                  {
                    type: "button",
                    className: "wl-lib-btn wl-lib-btn-primary wl-review-got",
                    disabled: saving || !revealed,
                    onClick: () => grade(true),
                  },
                  h(WlLibIcon, { name: "check", size: 15 }),
                  "记住了",
                  h("kbd", null, "2")
                )
              ),
              h(
                "p",
                { className: "wl-review-shortcuts" },
                "Space 翻面 · 1 再学一次 · 2 记住了 · R 朗读单词 · Esc 退出"
              )
            )
          : h(
              "div",
              { className: "wl-review-done" },
              h(
                "div",
                { className: "wl-review-done-icon" },
                h(WlLibIcon, { name: "spark", size: 28 })
              ),
              h("h2", null, total ? "本轮复习已完成" : "当前没有待复习单词"),
              total > 0 &&
                h(
                  "div",
                  { className: "wl-review-done-stats" },
                  h(
                    "div",
                    null,
                    h("strong", null, total),
                    h("span", null, "本轮复习")
                  ),
                  h(
                    "div",
                    null,
                    h("strong", { className: "is-success" }, rememberedCount),
                    h("span", null, "已记住")
                  ),
                  h(
                    "div",
                    null,
                    h("strong", { className: missedWords.length ? "is-accent" : undefined }, missedWords.length),
                    h("span", null, "待巩固")
                  ),
                  newlyMastered > 0 &&
                    h(
                      "div",
                      null,
                      h("strong", { className: "is-success" }, `+${newlyMastered}`),
                      h("span", null, "新掌握")
                    )
                ),
              h(
                "div",
                { className: "wl-review-done-actions" },
                missedWords.length > 0 &&
                  h(
                    "button",
                    {
                      type: "button",
                      className: "wl-lib-btn wl-lib-btn-secondary",
                      onClick: retryMissed,
                    },
                    h(WlLibIcon, { name: "rotate", size: 14 }),
                    `重练待巩固的 ${missedWords.length} 词`
                  ),
                h(
                  "button",
                  {
                    type: "button",
                    className: "wl-lib-btn wl-lib-btn-primary",
                    onClick: close,
                  },
                  "返回生词本"
                )
              )
            )
      )
    );
  }

  return { Ux, Fx };
})();
/* Wordlight Vocabulary Library end */
