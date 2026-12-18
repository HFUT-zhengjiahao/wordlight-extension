/* Wordlight chinese dubbing v1 */
function wlCleanZhDubText(raw) {
  if (typeof raw !== "string") return "";
  let s = raw.replace(/\r?\n+/g, " ").trim();
  if (!s) return "";
  if (/^(?:正在读取站点译文|站点暂无译文|正在翻译当前视频|等待翻译)/.test(s)) return "";
  // Strip speaker markers, stage directions, URLs, and redundant repeated punctuation to save paid TTS chars
  s = s
    .replace(/^(?:>>|»)\s*/g, "")
    .replace(/https?:\/\/\S+/gi, " ");
  s = wlStripCaptionSoundAnnotations(s)
    .replace(/([。！？!?…])\1+/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
  if (!/[\u4e00-\u9fffA-Za-z0-9]/.test(s)) return "";
  return s;
}

function wlPickEdgeNeuralZhVoice(voices) {
  if (!Array.isArray(voices) || !voices.length) return null;
  const zhVoices = voices.filter((v) =>
    /^zh(?:-cn|-hans|_cn)?$/i.test((v.lang || "").replace(/_/g, "-")) ||
    (v.lang || "").toLowerCase().startsWith("zh-cn"),
  );
  const patterns = [
    /Microsoft\s+(?:Xiaoxiao|晓晓)\s+Online\s*\(Natural\)/i,
    /Microsoft\s+(?:Xiaoyi|晓伊)\s+Online\s*\(Natural\)/i,
    /Microsoft\s+(?:Yunxi|云希)\s+Online\s*\(Natural\)/i,
    /Microsoft\s+(?:Yunjian|云健)\s+Online\s*\(Natural\)/i,
    /Microsoft\s+(?:Yunyang|云扬)\s+Online\s*\(Natural\)/i,
    /Microsoft.*Online.*\(Natural\)/i,
  ];
  for (const re of patterns) {
    const hit = zhVoices.find((v) => re.test(v.name || ""));
    if (hit) return hit;
  }
  return null;
}

function wlPickFallbackZhVoice(voices) {
  if (!Array.isArray(voices) || !voices.length) return null;
  const edge = wlPickEdgeNeuralZhVoice(voices);
  if (edge) return edge;
  const zhAll = voices.filter((v) => (v.lang || "").toLowerCase().startsWith("zh"));
  if (!zhAll.length) return null;
  const patterns = [
    /Google\s*普通话|Google.*Mandarin|Google.*Chinese.*Mainland/i,
    /(?:Tingting|婷婷|Meijia|美嘉|语舒).*(?:Premium|Enhanced|优化|高音质)/i,
    /Tingting|婷婷|语舒|Meijia|美嘉|Sinji|善怡|Lili|Huihui|Yaoyao|Kangkang/i,
  ];
  for (const re of patterns) {
    const hit = zhAll.find((v) => re.test(v.name || ""));
    if (hit) return hit;
  }
  return (
    zhAll.find((v) => /zh[-_](?:cn|hans)/i.test(v.lang || "")) ||
    zhAll[0] ||
    null
  );
}

function wlEstimateZhSpeechSec(text) {
  const s = String(text || "");
  const cjkCount = (s.match(/[\u4e00-\u9fff]/g) || []).length;
  const latinWords = (s.match(/[A-Za-z0-9]+/g) || []).length;
  const trimmedTail = s.replace(/[。！？.!?…\s]+$/g, "");
  const internalPauses = (trimmedTail.match(/[，、；：,:—–-]|。|！|？/g) || []).length;
  const units = cjkCount + latinWords * 1.35;
  return Math.max(0.75, units / 3.45 + internalPauses * 0.34 + 0.16);
}

// Base rate for the group; smart and fit can also use word timings to catch up at cue boundaries.
function wlComputeDubRate(opts = {}) {
  if (typeof opts === "number") {
    return Math.round(Math.max(0.75, Math.min(2.0, opts || 1)) * 100) / 100;
  }
  const vRate = Math.max(0.5, Math.min(3.0, Number(opts.videoRate) || 1));
  const basePref = Math.max(0.8, Math.min(1.6, Number(opts.baseSpeed) || 1.15));
  const serverAppliedSpeed = !!opts.serverAppliedSpeed;
  const mode = opts.syncMode === "hold" || opts.syncMode === "fit" ? opts.syncMode : "smart";

  // Doubao 3.0 already applies voice_settings.speed on the server — avoid double-multiplying on client!
  const desired = serverAppliedSpeed
    ? Math.max(0.75, Math.min(2.0, vRate))
    : Math.max(0.8, Math.min(2.0, vRate * basePref));

  if (mode === "hold") {
    return Math.round(desired * 100) / 100;
  }

  const rem = Math.max(0.45, Number(opts.cueRemainingSec) || 2.5);
  const cueWallSec = rem / vRate;
  const gapGrace = Math.min(0.4, Math.max(0, (Number(opts.gapSec) || 0) / vRate));
  const safetyMargin = Math.min(0.18, cueWallSec * 0.04);
  const availWallSec = Math.max(0.35, cueWallSec + gapGrace - safetyMargin);

  let baseAudioSec = Number(opts.exactSpokenSec) || 0;
  const hasAudioDuration = Number.isFinite(baseAudioSec) && baseAudioSec > 0.15;
  if (!hasAudioDuration) {
    baseAudioSec = wlEstimateZhSpeechSec(opts.text || "");
    if (serverAppliedSpeed) baseAudioSec = baseAudioSec / basePref;
  }

  const naturalWallSec = baseAudioSec / desired;
  if (naturalWallSec <= availWallSec) {
    // Use some of the spare subtitle time for speech, leaving a short breath at the end.
    const targetWallSec = Math.max(0.35, cueWallSec - Math.min(0.24, cueWallSec * 0.09));
    const minimumSpareSec = hasAudioDuration ? 0.28 : 0.85;
    if (targetWallSec - naturalWallSec >= minimumSpareSec) {
      const minRate = Math.max(0.7, desired * (hasAudioDuration ? 0.78 : 0.9));
      return Math.round(Math.max(minRate, baseAudioSec / targetWallSec) * 100) / 100;
    }
    return Math.round(desired * 100) / 100;
  }

  const needed = baseAudioSec / availWallSec;
  if (mode === "smart") {
    const softMax = serverAppliedSpeed
      ? Math.min(1.65, Math.max(1.32, desired * 1.32))
      : Math.min(1.9, Math.max(1.45, desired * 1.32));
    return Math.round(Math.min(softMax, Math.max(desired, needed)) * 100) / 100;
  }

  // mode === "fit"
  const hardMax = Math.min(2.45, Math.max(2.15, desired * 1.75));
  return Math.round(Math.min(hardMax, Math.max(desired, needed)) * 100) / 100;
}

function wlCueZhText(cue) {
  if (!cue) return "";
  // A view already selected a source. An empty row must not borrow the other translation.
  if (cue.wlTranslationSource) return wlCleanZhDubText(cue.translation);
  return wlCleanZhDubText(cue.translation || cue.aiTranslation || cue.nativeTranslation || "");
}

function wlDubTime(cue,edge){
  const native=cue?.wlTranslationSource==="native";
  const time=native?cue[edge==="start"?"nativeStart":"nativeEnd"]:undefined;
  return Number.isFinite(time)?time:cue?.[edge];
}

function wlDubBlockMatches(block, cues) {
  return block && block.source === cues[block.startIdx]?.wlTranslationSource &&
    block.cueOffsets.every((offset) => {
      const cue = cues[offset.index];
      return cue && cue.id === offset.id && cue.start === offset.rowStart && cue.end === offset.rowEnd &&
        (block.singleCue || (wlDubTime(cue,"start")===offset.start && wlDubTime(cue,"end")===offset.end)) &&
        wlCueZhText(cue) === offset.text && !!cue.wlSoundBreakBefore === offset.soundBreak;
    });
}

function wlTtsVoiceSig(tts) {
  if (!tts || tts.provider !== "volcengine" || !tts.configured) return "auto";
  return JSON.stringify(["doubao3", tts.endpoint, tts.voiceId, tts.speed ?? 1.15, tts.instructions]);
}

function wlJoinZhSegments(prevText, nextText) {
  if (!prevText) return nextText;
  if (!nextText) return prevText;
  const lastCh = prevText[prevText.length - 1];
  const firstCh = nextText[0];
  // Already punctuated OR CJK-to-CJK split subtitle clause -> join seamlessly with zero artificial break!
  if (/[，。！？；：、,.!?;:…—–\-）》」』”’"']/.test(lastCh)) {
    return prevText + nextText;
  }
  if (/[\u4e00-\u9fff]/.test(lastCh) && /[\u4e00-\u9fff]/.test(firstCh)) {
    return prevText + nextText;
  }
  return `${prevText} ${nextText}`;
}

// Cue count and duration only choose between complete sentences.
function wlBuildDubBlock(cues, startIdx, opts = {}) {
  if (!Array.isArray(cues) || startIdx < 0 || startIdx >= cues.length) return null;
  const firstCue = cues[startIdx];
  if (!firstCue) return null;

  const singleCue = !!opts.singleCue;
  const targetCues = singleCue ? 1 : opts.targetCues || 3;
  const maxChars = opts.maxChars || 105;
  const maxDurationSec = opts.maxDurationSec || 8;
  // A single subtitle is indivisible. For long ASR runs prefer a nearby clause over a hard cut.
  const maxUnpunctuatedChars = 160;
  const maxUnpunctuatedSec = 14;
  const gapBreakSec = typeof opts.gapBreakSec === "number" ? opts.gapBreakSec : 1.6;
  const voiceSig = opts.voiceSig || "auto";

  let joined = "";
  const cueOffsets = [];
  const time=(row,edge)=>singleCue?row[edge]:wlDubTime(row,edge);
  const blockStart = time(firstCue,"start");
  let wlSentenceCueCount = 0;
  let wlCutCount = 0;
  let clauseCount = 0;

  for (let i = startIdx; i < cues.length; i++) {
    const cue = cues[i];
    if (!cue) break;
    if (i > startIdx) {
      const gapFromPrev = cue.start - cues[i - 1].end;
      if (wlSentenceCueCount === cueOffsets.length &&
        (cue.wlSoundBreakBefore || gapFromPrev >= gapBreakSec)) break;
      // In unpunctuated streams, only break across explicit sound interludes or long >=3s silences.
      if (!wlSentenceCueCount && (cue.wlSoundBreakBefore || gapFromPrev >= 3.0)) break;
      const wlNextCount = cueOffsets.length + 1;
      if (wlSentenceCueCount && wlNextCount - targetCues >= targetCues - wlSentenceCueCount) {
        wlCutCount = wlSentenceCueCount;
        break;
      }
    }

    const text = wlCueZhText(cue);
    if (!text) {
      // Native alignment assigns each translation once, so an empty neighbor can be permanent.
      if (cueOffsets.length && !wlSentenceCueCount && !opts.allowPartial &&
        cue.wlTranslationSource !== "native" && !cue.translation && !cue.aiTranslation &&
        (cue.wlTranslationSource === "ai" || !cue.nativeTranslation)) return null;
      wlCutCount = wlSentenceCueCount;
      break;
    }

    const endsSentence = wlEndsDubSentence(text);
    const wlCandidate = wlJoinZhSegments(joined, text);
    const wlDuration = time(cue,"end") - blockStart;
    const atTargetLimit = wlSentenceCueCount && (wlCandidate.length > maxChars || wlDuration > maxDurationSec);
    if (atTargetLimit) {
      wlCutCount = wlSentenceCueCount;
      break;
    }
    if (cueOffsets.length && (wlDuration > maxUnpunctuatedSec || wlCandidate.length > maxUnpunctuatedChars)) {
      // If a nearby complete sentence is already visible, avoid tearing off its final clause.
      const next = cues[i + 1];
      const nearEnd = endsSentence || (next && !next.wlSoundBreakBefore && next.start - cue.end < 3 &&
        next.end - blockStart <= 18 && wlEndsDubSentence(wlCueZhText(next)));
      if (!nearEnd || wlDuration > 18 || wlCandidate.length > 190) {
        wlCutCount = clauseCount || cueOffsets.length;
        break;
      }
    }

    cueOffsets.push({
      index: i,
      id: cue.id,
      rowStart: cue.start,
      rowEnd: cue.end,
      start: time(cue,"start"),
      end: time(cue,"end"),
      text,
      soundBreak: !!cue.wlSoundBreakBefore,
      charStart: joined.length,
      charEnd: wlCandidate.length,
    });
    joined = wlCandidate;
    if (wlDuration >= 5 && /[，、；：,;:]$/.test(text)) clauseCount = cueOffsets.length;

    if (singleCue) break;
    if (endsSentence) {
      wlSentenceCueCount = cueOffsets.length;
      if (wlSentenceCueCount >= targetCues || (opts.coldStart && wlDuration >= 1.6)) break;
    }
  }

  if (wlCutCount) {
    cueOffsets.length = wlCutCount;
    joined = joined.slice(0, cueOffsets.at(-1).charEnd);
  }
  if (!cueOffsets.length || !joined) return null;
  const endIdx = cueOffsets.at(-1).index;
  const lastCue = cueOffsets.at(-1);
  const nextCue = cues[endIdx + 1];
  const gapAfterSec = nextCue ? Math.max(0, nextCue.start - lastCue.end) : 0.4;

  // Picture-sync waits belong between sentences; in completely unpunctuated streams (e.g. machine-translated ASR),
  // also allow waiting at clearly long silence gaps (>=1.4s) when not mid-clause after a comma/colon.
  const pauseGapSec = typeof opts.pauseGapSec === "number" ? opts.pauseGapSec : 0.6;
  const unpunctuatedPauseGapSec = typeof opts.unpunctuatedPauseGapSec === "number" ? opts.unpunctuatedPauseGapSec : 1.4;
  const blockUnpunctuated = wlSentenceCueCount === 0;
  const pauseGaps = [];
  for (let k = 0; k + 1 < cueOffsets.length; k++) {
    const gapSec = cueOffsets[k + 1].start - cueOffsets[k].end;
    const prevText = cueOffsets[k].text;
    const endsSentence = wlEndsDubSentence(prevText);
    const endsComma = /[，、；：,:—–-]$/.test(prevText);
    if (
      (gapSec >= pauseGapSec && endsSentence) ||
      (blockUnpunctuated && !endsComma && gapSec >= unpunctuatedPauseGapSec)
    ) {
      pauseGaps.push({
        offsetIdx: k,
        from: cueOffsets[k].end,
        to: cueOffsets[k + 1].start,
        gapSec: Math.round(gapSec * 1000) / 1000,
      });
    }
  }

  return {
    startIdx,
    endIdx,
    start: blockStart,
    end: lastCue.end,
    gapAfterSec,
    text: joined,
    totalChars: joined.length,
    cueOffsets,
    pauseGaps,
    singleCue,
    source: firstCue.wlTranslationSource,
    key: voiceSig + "::" + JSON.stringify([firstCue.wlTranslationSource, singleCue, startIdx,
      cueOffsets.map((c) => [c.id, c.rowStart, c.rowEnd, c.start, c.end, c.text, c.soundBreak])]),
  };
}

function wlFindNextSpeakableIdx(cues, fromIdx) {
  if (!Array.isArray(cues)) return -1;
  for (let i = Math.max(0, fromIdx); i < cues.length; i++) {
    if (wlCueZhText(cues[i])) return i;
  }
  return -1;
}

function wlFindDubSentenceStart(cues, idx, minIdx) {
  while (idx > minIdx) {
    if (cues[idx]?.wlSoundBreakBefore || cues[idx]?.start - cues[idx - 1]?.end >= 3) break;
    const previous = wlCueZhText(cues[idx - 1]);
    if (!previous || wlEndsDubSentence(previous)) break;
    idx--;
  }
  return idx;
}

let wlSharedDubAudioCtx = null;

function wlGetDubAudioCtx() {
  const Ctx =
    typeof AudioContext !== "undefined"
      ? AudioContext
      : typeof webkitAudioContext !== "undefined"
        ? webkitAudioContext
        : null;
  if (!Ctx) return null;
  if (!wlSharedDubAudioCtx) {
    try {
      wlSharedDubAudioCtx = new Ctx();
    } catch {
      return null;
    }
  }
  return wlSharedDubAudioCtx;
}

function wlSuspendDubAudioCtx() {
  try {
    if (
      wlSharedDubAudioCtx &&
      wlSharedDubAudioCtx.state === "running" &&
      typeof wlSharedDubAudioCtx.suspend === "function"
    ) {
      wlSharedDubAudioCtx.suspend().catch(() => {});
    }
  } catch {}
}

function wlDataUrlToArrayBuffer(dataUrl) {
  if (typeof dataUrl !== "string") return null;
  const comma = dataUrl.indexOf(",");
  if (comma === -1 || !dataUrl.slice(0, comma).includes("base64")) return null;
  if (typeof atob !== "function") return null;
  try {
    const bin = atob(dataUrl.slice(comma + 1));
    const len = bin.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
    return bytes.buffer;
  } catch {
    return null;
  }
}

function wlDetectSpeechBounds(samples, sampleRate, threshold = 0.018) {
  if (!samples || !samples.length || !sampleRate) return null;
  const totalSec = samples.length / sampleRate;
  const step = Math.max(1, Math.floor(sampleRate / 1000));
  let firstIdx = -1;
  for (let i = 0; i < samples.length; i += step) {
    if (Math.abs(samples[i]) >= threshold) {
      firstIdx = i;
      break;
    }
  }
  if (firstIdx === -1) {
    return { duration: totalSec, trimStart: 0, trimEnd: totalSec, spokenDuration: totalSec, silences: [] };
  }
  let lastIdx = samples.length - 1;
  const tailThreshold = threshold * 0.2;
  while (lastIdx > firstIdx && Math.abs(samples[lastIdx]) < tailThreshold) lastIdx--;
  const trimStart = Math.max(0, firstIdx / sampleRate - 0.02);
  const trimEnd = Math.min(totalSec, lastIdx / sampleRate + 0.08);
  const spokenDuration = Math.max(0.2, trimEnd - trimStart);
  return {
    duration: Math.round(totalSec * 1000) / 1000,
    trimStart: Math.round(trimStart * 1000) / 1000,
    trimEnd: Math.round(trimEnd * 1000) / 1000,
    spokenDuration: Math.round(spokenDuration * 1000) / 1000,
    silences: wlDetectSilences(samples, sampleRate, trimStart, trimEnd),
  };
}

// Natural breathing gaps inside one synthesized paragraph. A playback pause may only land inside one of these,
// so holding the voice for a long on-screen gap never cuts a word and the paragraph stays one continuous take.
function wlDetectSilences(samples, sampleRate, trimStart = 0, trimEnd = Infinity, minSec = 0.06) {
  if (!samples || !samples.length || !sampleRate) return [];
  const frame = Math.max(1, Math.round(sampleRate * 0.01));
  const frames = Math.floor(samples.length / frame);
  if (frames < 8) return [];
  const probe = Math.max(1, Math.floor(frame / 4));
  const env = new Float32Array(frames);
  let peak = 0;
  for (let f = 0; f < frames; f++) {
    let m = 0;
    const base = f * frame;
    for (let i = 0; i < frame; i += probe) {
      const v = Math.abs(samples[base + i]);
      if (v > m) m = v;
    }
    env[f] = m;
    if (m > peak) peak = m;
  }
  const thr = Math.max(0.012, peak * 0.045);
  const minFrames = Math.max(2, Math.round(minSec / 0.01));
  const from = Math.max(0, Math.ceil(trimStart / 0.01));
  const to = Math.min(frames, Math.floor((Number.isFinite(trimEnd) ? trimEnd : frames * 0.01) / 0.01));
  const out = [];
  let runStart = -1;
  for (let f = from; f <= to; f++) {
    const quiet = f < to && env[f] < thr;
    if (quiet && runStart < 0) runStart = f;
    if (!quiet && runStart >= 0) {
      if (f - runStart >= minFrames && runStart > from && f < to) {
        out.push([Math.round(runStart * 10) / 1000, Math.round(f * 10) / 1000]);
        if (out.length >= 400) break;
      }
      runStart = -1;
    }
  }
  return out;
}

// Cumulative estimated speaking effort per character: CJK = 1, latin ~ 1.35 per word, commas/full stops carry a pause.
function wlSpeechUnitsPrefix(text) {
  const s = String(text || "");
  const prefix = new Array(s.length + 1);
  prefix[0] = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    let w = 0;
    if (/[\u4e00-\u9fff]/.test(c)) w = 1;
    else if (/[A-Za-z0-9]/.test(c)) w = 0.27;
    else if (/[，、；：,;:]/.test(c)) w = 1.1;
    else if (/[。！？!?…]/.test(c)) w = 1.8;
    prefix[i + 1] = prefix[i] + w;
  }
  return prefix;
}

// Only use timings that match the spoken text in order. Normalized numbers or
// incomplete timing packets can fall back to the short-group timing.
function wlBuildDubCueTimings(block, wordTimes, duration) {
  if (!wordTimes.length) return null;
  const normalize = (text) => text.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}\p{M}]/gu, "");
  const cueTexts = block.cueOffsets.map((cue) => normalize(cue.text));
  const text = cueTexts.join("");
  const words = [];
  let offset = 0;
  for (const word of wordTimes) {
    if (typeof word?.word !== "string") return null;
    const token = normalize(word.word);
    if (!token) continue;
    const { startTime, endTime } = word;
    if (!text.startsWith(token, offset) || !Number.isFinite(startTime) || !Number.isFinite(endTime) ||
      startTime < (words.at(-1)?.startTime ?? 0) || endTime <= startTime ||
      (duration && endTime > duration + 0.15)) return null;
    words.push({ startTime, endTime, from: offset, to: offset + token.length });
    offset += token.length;
  }
  if (offset !== text.length || !words.length) return null;

  let charPos = 0;
  let wordIdx = 0;
  return cueTexts.map((cueText, i) => {
    while (wordIdx + 1 < words.length && words[wordIdx].to <= charPos) wordIdx++;
    const word = words[wordIdx];
    // A cue can split a word. Seek to the whole word, but don't try to sync inside it.
    const previousAudioEnd = word.from === charPos ? words[wordIdx - 1]?.endTime : undefined;
    charPos += cueText.length;
    return { videoStart: block.cueOffsets[i].start, audioStart: word.startTime, previousAudioEnd };
  });
}

// Pick, for every long on-screen gap inside the block, the audio position where the voice may wait:
// the breathing gap closest to where that subtitle ends (estimated from the text), never mid-word.
function wlBuildDubPausePlan(block, items) {
  const gaps = Array.isArray(block?.pauseGaps) ? block.pauseGaps : [];
  if (!gaps.length || !Array.isArray(items) || !items.length) return [];
  if (!items.every((it) => it && Array.isArray(it.silences) && it.spokenDuration > 0.4)) return [];
  const spoken = items.map((it) => it.spokenDuration);
  const total = spoken.reduce((a, b) => a + b, 0);
  const text = String(block.text || "");
  const prefix = wlSpeechUnitsPrefix(text);
  const totalUnits = prefix[prefix.length - 1];
  if (!(total > 0) || !(totalUnits > 0)) return [];
  const starts = [];
  let acc = 0;
  for (const d of spoken) {
    starts.push(acc);
    acc += d;
  }

  const plan = [];
  let shift = 0;
  let lastGlobal = -1;
  for (const gap of gaps) {
    const off = block.cueOffsets?.[gap.offsetIdx];
    if (!off) continue;
    const nextTiming = items.length === 1 ? items[0].cueTimings?.[gap.offsetIdx + 1] : null;
    if (nextTiming && !Number.isFinite(nextTiming.previousAudioEnd)) continue;
    const raw = (prefix[Math.min(off.charEnd, text.length)] / totalUnits) * total;
    const est = nextTiming
      ? (nextTiming.previousAudioEnd + nextTiming.audioStart) / 2 - (items[0].trimStart || 0)
      : raw + shift;
    const win = gap.gapSec >= 1.1 ? 1.15 : 0.75;
    let best = null;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const base = it.trimStart || 0;
      for (const [start, end] of it.silences) {
        const s = nextTiming ? Math.max(start, nextTiming.previousAudioEnd) : start;
        const e = nextTiming ? Math.min(end, nextTiming.audioStart) : end;
        if (e - s < 0.05) continue;
        const mid = starts[i] + ((s + e) / 2 - base);
        const dist = Math.abs(mid - est);
        if (dist > win || mid <= lastGlobal + 0.25) continue;
        const score = dist - Math.min(0.25, (e - s) * 0.5);
        if (!best || score < best.score) best = { score, itemIdx: i, s, e, base, starts: starts[i] };
      }
    }
    if (!best) continue;
    const pos = best.s + Math.min(0.1, (best.e - best.s) * 0.5);
    const global = best.starts + (pos - best.base);
    shift = Math.max(-2, Math.min(2, global - raw));
    lastGlobal = global;
    plan.push({
      itemIdx: best.itemIdx,
      pos: Math.round(pos * 1000) / 1000,
      quietEnd: best.e,
      nextSpeechAt: nextTiming?.audioStart ?? best.e,
      from: gap.from,
      resumeAt: gap.to,
      gapSec: gap.gapSec,
      offsetIdx: gap.offsetIdx,
    });
  }
  return plan;
}

async function wlAnalyzeAudioBounds(src) {
  const buf = wlDataUrlToArrayBuffer(src);
  if (!buf) return null;
  const ctx = wlGetDubAudioCtx();
  if (!ctx || typeof ctx.decodeAudioData !== "function") return null;
  try {
    const decoded = await ctx.decodeAudioData(buf);
    if (!decoded || !decoded.length || !decoded.sampleRate) return null;
    const ch0 = decoded.getChannelData(0);
    return wlDetectSpeechBounds(ch0, decoded.sampleRate);
  } catch {
    return null;
  }
}

class WlChineseDubber {
  constructor(video, opts = {}) {
    this.video = video;
    this.sendMessage = opts.sendMessage || null;
    this.onStateChange = opts.onStateChange || null;
    this.onNotice = typeof opts.onNotice === "function" ? opts.onNotice : null;
    this.doubaoFallbackNotified = false;
    this.getPauseLock = typeof opts.getPauseLock === "function" ? opts.getPauseLock : null;
    this.getLoop = typeof opts.getLoop === "function" ? opts.getLoop : null;
    this.isExtension =
      typeof opts.isExtension === "boolean"
        ? opts.isExtension
        : typeof chrome !== "undefined" && !!chrome.runtime?.id;

    this.ttsConfig = {
      provider: "auto",
      voiceId: "multi_female_liuchangnv_v3_uranus_bigtts",
      speed: 1.15,
      duckVolume: 14,
      instructions: "",
      syncMode: "smart",
      configured: false,
      ...(opts.ttsConfig || {}),
    };
    this.duckVolume = Number.isFinite(opts.duckVolume)
      ? Math.min(1, Math.max(0, opts.duckVolume))
      : wlNormalizeDuckVolume(this.ttsConfig.duckVolume) / 100;
    this.sessionId = "";

    // Keep the previous, current and prefetched groups in memory.
    this.MAX_CACHE = 3;
    this.ONLINE_COOLDOWN_MS = 30000;
    this.MAX_HOLD_MS = 10000;
    this.SEEK_DEBOUNCE_MS = typeof opts.seekDebounceMs === "number" ? opts.seekDebounceMs : 420;
    this.jitLeadSec = Number.isFinite(opts.jitLeadSec) ? Math.max(0, opts.jitLeadSec) : null;
    this.prepareLatencySec = null;

    this.enabled = false;
    this.speaking = false;
    this.cues = [];
    this.activeIdx = -1;
    this.gen = 0;

    // Volatile RAM Map: block.key -> { block, items, at }
    this.cache = new Map();
    this.inFlight = new Map();

    this.currentBlock = null;
    this.prevBlockKey = "";
    this.nextBlockKey = "";
    this.currentAudio = null;
    this.currentUtterance = null;
    this.currentItem = null;
    this.currentStopResolve = null;
    this.currentTrimTimer = null;
    this.cueEndTimer = null;
    this.jitPrefetchTimer = null;
    this.seekDebounceTimer = null;
    this.holdWatchdogTimer = null;
    this.dubHoldingVideo = false;
    this.holdReleasedForBlock = false;
    this.resumingFromHoldUntil = 0;
    this.queuedCueIdx = null;
    this.pendingCueIdx = null;
    this.translationTimer = null;
    this.volumeRestoreTimer = null;
    this.buffering = false;
    this.deferredStart = null;
    this.playingEngine = null;
    this.pausedMidBlock = false;
    this.lastSpokenBlockKey = "";
    this.jitTriggeredForBlock = "";

    // Picture-sync barriers: the voice waits (paused, never cut) inside a breathing gap while a long on-screen silence plays.
    this.PAUSE_RESUME_LEAD_SEC = 0.04;
    this.PAUSE_MIN_WAIT_MS = 120;
    this.PAUSE_MAX_WAIT_MS = 4000;
    this.barrierTimer = null;
    this.barrierReleaseTimer = null;
    this.barrierWaiting = false;
    this.barrierState = null;
    this.activeBarriers = [];
    this.currentPlan = [];

    this.savedVolume = null;

    this.onlineFailStreak = 0;
    this.onlineBlockedUntil = 0;
    this.activeEngine = this.detectPrimaryEngine();

    this._onPause = () => this.handleVideoPause();
    this._onPlay = () => this.handleVideoPlay();
    this._onWaiting = () => {
      if (!this.enabled || this.video.seeking || this.video.paused || this.buffering) return;
      this.buffering = true;
      this.handleVideoPause();
    };
    this._onStalled = () => {
      // A network stall can be harmless while the media element has buffered data.
      if (this.video.readyState < 3) this._onWaiting();
    };
    this._onPlaying = () => {
      if (!this.buffering) return;
      this.buffering = false;
      this.handleVideoPlay();
    };
    this._onSeeking = () => this.handleVideoSeeking();
    this._onSeeked = () => this.handleVideoSeeked();
    this._onRateChange = () => this.handleVideoRateChange();
    this._onVolumeChange = () => {
      if (this.fadeFrame != null) return;
      if (this.savedVolume !== null && this.video.volume < this.lastVolumeWrite && this.video.volume < this.savedVolume) {
        // A user lowering the volume or muting during a sentence owns the new baseline.
        this.savedVolume=this.video.volume;
      }
      this.wlSyncVideoVolume();
    };
    this._onTimeUpdate = () => this.handleVideoTimeUpdate();
    this._onVoicesChanged = () => {
      this.activeEngine = this.detectPrimaryEngine();
      this.emitState();
    };
    this._interrupt = () => this.interruptCurrent();

    if (this.video) {
      this.video.addEventListener("pause", this._onPause);
      this.video.addEventListener("play", this._onPlay);
      this.video.addEventListener("waiting", this._onWaiting);
      this.video.addEventListener("stalled", this._onStalled);
      this.video.addEventListener("playing", this._onPlaying);
      this.video.addEventListener("seeking", this._onSeeking);
      this.video.addEventListener("seeked", this._onSeeked);
      this.video.addEventListener("ratechange", this._onRateChange);
      this.video.addEventListener("volumechange", this._onVolumeChange);
      this.video.addEventListener("loadedmetadata", this._onVolumeChange);
      this.video.addEventListener("timeupdate", this._onTimeUpdate);
    }
    if (typeof speechSynthesis !== "undefined" && typeof speechSynthesis.addEventListener === "function") {
      try {
        speechSynthesis.addEventListener("voiceschanged", this._onVoicesChanged);
      } catch {}
    }
    if (typeof window !== "undefined") {
      window.__wlInterruptDub = this._interrupt;
    }
  }

  makeSessionId() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    return `wl-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }

  setTtsConfig(nextTts) {
    const prevSig = wlTtsVoiceSig(this.ttsConfig);
    const previousMode = this.ttsConfig?.syncMode;
    const previousSpeed = this.ttsConfig?.speed;
    this.ttsConfig = {
      provider: "auto",
      voiceId: "multi_female_liuchangnv_v3_uranus_bigtts",
      speed: 1.15,
      duckVolume: 14,
      instructions: "",
      syncMode: "smart",
      configured: false,
      ...(nextTts || {}),
    };
    if(this.translationHold && (this.ttsConfig.syncMode!=="hold"||!this.ttsConfig.waitMs)) this.clearTranslationWait(true);
    this.duckVolume = wlNormalizeDuckVolume(this.ttsConfig.duckVolume) / 100;
    if (this.enabled && this.duckVolume === 0) this.applyDuck();
    else {
      this.wlSyncVideoVolume();
      if (!this.speaking) this.scheduleVolumeRestore();
    }
    const nextSig = wlTtsVoiceSig(this.ttsConfig);
    this.activeEngine = this.detectPrimaryEngine();
    if (prevSig !== nextSig) {
      if (this.enabled) this.stopPlayback(false, true);
      this.playingEngine = null;
      this.prepareLatencySec = null;
      this.onlineFailStreak = 0;
      this.onlineBlockedUntil = 0;
      this.doubaoFallbackNotified = false;
      this.sessionId = this.makeSessionId();
      this.clearCache();
      this.lastSpokenBlockKey = "";
      this.jitTriggeredForBlock = "";
      if (this.enabled) this.syncCue(this.cues, this.activeIdx);
    } else if (previousMode !== this.ttsConfig.syncMode || previousSpeed !== this.ttsConfig.speed) {
      if (this.dubHoldingVideo && !this.shouldAllowHoldPause()) this.releaseHoldAndResume();
      this.handleVideoRateChange();
    }
    this.emitState();
  }

  useVolcengine() {
    return this.isExtension && this.ttsConfig?.provider === "volcengine" && !!this.ttsConfig?.configured;
  }

  getBlockBuildOpts() {
    return {
      singleCue: this.getLoop ? !!this.getLoop() : false,
      voiceSig: wlTtsVoiceSig(this.ttsConfig),
    };
  }

  getVoicesSafe() {
    if (typeof speechSynthesis === "undefined") return [];
    try {
      return speechSynthesis.getVoices?.() || [];
    } catch {
      return [];
    }
  }

  detectPrimaryEngine() {
    if (this.useVolcengine()) return "volcengine";
    const edgeVoice = wlPickEdgeNeuralZhVoice(this.getVoicesSafe());
    if (edgeVoice) return "edge-neural";
    return "online";
  }

  getEngineInfo() {
    if (this.useVolcengine() && !this.playingEngine) {
      const voiceLabel =
        typeof wlDoubao3VoiceLabel === "function"
          ? wlDoubao3VoiceLabel(this.ttsConfig.voiceId)
          : this.ttsConfig.voiceId || "流畅女声 3.0";
      return {
        engine: "volcengine",
        voiceName: `豆包 3.0 · ${voiceLabel}`,
        cacheSize: this.cache.size,
        maxCache: this.MAX_CACHE,
        holdingVideo: this.dubHoldingVideo,
        syncMode: this.ttsConfig.syncMode || "smart",
      };
    }
    const voices = this.getVoicesSafe();
    const edgeVoice = wlPickEdgeNeuralZhVoice(voices);
    const engine =
      edgeVoice
        ? "edge-neural"
        : Date.now() < this.onlineBlockedUntil
          ? "browser"
          : "online";
    const voiceName =
      engine === "edge-neural"
        ? edgeVoice?.name || "Microsoft Neural"
        : engine === "online"
          ? "Google 在线中文语音"
          : wlPickFallbackZhVoice(voices)?.name || "系统中文语音";
    return {
      engine: this.playingEngine?.engine || engine,
      voiceName: this.playingEngine?.voiceName || voiceName,
      cacheSize: this.cache.size,
      maxCache: this.MAX_CACHE,
      holdingVideo: this.dubHoldingVideo,
      syncMode: this.ttsConfig.syncMode || "smart",
    };
  }

  emitState() {
    if (typeof this.onStateChange !== "function") return;
    const info = this.getEngineInfo();
    this.onStateChange({
      enabled: this.enabled,
      speaking: this.speaking,
      holdingVideo: this.dubHoldingVideo,
      engine: info.engine,
      voiceName: info.voiceName,
      cacheSize: info.cacheSize,
    });
  }

  setSpeaking(val) {
    const next = !!val;
    if (this.speaking === next) return;
    this.speaking = next;
    if (next) this.applyDuck();
    else this.scheduleVolumeRestore();
    this.emitState();
  }

  scheduleVolumeRestore() {
    if (this.duckVolume === 0 || this.savedVolume === null || this.volumeRestoreTimer !== null) return;
    // Keep the original track low across short breaths, but never throughout a translation outage.
    this.volumeRestoreTimer = setTimeout(() => {
      this.volumeRestoreTimer = null;
      if (!this.speaking) this.restoreVolume();
    }, 1200);
  }

  applyDuck() {
    if (!this.video) return;
    clearTimeout(this.volumeRestoreTimer);
    this.volumeRestoreTimer = null;
    this.savedVolume ??= this.fadeFrame!=null ? this.fadeTarget : typeof this.video.volume==="number" ? this.video.volume : 1;
    this.wlSyncVideoVolume();
  }

  restoreVolume() {
    clearTimeout(this.volumeRestoreTimer);
    this.volumeRestoreTimer = null;
    const target = this.savedVolume;
    this.savedVolume = null;
    if (!this.enabled && this.fadeFrame!=null) {
      cancelAnimationFrame(this.fadeFrame);
      this.fadeFrame=null;
      if(target===null)this.wlWriteVideoVolume(this.fadeTarget);
    }
    if (target === null || !this.video) return;
    this.wlWriteVideoVolume(target);
  }

  wlSyncVideoVolume() {
    if (this.savedVolume === null || !this.video) return;
    this.wlWriteVideoVolume(Math.min(this.savedVolume, this.duckVolume));
  }

  wlWriteVideoVolume(target) {
    if (this.fadeFrame!=null && this.fadeTarget===target) return;
    if (this.fadeFrame!=null) cancelAnimationFrame(this.fadeFrame);
    this.fadeFrame=null;
    this.fadeTarget=target;
    const initial=this.video.volume;
    const write=value=>{
      try { this.lastVolumeWrite=value; this.video.volume=value; } catch {}
    };
    if (initial===target) return;
    if (!this.enabled || !target || typeof requestAnimationFrame!=="function" || document.hidden) {
      write(target);
      return;
    }
    const start=performance.now(),duration=target<initial?115:240;
    const tick=now=>{
      if (this.video.volume!==this.lastVolumeWrite) {
        this.fadeFrame=null;
        this._onVolumeChange();
        return;
      }
      const t=Math.max(0,Math.min(1,(now-start)/duration));
      write(t===1?target:initial+(target-initial)*t*t*(3-2*t));
      this.fadeFrame=t===1?null:requestAnimationFrame(tick);
    };
    this.lastVolumeWrite=initial;
    this.fadeFrame=requestAnimationFrame(tick);
  }

  releaseAudioEl(audio) {
    if (!audio) return;
    try {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    } catch {}
  }

  releaseCacheEntry(entry) {
    if (!entry?.items) return;
    for (const item of entry.items) {
      if (item.audio && item.audio !== this.currentAudio) {
        this.releaseAudioEl(item.audio);
      }
      item.audio = null;
    }
  }

  // Keep ONLY [prevBlock, currentBlock, nextBlock] (max 3 blocks in RAM, 0 on disk!)
  pruneCache() {
    const keep = new Set();
    if (this.prevBlockKey) keep.add(this.prevBlockKey);
    if (this.currentBlock?.key) keep.add(this.currentBlock.key);
    if (this.nextBlockKey) keep.add(this.nextBlockKey);
    for (const [key, entry] of Array.from(this.cache.entries())) {
      if (!keep.has(key)) {
        this.releaseCacheEntry(entry);
        this.cache.delete(key);
      }
    }
    // Outstanding requests remain reusable during A → B → A seeks until their finally handler.
    while (this.cache.size > this.MAX_CACHE) {
      const oldest = this.cache.keys().next().value;
      if (oldest === undefined) break;
      const entry = this.cache.get(oldest);
      this.releaseCacheEntry(entry);
      this.cache.delete(oldest);
    }
  }

  clearCache() {
    for (const entry of this.cache.values()) {
      this.releaseCacheEntry(entry);
    }
    this.cache.clear();
    this.inFlight.clear();
    this.prevBlockKey = "";
    this.nextBlockKey = "";
  }

  clearTrimTimer() {
    if (this.currentTrimTimer) {
      clearTimeout(this.currentTrimTimer);
      this.currentTrimTimer = null;
    }
  }

  clearCueEndTimer() {
    if (this.cueEndTimer) {
      clearTimeout(this.cueEndTimer);
      this.cueEndTimer = null;
    }
  }

  clearJitPrefetchTimer() {
    if (this.jitPrefetchTimer) {
      clearTimeout(this.jitPrefetchTimer);
      this.jitPrefetchTimer = null;
    }
  }

  clearSeekDebounce() {
    if (this.seekDebounceTimer) {
      clearTimeout(this.seekDebounceTimer);
      this.seekDebounceTimer = null;
    }
  }

  clearHoldWatchdog() {
    if (this.holdWatchdogTimer) {
      clearTimeout(this.holdWatchdogTimer);
      this.holdWatchdogTimer = null;
    }
  }

  clearBarrierTimers() {
    if (this.barrierTimer) {
      clearTimeout(this.barrierTimer);
      this.barrierTimer = null;
    }
    if (this.barrierReleaseTimer) {
      clearTimeout(this.barrierReleaseTimer);
      this.barrierReleaseTimer = null;
    }
  }

  resetBarriers() {
    this.clearBarrierTimers();
    this.barrierWaiting = false;
    this.barrierState = null;
    this.activeBarriers = [];
  }

  // Schedule the next planned wait point for the audio element that is currently playing.
  armBarrierTimer(audio, item, myGen) {
    if (this.barrierTimer) {
      clearTimeout(this.barrierTimer);
      this.barrierTimer = null;
    }
    if (this.barrierWaiting || !audio || audio.paused || !this.activeBarriers.length) return;
    const cur = audio.currentTime || 0;
    const next = this.activeBarriers.find((b) => !b.done && b.quietEnd > cur + 0.015);
    if (!next) return;
    const rate = Math.max(0.25, audio.playbackRate || 1);
    const ms = Math.max(0, ((next.pos - cur) / rate) * 1000);
    this.barrierTimer = setTimeout(() => {
      this.barrierTimer = null;
      this.onBarrierReached(audio, item, next, myGen);
    }, ms);
  }

  onBarrierReached(audio, item, barrier, myGen) {
    if (myGen !== this.gen || !this.enabled || this.currentAudio !== audio || audio.paused) return;
    if (audio.currentTime < barrier.pos - 0.015) {
      this.armBarrierTimer(audio, item, myGen);
      return;
    }
    barrier.done = true;
    // The timer can fire late. Keep playing if we've left the quiet part of the audio.
    if (audio.currentTime >= barrier.quietEnd - 0.015 ||
      this.barrierWaitMs(barrier, audio) < this.PAUSE_MIN_WAIT_MS) {
      this.armBarrierTimer(audio, item, myGen);
      return;
    }
    try {
      audio.pause();
    } catch {}
    this.clearTrimTimer();
    this.barrierWaiting = true;
    this.barrierState = { audio, item, barrier, gen: myGen };
    this.armBarrierRelease();
  }

  barrierWaitMs(barrier, audio) {
    if (!this.video) return 0;
    const vRate = Math.max(0.5, Number(this.video.playbackRate) || 1);
    const leftVideoSec = (barrier.resumeAt - this.video.currentTime) / vRate;
    const leftAudioSec = Math.max(0, barrier.nextSpeechAt - audio.currentTime) / (audio.playbackRate || 1);
    return (leftVideoSec - leftAudioSec - this.PAUSE_RESUME_LEAD_SEC) * 1000;
  }

  armBarrierRelease() {
    if (this.barrierReleaseTimer) {
      clearTimeout(this.barrierReleaseTimer);
      this.barrierReleaseTimer = null;
    }
    const st = this.barrierState;
    if (!this.barrierWaiting || !st) return;
    const waitMs = Math.max(0, Math.min(this.PAUSE_MAX_WAIT_MS, this.barrierWaitMs(st.barrier, st.audio)));
    this.barrierReleaseTimer = setTimeout(() => {
      this.barrierReleaseTimer = null;
      this.releaseBarrier();
    }, waitMs);
  }

  releaseBarrier() {
    const st = this.barrierState;
    if (!st || st.gen !== this.gen || !this.enabled || this.currentAudio !== st.audio) return;
    if (this.video?.paused || this.buffering) {
      this.pausedMidBlock = true;
      return;
    }
    if (this.barrierWaitMs(st.barrier, st.audio) > 20) {
      this.armBarrierRelease();
      return;
    }
    this.barrierWaiting = false;
    this.barrierState = null;
    const p = st.audio.play?.();
    this.armTrimTimer(st.audio, st.item, st.gen);
    this.armBarrierTimer(st.audio, st.item, st.gen);
    if (p && typeof p.catch === "function") p.catch(() => this.handleResumeFailure(st.audio, st.gen));
  }

  handleResumeFailure(audio, gen) {
    if (this.gen !== gen || audio !== this.currentAudio || this.pausedMidBlock) return;
    // Settle the current item. Otherwise all subsequent cues queue behind a paused element forever.
    this.currentStopResolve?.(false);
  }

  shouldAllowHoldPause() {
    return !this.holdReleasedForBlock && this.ttsConfig?.syncMode !== "fit";
  }

  // Find if `cueIdx` is ALREADY covered by a cached paragraph block in RAM (¥0 reuse on rewind / intra-block seek!)
  findCachedEntryForCue(cueIdx) {
    if (cueIdx < 0 || cueIdx >= this.cues.length) return null;
    const cue = this.cues[cueIdx];
    const cueText = wlCueZhText(cue);
    if (!cue || !cueText) return null;
    const wantLoop = this.getLoop ? !!this.getLoop() : false;
    const wantSig = wlTtsVoiceSig(this.ttsConfig);
    for (const entry of this.cache.values()) {
      const blk = entry.block;
      if (!blk || !wlDubBlockMatches(blk, this.cues)) continue;
      if (!blk.key.startsWith(`${wantSig}::`)) continue;
      if (wantLoop && !blk.singleCue) continue;
      if (!wantLoop && blk.singleCue) continue;
      const offset = blk.cueOffsets.find((o) => o.index === cueIdx && o.id === cue.id && o.text === cueText);
      if (offset) return { entry, offset };
    }
    return null;
  }

  // Warm just the next group, timed to when its first subtitle is due.
  armJitNextBlockPrefetch(block, myGen) {
    this.clearJitPrefetchTimer();
    if (!this.enabled || !block || block.singleCue) return;
    if (!this.video || this.video.paused || this.video.seeking || this.buffering) return;
    if (!this.useVolcengine() && wlPickEdgeNeuralZhVoice(this.getVoicesSafe())) return;
    if (Date.now() < this.onlineBlockedUntil) return;
    if (this.jitTriggeredForBlock === block.key || this.inFlight.has(block.key)) return;

    const neighbor=this.cues[block.endIdx+1];
    if(neighbor?.wlTranslationSource==="ai" && !wlCueZhText(neighbor) && this.awaitingAI?.(neighbor.id))return;
    const nextStart = wlFindNextSpeakableIdx(this.cues, block.endIdx + 1);
    if (nextStart < 0) return;

    const vRate = Math.max(0.5, Number(this.video.playbackRate) || 1);
    const nextCue = this.cues[nextStart];
    // Leave headroom for network jitter, keeping the one-group prefetch limit even at high speed.
    const lead = this.jitLeadSec ?? (this.prepareLatencySec === null
      ? 6 : Math.min(9, Math.max(3, this.prepareLatencySec * 1.6 + 1)));
    const prefetchAt = nextCue.start - lead * vRate;
    const triggerDelayMs = Math.max(0, (prefetchAt - this.video.currentTime) / vRate * 1000);

    const runPrefetch = () => {
      this.jitPrefetchTimer = null;
      if (myGen !== this.gen || !this.enabled || !this.video || this.video.paused || this.video.seeking || this.buffering) return;
      if (this.currentBlock?.key !== block.key) return;
      if (this.video.currentTime < prefetchAt - 0.025 * vRate) {
        this.armJitNextBlockPrefetch(block, myGen);
        return;
      }
      const nextBlock = wlBuildDubBlock(this.cues, nextStart, this.getBlockBuildOpts());
      if (!nextBlock) return;
      this.jitTriggeredForBlock = block.key;
      this.nextBlockKey = nextBlock.key;
      if (this.cache.has(nextBlock.key) || this.inFlight.has(nextBlock.key)) return;
      this.prepareBlockEntry(nextBlock).catch(() => null);
    };

    if (triggerDelayMs <= 20) {
      runPrefetch();
    } else {
      this.jitPrefetchTimer = setTimeout(runPrefetch, triggerDelayMs);
    }
  }

  blockHoldTime(block) {
    if (this.ttsConfig?.syncMode === "hold") return block.end - 0.04;
    return block.end + Math.min(0.24, block.gapAfterSec || 0);
  }

  armBlockEndHold(block, myGen) {
    this.clearCueEndTimer();
    if (!this.shouldAllowHoldPause()) return;
    if (!this.enabled || !this.video || this.video.paused || !block) return;
    const vRate = Math.max(0.5, Number(this.video.playbackRate) || 1);
    const holdAt = this.blockHoldTime(block);
    const leftMediaSec = holdAt - this.video.currentTime;
    if (leftMediaSec <= 0) {
      this.engageHoldPause(myGen);
      return;
    }
    const waitMs = Math.max(15, (leftMediaSec / vRate) * 1000);
    this.cueEndTimer = setTimeout(() => {
      this.cueEndTimer = null;
      if (myGen !== this.gen || !this.enabled || !this.speaking) return;
      if (!this.video || this.video.paused) return;
      if (this.video.currentTime >= holdAt - 0.015) {
        this.engageHoldPause(myGen);
      } else {
        this.armBlockEndHold(block, myGen);
      }
    }, waitMs);
  }

  engageHoldPause(myGen) {
    if (!this.shouldAllowHoldPause()) return;
    if (myGen !== this.gen || !this.enabled || !this.speaking) return;
    if (this.barrierWaiting || this.dubHoldingVideo || !this.video || this.video.paused || this.buffering) return;
    this.clearCueEndTimer();
    this.dubHoldingVideo = true;
    this.emitState();
    try {
      this.video.pause();
    } catch {}
    this.clearHoldWatchdog();
    this.holdWatchdogTimer = setTimeout(() => {
      this.holdWatchdogTimer = null;
      if (this.dubHoldingVideo) {
        this.releaseHoldAndResume(true);
      }
    }, this.MAX_HOLD_MS);
  }

  releaseHoldAndResume(resumeVideo = true) {
    const wasHolding = this.dubHoldingVideo;
    this.dubHoldingVideo = false;
    this.clearHoldWatchdog();
    if (wasHolding && this.speaking) this.holdReleasedForBlock = true;

    const pauseLocked = this.getPauseLock ? !!this.getPauseLock() : false;
    if (wasHolding && resumeVideo && this.video && this.video.paused && !pauseLocked) {
      this.resumingFromHoldUntil = Date.now() + 160;
      try {
        const p = this.video.play?.();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch {}
    }
    this.emitState();

    if (this.speaking) return;
    const queuedIdx = this.queuedCueIdx;
    this.queuedCueIdx = null;
    if (queuedIdx === null || !this.enabled || this.video?.paused || this.video?.seeking) return;
    const startIdx = !this.currentBlock?.singleCue && this.activeIdx > queuedIdx && wlCueZhText(this.cues[this.activeIdx])
      ? wlFindDubSentenceStart(this.cues, this.activeIdx, queuedIdx)
      : queuedIdx;
    this.startBlockAt(startIdx);
  }

  finishCurrentBlock(myGen) {
    if (myGen !== this.gen) return;
    this.clearCueEndTimer();
    this.currentUtterance = null;
    if (this.currentBlock?.key) {
      this.prevBlockKey = this.currentBlock.key;
    }
    this.setSpeaking(false);
    if (this.dubHoldingVideo || this.queuedCueIdx !== null) {
      this.releaseHoldAndResume(true);
    }
  }

  stopPlayback(keepBlockHistory = false, resumeHeldVideo = false) {
    this.gen++;
    const wasHolding = this.dubHoldingVideo;
    const hadPausedUtterance = this.currentUtterance && this.pausedMidBlock;
    this.dubHoldingVideo = false;
    this.holdReleasedForBlock = false;
    this.queuedCueIdx = null;
    this.expiredTranslation=null;
    this.clearTranslationWait(resumeHeldVideo);
    this.deferredStart = null;
    this.pausedMidBlock = false;
    this.currentUtterance = null;
    this.clearTrimTimer();
    this.clearCueEndTimer();
    this.clearJitPrefetchTimer();
    this.clearSeekDebounce();
    this.clearHoldWatchdog();
    this.resetBarriers();
    this.currentPlan = [];
    if (!keepBlockHistory) {
      this.currentBlock = null;
      this.lastSpokenBlockKey = "";
      this.jitTriggeredForBlock = "";
    }
    if (this.currentStopResolve) {
      const fn = this.currentStopResolve;
      this.currentStopResolve = null;
      try {
        fn();
      } catch {}
    }
    if (this.currentAudio) {
      const a = this.currentAudio;
      const item = this.currentItem;
      this.currentAudio = null;
      this.currentItem = null;
      const cachedStill = item && item.audio === a && this.isItemInCache(item);
      if (cachedStill) {
        try {
          a.pause();
          a.currentTime = item.trimStart || 0;
        } catch {}
      } else {
        this.releaseAudioEl(a);
      }
    }
    if (typeof speechSynthesis !== "undefined") {
      try {
        speechSynthesis.cancel();
        if (hadPausedUtterance) speechSynthesis.resume();
      } catch {}
    }
    this.setSpeaking(false);

    if (wasHolding && resumeHeldVideo && this.video && this.video.paused) {
      const pauseLocked = this.getPauseLock ? !!this.getPauseLock() : false;
      if (!pauseLocked) {
        this.resumingFromHoldUntil = Date.now() + 160;
        try {
          const p = this.video.play?.();
          if (p && typeof p.catch === "function") p.catch(() => {});
        } catch {}
      }
    }
  }

  isItemInCache(targetItem) {
    for (const entry of this.cache.values()) {
      if (entry.items && entry.items.includes(targetItem)) return true;
    }
    return false;
  }

  interruptCurrent() {
    if (!this.enabled) return;
    this.stopPlayback(true, true);
  }

  setEnabled(nextEnabled, cues = this.cues, activeIdx = this.activeIdx) {
    const target = !!nextEnabled;
    this.cues = Array.isArray(cues) ? cues : [];
    this.activeIdx = typeof activeIdx === "number" ? activeIdx : -1;
    this.playingEngine = null;
    this.buffering = false;
    if (!target) {
      this.enabled = false;
      this.stopPlayback(false, true);
      this.clearCache();
      this.restoreVolume();
      wlSuspendDubAudioCtx();
      this.emitState();
      return;
    }
    this.enabled = true;
    this.doubaoFallbackNotified = false;
    this.sessionId = this.makeSessionId();
    this.resumingFromHoldUntil = 0;
    this.activeEngine = this.detectPrimaryEngine();
    if (this.duckVolume === 0 || (!this.video?.paused && wlCueZhText(this.cues[this.activeIdx]))) {
      this.applyDuck();
      this.scheduleVolumeRestore();
    }
    this.currentBlock = null;
    this.pendingCueIdx = null;
    this.lastSpokenBlockKey = "";
    this.jitTriggeredForBlock = "";
    this.emitState();
    this.syncCue(this.cues, this.activeIdx, { forceCut: true });
  }

  syncCue(cues, activeIdx, opts = {}) {
    const previousCues = this.cues;
    const previousFirst = previousCues[0];
    this.cues = Array.isArray(cues) ? cues : [];
    this.activeIdx = typeof activeIdx === "number" ? activeIdx : -1;

    if (!this.enabled) {
      if (this.cache.size > 0) this.clearCache();
      return;
    }

    if (!this.cues.length || (previousFirst && (this.cues[0]?.id !== previousFirst.id ||
      this.cues[0]?.wlTranslationSource !== previousFirst.wlTranslationSource))) {
      this.stopPlayback(false, true);
      this.clearCache();
      this.sessionId = this.makeSessionId();
      this.playingEngine = null;
    } else if (this.currentBlock && (this.currentBlock.singleCue !== !!this.getLoop?.() ||
      (previousCues !== this.cues && !wlDubBlockMatches(this.currentBlock, this.cues)))) {
      this.stopPlayback(false, true);
    } else if (previousCues !== this.cues && this.nextBlockKey) {
      // Re-evaluate a prefetched translation if corrected captions arrive before playback.
      const next = this.cache.get(this.nextBlockKey)?.block;
      if (next && !wlDubBlockMatches(next, this.cues)) {
        this.nextBlockKey = "";
        this.jitTriggeredForBlock = "";
        this.pruneCache();
      }
    }

    if (this.video?.seeking) return;
    if (this.activeIdx < 0 || this.activeIdx >= this.cues.length) {
      return;
    }

    const cue = this.cues[this.activeIdx];
    if (!cue) return;
    const cueText = wlCueZhText(cue);
    const now = this.video?.currentTime;
    if (!cueText && cue.wlTranslationSource==="native" && Number.isFinite(now) && !this.getLoop?.()) {
      // An aligned Chinese phrase may span an empty English row. Seek into its single owner.
      if (this.currentBlock?.source==="native" && now>=this.currentBlock.start && now<this.currentBlock.end) return;
      for(let i=Math.max(0,this.activeIdx-5);i<Math.min(this.cues.length,this.activeIdx+6);i++){
        const owner=this.cues[i];
        if(owner.nativeStart<=now && now<owner.nativeEnd && wlCueZhText(owner) && !this.video?.paused && !this.buffering){
          if(!this.speaking)this.startBlockAt(i,opts);
          return;
        }
      }
    }

    if (this.seekDebounceTimer) {
      const idx = this.currentSeekCueIndex();
      if (!this.video.paused && idx >= 0 && this.findCachedEntryForCue(idx)) {
        this.startBlockAt(idx, { forceCut: true });
      }
      return;
    }

    // If currentIdx is STILL inside the active paragraph block we are playing/finished -> ZERO new requests!
    if (
      !opts.forceCut &&
      this.currentBlock &&
      this.activeIdx >= this.currentBlock.startIdx &&
      this.activeIdx <= this.currentBlock.endIdx
    ) {
      // Check if we've reached the JIT prefetch window inside this paragraph block
      if (this.speaking) {
        this.armJitNextBlockPrefetch(this.currentBlock, this.gen);
      }
      return;
    }

    const previousBlock = this.currentBlock;
    let startIdx = this.activeIdx;
    if (!opts.forceCut && previousBlock && this.activeIdx > previousBlock.endIdx) {
      if (!previousBlock.singleCue) {
        startIdx = wlFindDubSentenceStart(this.cues, this.activeIdx, previousBlock.endIdx + 1);
      }
      // Natural subtitle changes can queue a new sentence while the current audio finishes.
      if (this.speaking || this.currentAudio || this.currentUtterance || this.inFlight.has(previousBlock.key)) {
        if (cueText) this.queuedCueIdx ??= startIdx;
        if(this.video.currentTime>=this.blockHoldTime(previousBlock))this.engageHoldPause(this.gen);
        return;
      }
    }

    if (this.translationHold) {
      if(this.pendingCueIdx===this.activeIdx && cueText){
        this.clearTranslationWait(true);
        if(!this.video.paused)this.startBlockAt(this.activeIdx, {allowPartial:true});
      }
      return;
    }
    if (this.video?.paused || this.buffering) return;
    if(this.expiredTranslation!==this.activeIdx)this.expiredTranslation=null;
    if(!cueText && cue.wlTranslationSource==="ai" && this.ttsConfig.syncMode==="hold" &&
       this.expiredTranslation!==this.activeIdx && this.pendingCueIdx===null &&
       (this.ttsConfig.waitMs??1300)>0 && this.awaitingAI?.(cue.id)) {
      this.waitForTranslation(this.activeIdx,true);
      return;
    }

    if (!opts.forceCut && this.pendingCueIdx !== null && this.pendingCueIdx <= this.activeIdx) {
      const pending = this.pendingCueIdx;
      this.startBlockAt(pending, opts);
      if (this.pendingCueIdx === null || pending === this.activeIdx) return;
      const previousText = wlCueZhText(this.cues[this.activeIdx - 1]);
      if (!cue.wlSoundBreakBefore && !wlEndsDubSentence(previousText)) return;
      this.clearTranslationWait();
      startIdx = this.activeIdx;
    }

    if (cueText && (cue.wlTranslationSource!=="native" || !(cue.nativeStart>now+0.08))) this.startBlockAt(startIdx, opts);
  }

  clearTranslationWait(resume=false) {
    clearTimeout(this.translationTimer);
    this.translationTimer=null;
    this.pendingCueIdx=null;
    const owned=this.translationHold;
    this.translationHold=false;
    if(owned && resume && this.video?.paused && !this.video.seeking && !this.getPauseLock?.()){
      this.resumingFromHoldUntil=Date.now()+160;
      try{ this.video.play()?.catch?.(()=>{}); }catch{}
    }
  }

  waitForTranslation(index,hold=false) {
    if(this.pendingCueIdx===index && this.translationTimer!==null)return;
    this.clearTranslationWait();
    this.pendingCueIdx=index;
    const gen=this.gen;
    if(hold){
      this.translationHold=true;
      this.video.pause();
    }
    this.translationTimer=setTimeout(()=>{
      if(!this.enabled||gen!==this.gen||this.video?.seeking)return;
      this.expiredTranslation=index;
      this.clearTranslationWait(true);
      if(this.video?.paused||this.buffering)return;
      if(wlCueZhText(this.cues[index]))this.startBlockAt(index,{allowPartial:true});
    },this.ttsConfig.waitMs??1300);
  }

  startBlockAt(cueIdx, opts = {}) {
    if (!this.enabled || cueIdx < 0 || cueIdx >= this.cues.length) return;

    // 1. ZERO-COST RAM CACHE CHECK: if `cueIdx` already lies inside a cached block in RAM, reuse it (¥0!)
    const hit = this.findCachedEntryForCue(cueIdx);
    if (hit && (opts.forceCut || hit.entry.block.startIdx === cueIdx ||
      Number.isFinite(hit.entry.items[0]?.cueTimings?.[cueIdx - hit.entry.block.startIdx]?.audioStart))) {
      const { entry } = hit;
      const block = entry.block;
      if (this.currentBlock?.key && this.currentBlock.key !== block.key) {
        this.prevBlockKey = this.currentBlock.key;
      }
      this.currentBlock = block;
      this.lastSpokenBlockKey = block.key;
      this.jitTriggeredForBlock = "";
      this.pruneCache();
      this.playBlockWithEntry(block, entry, cueIdx);
      return;
    }

    // 2. Build a clean natural paragraph block anchored at `cueIdx`
    const block = wlBuildDubBlock(this.cues, cueIdx, {
      ...this.getBlockBuildOpts(),
      coldStart: !this.currentBlock && !opts.catchingUp,
      allowPartial: opts.allowPartial || this.ttsConfig.waitMs===0,
    });
    if (!block) {
      if (wlCueZhText(this.cues[cueIdx])) this.waitForTranslation(cueIdx);
      else this.clearTranslationWait();
      return;
    }
    this.clearTranslationWait();
    if (!opts.forceCut && block.key === this.lastSpokenBlockKey) return;

    if (this.currentBlock?.key && this.currentBlock.key !== block.key) {
      this.prevBlockKey = this.currentBlock.key;
    }
    this.currentBlock = block;
    this.lastSpokenBlockKey = block.key;
    this.jitTriggeredForBlock = "";
    this.nextBlockKey = "";
    this.pruneCache();

    this.speakBlock(block);
  }

  handleVideoTimeUpdate() {
    if (!this.enabled || !this.video || this.video.paused || this.video.seeking || this.buffering) return;
    const cue=this.cues[this.activeIdx];
    if(cue?.wlTranslationSource==="native" && cue.nativeStart<=this.video.currentTime &&
       this.video.currentTime<cue.nativeEnd && (!this.currentBlock || this.currentBlock.endIdx<this.activeIdx) && !this.speaking){
      this.syncCue(this.cues,this.activeIdx);
    }
    if(!this.currentBlock)return;
    if (!this.jitPrefetchTimer) this.armJitNextBlockPrefetch(this.currentBlock, this.gen);
    if (!this.speaking) return;
    this.syncAlignedRate();
    if (!this.shouldAllowHoldPause() || this.dubHoldingVideo) return;
    if (this.video.currentTime >= this.blockHoldTime(this.currentBlock)) {
      this.engageHoldPause(this.gen);
    }
  }

  handleVideoPause() {
    if (!this.enabled || (!this.video?.paused && !this.buffering) || this.dubHoldingVideo) return;
    this.resumingFromHoldUntil = 0;
    if (
      !this.buffering && this.speaking &&
      this.currentBlock &&
      this.getPauseLock &&
      this.getPauseLock() &&
      this.video &&
      this.video.currentTime >= this.currentBlock.end - 0.25
    ) {
      this.clearCueEndTimer();
      return;
    }
    this.clearCueEndTimer();
    this.clearJitPrefetchTimer();
    this.clearTrimTimer();
    this.clearSeekDebounce();
    this.clearBarrierTimers();
    if (this.barrierWaiting) {
      // Voice is already waiting for the picture: keep that state and let the play handler re-arm it.
      this.pausedMidBlock = true;
      this.setSpeaking(false);
      return;
    }
    if (this.currentAudio && !this.currentAudio.paused) {
      try {
        this.currentAudio.pause();
        this.pausedMidBlock = true;
      } catch {}
      this.setSpeaking(false);
      return;
    }
    if (this.currentUtterance && typeof speechSynthesis !== "undefined") {
      try {
        speechSynthesis.pause();
        this.pausedMidBlock = true;
        this.setSpeaking(false);
      } catch {}
    }
  }

  handleVideoPlay() {
    if (!this.enabled || this.buffering || this.video?.paused || this.video?.seeking) return;
    if(this.translationHold){
      this.expiredTranslation=this.pendingCueIdx;
      this.clearTranslationWait(false);
    }
    this.wlSyncVideoVolume();
    if (Date.now() < this.resumingFromHoldUntil) {
      this.resumingFromHoldUntil = 0;
      return;
    }
    if (this.dubHoldingVideo) {
      this.releaseHoldAndResume(false);
      return;
    }
    if (this.deferredStart) {
      const start = this.deferredStart;
      this.deferredStart = null;
      start();
      return;
    }
    if (
      this.pausedMidBlock &&
      this.currentAudio &&
      this.currentBlock
    ) {
      this.pausedMidBlock = false;
      if (this.barrierWaiting && this.barrierState) {
        this.setSpeaking(true);
        this.armBlockEndHold(this.currentBlock, this.gen);
        this.armJitNextBlockPrefetch(this.currentBlock, this.gen);
        this.armBarrierRelease();
        return;
      }
      const audio = this.currentAudio;
      const gen = this.gen;
      const p = audio.play?.();
      this.setSpeaking(true);
      this.armTrimTimer(this.currentAudio, this.currentItem, this.gen);
      this.armBarrierTimer(this.currentAudio, this.currentItem, this.gen);
      this.armBlockEndHold(this.currentBlock, this.gen);
      this.armJitNextBlockPrefetch(this.currentBlock, this.gen);
      if (p && typeof p.catch === "function") {
        p.catch(() => this.handleResumeFailure(audio, gen));
      }
      return;
    }
    if (this.pausedMidBlock && this.currentUtterance && typeof speechSynthesis !== "undefined") {
      this.pausedMidBlock = false;
      speechSynthesis.resume();
      this.setSpeaking(true);
      this.armBlockEndHold(this.currentBlock, this.gen);
      return;
    }
    this.pausedMidBlock = false;
    if (this.activeIdx >= 0) {
      this.syncCue(this.cues, this.activeIdx);
    }
  }

  handleVideoSeeking() {
    if (!this.enabled) return;
    this.buffering = false;
    this.stopPlayback(false, false);
  }

  currentSeekCueIndex() {
    const cue = this.cues[this.activeIdx];
    const now = this.video.currentTime;
    return cue && now >= cue.start && now < cue.end ? this.activeIdx : -1;
  }

  handleVideoSeeked() {
    if (!this.enabled || !this.video) return;
    this.wlSyncVideoVolume();
    if (this.video.paused || this.video.seeking) return;
    this.clearSeekDebounce();
    const idx = this.currentSeekCueIndex();
    if (idx >= 0 && (this.SEEK_DEBOUNCE_MS <= 0 || this.findCachedEntryForCue(idx))) {
      this.startBlockAt(idx, { forceCut: true });
      return;
    }

    // Wait for scrubbing to settle and for the caption clock to publish the new cue.
    const myGen = this.gen;
    this.seekDebounceTimer = setTimeout(() => {
      this.seekDebounceTimer = null;
      if (myGen !== this.gen || !this.enabled || this.video.paused || this.video.seeking) return;
      const active = this.currentSeekCueIndex();
      if (active >= 0) this.startBlockAt(active, { forceCut: true });
    }, this.SEEK_DEBOUNCE_MS);
  }

  computeRateForBlock(item, block, totalSpokenSec, startRatio = 0) {
    const curTime = this.video ? this.video.currentTime : block.start;
    // Planned waits inside long on-screen gaps are idle time for the voice, so the speech must fit in what remains.
    let heldSec = 0;
    for (const p of this.currentPlan || []) {
      if (p.resumeAt > curTime) heldSec += Math.min(p.gapSec, p.resumeAt - Math.max(p.from, curTime));
    }
    const rawRem = Math.max(0.45, block.end - Math.max(block.start, curTime));
    const rem = Math.max(0.45, rawRem - Math.min(heldSec, rawRem * 0.5));
    let fullSpoken = totalSpokenSec > 0.15 ? totalSpokenSec : item?.spokenDuration || 0;
    if (fullSpoken <= 0.15 && item?.audio && Number.isFinite(item.audio.duration) && item.audio.duration > 0.15) {
      fullSpoken = item.audio.duration;
    }
    const remAudioSec =
      fullSpoken > 0.15
        ? Math.max(0.25, fullSpoken * Math.max(0.05, 1 - Math.max(0, Math.min(0.95, startRatio))))
        : 0;

    const rateOpts = {
      text: startRatio > 0 ? block.text.slice(Math.floor(block.text.length * startRatio)) : block.text,
      cueRemainingSec: rem,
      videoRate: this.video?.playbackRate || 1,
      gapSec: block.gapAfterSec || 0,
      exactSpokenSec: remAudioSec,
      baseSpeed: this.ttsConfig?.speed ?? 1.15,
      syncMode: this.ttsConfig?.syncMode || "smart",
      serverAppliedSpeed: item?.provider === "volcengine",
    };
    const baseRate = wlComputeDubRate(rateOpts);
    if (rateOpts.syncMode === "hold" || !item?.cueTimings || !this.currentAudio) return baseRate;

    const audioPos = this.currentAudio.currentTime || 0;
    const next = item.cueTimings.find((mark) => Number.isFinite(mark.previousAudioEnd) &&
      mark.videoStart - curTime > 0.14 && mark.audioStart - audioPos > 0.08);
    if (!next) return baseRate;

    // Before a planned wait, target the end of the spoken sentence and let the wait handle the gap.
    const wait = this.currentPlan.find((point) => point.resumeAt === next.videoStart);
    const videoLeft = ((wait?.from ?? next.videoStart) - curTime) / rateOpts.videoRate;
    const audioLeft = (wait ? next.previousAudioEnd : next.audioStart) - audioPos;
    if (videoLeft <= 0.14 || audioLeft <= 0.08) return baseRate;
    if (Math.abs(audioLeft / baseRate - videoLeft) < 0.09) return baseRate;
    const naturalRate = wlComputeDubRate({ ...rateOpts, syncMode: "hold" });
    const minRate = rateOpts.syncMode === "fit" || baseRate > naturalRate + 0.05
      ? baseRate : Math.min(baseRate, Math.max(0.75, naturalRate * 0.85));
    const maxRate = Math.max(baseRate, Math.min(1.9, naturalRate * 1.22));
    return Math.round(Math.max(minRate, Math.min(maxRate, audioLeft / videoLeft)) * 100) / 100;
  }

  syncAlignedRate() {
    const audio = this.currentAudio;
    const item = this.currentItem;
    if (!item?.cueTimings || !audio || audio.paused || this.dubHoldingVideo) return;
    const speechEnd = item.trimEnd || audio.duration;
    const remainingAudio = speechEnd - audio.currentTime;
    if (!(remainingAudio > 0.35)) return;
    let rate = this.computeRateForBlock(item, this.currentBlock, remainingAudio);
    if (Math.abs(audio.playbackRate - rate) < 0.025) return;
    // Ease continuous alignment corrections. Explicit speed changes still apply immediately.
    const step = Math.min(0.12, Math.max(0.025, (audio.currentTime - (this.lastRatePos ?? 0)) * 0.35));
    rate = Math.max(audio.playbackRate - step, Math.min(audio.playbackRate + step, rate));
    this.lastRatePos = audio.currentTime;
    try {
      audio.playbackRate = rate;
    } catch {}
    this.armTrimTimer(audio, item, this.gen);
    this.armBarrierTimer(audio, item, this.gen);
  }

  handleVideoRateChange() {
    if (!this.enabled || !this.currentBlock) return;
    if (this.currentAudio && !this.currentAudio.paused) {
      const endPos =
        this.currentItem?.trimEnd > 0
          ? this.currentItem.trimEnd
          : Number.isFinite(this.currentAudio.duration)
            ? this.currentAudio.duration
            : 0;
      const curPos = this.currentAudio.currentTime || 0;
      const remAudio = endPos > curPos ? Math.max(0.2, endPos - curPos) : 0;
      const nextRate = this.computeRateForBlock(this.currentItem, this.currentBlock, remAudio, 0);
      try {
        this.currentAudio.playbackRate = nextRate;
      } catch {}
      this.armTrimTimer(this.currentAudio, this.currentItem, this.gen);
      this.armBarrierTimer(this.currentAudio, this.currentItem, this.gen);
    }
    if (this.barrierWaiting && !this.video?.paused) this.armBarrierRelease();
    if (!this.dubHoldingVideo && !this.video?.paused) {
      this.armBlockEndHold(this.currentBlock, this.gen);
      this.armJitNextBlockPrefetch(this.currentBlock, this.gen);
    }
  }

  createPrewarmedItem(src, bounds, provider = "google") {
    const item = {
      src,
      provider,
      audio: null,
      duration: bounds?.duration || 0,
      trimStart: bounds?.trimStart || 0,
      trimEnd: bounds?.trimEnd || 0,
      spokenDuration: bounds?.spokenDuration || 0,
      silences: Array.isArray(bounds?.silences) ? bounds.silences : null,
    };
    if (typeof Audio !== "undefined") {
      const audio = new Audio();
      audio.preload = "auto";
      try {
        audio.preservesPitch = true;
      } catch {}
      audio.addEventListener(
        "loadedmetadata",
        () => {
          if (!item.duration && Number.isFinite(audio.duration) && audio.duration > 0.15) {
            item.duration = audio.duration;
            // An undecoded clip has no verified silence to remove from either end.
            if (!item.spokenDuration) item.spokenDuration = audio.duration;
          }
          if (item.trimStart > 0 && audio.paused) {
            try {
              audio.currentTime = item.trimStart;
            } catch {}
          }
        },
        { once: true },
      );
      audio.src = src;
      try {
        audio.load();
      } catch {}
      item.audio = audio;
    }
    return item;
  }

  prepareBlockEntry(block, onAudio) {
    const existing = this.cache.get(block.key);
    if (existing?.items?.length) {
      return Promise.resolve(existing);
    }
    const pending = this.inFlight.get(block.key);
    if (pending) return pending;

    const maxChunk = this.useVolcengine() ? 550 : 165;
    const chunks = wlSplitZhChunks(block.text, maxChunk);
    const withAlignment = this.useVolcengine() && chunks.length === 1 && block.cueOffsets.length > 1;
    const wlSession = this.sessionId;
    const wlSessionIsActive = () => this.enabled && this.sessionId === wlSession;
    const startedAt = Date.now();
    const task = (async () => {
      const items = [];
      let wlCached = false;
      let fallbackError = "";
      try {
        for (const chunk of chunks) {
          if (!wlSessionIsActive()) return null;
          let wlSources;
          let wordTimes;
          let provider = "google";
          if (this.isExtension && typeof this.sendMessage === "function") {
            const progressive = onAudio && chunks.length===1 && this.useVolcengine() &&
              typeof wlPlayerRequest==="function" && typeof MediaSource!=="undefined" &&
              MediaSource.isTypeSupported?.("audio/mpeg");
            const request = {
              type: "audio:fetch",
              text: chunk,
              accent: "zh",
              sessionId: wlSession || undefined,
              withAlignment,
              streamAudio:!!progressive,
            };
            const res=progressive ? await wlPlayerRequest(request,this.sendMessage,part=>{
              if(part.audio && wlSessionIsActive())onAudio(part.audio);
            }) : await this.sendMessage(request);
            if (!wlSessionIsActive()) return null;
            wlSources = res?.dataUrls || [res?.dataUrl];
            provider = res?.provider || (this.useVolcengine() ? "volcengine" : "google");
            if (res?.fallbackError) fallbackError = res.fallbackError;
            if (withAlignment && provider === "volcengine" && wlSources.length === 1) wordTimes = res?.wordTimes;
          } else {
            wlSources = [`https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=zh-CN&q=${encodeURIComponent(chunk)}`];
          }
          if (!wlSources.length || wlSources.some((wlSrc) => !wlSrc)) throw new Error("EMPTY_ZH_AUDIO");
          for (const wlSrc of wlSources) {
            if (!wlSessionIsActive()) return null;
            const bounds = await wlAnalyzeAudioBounds(wlSrc);
            if (!wlSessionIsActive()) return null;
            const item = this.createPrewarmedItem(wlSrc, bounds, provider);
            if (Array.isArray(wordTimes)) item.cueTimings = wlBuildDubCueTimings(block, wordTimes, item.duration);
            items.push(item);
          }
        }
        const isRelevant =
          block.key === this.currentBlock?.key ||
          block.key === this.nextBlockKey ||
          block.key === this.prevBlockKey;
        if (!items.length || !isRelevant || !wlDubBlockMatches(block, this.cues)) return null;
        const elapsed = Math.max(0, Date.now() - startedAt) / 1000;
        this.prepareLatencySec = this.prepareLatencySec === null ? elapsed : this.prepareLatencySec * 0.7 + elapsed * 0.3;
        const entry = { block, items, fallbackError };
        this.cache.set(block.key, entry);
        wlCached = true;
        this.pruneCache();
        this.emitState();
        return entry;
      } finally {
        if (!wlCached) this.releaseCacheEntry({ items });
      }
    })();

    this.inFlight.set(block.key, task);
    const wlClearPending = () => {
      if (this.inFlight.get(block.key) === task) this.inFlight.delete(block.key);
    };
    task.then(wlClearPending, wlClearPending);
    return task;
  }

  speakBlock(block) {
    this.stopPlayback(true, false);
    const myGen = this.gen;

    if (!this.useVolcengine()) {
      const edgeVoice = wlPickEdgeNeuralZhVoice(this.getVoicesSafe());
      if (edgeVoice) {
        this.speakWithSpeechSynthesis(edgeVoice, block, myGen, () => {
          if (myGen === this.gen && this.enabled) {
            this.fetchAndPlayBlock(block, myGen);
          }
        });
        return;
      }
    }

    if (Date.now() < this.onlineBlockedUntil) {
      const fallbackVoice = wlPickFallbackZhVoice(this.getVoicesSafe());
      this.speakWithSpeechSynthesis(fallbackVoice, block, myGen);
      return;
    }

    const cached = this.cache.get(block.key);
    if (cached?.items?.length) {
      this.playPreparedEntry(cached, block, myGen);
      return;
    }

    this.fetchAndPlayBlock(block, myGen);
  }

  playBlockWithEntry(block, entry, cueIdx) {
    this.stopPlayback(true, false);
    const myGen = this.gen;
    this.playPreparedEntry(entry, block, myGen, cueIdx);
  }

  async fetchAndPlayBlock(block, myGen) {
    let stream,playing,started=false,streamFailed=false;
    const onAudio=chunk=>{
      if(myGen!==this.gen || !this.enabled || streamFailed)return;
      if(!stream){
        // A seek, long silence or paused player requires the complete alignment and duration.
        if(this.video?.paused || this.video?.seeking || this.buffering || block.pauseGaps.length ||
          (this.video?.currentTime>block.end && this.ttsConfig.syncMode!=="hold")){
          streamFailed=true;
          return;
        }
        try{
          stream=wlStreamingMp3();
          stream.item.audio.addEventListener("playing",()=>{started=true},{once:true});
          playing=this.playPreparedItem(stream.item,block,myGen,0).catch(()=>false).finally(()=>stream.close());
        }catch{streamFailed=true;stream?.close();return}
      }
      stream.push(chunk);
    };
    try {
      const entry = await this.prepareBlockEntry(block,onAudio);
      if(stream){
        stream.finish();
        if(entry?.fallbackError && !started)this.currentStopResolve?.(false);
        const played=await playing;
        if(myGen!==this.gen||!this.enabled)return;
        // Do not replay a partially heard sentence from the beginning.
        if(played||started){
          if(!played||entry?.fallbackError)this.onNotice?.("配音流中断，将从下一句继续");
          this.finishCurrentBlock(myGen);
          return;
        }
      }
      if (myGen !== this.gen || !this.enabled || !entry?.items?.length) return;
      await this.playPreparedEntry(entry, block, myGen);
    } catch {
      if (myGen !== this.gen || !this.enabled) return;
      if(stream){
        this.currentStopResolve?.(false);
        if(started){this.finishCurrentBlock(myGen);return}
      }
      this.onlineFailStreak++;
      if (this.onlineFailStreak >= 2) {
        this.onlineBlockedUntil = Date.now() + this.ONLINE_COOLDOWN_MS;
      }
      const fallbackVoice = wlPickFallbackZhVoice(this.getVoicesSafe());
      this.speakWithSpeechSynthesis(fallbackVoice, block, myGen);
    }
  }

  // Audio may arrive after a pause, after buffering starts, or several captions too late.
  // Recheck the media clock for both the primary voice and fallback voice before starting.
  canStartBlock(block, myGen, retry) {
    if (!this.enabled || myGen !== this.gen || this.video?.seeking) return false;
    if (this.buffering || (this.video?.paused && !this.dubHoldingVideo)) {
      this.deferredStart = retry;
      return false;
    }
    if (this.ttsConfig.syncMode === "hold" || block.singleCue || !this.video) return true;
    const now = this.video.currentTime;
    if (now < block.end || now - block.start < 2) return true;
    // The caption callback may lag a media event. Find the real current cue, including gaps.
    let low = block.endIdx + 1, high = this.cues.length;
    while (low < high) {
      const mid = (low + high) >>> 1;
      if (this.cues[mid].start <= now) low = mid + 1;
      else high = mid;
    }
    const index = low - 1;
    this.stopPlayback(false, false);
    this.activeIdx = index > block.endIdx && now < this.cues[index].end ? index : -1;
    if (this.activeIdx >= 0 && wlCueZhText(this.cues[index])) {
      this.startBlockAt(index, { forceCut: true, catchingUp: true });
    }
    return false;
  }

  async playPreparedEntry(entry, block, myGen, cueIdx = block.startIdx) {
    if (!this.canStartBlock(block, myGen, () => this.playPreparedEntry(entry, block, myGen, cueIdx))) return;
    try {
      if (entry.fallbackError && this.useVolcengine() && !this.doubaoFallbackNotified) {
        this.doubaoFallbackNotified = true;
        this.onNotice?.(`豆包 3.0 暂不可用，已切至免费语音（${entry.fallbackError}）`);
      }
      if (!entry.plan) entry.plan = wlBuildDubPausePlan(block, entry.items);
      this.currentPlan = entry.plan.map((wlStep) => ({ ...wlStep, item: entry.items[wlStep.itemIdx] }));
      if (this.ttsConfig.syncMode !== "hold" && entry.items[0].cueTimings &&
        this.activeIdx > cueIdx && this.activeIdx <= block.endIdx &&
        this.video?.currentTime - this.cues[cueIdx].start > 2 && this.currentSeekCueIndex() >= 0) {
        cueIdx = this.activeIdx;
      }
      const cueOffsetIdx = cueIdx - block.startIdx;
      const alignedStart = cueOffsetIdx > 0 ? entry.items[0].cueTimings?.[cueOffsetIdx]?.audioStart : undefined;
      const startRatio = cueOffsetIdx > 0 && !Number.isFinite(alignedStart)
        ? (block.cueOffsets[cueOffsetIdx]?.charStart || 0) / block.totalChars : 0;
      const wlDurations = entry.items.map((wlItem) => wlItem.spokenDuration || 0);
      const wlWeights = wlDurations.every(Boolean) ? wlDurations : wlDurations.map(() => 1);
      let wlOffset = startRatio * wlWeights.reduce((wlSum, wlDuration) => wlSum + wlDuration, 0);
      let wlRemaining = wlDurations.reduce((wlSum, wlDuration) => wlSum + wlDuration, 0);
      for (let i = 0; i < entry.items.length; i++) {
        if (myGen !== this.gen || !this.enabled) return;
        if (i + 1 < entry.items.length && wlOffset >= wlWeights[i]) {
          wlOffset -= wlWeights[i];
          wlRemaining -= wlDurations[i];
          continue;
        }
        const ok = await this.playPreparedItem(
          entry.items[i],
          block,
          myGen,
          wlRemaining,
          wlOffset / wlWeights[i],
          alignedStart,
        );
        if (!ok) throw new Error("PLAYBACK_FAILED");
        wlOffset = 0;
        wlRemaining -= wlDurations[i];
      }
      this.finishCurrentBlock(myGen);
    } catch {
      if (myGen !== this.gen || !this.enabled) return;
      this.onlineFailStreak++;
      if (this.onlineFailStreak >= 2) {
        this.onlineBlockedUntil = Date.now() + this.ONLINE_COOLDOWN_MS;
      }
      const fallbackVoice = wlPickFallbackZhVoice(this.getVoicesSafe());
      this.speakWithSpeechSynthesis(fallbackVoice, block, myGen);
    }
  }

  armTrimTimer(audio, item, myGen) {
    this.clearTrimTimer();
    if (!audio || !item || !(item.trimEnd > 0)) return;
    const rate = audio.playbackRate || 1;
    const cur = audio.currentTime || item.trimStart || 0;
    const leftMs = Math.max(40, ((item.trimEnd - cur) / rate) * 1000 + 25);
    this.currentTrimTimer = setTimeout(() => {
      this.currentTrimTimer = null;
      if (myGen !== this.gen || this.currentAudio !== audio || audio.paused) return;
      if (audio.currentTime < item.trimEnd - 0.015) {
        this.armTrimTimer(audio, item, myGen);
        return;
      }
      if (typeof this.currentStopResolve === "function") {
        const finish = this.currentStopResolve;
        this.currentStopResolve = null;
        finish();
      }
    }, leftMs);
  }

  playPreparedItem(item, block, myGen, totalSpokenSec, startRatio = 0, alignedStart) {
    return new Promise((resolve) => {
      if (myGen !== this.gen || !this.enabled || typeof Audio === "undefined") {
        resolve(false);
        return;
      }
      if (this.buffering || (this.video?.paused && !this.dubHoldingVideo)) {
        this.currentStopResolve = () => resolve(false);
        this.deferredStart = () => resolve(this.playPreparedItem(item, block, myGen, totalSpokenSec, startRatio, alignedStart));
        return;
      }
      let audio = item.audio;
      const reusingPrewarmed = !!audio;
      if (!audio) {
        audio = new Audio();
        audio.preload = "auto";
        try {
          audio.preservesPitch = true;
        } catch {}
        audio.src = item.src;
      }
      try {
        audio.preservesPitch = true;
      } catch {}

      this.currentAudio = audio;
      this.currentItem = item;
      this.lastRatePos = 0;
      this.playingEngine = item.provider === "google" ? { engine: "online", voiceName: "Google 在线中文语音" } : null;
      this.clearBarrierTimers();
      this.barrierWaiting = false;
      this.barrierState = null;
      this.activeBarriers = (this.currentPlan || [])
        .filter((wlStep) => wlStep.item === item)
        .map((wlStep) => ({ ...wlStep, done: false }));
      let settled = false;

      const onEnded = () => done(true);
      const onError = () => done(false);
      const onMeta = () => {
        applyStartPos();
        applyRate();
        this.armBarrierTimer(audio, item, myGen);
      };
      const onTimeUpdate = () => {
        if (item.trimEnd > 0 && audio.currentTime >= item.trimEnd) {
          done(true);
        }
      };

      const done = (ok) => {
        if (settled) return;
        settled = true;
        this.clearTrimTimer();
        this.resetBarriers();
        audio.removeEventListener("loadedmetadata", onMeta);
        audio.removeEventListener("ended", onEnded);
        audio.removeEventListener("error", onError);
        audio.removeEventListener("timeupdate", onTimeUpdate);
        if (this.currentStopResolve === onAbort) this.currentStopResolve = null;
        if (this.currentAudio === audio) {
          this.currentAudio = null;
          this.currentItem = null;
        }
        if (ok && reusingPrewarmed && this.isItemInCache(item)) {
          try {
            audio.pause();
            audio.currentTime = item.trimStart || 0;
          } catch {}
        } else {
          if (item.audio === audio) item.audio = null;
          this.releaseAudioEl(audio);
        }
        resolve(ok);
      };

      const onAbort = (ok = true) => done(ok);
      this.currentStopResolve = onAbort;

      const applyStartPos = () => {
        const baseStart = item.trimStart || 0;
        const span =
          item.spokenDuration > 0.15
            ? item.spokenDuration
            : Number.isFinite(audio.duration) && audio.duration > baseStart
              ? audio.duration - baseStart
              : 0;
        const targetPos = Number.isFinite(alignedStart)
          ? Math.max(baseStart, alignedStart - 0.02)
          : baseStart + (span > 0.2 ? span * Math.min(0.92, startRatio) : 0);
        if (Math.abs((audio.currentTime || 0) - targetPos) > 0.04) {
          try {
            audio.currentTime = targetPos;
          } catch {}
        }
      };

      const applyRate = () => {
        if (myGen !== this.gen) return;
        const rateRatio = Number.isFinite(alignedStart) && item.spokenDuration > 0
          ? Math.max(0, (alignedStart - item.trimStart) / item.spokenDuration) : startRatio;
        const rate = this.computeRateForBlock(item, block, totalSpokenSec, rateRatio);
        try {
          audio.playbackRate = rate;
        } catch {}
        this.armTrimTimer(audio, item, myGen);
      };

      audio.addEventListener("loadedmetadata", onMeta, { once: true });
      audio.addEventListener("ended", onEnded, { once: true });
      audio.addEventListener("error", onError, { once: true });
      if (item.trimEnd > 0) {
        audio.addEventListener("timeupdate", onTimeUpdate);
      }

      applyStartPos();
      applyRate();
      this.setSpeaking(true);
      this.armBlockEndHold(block, myGen);
      this.armJitNextBlockPrefetch(block, myGen);

      const p = audio.play();
      this.armBarrierTimer(audio, item, myGen);
      Promise.resolve(p).then(() => {
        if (myGen === this.gen) this.onlineFailStreak = 0;
      }, () => {
        if (!this.pausedMidBlock) done(false);
      });
    });
  }

  speakWithSpeechSynthesis(voice, block, myGen, onFail) {
    if (!this.canStartBlock(block, myGen, () => this.speakWithSpeechSynthesis(voice, block, myGen, onFail))) return;
    this.playingEngine = {
      engine: onFail ? "edge-neural" : "browser",
      voiceName: voice?.name || "系统中文语音",
    };
    const fail = () => {
      if (myGen !== this.gen || !this.enabled) return;
      this.currentUtterance = null;
      if (typeof onFail !== "function") {
        this.finishCurrentBlock(myGen);
        return;
      }
      this.clearCueEndTimer();
      this.setSpeaking(false);
      onFail();
    };
    if (typeof speechSynthesis === "undefined" || typeof SpeechSynthesisUtterance === "undefined") {
      fail();
      return;
    }
    try {
      speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(block.text);
      utter.lang = voice?.lang || "zh-CN";
      if (voice) utter.voice = voice;
      const curTime = this.video ? this.video.currentTime : block.start;
      const rem = Math.max(0.45, block.end - Math.max(block.start, curTime));
      utter.rate = wlComputeDubRate({
        text: block.text,
        cueRemainingSec: rem,
        videoRate: this.video?.playbackRate || 1,
        gapSec: block.gapAfterSec || 0,
        exactSpokenSec: 0,
        baseSpeed: this.ttsConfig?.speed ?? 1.15,
        syncMode: this.ttsConfig?.syncMode || "smart",
        serverAppliedSpeed: false,
      });
      utter.onstart = () => {
        if (myGen === this.gen && this.currentUtterance === utter && !this.pausedMidBlock) {
          this.setSpeaking(true);
          this.armBlockEndHold(block, myGen);
        }
      };
      utter.onend = () => {
        if (this.currentUtterance === utter) this.finishCurrentBlock(myGen);
      };
      utter.onerror = () => {
        if (this.currentUtterance === utter) fail();
      };
      this.currentUtterance = utter;
      speechSynthesis.speak(utter);
    } catch {
      fail();
    }
  }

  dispose() {
    this.setEnabled(false);
    if (this.video) {
      this.video.removeEventListener("pause", this._onPause);
      this.video.removeEventListener("play", this._onPlay);
      this.video.removeEventListener("waiting", this._onWaiting);
      this.video.removeEventListener("stalled", this._onStalled);
      this.video.removeEventListener("playing", this._onPlaying);
      this.video.removeEventListener("seeking", this._onSeeking);
      this.video.removeEventListener("seeked", this._onSeeked);
      this.video.removeEventListener("ratechange", this._onRateChange);
      this.video.removeEventListener("volumechange", this._onVolumeChange);
      this.video.removeEventListener("loadedmetadata", this._onVolumeChange);
      this.video.removeEventListener("timeupdate", this._onTimeUpdate);
    }
    if (typeof speechSynthesis !== "undefined" && typeof speechSynthesis.removeEventListener === "function") {
      try {
        speechSynthesis.removeEventListener("voiceschanged", this._onVoicesChanged);
      } catch {}
    }
    if (typeof window !== "undefined" && window.__wlInterruptDub === this._interrupt) {
      delete window.__wlInterruptDub;
    }
  }
}

function wlCreateChineseDubber(video, opts) {
  return new WlChineseDubber(video, { sendMessage: {{SEND_FN}}, ...opts });
}
/* Wordlight chinese dubbing v1 end */
