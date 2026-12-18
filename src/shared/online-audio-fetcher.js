/* Wordlight online audio fetcher */
function wlBytesToBase64(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 8192) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
  }
  return btoa(binary);
}

function wlBase64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function wlConcatBytes(chunks) {
  let total = 0;
  for (const c of chunks) total += c.byteLength;
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const c of chunks) {
    merged.set(c, offset);
    offset += c.byteLength;
  }
  return merged;
}

function wlIsDoubao3Configured(tts) {
  return !!(
    tts &&
    tts.provider === "volcengine" &&
    typeof tts.apiKey === "string" &&
    tts.apiKey.trim()
  );
}

function wlExtractDoubao3Error(rawText, status) {
  const text = String(rawText || "").trim();
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed[0] !== "{") continue;
    try {
      const pkt = JSON.parse(trimmed);
      const errObj = pkt?.error || pkt;
      const msg = errObj?.message || errObj?.msg || "";
      const code = errObj?.code ?? pkt?.code;
      if (msg || code !== undefined) {
        return `豆包 3.0 错误 (${code ?? status}): ${msg || "请求失败"}`;
      }
    } catch {}
  }
  return `豆包 3.0 HTTP ${status}${text ? `: ${text.slice(0, 160)}` : ""}`;
}

async function wlFetchDoubao3Audio(cleanText, tts, opts = null) {
  const apiKey = String(tts.apiKey || "").trim();
  const voiceId =
    String(tts.voiceId || "multi_female_liuchangnv_v3_uranus_bigtts").trim() ||
    "multi_female_liuchangnv_v3_uranus_bigtts";
  const rawSpeed = Number(tts.speed);
  const speed = Number.isFinite(rawSpeed) ? Math.min(2.0, Math.max(0.5, rawSpeed)) : 1.15;
  const baseUrl =
    typeof tts.endpoint === "string" && /^https?:\/\//i.test(tts.endpoint.trim())
      ? tts.endpoint.trim().replace(/\/+$/, "")
      : "https://voice.cn-beijing.volces.com";

  // Allow either bare origin (default) or full streaming URL
  const url = /\/api\/v3\/text-to-speech\//i.test(baseUrl)
    ? baseUrl.replace("{voice_id}", encodeURIComponent(voiceId))
    : `${baseUrl}/api/v3/text-to-speech/${encodeURIComponent(voiceId)}/streaming`;

  const reqId =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `wl-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

  const voiceSettings = {
    speed: Math.round(speed * 100) / 100,
    volume: 1.0,
    pitch: 0,
  };
  const instr = typeof tts.instructions === "string" ? tts.instructions.trim() : "";
  if (instr) {
    voiceSettings.instructions = [instr];
  }

  const payload = {
    text: cleanText,
    model_id: "doubao-seed-tts-3.0",
    language_code: "zh",
    output_format: {
      format: "mp3",
      sample_rate: 24000,
      bit_rate: 64000,
    },
    voice_settings: voiceSettings,
    text_normalization: true,
    enable_subtitle: opts?.withAlignment === true,
    silence_duration: 0,
  };
  if (opts?.sessionId) {
    payload.session_id = String(opts.sessionId);
  }

  const timeoutMs = Math.min(20000, Math.max(12000, 9000 + cleanText.length * 16));
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: "POST",
      credentials: "omit",
      cache: "no-store",
      referrerPolicy: "no-referrer",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        "X-Api-Key": apiKey,
        "X-Request-Id": reqId,
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      const error = new Error(wlExtractDoubao3Error(errBody, res.status));
      error.status = res.status;
      throw error;
    }

    const audioChunks = [];
    const wordTimes = [];
    let streamErr = "";
    const handleLine = (rawLine) => {
      const line = rawLine.trim();
      if (!line || line[0] !== "{") return;
      let pkt;
      try {
        pkt = JSON.parse(line);
      } catch {
        return;
      }
      if (pkt?.event === "audio" && typeof pkt.audio === "string" && pkt.audio.length > 0) {
        audioChunks.push(wlBase64ToBytes(pkt.audio));
        opts?.onAudio?.(pkt.audio);
      } else if (payload.enable_subtitle && pkt?.event === "alignment" && Array.isArray(pkt.words)) {
        for (const word of pkt.words) wordTimes.push(word);
      } else if (pkt?.event === "error") {
        const e = pkt.error || {};
        streamErr = `豆包 3.0 错误 (${e.code ?? "error"}): ${e.message || "语音合成失败"}`;
      }
    };

    if (res.body && typeof res.body.getReader === "function" && typeof TextDecoder !== "undefined") {
      const reader = res.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let buf = "";
      try {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buf += decoder.decode(value, { stream: true });
          let nl;
          while ((nl = buf.indexOf("\n")) !== -1) {
            handleLine(buf.slice(0, nl));
            buf = buf.slice(nl + 1);
          }
        }
        buf += decoder.decode();
        if (buf.trim()) handleLine(buf);
      } finally {
        try {
          reader.releaseLock();
        } catch {}
      }
    } else {
      const raw = await res.text();
      for (const line of raw.split(/\r?\n/)) handleLine(line);
    }

    if (streamErr) {
      throw new Error(streamErr);
    }
    if (!audioChunks.length) {
      throw new Error("豆包 3.0 未返回音频分片，请检查 API Key 与 3.0 音色 ID");
    }
    const merged = wlConcatBytes(audioChunks);
    if (merged.byteLength < 128) throw new Error("豆包 3.0 返回的音频数据不完整");
    return {
      dataUrl: `data:audio/mpeg;base64,${wlBytesToBase64(merged)}`,
      provider: "volcengine",
      ...(wordTimes.length ? { wordTimes } : {}),
    };
  } finally {
    clearTimeout(timer);
  }
}

// Service-worker memory only. Keep Doubao failures independent of successful Google playback.
// A settings preview always tests the supplied credentials, even during a cooldown.
let wlDoubaoBackoff = null;

async function wlFetchOnlineAudio(rawText, accent = "us", ttsConfig = null, opts = null) {
  const isZh = accent === "zh";
  const clean = typeof rawText === "string"
    ? rawText.replace(/\s+/g, " ").trim().slice(0, isZh ? 600 : 260)
    : "";
  if (!clean) throw new Error("朗读内容为空");

  let fallbackError = "";
  if (isZh && wlIsDoubao3Configured(ttsConfig)) {
    const previous = wlDoubaoBackoff;
    const live = opts?.sessionId && !opts.strict;
    // A new key must take effect immediately, without retaining a copy in the cooldown state.
    const fingerprint = (live || previous) && typeof crypto !== "undefined" && crypto.subtle
      ? wlBytesToBase64(new Uint8Array(await crypto.subtle.digest("SHA-256",
          new TextEncoder().encode(JSON.stringify([ttsConfig.endpoint, ttsConfig.voiceId, ttsConfig.apiKey])))))
      : null;
    const sameConfig = previous && fingerprint && previous.fingerprint === fingerprint;
    if (live && sameConfig && Date.now() < previous.until) {
      fallbackError = previous.message;
    } else {
      try {
        const audio = await wlFetchDoubao3Audio(clean, ttsConfig, opts);
        if (sameConfig) wlDoubaoBackoff = null;
        return audio;
      } catch (err) {
        if (opts?.strict) throw err;
        fallbackError = err instanceof Error ? err.message : "豆包 3.0 暂时不可用";
        if (live && fingerprint) {
          const failures = sameConfig ? previous.failures + 1 : 1;
          const auth = err.status === 401 || err.status === 403 || /UNAUTHORIZED|INVALID_API_KEY/i.test(fallbackError);
          const baseMs = err.status === 429 ? 30000 : 10000;
          const delay = auth ? 300000 : Math.min(120000, baseMs * 2 ** Math.min(4, failures - 1));
          wlDoubaoBackoff = { fingerprint, message: fallbackError, failures, until: Date.now() + delay };
        }
      }
    }
  } else if (isZh && opts?.strict && ttsConfig?.provider === "volcengine") {
    throw new Error("请先填写火山引擎豆包 3.0 的 X-Api-Key");
  }

  if (isZh && clean.length > 200) {
    // Google limits each request to 200 characters. Fetch chunks with bounded concurrency (2)
    // while preserving strict order so fallback latency stays low.
    const wlChunks = wlSplitZhChunks(clean);
    const wlDataUrls = new Array(wlChunks.length);
    let wlCursor = 0;
    const wlWorker = async () => {
      while (wlCursor < wlChunks.length) {
        const idx = wlCursor++;
        const wlAudio = await wlFetchOnlineAudio(wlChunks[idx], "zh");
        wlDataUrls[idx] = wlAudio.dataUrl;
      }
    };
    await Promise.all(
      Array.from({ length: Math.min(2, wlChunks.length) }, () => wlWorker()),
    );
    return {
      dataUrls: wlDataUrls,
      provider: "google",
      ...(fallbackError ? { fallbackError } : {}),
    };
  }

  const isUk = accent === "uk";
  const isShortPhrase =
    !isZh &&
    clean.length <= 45 &&
    !/[.!?。！？]/.test(clean) &&
    clean.split(/\s+/).length <= 4;

  const youdaoUrl = (text) =>
    `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(text)}&type=${isUk ? 1 : 2}`;
  const googleUrl = (text) =>
    `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=${isZh ? "zh-CN" : isUk ? "en-GB" : "en-US"}&q=${encodeURIComponent(text.slice(0, 200))}`;

  const urls = isZh
    ? [googleUrl(clean)]
    : isShortPhrase
      ? [youdaoUrl(clean), googleUrl(clean)]
      : [googleUrl(clean), ...(clean.length <= 60 ? [youdaoUrl(clean.replace(/[.!?]+$/g, ""))] : [])];

  const timeoutMs = isZh ? 6000 : 3800;
  const maxBytes = isZh ? 786432 : 524288;

  for (const url of urls) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, {
        method: "GET",
        credentials: "omit",
        cache: "no-store",
        referrerPolicy: "no-referrer",
        signal: controller.signal,
      });
      const ct = (res.headers.get("content-type") || "").toLowerCase();
      if (!res.ok || !ct.includes("audio/")) continue;
      const buf = await res.arrayBuffer();
      if (buf.byteLength < 128 || buf.byteLength > maxBytes) continue;
      return {
        dataUrl: `data:audio/mpeg;base64,${wlBytesToBase64(new Uint8Array(buf))}`,
        provider: isZh ? "google" : "online",
        ...(fallbackError ? { fallbackError } : {}),
      };
    } catch {
      // Try next endpoint silently; caller falls back cleanly if all fail.
    } finally {
      clearTimeout(timer);
    }
  }
  throw new Error("在线发音暂时不可用");
}
/* Wordlight online audio fetcher end */
