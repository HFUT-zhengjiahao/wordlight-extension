/* Wordlight native json3 parser */
function {{FN}}(e) {
  const events = e?.events;
  if (!Array.isArray(events)) return [];
  const cues = [];
  for (const ev of events) {
    if (ev?.tStartMs == null || !Array.isArray(ev.segs)) continue;
    const baseStart = ev.tStartMs / 1000;
    const eventEnd = baseStart + (ev.dDurationMs || 2500) / 1000;
    const rawSegs = ev.segs
      .map((seg) => ({
        offset: Number.isFinite(seg?.tOffsetMs) ? seg.tOffsetMs / 1000 : 0,
        text: typeof seg?.utf8 === "string" ? seg.utf8 : "",
      }))
      .filter((seg) => seg.text.trim().length > 0);
    if (!rawSegs.length) continue;

    const joined = rawSegs.map((seg) => seg.text).join("");
    if (!wlStripCaptionSoundAnnotations(joined.trim())) {
      cues.push({ id: "", start: baseStart, end: eventEnd, text: joined });
      continue;
    }

    // Preserve finer segment offsets when present so Chinese auto-translations
    // do not smear across multiple English sentences.
    const hasOffsets = rawSegs.some((seg) => seg.offset > 0);
    if (hasOffsets) {
      const grouped = [];
      for (const seg of rawSegs) {
        const start = baseStart + seg.offset;
        const prev = grouped[grouped.length - 1];
        if (prev && Math.abs(start - prev.start) < 0.01) {
          prev.text += seg.text;
        } else {
          grouped.push({ start, text: seg.text });
        }
      }
      for (let i = 0; i < grouped.length; i++) {
        const start = grouped[i].start;
        const nextStart = grouped[i + 1]?.start;
        const end =
          nextStart != null && nextStart > start
            ? Math.min(eventEnd, nextStart)
            : Math.max(start + 0.05, eventEnd);
        cues.push({ id: "", start, end, text: grouped[i].text });
      }
      continue;
    }

    const prev = cues[cues.length - 1];
    // Never glue a rolling aAppend line from a later timestamp onto an earlier cue.
    if (ev.aAppend && prev && Math.abs(baseStart - prev.start) <= 0.15) {
      prev.text += " " + joined;
      prev.end = Math.max(prev.end, eventEnd);
    } else {
      cues.push({ id: "", start: baseStart, end: eventEnd, text: joined });
    }
  }
  return {{REFLOW_FN}}(cues);
}
/* Wordlight native json3 parser end */
