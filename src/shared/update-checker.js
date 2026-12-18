/* Wordlight GitHub Release Update Checker (zero-dependency, opt-in user updates) */
const WL_UPDATE_REPO = "HFUT-zhengjiahao/wordlight-extension";
const WL_UPDATE_API = `https://api.github.com/repos/${WL_UPDATE_REPO}/releases/latest`;
const WL_UPDATE_RELEASES_URL = `https://github.com/${WL_UPDATE_REPO}/releases/latest`;
const WL_UPDATE_STORAGE_KEY = "updateState";
const WL_UPDATE_CHECK_TTL_MS = 12 * 60 * 60 * 1000;

function wlParseSemver(raw) {
  if (typeof raw !== "string") return null;
  const cleaned = raw.trim().replace(/^v/i, "");
  const m = cleaned.match(/^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+[0-9A-Za-z.-]+)?$/);
  if (!m) return null;
  return {
    major: Number(m[1]),
    minor: Number(m[2]),
    patch: Number(m[3]),
    prerelease: m[4] ? m[4].split(".") : [],
  };
}

function wlCompareSemver(aRaw, bRaw) {
  const a = wlParseSemver(aRaw);
  const b = wlParseSemver(bRaw);
  if (!a || !b) return 0;
  for (const key of ["major", "minor", "patch"]) {
    if (a[key] !== b[key]) return a[key] > b[key] ? 1 : -1;
  }
  const ap = a.prerelease;
  const bp = b.prerelease;
  if (!ap.length && !bp.length) return 0;
  if (!ap.length) return 1;
  if (!bp.length) return -1;
  const len = Math.max(ap.length, bp.length);
  for (let i = 0; i < len; i++) {
    if (ap[i] === undefined) return -1;
    if (bp[i] === undefined) return 1;
    const aNum = /^\d+$/.test(ap[i]);
    const bNum = /^\d+$/.test(bp[i]);
    if (aNum && bNum) {
      const diff = Number(ap[i]) - Number(bp[i]);
      if (diff !== 0) return diff > 0 ? 1 : -1;
    } else if (aNum !== bNum) {
      return aNum ? -1 : 1;
    } else if (ap[i] !== bp[i]) {
      return ap[i] > bp[i] ? 1 : -1;
    }
  }
  return 0;
}

function wlSummarizeReleaseNotes(body, maxLines = 4) {
  if (typeof body !== "string" || !body.trim()) return [];
  const cleaned = body.replace(/<!--[\s\S]*?-->/g, "").split(/\r?\n/);
  const lines = [];
  for (const raw of cleaned) {
    let line = raw.trim();
    if (!line) continue;
    if (/^#{1,6}\s+/.test(line)) continue;
    if (/^[-*_]{3,}$/.test(line)) continue;
    if (/^\|/.test(line)) continue;
    line = line
      .replace(/^[-*+•]\s+/, "")
      .replace(/^\d+\.\s+/, "")
      .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/__([^_]+)__/g, "$1")
      .replace(/^\s*>\s*/, "")
      .trim();
    if (!line || line.length < 3) continue;
    if (line.length > 96) line = line.slice(0, 95).trimEnd() + "…";
    lines.push(line);
    if (lines.length >= maxLines) break;
  }
  return lines;
}

function wlSafeHttpsUrl(raw, fallback = WL_UPDATE_RELEASES_URL) {
  if (typeof raw !== "string" || !raw.trim()) return fallback;
  try {
    const u = new URL(raw.trim());
    if (u.protocol === "https:" && (u.hostname === "github.com" || u.hostname.endsWith(".githubusercontent.com"))) {
      return u.toString();
    }
  } catch {}
  return fallback;
}

function wlParseGithubRelease(payload, currentVersion) {
  if (!payload || typeof payload !== "object") return null;
  if (payload.draft || payload.prerelease) return null;
  const tagName = typeof payload.tag_name === "string" ? payload.tag_name.trim() : "";
  const parsed = wlParseSemver(tagName);
  if (!parsed) return null;
  const latestVersion = `${parsed.major}.${parsed.minor}.${parsed.patch}${parsed.prerelease.length ? "-" + parsed.prerelease.join(".") : ""}`;
  const releaseUrl = wlSafeHttpsUrl(payload.html_url, WL_UPDATE_RELEASES_URL);
  const assets = Array.isArray(payload.assets) ? payload.assets : [];
  const zipAsset =
    assets.find(a => a && typeof a.name === "string" && /^wordlight.*\.zip$/i.test(a.name) && typeof a.browser_download_url === "string") ||
    assets.find(a => a && typeof a.name === "string" && /\.zip$/i.test(a.name) && typeof a.browser_download_url === "string") ||
    null;
  const downloadUrl = zipAsset ? wlSafeHttpsUrl(zipAsset.browser_download_url, releaseUrl) : releaseUrl;
  return {
    latestVersion,
    tagName,
    title: (typeof payload.name === "string" && payload.name.trim()) || `Wordlight v${latestVersion}`,
    publishedAt: typeof payload.published_at === "string" ? payload.published_at : "",
    releaseUrl,
    downloadUrl,
    assetName: zipAsset?.name || "",
    notes: wlSummarizeReleaseNotes(payload.body || "", 4),
    hasUpdate: wlCompareSemver(latestVersion, currentVersion) > 0,
  };
}

function wlFormatUpdateState(rawState, currentVersion) {
  const cur = String(currentVersion || "0.0.0").replace(/^v/i, "");
  const base = rawState && typeof rawState === "object" ? rawState : {};
  const latestVersion = typeof base.latestVersion === "string" ? base.latestVersion : "";
  const hasUpdate = Boolean(latestVersion && wlCompareSemver(latestVersion, cur) > 0);
  const dismissedVersion = typeof base.dismissedVersion === "string" ? base.dismissedVersion : "";
  const dismissed = Boolean(hasUpdate && dismissedVersion === latestVersion);
  return {
    currentVersion: cur,
    latestVersion,
    tagName: typeof base.tagName === "string" ? base.tagName : "",
    title: typeof base.title === "string" ? base.title : "",
    publishedAt: typeof base.publishedAt === "string" ? base.publishedAt : "",
    releaseUrl: wlSafeHttpsUrl(base.releaseUrl, WL_UPDATE_RELEASES_URL),
    downloadUrl: wlSafeHttpsUrl(base.downloadUrl, WL_UPDATE_RELEASES_URL),
    assetName: typeof base.assetName === "string" ? base.assetName : "",
    notes: Array.isArray(base.notes) ? base.notes.filter(x => typeof x === "string").slice(0, 6) : [],
    checkedAt: Number.isFinite(base.checkedAt) ? base.checkedAt : 0,
    dismissedVersion,
    hasUpdate,
    dismissed,
    shouldNotify: hasUpdate && !dismissed,
    error: typeof base.error === "string" ? base.error : "",
  };
}

function wlSyncActionBadge(state) {
  try {
    if (typeof chrome === "undefined" || !chrome.action?.setBadgeText) return;
    if (state?.shouldNotify) {
      chrome.action.setBadgeText({ text: "NEW" }).catch?.(() => {});
      chrome.action.setBadgeBackgroundColor?.({ color: "#4f46e5" })?.catch?.(() => {});
      chrome.action.setBadgeTextColor?.({ color: "#ffffff" })?.catch?.(() => {});
    } else {
      chrome.action.setBadgeText({ text: "" }).catch?.(() => {});
    }
  } catch {}
}

async function wlGetUpdateState(store, currentVersion) {
  const raw = store ? await store.get(WL_UPDATE_STORAGE_KEY) : null;
  return wlFormatUpdateState(raw, currentVersion);
}

async function wlCheckForUpdates({
  currentVersion,
  store,
  fetchImpl = typeof fetch === "function" ? fetch : null,
  force = false,
  now = Date.now(),
} = {}) {
  const cached = await wlGetUpdateState(store, currentVersion);
  if (!force && cached.checkedAt && now - cached.checkedAt < WL_UPDATE_CHECK_TTL_MS) {
    wlSyncActionBadge(cached);
    return { ...cached, fromCache: true };
  }
  if (typeof fetchImpl !== "function") {
    return { ...cached, error: "当前环境不支持网络检查" };
  }
  const controller = typeof AbortController === "function" ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), 8000) : null;
  try {
    const res = await fetchImpl(WL_UPDATE_API, {
      method: "GET",
      headers: { Accept: "application/vnd.github+json" },
      cache: "no-store",
      signal: controller ? controller.signal : undefined,
    });
    if (res.status === 404) {
      const nextRaw = { ...cached, checkedAt: now, error: "" };
      if (store) await store.set(WL_UPDATE_STORAGE_KEY, nextRaw);
      const next = wlFormatUpdateState(nextRaw, currentVersion);
      wlSyncActionBadge(next);
      return { ...next, fromCache: false };
    }
    if (!res.ok) {
      const msg = res.status === 403 ? "GitHub 访问频率受限，请稍后再试" : `检查更新失败（HTTP ${res.status}）`;
      return { ...cached, error: msg };
    }
    const payload = await res.json();
    const parsed = wlParseGithubRelease(payload, currentVersion);
    if (!parsed) {
      const nextRaw = { ...cached, checkedAt: now, error: "" };
      if (store) await store.set(WL_UPDATE_STORAGE_KEY, nextRaw);
      const next = wlFormatUpdateState(nextRaw, currentVersion);
      wlSyncActionBadge(next);
      return { ...next, fromCache: false };
    }
    const nextRaw = {
      ...parsed,
      checkedAt: now,
      dismissedVersion: cached.dismissedVersion || "",
      error: "",
    };
    if (store) await store.set(WL_UPDATE_STORAGE_KEY, nextRaw);
    const next = wlFormatUpdateState(nextRaw, currentVersion);
    wlSyncActionBadge(next);
    return { ...next, fromCache: false };
  } catch (err) {
    const isAbort = err && (err.name === "AbortError" || /abort/i.test(String(err.message || "")));
    return { ...cached, error: isAbort ? "连接 GitHub 超时，请稍后再试" : "无法连接 GitHub 检查更新，请检查网络" };
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function wlDismissUpdate({ currentVersion, store, version } = {}) {
  const cached = await wlGetUpdateState(store, currentVersion);
  const target = String(version || cached.latestVersion || "").replace(/^v/i, "");
  const nextRaw = { ...cached, dismissedVersion: target, error: "" };
  if (store) await store.set(WL_UPDATE_STORAGE_KEY, nextRaw);
  const next = wlFormatUpdateState(nextRaw, currentVersion);
  wlSyncActionBadge(next);
  return next;
}
