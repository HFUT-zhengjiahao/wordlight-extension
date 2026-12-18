/* Wordlight vocabulary library helpers */
function wlCleanSentence(sentence) {
  if (typeof sentence !== "string") return "";
  return sentence
    .replace(/\r?\n+/g, " ")
    .replace(/^(?:\s*(?:>{1,3}|»+|›{2,}|—|–)\s*)+/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function wlNormalizePhonetic(phonetic) {
  if (typeof phonetic !== "string") return "";
  return phonetic.trim().replace(/^[/[\s]+|[/\]\s]+$/g, "").trim();
}

function wlParseDefinitionLine(rawLine) {
  const raw = String(rawLine || "").trim();
  if (!raw) return null;
  const domainMatch = raw.match(/^(\[[^\]]{1,14}\])\s*(.+)$/);
  if (domainMatch) {
    return { raw, pos: domainMatch[1], text: domainMatch[2].trim(), isDomain: true };
  }
  const posMatch = raw.match(/^((?:n|v|vt|vi|adj|adv|prep|conj|pron|num|art|int|interj|aux|abbr|pl|det|a|ad)\.)\s*(.+)$/i);
  if (posMatch) {
    return { raw, pos: posMatch[1].toLowerCase(), text: posMatch[2].trim(), isDomain: false };
  }
  return { raw, pos: "", text: raw, isDomain: false };
}

function wlFormatDefinition(definition) {
  const rawLines = String(definition || "")
    .split(/\r?\n/)
    .map((line) => wlParseDefinitionLine(line))
    .filter(Boolean);
  const everyday = rawLines.filter((item) => !item.isDomain);
  const domain = rawLines.filter((item) => item.isDomain);
  const lines = [...everyday, ...domain];
  return {
    lines,
    primary: lines[0] || null,
    secondary: lines[1] || null,
    hasMore: lines.length > 2,
  };
}

function wlEscapeRegex(str) {
  return String(str || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function wlWordVariantPattern(token) {
  const clean = String(token || "").trim().toLowerCase().replace(/’/g, "'");
  if (!clean) return "";
  const escaped = wlEscapeRegex(clean).replace(/'/g, "['’]");
  if (!/^[a-z]+$/.test(clean) || clean.length < 4) return escaped;
  const patterns = new Set([escaped]);
  if (clean.endsWith("ing") && clean.length >= 6) {
    const stem = clean.slice(0, -3);
    patterns.add(wlEscapeRegex(stem) + "(?:s|es|ed|ing|er|ers)?");
    patterns.add(wlEscapeRegex(stem + "e") + "(?:s|d|r|rs)?");
    if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2]) {
      patterns.add(wlEscapeRegex(stem.slice(0, -1)) + "(?:s|es|ed|ing)?");
    }
  } else if (clean.endsWith("ied") && clean.length >= 5) {
    const stem = clean.slice(0, -3);
    patterns.add(wlEscapeRegex(stem) + "(?:y|ies|ied|ying)");
  } else if (clean.endsWith("ies") && clean.length >= 5) {
    const stem = clean.slice(0, -3);
    patterns.add(wlEscapeRegex(stem) + "(?:y|ies|ied|ying)");
  } else if (clean.endsWith("ed") && clean.length >= 5) {
    const stem = clean.slice(0, -2);
    patterns.add(wlEscapeRegex(stem) + "(?:s|es|ed|d|ing|er|ers)?");
    patterns.add(wlEscapeRegex(stem + "e") + "(?:s|d)?");
  } else if (clean.endsWith("e")) {
    const stem = clean.slice(0, -1);
    patterns.add(wlEscapeRegex(stem) + "(?:e|es|ed|ing|er|ers)?");
  } else if (/[^aeiou]y$/.test(clean)) {
    const stem = clean.slice(0, -1);
    patterns.add(wlEscapeRegex(stem) + "(?:y|ies|ied|ying)");
  } else {
    patterns.add(escaped + "(?:s|es|ed|ing|er|ers)?");
    if (/[aeiou][bcdfghlmnprstz]$/.test(clean)) {
      patterns.add(escaped + wlEscapeRegex(clean[clean.length - 1]) + "(?:ed|ing|er|ers)");
    }
  }
  return "(?:" + [...patterns].join("|") + ")";
}

function wlSplitHighlightParts(sentence, lemma, rawWord) {
  const text = String(sentence || "");
  if (!text) return [];
  const candidates = [rawWord, lemma]
    .map((item) => String(item || "").trim().replace(/\s+/g, " "))
    .filter(Boolean);
  if (!candidates.length) return [{ text, hit: false }];

  const seen = new Set();
  const branches = [];
  for (const cand of candidates) {
    const key = cand.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    if (/\s/.test(cand)) {
      const tokens = cand.split(/\s+/).filter(Boolean);
      if (!tokens.length) continue;
      const phrasePattern = tokens
        .map((tok, idx) => (idx === 0 ? wlWordVariantPattern(tok) : wlEscapeRegex(tok).replace(/['’]/g, "['’]")))
        .join("\\s+");
      branches.push(phrasePattern);
    } else {
      branches.push(wlWordVariantPattern(cand));
    }
  }
  const combined = branches.filter(Boolean).join("|");
  if (!combined) return [{ text, hit: false }];

  let re;
  try {
    re = new RegExp(`(?<![A-Za-z0-9'’])(?:${combined})(?![A-Za-z0-9'’])`, "gi");
  } catch {
    return [{ text, hit: false }];
  }

  const parts = [];
  let cursor = 0;
  let match;
  while ((match = re.exec(text)) !== null) {
    if (!match[0]) {
      re.lastIndex += 1;
      continue;
    }
    if (match.index > cursor) {
      parts.push({ text: text.slice(cursor, match.index), hit: false });
    }
    parts.push({ text: match[0], hit: true });
    cursor = match.index + match[0].length;
  }
  if (cursor < text.length) {
    parts.push({ text: text.slice(cursor), hit: false });
  }
  return parts.length ? parts : [{ text, hit: false }];
}

function wlFormatReviewHint(word, now = Date.now()) {
  if (!word) return { state: "learning", label: "学习中", short: "学习中", due: false };
  if (word.status === "known") return { state: "known", label: "已掌握", short: "已掌握", due: false };
  if (word.status === "ignored") return { state: "ignored", label: "已忽略", short: "已忽略", due: false };
  const next = Number(word.nextReviewAt) || 0;
  if (next <= now) return { state: "due", label: "待复习", short: "待复习", due: true };
  const diffMs = next - now;
  const hours = Math.max(1, Math.ceil(diffMs / 36e5));
  if (hours < 24) {
    return { state: "scheduled", label: `${hours} 小时后复习`, short: `${hours}小时后`, due: false };
  }
  const days = Math.max(1, Math.ceil(diffMs / 864e5));
  return { state: "scheduled", label: `${days} 天后复习`, short: `${days}天后`, due: false };
}

function wlFormatShortDate(ts, now = Date.now()) {
  const d = new Date(Number(ts) || now);
  const cur = new Date(now);
  if (d.toDateString() === cur.toDateString()) return "今天";
  const yesterday = new Date(cur);
  yesterday.setDate(cur.getDate() - 1);
  if (d.toDateString() === yesterday.toDateString()) return "昨天";
  if (d.getFullYear() === cur.getFullYear()) {
    return `${d.getMonth() + 1}月${d.getDate()}日`;
  }
  return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;
}

function wlBuildManualWord(input, now = Date.now()) {
  const rawWord = String(input?.word || "").trim().replace(/\s+/g, " ");
  if (!rawWord) throw new Error("请输入单词或短语");
  const lemma = rawWord.toLowerCase().replace(/’/g, "'").slice(0, 96);
  if (!lemma) throw new Error("请输入有效的单词或短语");
  const phonetic = wlNormalizePhonetic(input?.phonetic || "");
  const definition = String(input?.definition || "").trim();
  const sentence = String(input?.sentence || "").trim();
  const translation = String(input?.translation || "").trim();
  const notes = String(input?.notes || "").trim();
  const rawTags = Array.isArray(input?.tags)
    ? input.tags
    : String(input?.tags || "").split(/[,，]/);
  const tags = [...new Set(rawTags.map((t) => String(t || "").trim()).filter(Boolean))].slice(0, 20);
  if (/\s/.test(rawWord) && !tags.includes("短语") && tags.length < 20) {
    tags.unshift("短语");
  }
  const contexts = sentence
    ? [{
        id: `manual:${now}:${Math.random().toString(36).slice(2, 7)}`,
        sentence,
        translation,
        start: 0,
        end: 0,
        addedAt: now,
        source: {
          id: "manual",
          title: "手动添加",
          url: "",
          platform: "demo",
        },
      }]
    : [];
  return {
    id: lemma,
    word: rawWord,
    lemma,
    phonetic,
    definition,
    status: "learning",
    contexts,
    notes,
    tags,
    createdAt: now,
    updatedAt: now,
    reviewCount: 0,
    nextReviewAt: now,
  };
}

function wlBuildCsv(words) {
  const esc = (v) => {
    const s = String(v ?? "").replace(/\r?\n/g, " / ");
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const header = ["Word", "Phonetic", "Status", "Definition", "Sentence", "Translation", "Source", "Tags", "Notes", "ReviewCount"];
  const rows = (Array.isArray(words) ? words : []).map((w) => {
    const ctx = w.contexts?.[0];
    return [
      w.lemma,
      wlNormalizePhonetic(w.phonetic),
      w.status,
      w.definition,
      ctx ? wlCleanSentence(ctx.sentence) : "",
      ctx?.translation || "",
      ctx?.source?.title || "",
      (w.tags || []).join(", "),
      w.notes || "",
      w.reviewCount || 0,
    ].map(esc).join(",");
  });
  return "\uFEFF" + [header.join(","), ...rows].join("\n");
}
/* Wordlight vocabulary library helpers end */
