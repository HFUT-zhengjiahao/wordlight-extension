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
