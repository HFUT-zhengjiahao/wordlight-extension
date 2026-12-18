/* Wordlight immersive webpage translator v2 (Edge + Google multi-tier free failover + AI) */
const WL_PT_CACHE_MAX = 2000;
const WL_PT_COOLDOWN_MS = 5 * 60 * 1000;
const wlPtCache = new Map();
const wlPtInFlight = new Map();
const wlPtHostCooldown = new Map();

function wlPtCacheGet(key) {
  if (!wlPtCache.has(key)) return undefined;
  const val = wlPtCache.get(key);
  wlPtCache.delete(key);
  wlPtCache.set(key, val);
  return val;
}

function wlPtCacheSet(key, val) {
  if (!val) return;
  if (wlPtCache.has(key)) wlPtCache.delete(key);
  wlPtCache.set(key, val);
  while (wlPtCache.size > WL_PT_CACHE_MAX) {
    const first = wlPtCache.keys().next().value;
    wlPtCache.delete(first);
  }
}

function wlPtIsHostCooled(hostKey) {
  const until = wlPtHostCooldown.get(hostKey);
  if (!until) return false;
  if (Date.now() >= until) {
    wlPtHostCooldown.delete(hostKey);
    return false;
  }
  return true;
}

function wlPtMarkHostFailed(hostKey, ms = WL_PT_COOLDOWN_MS) {
  wlPtHostCooldown.set(hostKey, Date.now() + ms);
}

function wlPtCleanText(text) {
  return String(text || "").replace(/\r?\n+/g, " ").replace(/\s+/g, " ").trim();
}

function wlPtNormalizeTokenSpacing(text, sourceText) {
  let out = String(text || "").replace(/⟦\s*[Cc]\s*(\d+)\s*⟧/g, "⟦C$1⟧");
  // Recover translator-mangled bracket variants (【C0】/[C0]/⟪C0⟫) ONLY for token indices present in sourceText
  if (typeof sourceText === "string" && sourceText.includes("⟦")) {
    const valid = new Set(sourceText.match(/⟦C(\d+)⟧/g)?.map((m) => m.slice(2, -1)) || []);
    if (valid.size) {
      out = out.replace(/(?:⟦|【|\[|［|⟪|«)\s*[Cc]\s*(\d+)\s*(?:⟧|】|\]|］|⟫|»)/g, (full, idx) =>
        valid.has(idx) ? `⟦C${idx}⟧` : full,
      );
    }
  }
  return out.trim();
}

// Inline code and formula tokens are a one-to-one set. A translation may move them.
function wlPtSafeTranslation(text, translated) {
  if (!translated || typeof translated !== "string") return "";
  const clean = wlPtNormalizeTokenSpacing(translated, text);
  const tokens = value => (value.match(/⟦C\d+⟧/g) || []).sort().join(",");
  if (tokens(text) !== tokens(clean) || /[⟦⟧]/.test(clean.replace(/⟦C\d+⟧/g, ""))) return "";
  return clean;
}

/* Tier 1: Microsoft Edge native JSON-array batch translate (fast, zero 429 on shared VPNs, works inside & outside China) */
async function wlPtEdgeBatch(cleaned) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 14000);
  try {
    const url = "https://edge.microsoft.com/translate/translatetext?from=&to=zh-Hans&isEnterpriseClient=false";
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cleaned.map((it) => it.text)),
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`Edge 翻译暂时不可用（${res.status}）`);
    }
    const data = await res.json();
    if (!Array.isArray(data) || data.length !== cleaned.length) {
      throw new Error("Edge 翻译返回格式异常");
    }
    const map = {};
    for (let i = 0; i < cleaned.length; i++) {
      const tr = data[i]?.translations?.[0]?.text;
      if (typeof tr === "string" && tr.trim()) {
        map[cleaned[i].id] = wlPtNormalizeTokenSpacing(tr);
      }
    }
    if (!Object.keys(map).length) {
      throw new Error("Edge 翻译返回为空");
    }
    return map;
  } catch (err) {
    if (err?.name === "AbortError") throw new Error("Edge 翻译请求超时");
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

async function wlPtGoogleRequest(baseHost, queryText) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const url = `https://${baseHost}/translate_a/single?client=gtx&sl=auto&tl=zh-CN&dt=t`;
    const body = new URLSearchParams({ q: queryText }).toString();
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body,
      signal: controller.signal,
    });
    if (!res.ok) {
      const err = new Error(res.status === 429 ? "免费翻译请求过频，请稍候重试" : `Google 翻译暂时不可用（${res.status}）`);
      err.status = res.status;
      throw err;
    }
    const data = await res.json();
    if (!Array.isArray(data?.[0])) {
      throw new Error("Google 翻译返回格式异常");
    }
    return data[0].map((seg) => (typeof seg?.[0] === "string" ? seg[0] : "")).join("");
  } catch (err) {
    if (err?.name === "AbortError") throw new Error("网页翻译请求超时，请重试");
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

async function wlPtGoogleBatchWithHost(baseHost, cleaned) {
  if (cleaned.length === 1) {
    const out = wlPtNormalizeTokenSpacing(await wlPtGoogleRequest(baseHost, cleaned[0].text));
    return { [cleaned[0].id]: out };
  }
  const joined = cleaned.map((it) => it.text).join("\n\n");
  const full = await wlPtGoogleRequest(baseHost, joined);
  const parts = full.split(/\n{2,}/).map((s) => wlPtNormalizeTokenSpacing(s)).filter((s) => s.length > 0);
  if (parts.length === cleaned.length) {
    const map = {};
    for (let i = 0; i < cleaned.length; i++) map[cleaned[i].id] = parts[i];
    return map;
  }
  // Safe fallback when Google merges/splits paragraph breaks: translate individually (max 3 concurrent)
  const map = {};
  let cursor = 0;
  let lastErr = null;
  const worker = async () => {
    while (cursor < cleaned.length) {
      const idx = cursor++;
      const item = cleaned[idx];
      try {
        map[item.id] = wlPtNormalizeTokenSpacing(await wlPtGoogleRequest(baseHost, item.text));
      } catch (e) {
        lastErr = e;
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(3, cleaned.length) }, worker));
  if (!Object.keys(map).length && lastErr) throw lastErr;
  return map;
}

async function wlPtFreeBatch(items) {
  if (!items.length) return {};
  let cleaned = items.map((it) => ({ id: it.id, text: wlPtCleanText(it.text) }));
  const providers = [
    { key: "edge", run: () => wlPtEdgeBatch(cleaned) },
    { key: "google-web", run: () => wlPtGoogleBatchWithHost("translate.google.com", cleaned) },
    { key: "google-api", run: () => wlPtGoogleBatchWithHost("translate.googleapis.com", cleaned) },
  ];

  // Try healthy (non-cooled) providers first; if all are in cooldown, probe them in order anyway
  const activeProviders = providers.filter((p) => !wlPtIsHostCooled(p.key));
  const queue = activeProviders.length ? activeProviders : providers;

  let lastErr = null;
  const completed = Object.create(null);
  for (const p of queue) {
    try {
      const map = await p.run();
      if (map && Object.keys(map).length) {
        wlPtHostCooldown.delete(p.key);
        for (const item of cleaned) {
          const safe = wlPtSafeTranslation(item.text, map[item.id]);
          if (safe) completed[item.id] = safe;
        }
        cleaned = cleaned.filter(item => !completed[item.id]);
        if (!cleaned.length) return completed;
      }
    } catch (err) {
      lastErr = err;
      wlPtMarkHostFailed(p.key, err?.status === 429 ? WL_PT_COOLDOWN_MS : 60 * 1000);
    }
  }
  if (Object.keys(completed).length || !lastErr || cleaned.some(item => item.text.includes("⟦"))) return completed;
  throw lastErr || new Error("免费翻译服务暂时不可用，请稍后重试或切换 AI 精译");
}

// Keep legacy helper alias for tests or callers
const wlPtGoogleBatch = wlPtFreeBatch;

async function wlPtAiBatch(modelSettings, items, pageTitle) {
  const cleaned = items.map((it) => ({ id: it.id, text: wlPtCleanText(it.text) }));
  const sysPrompt = [
    "你是专业、自然的网页双语阅读翻译助手。",
    "将输入 JSON 数组中每条英文或外语网页文本翻译为流畅、简洁、贴合上下文的简体中文。",
    "严格保留 ⟦C0⟧、⟦C1⟧ 这类代码/公式占位符，不要翻译、删改或拆开它们。",
    "专有名词、产品名、库名可保留英文或自然夹杂。译文避免机械腔。",
    '严格只返回 JSON 对象：{"t":{"0":"中文译文","1":"中文译文"}}，键名必须与输入索引一一对应。',
  ].join("\n");
  const payload = cleaned.map((it, idx) => [String(idx), it.text]);
  const userPrompt = (pageTitle ? `网页标题：${String(pageTitle).slice(0, 120)}\n` : "") + JSON.stringify(payload);
  const raw = await {{AI_CALL_FN}}(modelSettings, sysPrompt, userPrompt, Math.min(3600, 320 + cleaned.length * 180), false);
  const src = raw?.t && typeof raw.t === "object" ? raw.t : raw && typeof raw === "object" ? raw : {};
  const map = {};
  for (let i = 0; i < cleaned.length; i++) {
    const val = src[String(i)] ?? src[i] ?? src[cleaned[i].id];
    if (typeof val === "string" && val.trim()) {
      map[cleaned[i].id] = wlPtNormalizeTokenSpacing(val);
    }
  }
  return map;
}

async function wlTranslateWebPageBatch(settings, req) {
  const rawItems = Array.isArray(req?.items) ? req.items : [];
  if (!rawItems.length || rawItems.length > 24) {
    throw new Error("网页翻译批次参数无效");
  }
  const items = [];
  for (const it of rawItems) {
    if (!it || typeof it.id !== "string" || !it.id || typeof it.text !== "string") continue;
    const text = wlPtCleanText(it.text);
    if (!text || text.length > 4800) continue;
    items.push({ id: it.id, text });
  }
  if (!items.length) return { translations: {}, engineUsed: "google" };

  const requestedEngine = req?.engine === "ai" || req?.engine === "google"
    ? req.engine
    : (settings?.pageTranslate?.engine || "google");
  const model = settings?.model || {};
  const canUseAi =
    requestedEngine === "ai" &&
    model.enabled !== false &&
    (!!String(model.apiKey || "").trim() || /localhost|127\.0\.0\.1/.test(String(model.baseUrl || "")));

  const engineUsed = canUseAi ? "ai" : "google";
  const fallbackFromAi = requestedEngine === "ai" && !canUseAi;
  const cachePrefix = JSON.stringify([engineUsed, req?.pageScope||"", wlPtCleanText(req?.pageTitle).slice(0, 240),
    canUseAi ? [model.baseUrl, model.provider, model.model, model.temperature, model.jsonMode, model.reasoningEffort] : null]) + ":";

  const out = {};
  const need = [];
  const waitPromises = [];
  const waitMap = new Map();

  for (const it of items) {
    const cKey = cachePrefix + it.text;
    const cached = wlPtCacheGet(cKey);
    if (cached) {
      out[it.id] = cached;
      continue;
    }
    const inflight = wlPtInFlight.get(cKey);
    if (inflight) {
      waitPromises.push(inflight);
      waitMap.set(it.id, cKey);
      continue;
    }
    // Deduplicate identical texts within the same batch
    if (!need.some((n) => n.text === it.text)) {
      need.push({ id: it.id, text: it.text, cKey });
    }
    waitMap.set(it.id, cKey);
  }

  if (need.length) {
    const batchPromise = (async () => {
      try {
        const resMap = engineUsed === "ai"
          ? await wlPtAiBatch(model, need, req?.pageTitle || "")
          : await wlPtFreeBatch(need);
        for (const n of need) {
          const translated = wlPtSafeTranslation(n.text, resMap[n.id]);
          if (translated) wlPtCacheSet(n.cKey, translated);
        }
        return resMap;
      } finally {
        for (const n of need) {
          if (wlPtInFlight.get(n.cKey) === batchPromise) wlPtInFlight.delete(n.cKey);
        }
      }
    })();
    for (const n of need) wlPtInFlight.set(n.cKey, batchPromise);
    await batchPromise;
  }

  if (waitPromises.length) {
    await Promise.allSettled(waitPromises);
  }

  for (const [id, cKey] of waitMap.entries()) {
    const val = wlPtCacheGet(cKey);
    if (val) out[id] = val;
  }

  return { translations: out, engineUsed, fallbackFromAi, protectedMissing: items.some(it => !out[it.id] && it.text.includes("⟦")) };
}
/* Wordlight immersive webpage translator v2 end */
