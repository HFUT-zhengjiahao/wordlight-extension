/* Wordlight native translation alignment */
function Fi(e, a) {
  if (!Array.isArray(e) || !e.length) return e || [];
  if (!Array.isArray(a) || !a.length) {
    return e.map((l) => ({ ...l, nativeTranslation: void 0, nativeStart: void 0, nativeEnd: void 0 }));
  }

  const CJK = /[\u3400-\u9fff]/;
  const SENTENCE_SPLIT =
    /(?<=[。！？]["'”’）」】]*)|(?<=[.!?]["'”’)\]]*)\s+(?=\S)/u;
  const CLAUSE_SPLIT = /(?<=[，、；：,;:]["'”’）」】]*)/u;
  const ABBREV =
    /(?:\b(?:Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|vs|etc|e\.g|i\.e)|\b[A-Z])\.$/i;
  const PURE_PUNCT = /^[。！？，、；：,.!?;:]+$/;

  const weight = (s) => Math.max(1, s.replace(/\s+/g, "").length);

  const splitByBoundary = (cue, splitter, mergeAbbrev = false) => {
    const raw = (cue.text || "")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/^(?!\.{2,})[。！？；，、]+(?=\S)/, "")
      .trim();
    if (!raw) return [];
    const chunks = raw
      .split(splitter)
      .map((s) => s.trim())
      .filter(Boolean);
    const merged = [];
    for (const part of chunks) {
      const prev = merged[merged.length - 1];
      if (prev && PURE_PUNCT.test(part)) {
        merged[merged.length - 1] = prev + part;
      } else if (
        prev &&
        mergeAbbrev &&
        ABBREV.test(prev.replace(/["'”’)\]]+$/, ""))
      ) {
        merged[merged.length - 1] = prev + " " + part;
      } else if (!PURE_PUNCT.test(part)) {
        merged.push(part);
      }
    }
    if (merged.length <= 1) {
      return [{ start: cue.start, end: cue.end, text: merged[0] || raw }];
    }
    const weights = merged.map(weight);
    const total = weights.reduce((sum, w) => sum + w, 0);
    const span = Math.max(0.001, cue.end - cue.start);
    let cursor = cue.start;
    return merged.map((text, idx) => {
      const start = cursor;
      const end =
        idx === merged.length - 1
          ? cue.end
          : start + (span * weights[idx]) / total;
      cursor = end;
      return { start, end: Math.max(start + 0.001, end), text };
    });
  };

  // Step 1: Split multi-sentence native cues proportionally by character weight.
  const sentencePieces = [];
  for (const cue of a) {
    if (!cue || !Number.isFinite(cue.start) || !Number.isFinite(cue.end)) continue;
    if (cue.end <= cue.start || !cue.text?.trim()) continue;
    sentencePieces.push(...splitByBoundary(cue, SENTENCE_SPLIT, true));
  }

  // Step 2: Refine any piece that significantly straddles 2+ English cues at clause punctuation.
  const pieces = [];
  let scanIdx = 0;
  for (const piece of sentencePieces) {
    while (scanIdx < e.length && e[scanIdx].end <= piece.start) scanIdx++;
    const dur = Math.max(0.001, piece.end - piece.start);
    let significantHits = 0;
    for (let i = scanIdx; i < e.length && e[i].start < piece.end; i++) {
      const ov =
        Math.min(e[i].end, piece.end) - Math.max(e[i].start, piece.start);
      if (ov >= Math.min(0.4, dur * 0.25)) significantHits++;
    }
    if (significantHits >= 2 && /[，、；：,;]/.test(piece.text)) {
      pieces.push(...splitByBoundary(piece, CLAUSE_SPLIT, false));
    } else {
      pieces.push(piece);
    }
  }

  // Step 3: Exclusive maximum-overlap ownership — each translation piece belongs
  // to at most ONE English cue, eliminating neighbor-subtitle bleed.
  const buckets = e.map(() => []);
  const spans = e.map(() => ({}));
  let enIdx = 0;
  for (const piece of pieces) {
    while (enIdx < e.length && e[enIdx].end <= piece.start) enIdx++;
    const pDur = Math.max(0.001, piece.end - piece.start);
    const pMid = (piece.start + piece.end) / 2;
    let bestIdx = -1;
    let bestOv = 0;
    let bestDist = Infinity;
    for (let i = enIdx; i < e.length && e[i].start < piece.end; i++) {
      const ov =
        Math.min(e[i].end, piece.end) - Math.max(e[i].start, piece.start);
      if (ov <= 0) continue;
      const dist = Math.abs((e[i].start + e[i].end) / 2 - pMid);
      if (
        ov > bestOv + 0.001 ||
        (Math.abs(ov - bestOv) <= 0.001 && dist < bestDist)
      ) {
        bestOv = ov;
        bestDist = dist;
        bestIdx = i;
      }
    }
    if (bestIdx >= 0 && (bestOv >= 0.08 || bestOv / pDur >= 0.4)) {
      const bucket = buckets[bestIdx];
      if (bucket[bucket.length - 1] !== piece.text) {
        bucket.push(piece.text);
        const span=spans[bestIdx];
        span.start=Math.min(span.start??Infinity,piece.start);
        span.end=Math.max(span.end??-Infinity,piece.end);
      }
    }
  }

  const joinTranslation = (parts) => {
    let out = "";
    for (const part of parts) {
      const s = part.trim();
      if (!s) continue;
      if (!out) {
        out = s;
        continue;
      }
      const prev = out.at(-1) ?? "";
      const next = s[0] ?? "";
      if (
        CJK.test(prev) ||
        CJK.test(next) ||
        /[，。；：！？、]/.test(prev) ||
        /[，。；：！？、,.!?;:]/.test(next)
      ) {
        out += s;
      } else {
        out += " " + s;
      }
    }
    return out.replace(/^(?!\.{2,})[。！？；，、]+(?=\S)/, "").trim();
  };

  return e.map((l, idx) => ({
    ...l,
    nativeTranslation: joinTranslation(buckets[idx]) || void 0,
    nativeStart: spans[idx].start,
    nativeEnd: spans[idx].end,
  }));
}
/* Wordlight native translation alignment end */
