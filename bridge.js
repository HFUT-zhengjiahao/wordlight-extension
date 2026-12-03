"use strict";
(() => {
  const win = window;
  if (win.__wordlightBridge) return;
  win.__wordlightBridge = true;

  const PAGE_SRC = "wordlight:page";
  const EXT_SRC = "wordlight:extension";
  const currentVideoId = () => {
    try {
      return new URL(location.href).searchParams.get("v") || "";
    } catch {
      return "";
    }
  };
  const post = (type, payload = {}) => {
    try {
      window.postMessage({ source: PAGE_SRC, type, videoId: currentVideoId(), ...payload }, location.origin);
    } catch {}
  };

  // Per-video caches (bounded to 3 recent videos) so early document_start captures survive until content.js mounts.
  const capCache = new Map(); // videoId -> Map<langKey, { language, text, url, auto }>
  const zhCache = new Map(); // videoId -> { text, label }
  const potCache = new Map(); // videoId -> { pot, c, cver, xosf, caps, url }
  const loadInFlight = new Map(); // videoId -> Promise
  let nativeInFlight = null;
  let pendingNative = null;
  let lastPassiveSig = "";

  const keepRecent = (map, max = 3) => {
    while (map.size > max) {
      const oldest = map.keys().next().value;
      if (oldest === undefined) break;
      map.delete(oldest);
    }
  };

  const rememberPotFromUrl = (rawUrl, fallbackVid = "") => {
    try {
      const u = new URL(rawUrl, location.href);
      if (u.hostname !== "www.youtube.com" || u.pathname !== "/api/timedtext") return;
      const vid = u.searchParams.get("v") || fallbackVid || currentVideoId();
      const pot = u.searchParams.get("pot");
      if (!vid || !pot) return;
      potCache.set(vid, {
        pot,
        c: u.searchParams.get("c") || "",
        cver: u.searchParams.get("cver") || "",
        xosf: u.searchParams.get("xosf") || "",
        caps: u.searchParams.get("caps") || "",
        url: u.toString(),
      });
      keepRecent(potCache);
    } catch {}
  };

  const findPotForVideo = (vid) => {
    if (!vid) return null;
    if (potCache.has(vid)) return potCache.get(vid);
    try {
      const entries = performance?.getEntriesByType?.("resource") || [];
      for (let i = entries.length - 1; i >= 0; i--) {
        const name = entries[i]?.name;
        if (typeof name === "string" && name.includes("/api/timedtext") && name.includes(vid)) {
          rememberPotFromUrl(name, vid);
          if (potCache.has(vid)) return potCache.get(vid);
        }
      }
    } catch {}
    return null;
  };

  const enrichTimedTextUrl = (rawUrl, vid, extraParams = {}) => {
    const u = new URL(rawUrl, location.href);
    const potInfo = findPotForVideo(vid);
    if (potInfo?.pot && !u.searchParams.get("pot")) {
      u.searchParams.set("pot", potInfo.pot);
      if (potInfo.c && !u.searchParams.get("c")) u.searchParams.set("c", potInfo.c);
      if (potInfo.cver && !u.searchParams.get("cver")) u.searchParams.set("cver", potInfo.cver);
      if (potInfo.xosf && !u.searchParams.get("xosf")) u.searchParams.set("xosf", potInfo.xosf);
      if (potInfo.caps && !u.searchParams.get("caps")) u.searchParams.set("caps", potInfo.caps);
    }
    for (const [k, v] of Object.entries(extraParams)) {
      if (v === null) u.searchParams.delete(k);
      else if (v !== undefined) u.searchParams.set(k, v);
    }
    return u;
  };

  const emitNativeTranslation = (vid, text, label) => {
    if (!vid || vid !== currentVideoId()) return;
    zhCache.set(vid, { text, label });
    keepRecent(zhCache);
    post("native-translation", { text, label });
    if (pendingNative?.videoId === vid) pendingNative.done();
  };

  const storeCaption = (vid, lang, text, url, isAuto = false) => {
    if (!vid || !text || !text.trim()) return;
    let byLang = capCache.get(vid);
    if (!byLang) {
      byLang = new Map();
      capCache.set(vid, byLang);
      keepRecent(capCache);
    }
    const key = `${(lang || "en").toLowerCase()}${isAuto ? ":asr" : ""}`;
    byLang.set(key, { language: lang || "en", text, url: url || "", auto: !!isAuto });
  };

  const pickCachedCaption = (vid, preferredLang = "en", hasEnTrack = true) => {
    const byLang = capCache.get(vid);
    if (!byLang || !byLang.size) return null;
    const list = [...byLang.values()];
    const pref = (preferredLang || "en").toLowerCase();
    // Prefer manual over ASR for the requested language
    const exactManual = list.find((c) => c.language.toLowerCase() === pref && !c.auto);
    if (exactManual) return exactManual;
    const exactAny = list.find((c) => c.language.toLowerCase() === pref);
    if (exactAny) return exactAny;
    const prefixManual = list.find((c) => c.language.toLowerCase().startsWith(`${pref}-`) && !c.auto);
    if (prefixManual) return prefixManual;
    const prefixAny = list.find((c) => c.language.toLowerCase().startsWith(`${pref}-`));
    if (prefixAny) return prefixAny;
    if (!hasEnTrack) return list[0];
    return null;
  };

  const hasUsableCaptionPayload = (txt) => {
    if (typeof txt !== "string") return false;
    const s = txt.trim();
    if (s.length < 16 || s.length > 8e6) return false;
    if (s[0] === "{") return s.includes('"segs"') || s.includes('"utf8"');
    if (s[0] === "<") return /<(?:text|p)\b/i.test(s);
    return s.includes("-->");
  };

  const handleTimedTextResponse = (rawUrl, bodyText) => {
    try {
      if (typeof rawUrl !== "string" || typeof bodyText !== "string") return;
      const u = new URL(rawUrl, location.href);
      if (u.hostname !== "www.youtube.com" || u.pathname !== "/api/timedtext") return;
      const vid = u.searchParams.get("v") || currentVideoId();
      rememberPotFromUrl(u.toString(), vid);
      const trimmed = bodyText.trim();
      if (!hasUsableCaptionPayload(trimmed)) return;
      if (vid && vid !== currentVideoId()) return;

      const lang = u.searchParams.get("lang") || "en";
      const tlang = u.searchParams.get("tlang") || "";
      const isAuto = u.searchParams.get("kind") === "asr";
      const sig = `${vid}:${lang}:${tlang}:${trimmed.length}:${trimmed.slice(0, 80)}`;
      if (tlang.toLowerCase().startsWith("zh") || (!tlang && lang.toLowerCase().startsWith("zh"))) {
        if (sig === lastPassiveSig) return;
        lastPassiveSig = sig;
        emitNativeTranslation(vid, trimmed, tlang ? "YouTube 自动翻译" : "站点中文字幕");
        return;
      }
      if (!tlang) {
        storeCaption(vid, lang, trimmed, u.toString(), isAuto);
      }
      if (sig === lastPassiveSig) return;
      lastPassiveSig = sig;
      post("captions", { text: trimmed, language: lang, translated: !!tlang });
    } catch {}
  };

  // Intercept fetch() and XMLHttpRequest (including arraybuffer/blob) from document_start
  const rawFetch = window.fetch;
  window.fetch = function (...args) {
    const p = rawFetch.apply(this, args);
    try {
      const req = args[0];
      const urlStr = typeof req === "string" ? req : req instanceof URL ? req.href : req && typeof req.url === "string" ? req.url : "";
      if (urlStr && urlStr.includes("/api/timedtext")) {
        rememberPotFromUrl(urlStr);
        p.then((res) => res.clone().text().then((txt) => handleTimedTextResponse(res.url || urlStr, txt))).catch(() => {});
      }
    } catch {}
    return p;
  };

  const rawXhrOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url, ...rest) {
    try {
      const urlStr = typeof url === "string" ? url : url instanceof URL ? url.href : String(url || "");
      if (urlStr.includes("/api/timedtext")) {
        rememberPotFromUrl(urlStr);
        this.addEventListener(
          "load",
          () => {
            try {
              const finalUrl = this.responseURL || urlStr;
              if (this.responseType === "" || this.responseType === "text") {
                handleTimedTextResponse(finalUrl, this.responseText);
              } else if (this.responseType === "json" && this.response) {
                handleTimedTextResponse(finalUrl, JSON.stringify(this.response));
              } else if (this.responseType === "arraybuffer" && this.response) {
                handleTimedTextResponse(finalUrl, new TextDecoder().decode(this.response));
              } else if (this.responseType === "blob" && this.response && typeof this.response.text === "function") {
                this.response.text().then((txt) => handleTimedTextResponse(finalUrl, txt)).catch(() => {});
              }
            } catch {}
          },
          { once: true },
        );
      }
    } catch {}
    return rawXhrOpen.apply(this, [method, url, ...rest]);
  };

  const getPlayer = () => document.querySelector("#movie_player");
  const isAdShowing = (player) => {
    try {
      return !!(player?.classList?.contains("ad-showing") || player?.classList?.contains("ad-interrupting"));
    } catch {
      return false;
    }
  };

  const mapCaptionTracks = (rawTracks) => {
    if (!Array.isArray(rawTracks)) return [];
    const seen = new Set();
    const out = [];
    for (const a of rawTracks) {
      if (!a || typeof a.languageCode !== "string") continue;
      const auto = a.kind === "asr";
      const key = `${a.languageCode}:${auto ? "asr" : "man"}:${a.vssId || ""}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({
        language: a.languageCode,
        name: a.name?.simpleText || a.name?.runs?.map((o) => o.text).join("") || a.displayName || a.languageCode,
        auto,
        baseUrl: typeof a.baseUrl === "string" ? a.baseUrl : "",
        vssId: typeof a.vssId === "string" ? a.vssId : "",
      });
    }
    return out;
  };

  // Multi-source player metadata discovery: immune to pre-roll ad responses and lazy polymer hydration!
  function readPlayerInfo(targetVid = currentVideoId()) {
    const player = getPlayer();
    const adActive = isAdShowing(player);
    const candidates = [];
    try {
      if (!adActive) {
        const pr = player?.getPlayerResponse?.();
        if (pr && typeof pr === "object") candidates.push(pr);
      }
    } catch {}
    if (win.ytInitialPlayerResponse && typeof win.ytInitialPlayerResponse === "object") {
      candidates.push(win.ytInitialPlayerResponse);
    }
    try {
      const flexy = document.querySelector("ytd-watch-flexy");
      if (flexy?.playerData) candidates.push(flexy.playerData);
      if (flexy?.__data?.playerData) candidates.push(flexy.__data.playerData);
      if (flexy?.playerResponse) candidates.push(flexy.playerResponse);
    } catch {}
    try {
      const appData = document.querySelector("ytd-app")?.data;
      if (appData?.playerResponse) candidates.push(appData.playerResponse);
    } catch {}

    let matched = null;
    let matchedWithTracks = null;
    for (const pr of candidates) {
      const prVid = pr?.videoDetails?.videoId || "";
      if (targetVid && prVid && prVid !== targetVid) continue;
      if (!prVid && targetVid) continue;
      if (!matched) matched = pr;
      const list = pr?.captions?.playerCaptionsTracklistRenderer?.captionTracks;
      if (Array.isArray(list) && list.length) {
        matchedWithTracks = pr;
        break;
      }
    }

    const best = matchedWithTracks || matched;
    let tracks = mapCaptionTracks(best?.captions?.playerCaptionsTracklistRenderer?.captionTracks);

    // Also inspect live player captions tracklist (works even when ytInitialPlayerResponse omits tracks!)
    if (!tracks.length && player && !adActive) {
      try {
        const vd = player.getVideoData?.();
        if (!targetVid || !vd?.video_id || vd.video_id === targetVid) {
          const liveList = player.getOption?.("captions", "tracklist");
          if (Array.isArray(liveList) && liveList.length) {
            tracks = mapCaptionTracks(liveList);
          }
        }
      } catch {}
    }

    const fallbackTitle = document.title.replace(/ - YouTube$/, "");
    return {
      tracks,
      title: best?.videoDetails?.title || fallbackTitle,
      channel: best?.videoDetails?.author || "",
      hydrated: !!best || tracks.length > 0,
      adActive,
    };
  }

  const pickBestTrack = (tracks, preferredLang = "en") => {
    if (!Array.isArray(tracks) || !tracks.length) return null;
    const pref = (preferredLang || "en").toLowerCase();
    return (
      tracks.find((i) => i.language.toLowerCase() === pref && !i.auto) ||
      tracks.find((i) => i.language.toLowerCase() === pref) ||
      tracks.find((i) => i.language.toLowerCase().startsWith(`${pref}-`) && !i.auto) ||
      tracks.find((i) => i.language.toLowerCase().startsWith(`${pref}-`)) ||
      tracks.find((i) => i.language.toLowerCase().startsWith("en") && !i.auto) ||
      tracks.find((i) => i.language.toLowerCase().startsWith("en")) ||
      tracks[0]
    );
  };

  function findTranscriptParams(node, depth = 0) {
    if (!node || typeof node !== "object" || depth > 20) return "";
    if (node.getTranscriptEndpoint?.params) return node.getTranscriptEndpoint.params;
    for (const v of Object.values(node)) {
      const hit = findTranscriptParams(v, depth + 1);
      if (hit) return hit;
    }
    return "";
  }

  async function fetchInnerTubeTranscript(vid) {
    const roots = [
      win.ytInitialData,
      document.querySelector("ytd-watch-flexy")?.__data?.watchData,
      document.querySelector("ytd-app")?.data,
    ];
    let params = "";
    for (const root of roots) {
      params = findTranscriptParams(root);
      if (params) break;
    }
    const context = win.ytcfg?.get?.("INNERTUBE_CONTEXT");
    if (!params || !context) return false;
    const headers = { "Content-Type": "application/json" };
    const clientName = win.ytcfg?.get?.("INNERTUBE_CONTEXT_CLIENT_NAME");
    const clientVer = win.ytcfg?.get?.("INNERTUBE_CONTEXT_CLIENT_VERSION");
    if (clientName != null) headers["X-YouTube-Client-Name"] = String(clientName);
    if (clientVer) headers["X-YouTube-Client-Version"] = String(clientVer);

    const res = await rawFetch.call(window, "/youtubei/v1/get_transcript?prettyPrint=false", {
      method: "POST",
      credentials: "include",
      headers,
      body: JSON.stringify({ context, params }),
    });
    if (!res.ok) return false;
    const data = await res.json();
    const segs = [];
    const walk = (c, depth = 0) => {
      if (!c || typeof c !== "object" || depth > 25) return;
      if (c.transcriptSegmentRenderer) segs.push(c.transcriptSegmentRenderer);
      for (const h of Object.values(c)) walk(h, depth + 1);
    };
    walk(data);
    if (!segs.length || vid !== currentVideoId()) return false;
    post("transcript", {
      cues: segs.map((c) => ({
        id: "",
        start: Number(c.startMs) / 1000,
        end: Number(c.endMs) / 1000,
        text: c.snippet?.runs?.map((g) => g.text).join("") || c.snippet?.simpleText || "",
      })),
    });
    return true;
  }

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  async function tryFetchTimedText(baseUrl, vid, extraParams = {}) {
    if (!baseUrl) return "";
    const attempts = [
      { ...extraParams, fmt: "json3" },
      { ...extraParams, fmt: "srv3" },
    ];
    for (const params of attempts) {
      try {
        const u = enrichTimedTextUrl(baseUrl, vid, params);
        const res = await rawFetch.call(window, u, { credentials: "include" });
        if (!res.ok) continue;
        const txt = await res.text();
        if (hasUsableCaptionPayload(txt)) return { text: txt.trim(), url: u.toString() };
      } catch {}
    }
    return null;
  }

  // Trigger YouTube's own player captions module asynchronously (with real module-ready polling & track re-selection)
  // so YouTube itself generates a fresh PO-token-signed /api/timedtext fetch that our hook intercepts!
  async function triggerPlayerCaptions(vid, targetTrack, preferredLang = "en", hasEnTrack = true) {
    const player = getPlayer();
    if (!player || isAdShowing(player)) return false;
    try {
      player.loadModule?.("captions");
    } catch {}

    // Poll up to 1.2s for the captions module to finish initializing
    let liveList = [];
    for (let i = 0; i < 8; i++) {
      if (vid !== currentVideoId()) return false;
      if (pickCachedCaption(vid, preferredLang, hasEnTrack)) return true;
      try {
        const list = player.getOption?.("captions", "tracklist");
        if (Array.isArray(list) && list.length) {
          liveList = list;
          break;
        }
      } catch {}
      await sleep(150);
    }
    if (vid !== currentVideoId()) return false;
    if (pickCachedCaption(vid, preferredLang, hasEnTrack)) return true;

    const liveMapped = mapCaptionTracks(liveList);
    const chosen = targetTrack || pickBestTrack(liveMapped, preferredLang);
    if (!chosen) return false;

    const liveMatch =
      liveList.find((x) => chosen.vssId && x.vssId === chosen.vssId) ||
      liveList.find((x) => x.languageCode === chosen.language && (x.kind === "asr") === !!chosen.auto) ||
      liveList.find((x) => x.languageCode === chosen.language);
    const trackPayload = liveMatch || { languageCode: chosen.language, kind: chosen.auto ? "asr" : "" };

    let prevTrack = null;
    let mutatedTrack = false;
    try {
      prevTrack = player.getOption?.("captions", "track") ?? null;
    } catch {}
    const restorePrevTrack = () => {
      if (!mutatedTrack || vid !== currentVideoId()) return;
      mutatedTrack = false;
      try {
        const hadPrev = !!(prevTrack && typeof prevTrack === "object" && prevTrack.languageCode);
        if (!hadPrev) {
          player.setOption?.("captions", "track", {});
        } else if (
          prevTrack.languageCode !== trackPayload.languageCode ||
          !!prevTrack.translationLanguage
        ) {
          player.setOption?.("captions", "track", prevTrack);
        }
      } catch {}
    };

    try {
      try {
        const sameTrack =
          prevTrack &&
          prevTrack.languageCode === trackPayload.languageCode &&
          !prevTrack.translationLanguage;
        if (sameTrack) {
          // Force a fresh timedtext request by briefly clearing the track, then re-applying it
          mutatedTrack = true;
          player.setOption?.("captions", "track", {});
          await sleep(120);
          if (vid !== currentVideoId()) return false;
        }
        mutatedTrack = true;
        player.setOption?.("captions", "track", trackPayload);
      } catch {}

      // Wait up to 1.8s for our fetch/XHR hook to capture the player's PO-token-signed timedtext response
      for (let i = 0; i < 12; i++) {
        await sleep(150);
        if (vid !== currentVideoId()) return false;
        if (pickCachedCaption(vid, preferredLang, hasEnTrack)) return true;
        // If a PO token appeared in performance entries from another request, try direct fetch with that PO token!
        if (i === 4 && chosen.baseUrl && findPotForVideo(vid)) {
          const direct = await tryFetchTimedText(chosen.baseUrl, vid, { tlang: null });
          if (direct && vid === currentVideoId()) {
            storeCaption(vid, chosen.language, direct.text, direct.url, chosen.auto);
            post("captions", { text: direct.text, language: chosen.language, translated: false });
            return true;
          }
        }
      }
      return false;
    } finally {
      restorePrevTrack();
    }
  }

  async function runLoadCaptions(preferredLang = "en", force = false) {
    const vid = currentVideoId();
    if (!vid) return;
    if (force) lastPassiveSig = "";

    const info = readPlayerInfo(vid);
    post("tracks", { tracks: info.tracks, title: info.title, channel: info.channel });

    const hasEnTrack = info.tracks.some((i) => /^en(?:-|$)/i.test(i.language));
    const cached = pickCachedCaption(vid, preferredLang, hasEnTrack);
    if (cached && !force) {
      post("captions", { text: cached.text, language: cached.language, translated: false });
      return;
    }

    const track = pickBestTrack(info.tracks, preferredLang);

    // Tier 1: Direct timedtext fetch (enriched with live PO token if available)
    if (track?.baseUrl) {
      const direct = await tryFetchTimedText(track.baseUrl, vid, { tlang: null });
      if (direct && vid === currentVideoId()) {
        storeCaption(vid, track.language, direct.text, direct.url, track.auto);
        post("captions", { text: direct.text, language: track.language, translated: false });
        return;
      }
    }

    // Tier 1b: If we captured a PO-token-signed URL (e.g. from native zh auto-translate), strip tlang & fetch original!
    const potInfo = findPotForVideo(vid);
    if (potInfo?.url && vid === currentVideoId()) {
      const origParams = { tlang: null };
      if (track?.language) origParams.lang = track.language;
      if (track) origParams.kind = track.auto ? "asr" : null;
      const fromPot = await tryFetchTimedText(potInfo.url, vid, origParams);
      if (fromPot && vid === currentVideoId()) {
        const lang = track?.language || new URL(potInfo.url).searchParams.get("lang") || preferredLang;
        storeCaption(vid, lang, fromPot.text, fromPot.url, !!track?.auto);
        post("captions", { text: fromPot.text, language: lang, translated: false });
        return;
      }
    }

    // Tier 2: Trigger YouTube's own player captions module (async module wait + force reload)
    const triggered = await triggerPlayerCaptions(vid, track, preferredLang, hasEnTrack);
    if (triggered && vid === currentVideoId()) {
      const got = pickCachedCaption(vid, preferredLang, hasEnTrack);
      if (got) {
        post("captions", { text: got.text, language: got.language, translated: false });
        return;
      }
    }

    // Tier 3: InnerTube get_transcript fallback
    try {
      if (await fetchInnerTubeTranscript(vid)) return;
    } catch {}

    if (vid !== currentVideoId()) return;
    if (cached) {
      post("captions", { text: cached.text, language: cached.language, translated: false });
      return;
    }
    // Re-check hydration before emitting waiting/empty message so fresh page loads never flash false "no captions"
    const latestInfo = readPlayerInfo(vid);
    if (latestInfo.tracks.length && !info.tracks.length) {
      post("tracks", { tracks: latestInfo.tracks, title: latestInfo.title, channel: latestInfo.channel });
    }
    const msg =
      latestInfo.adActive
        ? "片头广告播放中，正片开始后自动读取字幕…"
        : !latestInfo.hydrated
          ? "正在读取视频字幕…"
          : latestInfo.tracks.length || track
            ? "正在等待 YouTube 原生字幕。也可以打开视频的字幕或导入 SRT / VTT。"
            : "这个视频暂无可读取字幕。可导入 SRT / VTT 文件继续学习。";
    post("waiting", { message: msg });
  }

  function scheduleLoadCaptions(preferredLang = "en", force = false) {
    const vid = currentVideoId();
    if (!vid) return;
    if (!force && loadInFlight.has(vid)) return;
    const run = runLoadCaptions(preferredLang, force).finally(() => {
      if (loadInFlight.get(vid) === run) loadInFlight.delete(vid);
    });
    loadInFlight.set(vid, run);
  }

  async function loadNativeTranslation(refresh = false) {
    const vid = currentVideoId();
    if (!vid) return;
    if (!refresh && zhCache.has(vid)) {
      const hit = zhCache.get(vid);
      post("native-translation", { text: hit.text, label: hit.label });
      return;
    }
    post("native-status", { loading: true, message: "" });
    const info = readPlayerInfo(vid);
    const zhTrack =
      info.tracks.find((s) => /^zh-(Hans|CN)$/i.test(s.language)) ||
      info.tracks.find((s) => s.language.toLowerCase().startsWith("zh"));
    const enTrack = pickBestTrack(info.tracks, "en");
    const chosen = zhTrack || enTrack;
    const cachedEn = pickCachedCaption(vid, "en", true);
    const potInfo = findPotForVideo(vid);
    const baseUrl = zhTrack?.baseUrl || cachedEn?.url || potInfo?.url || enTrack?.baseUrl;

    if (baseUrl) {
      const direct = await tryFetchTimedText(baseUrl, vid, zhTrack ? { tlang: null } : { tlang: "zh-Hans" });
      if (direct && vid === currentVideoId()) {
        emitNativeTranslation(vid, direct.text, zhTrack ? "站点中文字幕" : "YouTube 自动翻译");
        return;
      }
    }

    if (!chosen) {
      post("native-status", {
        loading: false,
        message: info.hydrated ? "这个视频暂未提供可读取的站点译文" : "正在等待视频加载，稍后将重试站点译文",
      });
      return;
    }

    await new Promise((resolve) => {
      const player = getPlayer();
      const prevTrack = player?.getOption?.("captions", "track");
      let settled = false;
      const finish = (ok = false) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (pendingNative?.done === onHit) pendingNative = null;
        if (vid === currentVideoId() && !ok) {
          post("native-status", { loading: false, message: "站点译文暂未返回，可重新读取或切换 AI 译文" });
        }
        setTimeout(() => {
          try {
            if (vid === currentVideoId() && prevTrack) player?.setOption?.("captions", "track", prevTrack);
          } catch {}
        }, 0);
        resolve();
      };
      const timer = setTimeout(() => finish(false), 8000);
      const onHit = () => finish(true);
      pendingNative = { videoId: vid, done: onHit };
      (async () => {
        try {
          player?.loadModule?.("captions");
          await sleep(220);
          player?.setOption?.("captions", "track", {
            languageCode: chosen.language,
            kind: chosen.auto ? "asr" : "",
            ...(zhTrack ? {} : { translationLanguage: { languageCode: "zh-Hans", languageName: "Chinese (Simplified)" } }),
          });
        } catch {
          finish(false);
        }
      })();
    });
  }

  const QUALITY_LABELS = {
    highres: "8K",
    hd2880: "5K",
    hd2160: "2160p 4K",
    hd1440: "1440p HD",
    hd1080: "1080p HD",
    hd720: "720p HD",
    large: "480p",
    medium: "360p",
    small: "240p",
    tiny: "144p",
    auto: "自动",
  };
  const manualQualityByVid = new Map();
  const boundPlayers = new WeakSet();
  let playerStateTimer = 0;

  const qualityBadgeFor = (q, label = "") => {
    const s = `${q} ${label}`;
    if (/highres|2880|2160|4320|4k|8k|5k/i.test(s)) return "4K";
    if (/1440|1080|720|hd/i.test(s)) return "HD";
    return "";
  };

  const extractAudioTrackMeta = (track) => {
    if (!track || typeof track !== "object") return null;
    const candidates = [track];
    try {
      for (const v of Object.values(track)) {
        if (v && typeof v === "object") candidates.push(v);
      }
    } catch {}
    for (const c of candidates) {
      if (typeof c.name === "string" && c.name.trim()) {
        return {
          id: typeof c.id === "string" && c.id ? c.id : c.name.trim(),
          name: c.name.trim(),
          isDefault: !!c.isDefault,
          isAutoDubbed: !!c.isAutoDubbed,
        };
      }
    }
    return null;
  };

  const readQualityAndAudio = (player, vid) => {
    const qualities = [];
    const seenQ = new Set();
    let currentQuality = "";
    let currentQualityLabel = "";
    let audioTracks = [];
    let activeAudioId = "";
    if (!player || isAdShowing(player)) {
      return { qualities, currentQuality, currentQualityLabel, qualityAuto: true, audioTracks, activeAudioId };
    }
    try {
      const rich = player.getAvailableQualityData?.();
      if (Array.isArray(rich) && rich.length) {
        for (const item of rich) {
          if (!item || typeof item.quality !== "string" || item.quality === "auto") continue;
          if (item.isPlayable === false) continue;
          if (seenQ.has(item.quality)) continue;
          seenQ.add(item.quality);
          const label = (typeof item.qualityLabel === "string" && item.qualityLabel.trim()) || QUALITY_LABELS[item.quality] || item.quality;
          qualities.push({ quality: item.quality, label, badge: qualityBadgeFor(item.quality, label) });
        }
      }
    } catch {}
    if (!qualities.length) {
      try {
        const levels = player.getAvailableQualityLevels?.();
        if (Array.isArray(levels)) {
          for (const q of levels) {
            if (typeof q !== "string" || !q || q === "auto" || seenQ.has(q)) continue;
            seenQ.add(q);
            const label = QUALITY_LABELS[q] || q;
            qualities.push({ quality: q, label, badge: qualityBadgeFor(q, label) });
          }
        }
      } catch {}
    }
    if (qualities.length) {
      qualities.push({ quality: "auto", label: "自动", badge: "" });
    }
    try {
      currentQuality = typeof player.getPlaybackQuality === "function" ? String(player.getPlaybackQuality() || "") : "";
      const lbl = typeof player.getPlaybackQualityLabel === "function" ? String(player.getPlaybackQualityLabel() || "") : "";
      currentQualityLabel = lbl || QUALITY_LABELS[currentQuality] || "";
    } catch {}
    const manualQ = manualQualityByVid.get(vid);
    const qualityAuto = !manualQ || manualQ === "auto";
    try {
      const rawTracks = player.getAvailableAudioTracks?.();
      if (Array.isArray(rawTracks) && rawTracks.length > 1) {
        audioTracks = rawTracks
          .map((t, index) => {
            const meta = extractAudioTrackMeta(t);
            return meta ? { index, ...meta } : null;
          })
          .filter(Boolean);
        const curTrack = player.getAudioTrack?.();
        const curMeta = extractAudioTrackMeta(curTrack);
        activeAudioId = curMeta?.id || curMeta?.name || "";
      }
    } catch {}
    return { qualities, currentQuality, currentQualityLabel, qualityAuto, audioTracks, activeAudioId };
  };

  const parseDescriptionChapters = (desc) => {
    if (typeof desc !== "string" || desc.length < 10) return [];
    const lines = desc.split(/\r?\n/, 300);
    const out = [];
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) continue;
      const m = line.match(/^(?:[\[(])?(\d{1,2}):(\d{2})(?::(\d{2}))?(?:[\])])?\s*[-–—|·:]*\s*(.+)$/);
      if (!m) continue;
      const a = Number(m[1]), b = Number(m[2]), c = m[3] != null ? Number(m[3]) : null;
      const start = c != null ? a * 3600 + b * 60 + c : a * 60 + b;
      const title = m[4].replace(/\s+/g, " ").trim().slice(0, 120);
      if (!title || !Number.isFinite(start)) continue;
      if (out.length && start <= out[out.length - 1].start) continue;
      out.push({ start, title });
      if (out.length >= 120) break;
    }
    if (out.length >= 2 && out[0].start <= 15) return out;
    return [];
  };

  const readChapters = (targetVid) => {
    const dataCandidates = [];
    try {
      const flexy = document.querySelector("ytd-watch-flexy, ytd-watch-grid");
      if (flexy?.data) dataCandidates.push(flexy.data);
      if (flexy?.__data?.data) dataCandidates.push(flexy.__data.data);
    } catch {}
    try {
      const appData = document.querySelector("ytd-app")?.data;
      if (appData?.response) dataCandidates.push(appData.response);
    } catch {}
    if (win.ytInitialData && typeof win.ytInitialData === "object") {
      dataCandidates.push(win.ytInitialData);
    }
    for (const d of dataCandidates) {
      const dVid = d?.currentVideoEndpoint?.watchEndpoint?.videoId || "";
      if (targetVid && dVid && dVid !== targetVid) continue;
      const markers =
        d?.playerOverlays?.playerOverlayRenderer?.decoratedPlayerBarRenderer?.decoratedPlayerBarRenderer?.playerBar
          ?.multiMarkersPlayerBarRenderer?.markersMap;
      if (Array.isArray(markers)) {
        const entry =
          markers.find((m) => m?.key === "DESCRIPTION_CHAPTERS" && m?.value?.chapters?.length) ||
          markers.find((m) => m?.key === "AUTO_CHAPTERS" && m?.value?.chapters?.length) ||
          markers.find((m) => Array.isArray(m?.value?.chapters) && m.value.chapters.length);
        if (entry) {
          const parsed = entry.value.chapters
            .map((ch) => {
              const r = ch?.chapterRenderer;
              const title = r?.title?.simpleText || r?.title?.runs?.map((x) => x.text).join("") || "";
              const ms = Number(r?.timeRangeStartMillis);
              return title && Number.isFinite(ms) ? { start: Math.max(0, Math.round(ms / 1000)), title: title.trim().slice(0, 120) } : null;
            })
            .filter(Boolean)
            .slice(0, 120);
          if (parsed.length >= 2) return parsed;
        }
      }
    }
    try {
      const player = getPlayer();
      const pr = !isAdShowing(player) ? player?.getPlayerResponse?.() : null;
      if (pr && (!targetVid || pr?.videoDetails?.videoId === targetVid)) {
        const fromDesc = parseDescriptionChapters(pr?.videoDetails?.shortDescription || "");
        if (fromDesc.length >= 2) return fromDesc;
      }
    } catch {}
    return [];
  };

  let lastPlayerStateSig = "";
  const bindPlayerEvents = (player) => {
    if (!player || boundPlayers.has(player)) return;
    boundPlayers.add(player);
    try {
      player.addEventListener?.("onPlaybackQualityChange", () => schedulePlayerState(220));
    } catch {}
  };

  const emitPlayerState = (force = false) => {
    const vid = currentVideoId();
    if (!vid) return;
    const player = getPlayer();
    bindPlayerEvents(player);
    const qa = readQualityAndAudio(player, vid);
    const chapters = readChapters(vid);
    const sig = `${vid}|${qa.currentQuality}|${qa.currentQualityLabel}|${qa.qualityAuto}|${qa.qualities.length}|${qa.activeAudioId}|${qa.audioTracks.length}|${chapters.length}`;
    if (!force && sig === lastPlayerStateSig) return;
    lastPlayerStateSig = sig;
    post("player-state", { ...qa, chapters });
  };

  const schedulePlayerState = (delay = 250) => {
    clearTimeout(playerStateTimer);
    playerStateTimer = setTimeout(() => emitPlayerState(false), delay);
  };

  const applyQuality = (quality) => {
    const player = getPlayer();
    const vid = currentVideoId();
    if (!player || !vid || typeof quality !== "string") return;
    if (quality === "auto" || quality === "default") {
      manualQualityByVid.delete(vid);
      try { player.setPlaybackQualityRange?.("tiny", "highres"); } catch {}
      try { player.setPlaybackQuality?.("default"); } catch {}
    } else {
      manualQualityByVid.set(vid, quality);
      keepRecent(manualQualityByVid, 6);
      try { player.setPlaybackQualityRange?.(quality, quality); } catch {}
      try { player.setPlaybackQuality?.(quality); } catch {}
    }
    setTimeout(emitPlayerState, 120);
    setTimeout(emitPlayerState, 550);
    setTimeout(emitPlayerState, 1200);
  };

  const applyAudioTrack = (index) => {
    const player = getPlayer();
    if (!player || !Number.isInteger(index) || index < 0) return;
    try {
      const list = player.getAvailableAudioTracks?.();
      if (Array.isArray(list) && list[index]) {
        player.setAudioTrack?.(list[index]);
      }
    } catch {}
    setTimeout(emitPlayerState, 180);
    setTimeout(emitPlayerState, 700);
  };

  document.addEventListener?.("yt-navigate-finish", () => schedulePlayerState(350));
  document.addEventListener?.("yt-page-data-updated", () => schedulePlayerState(350));

  window.addEventListener("message", (ev) => {
    if (ev.source !== window || ev.origin !== location.origin || ev.data?.source !== EXT_SRC) return;
    const msg = ev.data;
    if (msg.type === "load") {
      scheduleLoadCaptions(typeof msg.language === "string" ? msg.language : "en", !!msg.force);
      schedulePlayerState(200);
    } else if (msg.type === "info") {
      const info = readPlayerInfo();
      post("tracks", { tracks: info.tracks, title: info.title, channel: info.channel });
      emitPlayerState();
    } else if (msg.type === "player-state-get") {
      emitPlayerState(true);
    } else if (msg.type === "set-quality") {
      applyQuality(msg.quality);
    } else if (msg.type === "set-audio-track") {
      applyAudioTrack(msg.index);
    } else if (msg.type === "load-native") {
      const vid = currentVideoId();
      if (nativeInFlight?.videoId === vid && !msg.refresh) return;
      const job = { videoId: vid, promise: Promise.resolve() };
      nativeInFlight = job;
      job.promise = loadNativeTranslation(!!msg.refresh).finally(() => {
        if (nativeInFlight === job) nativeInFlight = null;
      });
    }
  });
})();
