/* Wordlight expanded detail */
function wlResolveSentence(cues, cue, word = "") {
  if (!cue) {
    return {
      text: "",
      translation: "",
      startIndex: -1,
      endIndex: -1,
      cueIndex: -1,
      start: 0,
      end: 0,
      cueCount: 0,
      merged: false,
      previousText: "",
      nextText: "",
    };
  }
  const list = Array.isArray(cues) ? cues : [];
  const index = list.findIndex((item) => item && item.id === cue.id);
  const rawText = (cue.text || "").trim();
  const rawTranslation = (cue.translation || "").trim();
  if (index < 0) {
    return {
      text: rawText,
      translation: rawTranslation,
      startIndex: -1,
      endIndex: -1,
      cueIndex: -1,
      start: cue.start ?? 0,
      end: cue.end ?? 0,
      cueCount: 1,
      merged: false,
      previousText: "",
      nextText: "",
    };
  }

  const TERMINAL = /[.!?。！？]["'”’)\]]*\s*$/;
  const ABBREV =
    /(?:\b(?:Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|vs|etc|e\.g|i\.e)|\b[A-Z])\.$/i;
  const STAGE = /^(?:\[[^\]]+\]|\([^)]+\)|[♪♫\s]+)$/;
  const CJK = /[\u3400-\u9fff]/;

  const isStage = (text) => !text || STAGE.test(text.trim());
  const hasTerminal = (text) => {
    const trimmed = (text || "").trim();
    if (!TERMINAL.test(trimmed)) return false;
    return !ABBREV.test(trimmed.replace(/["'”’)\]]+\s*$/, ""));
  };
  const groupOf = (id) =>
    typeof id === "string"
      ? (id.match(/^(sentence-\d+)(?:-\d+)?$/)?.[1] ?? "")
      : "";

  const joinEn = (parts) => {
    let out = "";
    for (const part of parts) {
      const piece = (part || "").trim();
      if (!piece) continue;
      if (!out) {
        out = piece;
        continue;
      }
      const prevChar = out.at(-1) ?? "";
      const nextChar = piece[0] ?? "";
      if (
        /[,.;:!?\)\]”’]/.test(nextChar) ||
        /[\(\[“‘]/.test(prevChar) ||
        (CJK.test(prevChar) && CJK.test(nextChar))
      ) {
        out += piece;
      } else {
        out += " " + piece;
      }
    }
    return out;
  };

  const joinZh = (parts) => {
    let out = "";
    for (const part of parts) {
      const piece = (part || "").trim();
      if (!piece) continue;
      if (!out) {
        out = piece;
        continue;
      }
      const prevChar = out.at(-1) ?? "";
      const nextChar = piece[0] ?? "";
      if (
        CJK.test(prevChar) ||
        CJK.test(nextChar) ||
        /[，。；：！？、]/.test(prevChar) ||
        /[，。；：！？、,.!?;:]/.test(nextChar)
      ) {
        out += piece;
      } else {
        out += " " + piece;
      }
    }
    return out;
  };

  const splitEnSentences = (text) => {
    const trimmed = (text || "").trim();
    if (!trimmed) return [];
    const pieces = [];
    let start = 0;
    const boundary = /([.!?]["'”’)\]]*)\s+(?=[A-Za-z0-9“"'(])/g;
    let match;
    while ((match = boundary.exec(trimmed))) {
      const end = match.index + match[1].length;
      const chunk = trimmed.slice(start, end).trim();
      if (ABBREV.test(chunk.replace(/["'”’)\]]+$/, ""))) continue;
      pieces.push(chunk);
      start = match.index + match[0].length;
    }
    const tail = trimmed.slice(start).trim();
    if (tail) pieces.push(tail);
    return pieces.length ? pieces : [trimmed];
  };

  const splitZhSentences = (text) => {
    const trimmed = (text || "").trim();
    if (!trimmed) return [];
    const pieces = trimmed
      .split(/(?<=[。！？]["'”’）」】]*)\s*/u)
      .map((s) => s.trim())
      .filter(Boolean);
    return pieces.length ? pieces : [trimmed];
  };

  const hasWord = (text, target) => {
    if (!target) return false;
    const escaped = target.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(?<![A-Za-z'’-])${escaped}(?![A-Za-z'’-])`, "i").test(
      text,
    );
  };

  const anchor = list[index];
  const anchorSegs = splitEnSentences(anchor.text || "");
  let anchorSegIdx = -1;
  if (anchorSegs.length > 1) {
    if (word) {
      anchorSegIdx = anchorSegs.findIndex((seg) => hasWord(seg, word));
    }
    if (anchorSegIdx < 0) {
      anchorSegIdx = !hasTerminal(anchorSegs[anchorSegs.length - 1])
        ? anchorSegs.length - 1
        : 0;
    }
  }
  const anchorTextForMerge =
    anchorSegIdx >= 0 ? anchorSegs[anchorSegIdx] : (anchor.text || "").trim();
  const canWalkLeft = anchorSegIdx <= 0;
  const canWalkRight =
    anchorSegIdx < 0 || anchorSegIdx === anchorSegs.length - 1;

  const anchorGroup = groupOf(anchor.id);
  const windowStart = Math.max(0, index - 2);
  const windowEnd = Math.min(list.length - 1, index + 2);
  let hasPunctuationInWindow = false;
  for (let i = windowStart; i <= windowEnd; i++) {
    if (hasTerminal(list[i]?.text)) {
      hasPunctuationInWindow = true;
      break;
    }
  }

  let startIdx = index;
  let endIdx = index;
  let totalChars = anchorTextForMerge.length;
  const maxChars = hasPunctuationInWindow ? 420 : 240;
  const maxSpan = 28;
  const maxSteps = hasPunctuationInWindow ? 3 : 1;

  for (let steps = 0; canWalkLeft && startIdx > 0; steps++) {
    const prev = list[startIdx - 1];
    const curr = list[startIdx];
    if (!prev || isStage(prev.text) || hasTerminal(prev.text)) break;
    const sameGroup =
      !!anchorGroup && groupOf(prev.id) === anchorGroup;
    if (!sameGroup && steps >= maxSteps) break;
    if (sameGroup && steps >= 5) break;
    const gap = (curr.start ?? 0) - (prev.end ?? 0);
    const currLower = /^[a-z,;:]/.test((curr.text || "").trim());
    const maxGap = sameGroup
      ? 4.2
      : hasPunctuationInWindow
        ? currLower
          ? 4.2
          : 2.5
        : 1.6;
    if (gap > maxGap) break;
    const nextLen = totalChars + (prev.text || "").trim().length + 1;
    const nextSpan = (list[endIdx].end ?? 0) - (prev.start ?? 0);
    if (nextLen > maxChars || nextSpan > maxSpan) break;
    startIdx--;
    totalChars = nextLen;
  }

  for (let steps = 0; canWalkRight && endIdx + 1 < list.length; steps++) {
    const curr = list[endIdx];
    const currText = endIdx === index ? anchorTextForMerge : curr.text;
    const next = list[endIdx + 1];
    if (!next || isStage(next.text) || hasTerminal(currText)) break;
    const sameGroup =
      !!anchorGroup && groupOf(next.id) === anchorGroup;
    if (!sameGroup && steps >= maxSteps) break;
    if (sameGroup && steps >= 5) break;
    const gap = (next.start ?? 0) - (curr.end ?? 0);
    const nextLower = /^[a-z,;:]/.test((next.text || "").trim());
    const maxGap = sameGroup
      ? 4.2
      : hasPunctuationInWindow
        ? nextLower
          ? 4.2
          : 2.5
        : 1.6;
    if (gap > maxGap) break;
    const nextLen = totalChars + (next.text || "").trim().length + 1;
    const nextSpan = (next.end ?? 0) - (list[startIdx].start ?? 0);
    if (nextLen > maxChars || nextSpan > maxSpan) break;
    endIdx++;
    totalChars = nextLen;
  }

  const enParts = [];
  const zhParts = [];
  for (let i = startIdx; i <= endIdx; i++) {
    let en = (list[i].text || "").trim();
    let zh = (list[i].translation || "").trim();
    if (i === index && anchorSegIdx >= 0) {
      en = anchorSegs[anchorSegIdx];
      if (zh) {
        const zhSegs = splitZhSentences(zh);
        if (zhSegs.length === anchorSegs.length) {
          zh = zhSegs[anchorSegIdx];
        } else if (zhSegs.length > 1) {
          zh =
            anchorSegIdx === 0
              ? zhSegs[0]
              : anchorSegIdx === anchorSegs.length - 1
                ? zhSegs[zhSegs.length - 1]
                : zh;
        }
      }
    } else if (i === startIdx && startIdx < index) {
      const segs = splitEnSentences(en);
      if (segs.length > 1) {
        en = segs[segs.length - 1];
        if (zh) {
          const zhSegs = splitZhSentences(zh);
          if (zhSegs.length > 1) zh = zhSegs[zhSegs.length - 1];
        }
      }
    } else if (i === endIdx && endIdx > index) {
      const segs = splitEnSentences(en);
      if (segs.length > 1) {
        en = segs[0];
        if (zh) {
          const zhSegs = splitZhSentences(zh);
          if (zhSegs.length > 1) zh = zhSegs[0];
        }
      }
    }
    if (en) enParts.push(en);
    if (zh && zhParts[zhParts.length - 1] !== zh) zhParts.push(zh);
  }

  return {
    text: joinEn(enParts) || rawText,
    translation: joinZh(zhParts) || rawTranslation,
    startIndex: startIdx,
    endIndex: endIdx,
    cueIndex: index,
    start: list[startIdx].start ?? cue.start ?? 0,
    end: list[endIdx].end ?? cue.end ?? 0,
    cueCount: endIdx - startIdx + 1,
    merged: endIdx > startIdx,
    previousText: list[startIdx - 1]?.text?.trim() || "",
    nextText: list[endIdx + 1]?.text?.trim() || "",
  };
}

function wlParseExchange(entry) {
  if (!entry || !entry.exchange || typeof entry.exchange !== "string") {
    return [];
  }
  const lowerWord = (entry.word || "").toLowerCase();
  const relationName = {
    p: "过去式",
    d: "过去分词",
    i: "现在分词",
    "3": "三单",
    s: "复数",
    r: "比较级",
    t: "最高级",
  };
  const pairs = entry.exchange
    .split("/")
    .map((part) => {
      const idx = part.indexOf(":");
      return idx > 0
        ? [part.slice(0, idx).trim(), part.slice(idx + 1).trim()]
        : null;
    })
    .filter(Boolean);

  const lemmaPair = pairs.find(([k]) => k === "0");
  const relPair = pairs.find(([k]) => k === "1");
  const items = [];
  const seen = new Set([lowerWord]);

  if (lemmaPair && lemmaPair[1]) {
    const base = lemmaPair[1];
    const baseKey = base.toLowerCase();
    if (!seen.has(baseKey)) {
      seen.add(baseKey);
      const relFlags = (relPair?.[1] || "")
        .split("")
        .map((code) => relationName[code])
        .filter(Boolean);
      items.push({
        label: "原形",
        form: base,
        note: relFlags.length ? `当前为${relFlags.join("/")}` : "",
      });
    }
  }

  const order = ["p", "d", "i", "3", "s", "r", "t"];
  const byForm = new Map();
  for (const code of order) {
    for (const [k, val] of pairs) {
      if (k !== code || !val) continue;
      const key = val.toLowerCase();
      if (seen.has(key)) continue;
      const existing = byForm.get(key);
      if (existing) {
        if (!existing.codes.includes(code)) existing.codes.push(code);
      } else {
        byForm.set(key, { form: val, codes: [code] });
      }
    }
  }

  for (const [key, info] of byForm) {
    seen.add(key);
    let label;
    if (info.codes.includes("p") && info.codes.includes("d") && info.codes.length === 2) {
      label = "过去式/分词";
    } else if (info.codes.includes("s") && info.codes.includes("3") && info.codes.length === 2) {
      label = "复数/三单";
    } else {
      label = info.codes.map((c) => relationName[c]).filter(Boolean).join("/");
    }
    items.push({ label, form: info.form, note: "" });
  }
  return items;
}

/* One short timeline per reply, independent of player rerenders and dictionary lookups.
 * Each fragment reserves its full line breaks. No moving caret, letter spacing or color cycle. */
const wlAnswerTimelines=new WeakMap();
function wlJoinAnswer(reply,revision,paint){
  let line=wlAnswerTimelines.get(reply);
  if(!line||line.revision!==revision){
    line={revision,started:performance.now(),listeners:new Set(),frame:0};
    wlAnswerTimelines.set(reply,line);
  }
  const draw=now=>{
    line.frame=0;
    for(const listener of line.listeners){
      if(!listener(now-line.started))line.listeners.delete(listener);
    }
    if(line.listeners.size)line.frame=requestAnimationFrame(draw);
  };
  if(paint(performance.now()-line.started)){
    line.listeners.add(paint);
    if(!line.frame)line.frame=requestAnimationFrame(draw);
  }
  return ()=>{
    line.listeners.delete(paint);
    if(!line.listeners.size&&line.frame){cancelAnimationFrame(line.frame);line.frame=0}
  };
}
let wlGraphemes;
function wlAnswerBreaks(text){
  // Index by grapheme, not UTF-16 code unit, including combining marks and emoji.
  if(typeof Intl.Segmenter!=="function")return [text.length];
  const boundaries=[0];
  wlGraphemes??=new Intl.Segmenter(undefined,{granularity:"grapheme"});
  for(const part of wlGraphemes.segment(text)){
    boundaries.push(part.index+part.segment.length);
  }
  return boundaries;
}
function WlAnswerText({children:text,reply,revision,delay=0,marks}){
  const [slice,show]=w.useState(null);
  w.useLayoutEffect(()=>{
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    if(motion.matches||document.hidden||text.length>1500){show(null);return}
    const offsets=wlAnswerBreaks(text);
    const length=offsets.length-1;
    const duration=Math.min(560,length*19);
    let last=-1;
    const stop=wlJoinAnswer(reply,revision,elapsed=>{
      const time=elapsed-delay;
      if(time>=duration||!length||motion.matches||document.hidden){
        show(null);return false;
      }
      const n=time<0?0:Math.min(length,1+Math.floor(length*time/duration));
      if(n!==last){
        last=n;
        show([offsets[Math.max(0,n-1)],offsets[n]]);
      }
      return true;
    });
    return stop;
  },[text,reply,revision,delay]);
  // Keep the full string in the accessibility tree and reserve its final line breaks.
  const run=(part,start)=>{
    if(!slice||start+part.length<=slice[0])return part;
    const a=Math.max(0,slice[0]-start),b=Math.max(0,slice[1]-start);
    return T.jsxs("span",{className:"wl-answer-run",children:[
      part.slice(0,a),
      T.jsx("span",{style:{opacity:.55},children:part.slice(a,b)}),
      T.jsx("span",{style:{opacity:0},children:part.slice(b)})
    ]},"run-"+start);
  };
  if(!marks)return run(text,0);
  let offset=0;
  return marks.map((part,i)=>{
    const start=offset;
    offset+=part.length;
    const children=run(part,start);
    return i%2?T.jsx("mark",{style:slice&&start>=slice[1]?{opacity:0}:undefined,children},i):children;
  });
}

function {{FN}}({
  selected,
  cues,
  controller,
  saved,
  saveWord,
  known,
  analysis,
  analyzing,
  analysisError,
  configured,
  retry,
}) {
  const { jsx, jsxs } = T;
  if (!selected) {
    return jsx("div", {
      className: "word-detail-scroll wl-learning-detail",
      children: jsx("div", {
        className: "empty-state",
        children: jsx("p", { children: "点击字幕中的单词，或拖选 / Shift+点击连续单词查看短语精讲。" }),
      }),
    });
  }

  const { entry, cue, lemma } = selected;
  const word = selected.word || lemma;
  const lowerWord = word.toLowerCase();
  const reveal=(text,delay=0,marks)=>analysis&&text
    ? jsx(WlAnswerText,{reply:analysis,revision:selected.detailRevision,delay,marks,children:text})
    : text;
  const isPhrase = /\s/.test(word);

  const speak = (text) => {
    if (typeof {{SPEAK_FN}} === "function") {{SPEAK_FN}}(text);
  };

  const plain = (value) =>
    typeof value === "string"
      ? value
          .replace(/```(?:\w+)?|\*\*|__|`/g, "")
          .replace(
            /(^|[。！？])[ \t]*(?:#{1,6}[ \t]+|[-*+][ \t]+|\d{1,2}(?:[.)][ \t]+|、[ \t]*))/gm,
            "$1",
          )
          .replace(/\s+/g, " ")
          .trim()
      : "";

  const currentCue = cues.find((item) => item.id === cue.id) || cue;
  const sentenceCtx = wlResolveSentence(cues, currentCue, word);
  const fullSentence = sentenceCtx.text;

  const alternatives = entry?.alternatives ?? [];
  const entries = entry?.ambiguous
    ? alternatives
    : entry
      ? [entry, ...alternatives]
      : [];

  const parseDictRows = (translation) =>
    (translation ?? "")
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const parts = line.match(/^([a-z]{1,5}\.|\[[^\]]{1,8}\])\s*(.+)$/i);
        const label = parts ? parts[1] : "";
        return {
          label,
          meaning: parts ? parts[2] : line,
          isDomain: /^\[[^\]]+\]$/.test(label),
        };
      });

  const dictionaryEntries = entries
    .map((candidate) => ({
      candidate,
      rows: parseDictRows(candidate.translation),
    }))
    .filter(({ rows }) => rows.length > 0);

  const primaryEntry = dictionaryEntries.find(
    ({ candidate }) => candidate === entry,
  );
  const relatedEntries = dictionaryEntries.filter(
    ({ candidate }) => candidate !== entry,
  );

  const splitRows = (rows) => {
    const standard = rows.filter((r) => !r.isDomain);
    const domain = rows.filter((r) => r.isDomain);
    if (!standard.length) return { core: rows, extra: [] };
    return {
      core: standard.slice(0, 5),
      extra: [...standard.slice(5), ...domain],
    };
  };

  const englishDefs = (entry && !entry.ambiguous ? entry.definition || "" : "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 4)
    .map((line) => {
      const parts = line.match(/^([a-z]{1,4}\.)\s*(.+)$/i);
      return parts
        ? { label: parts[1], meaning: parts[2] }
        : { label: "", meaning: line };
    });

  const aiDefinitions = (analysis?.definitions ?? [])
    .map((row) => ({
      label: plain(row?.partOfSpeech),
      meaning: plain(row?.meaning),
    }))
    .filter((row) => row.meaning);

  const context = analysis?.context;
  const meaning = plain(context?.meaning).replace(
    /^(?:本句(?:含义|意思|义)|语境义|释义)\s*[:：]\s*/,
    "",
  );
  const partOfSpeech = plain(context?.partOfSpeech);
  const contextHeadword = plain(context?.headword);
  const phrase = plain(context?.phrase);
  const aiSentenceTranslation = plain(context?.sentenceTranslation);
  const roleText = plain(
    context?.role || context?.reason || context?.explanation,
  ).replace(/^(?:句中作用|判义线索|语境线索|线索|依据|理由)\s*[:：]\s*/, "");
  const structureText = plain(context?.sentenceStructure);
  const displayTranslation = aiSentenceTranslation || sentenceCtx.translation;

  const showHeadword =
    contextHeadword &&
    contextHeadword.toLowerCase() !== lowerWord &&
    [lemma, ...entries.map((candidate) => candidate.word)].some(
      (candidate) => candidate?.toLowerCase() === contextHeadword.toLowerCase(),
    );

  const offlineForms = wlParseExchange(entry && !entry.ambiguous ? entry : null);
  const aiForms = (analysis?.forms ?? [])
    .map((item) => ({
      label: plain(item?.label),
      form: plain(item?.form),
      note: plain(item?.note),
    }))
    .filter((item) => item.label && item.form);
  const seenFormKeys = new Set([lowerWord]);
  const allForms = [];
  for (const item of [...offlineForms, ...aiForms]) {
    const key = item.form.toLowerCase();
    if (seenFormKeys.has(key)) continue;
    seenFormKeys.add(key);
    allForms.push(item);
  }

  const rawCollocations = Array.isArray(analysis?.collocations)
    ? analysis.collocations
    : Array.isArray(context?.collocations)
      ? context.collocations
      : [];
  const collocations = rawCollocations
    .map((item) => {
      if (typeof item === "string") {
        const cleaned = plain(item);
        return cleaned ? { phrase: cleaned, meaning: "" } : null;
      }
      if (!item || typeof item !== "object") return null;
      const collPhrase = plain(item.phrase || item.english);
      return collPhrase
        ? { phrase: collPhrase, meaning: plain(item.meaning || item.chinese) }
        : null;
    })
    .filter(Boolean);

  // Unified sense examples: current-sense example (#1) + other-sense examples (#2..#4)
  const rawExamples = Array.isArray(analysis?.senseExamples)
    ? analysis.senseExamples
    : Array.isArray(analysis?.otherSenseExamples)
      ? analysis.otherSenseExamples
      : [];
  const examples = rawExamples.filter(
    (item) => item && plain(item.meaning) && plain(item.english),
  );

  const writing =
    analysis?.writing &&
    plain(analysis.writing.english) &&
    plain(analysis.writing.chinese)
      ? {
          english: plain(analysis.writing.english),
          chinese: plain(analysis.writing.chinese),
          note: plain(analysis.writing.note),
        }
      : null;
  const examNotes = (analysis?.examNotes ?? []).map(plain).filter(Boolean);

  const escapeRe = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const buildWordPattern = (targets) => {
    const unique = [
      ...new Set(targets.map((t) => (t || "").trim()).filter(Boolean)),
    ].sort((a, b) => b.length - a.length);
    if (!unique.length) return null;
    return new RegExp(
      `(?<![A-Za-z'’-])(${unique.map(escapeRe).join("|")})(?![A-Za-z'’-])`,
      "ig",
    );
  };

  const highlightWords = (text, targets, delay) => {
    const pattern = buildWordPattern(targets);
    if (delay !== undefined) return reveal(text, delay, pattern ? text.split(pattern) : null);
    if (!pattern) return text;
    return text
      .split(pattern)
      .map((part, idx) =>
        idx % 2 ? jsx("mark", { children: part }, idx) : part,
      );
  };

  const highlightMainSentence = (text) => {
    const targets = [word];
    if (phrase && phrase.length >= word.length + 2) {
      const idx = text.toLowerCase().indexOf(phrase.toLowerCase());
      if (idx >= 0) {
        const before = text.slice(0, idx);
        const match = text.slice(idx, idx + phrase.length);
        const after = text.slice(idx + phrase.length);
        return [
          before ? highlightWords(before, targets) : null,
          jsx(
            "span",
            {
              className: "wl-phrase-span",
              children: highlightWords(match, targets),
            },
            "phrase",
          ),
          after ? highlightWords(after, targets) : null,
        ];
      }
    }
    return highlightWords(text, targets);
  };

  const exampleTargets = [
    word,
    lemma,
    contextHeadword,
    ...allForms.map((f) => f.form),
  ];

  const TAG_META = {
    ky: { label: "考研", ky: true },
    cet6: { label: "六级" },
    cet4: { label: "四级" },
    toefl: { label: "TOEFL" },
    ielts: { label: "IELTS" },
    gre: { label: "GRE" },
    gk: { label: "高考" },
  };
  const headerTags = [];
  if (entry && !entry.ambiguous && Array.isArray(entry.tags)) {
    const ordered = [
      ...entry.tags.filter((t) => t === "ky"),
      ...entry.tags.filter((t) => t !== "ky"),
    ];
    for (const tag of ordered) {
      if (TAG_META[tag] && headerTags.length < 3) {
        headerTags.push({ code: tag, ...TAG_META[tag] });
      }
    }
  }
  const hasRank = entry && !entry.ambiguous && entry.rank > 0;
  const isSaved = saved.has(lemma);
  const isKnown = saved.get(lemma)?.status === "known";

  // Crisp monochrome line icons for module headers & audio
  const svgIcon = (children, size = 14, className = "wl-mod-icon") =>
    jsxs("svg", {
      className,
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.85,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
      children,
    });

  const speakerIcon = () =>
    svgIcon(
      [
        jsx("polygon", { points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5" }, "p"),
        jsx("path", { d: "M15.54 8.46a5 5 0 0 1 0 7.07" }, "w"),
      ],
      13,
      "wl-audio-svg",
    );

  const moduleIcons = {
    book: svgIcon([
      jsx("path", { d: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20" }, "a"),
      jsx("path", { d: "M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" }, "b"),
    ]),
    quote: svgIcon([
      jsx("path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" }, "a"),
      jsx("path", { d: "M8 9h8" }, "b"),
      jsx("path", { d: "M8 13h5" }, "c"),
    ]),
    senses: svgIcon([
      jsx("line", { x1: 10, y1: 6, x2: 21, y2: 6 }, "a"),
      jsx("line", { x1: 10, y1: 12, x2: 21, y2: 12 }, "b"),
      jsx("line", { x1: 10, y1: 18, x2: 21, y2: 18 }, "c"),
      jsx("circle", { cx: 4.5, cy: 6, r: 1.5 }, "d"),
      jsx("circle", { cx: 4.5, cy: 12, r: 1.5 }, "e"),
      jsx("circle", { cx: 4.5, cy: 18, r: 1.5 }, "f"),
    ]),
    forms: svgIcon([
      jsx("circle", { cx: 6, cy: 6, r: 3 }, "a"),
      jsx("circle", { cx: 18, cy: 6, r: 3 }, "b"),
      jsx("circle", { cx: 18, cy: 18, r: 3 }, "c"),
      jsx("path", { d: "M9 6h6" }, "d"),
      jsx("path", { d: "M6 9v3a6 6 0 0 0 6 6h3" }, "e"),
    ]),
    writing: svgIcon([
      jsx("path", { d: "M12 20h9" }, "a"),
      jsx("path", { d: "M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" }, "b"),
    ]),
  };

  const renderSectionTitle = (icon, title) =>
    jsxs("div", {
      className: "wl-title-group",
      children: [
        icon,
        jsx("h2", { className: "wl-section-title", children: title }),
      ],
    });

  const renderDefList = (rows) =>
    jsx("ul", {
      className: "wl-def-list",
      children: rows.map(({ label, meaning: def }, idx) =>
        jsxs(
          "li",
          {
            children: [
              label &&
                jsx("span", { className: "wl-def-pos", children: label }),
              jsx("span", { className: "wl-def-text", children: rows===aiDefinitions?reveal(def):def }),
            ],
          },
          idx,
        ),
      ),
    });

  const renderDictBlock = ({ candidate, rows }, showHead = false) => {
    const { core, extra } = splitRows(rows);
    const isMatchedHeadword =
      contextHeadword &&
      candidate.word.toLowerCase() === contextHeadword.toLowerCase();
    return jsxs(
      "div",
      {
        className: "wl-dict-block",
        children: [
          showHead &&
            jsxs("div", {
              className: "wl-dict-headword",
              children: [
                jsx("strong", { lang: "en", children: candidate.word }),
                candidate.phonetic &&
                  jsx("span", {
                    className: "wl-muted",
                    children: `/${candidate.phonetic}/`,
                  }),
                isMatchedHeadword &&
                  jsx("span", {
                    className: "wl-match-pill",
                    children: "本句对应",
                  }),
              ],
            }),
          renderDefList(core),
          extra.length > 0 &&
            jsxs("details", {
              className: "wl-subtle-fold",
              children: [
                jsx("summary", {
                  children: `展开其余 ${extra.length} 条词典释义`,
                }),
                jsx("div", {
                  className: "wl-fold-body",
                  children: renderDefList(extra),
                }),
              ],
            }),
        ],
      },
      candidate.word,
    );
  };

  const renderRelatedBlock = ({ candidate, rows }) => {
    const isMatchedHeadword =
      contextHeadword &&
      candidate.word.toLowerCase() === contextHeadword.toLowerCase();
    const { core, extra } = splitRows(rows);
    return jsxs(
      "div",
      {
        className: "wl-rel-row",
        children: [
          jsxs("div", {
            className: "wl-rel-line",
            children: [
              jsx("strong", { className: "wl-rel-word", lang: "en", children: candidate.word }),
              candidate.phonetic &&
                jsx("span", {
                  className: "wl-rel-phonetic",
                  children: `/${candidate.phonetic}/`,
                }),
              isMatchedHeadword &&
                jsx("span", {
                  className: "wl-match-pill",
                  children: "本句对应",
                }),
              jsx("span", {
                className: "wl-rel-defs",
                children: core.map(({ label, meaning: def }, idx) =>
                  jsxs(
                    "span",
                    {
                      className: "wl-rel-seg",
                      children: [
                        idx > 0 && jsx("span", { className: "wl-rel-sep", children: " · " }),
                        label && jsx("em", { className: "wl-def-pos", children: `${label} ` }),
                        def,
                      ],
                    },
                    idx,
                  ),
                ),
              }),
            ],
          }),
          extra.length > 0 &&
            jsxs("details", {
              className: "wl-subtle-fold",
              children: [
                jsx("summary", {
                  children: `展开其余 ${extra.length} 条词典释义`,
                }),
                jsx("div", {
                  className: "wl-fold-body",
                  children: renderDefList(extra),
                }),
              ],
            }),
        ],
      },
      candidate.word,
    );
  };

  const replayLabel = sentenceCtx.merged
    ? `重听整句 ${{{FMT_TIME}}(sentenceCtx.start)}–${{{FMT_TIME}}(sentenceCtx.end)}`
    : `重听 ${{{FMT_TIME}}(sentenceCtx.start)}`;

  const hasExpansions = allForms.length > 0 || collocations.length > 0;
  const hasWritingOrExam = !!writing || examNotes.length > 0;
  const dictMetaNode =
    dictionaryEntries.length > 0
      ? jsx("a", {
          className: "wl-section-meta",
          href: "https://github.com/skywind3000/ECDICT",
          target: "_blank",
          rel: "noopener noreferrer",
          title: entry?.sourceRevision
            ? `ECDICT 离线词典 · ${entry.sourceRevision.slice(0, 7)}`
            : "ECDICT 离线词典",
          children: "ECDICT",
        })
      : aiDefinitions.length > 0
        ? jsx("span", {
            className: "wl-section-meta",
            children: "AI 补充",
          })
        : null;
  const hasSubbar = isPhrase || headerTags.length > 0 || hasRank || showHeadword || !!dictMetaNode;

  return jsxs(
    "div",
    {
      className: "word-detail-scroll wl-learning-detail",
      children: [
        /* Unified Compact Hero + Inline Pronunciation + Merged Offline Dict Card */
        jsxs("header", {
          className: "wl-hero-card wl-hero-unified",
          children: [
            jsxs("div", {
              className: "wl-hero-top",
              children: [
                jsxs("div", {
                  className: "wl-hero-lead",
                  children: [
                    jsx("h1", {
                      className: isPhrase ? "wl-hero-word is-phrase" : "wl-hero-word",
                      lang: "en",
                      children: word,
                    }),
                    jsx({{PRON_COMP}}, { word, phonetic: entry?.phonetic }),
                  ],
                }),
                jsx("button", {
                  type: "button",
                  className: isSaved ? "save-word saved" : "save-word",
                  onClick: () => saveWord(selected),
                  children: isSaved ? "已收藏" : "收藏",
                }),
              ],
            }),
            hasSubbar &&
              jsxs("div", {
                className: "wl-hero-subbar",
                children: [
                  jsxs("div", {
                    className: "wl-hero-tags",
                    children: [
                      isPhrase && jsx("span", { className: "wl-tag wl-tag-phrase", children: "短语" }, "phrase-tag"),
                      ...headerTags.map((tag) =>
                        jsx(
                          "span",
                          {
                            className: tag.ky
                              ? "wl-tag wl-tag-ky wl-ky-tag"
                              : "wl-tag",
                            title: tag.ky
                              ? "来源 ECDICT 词库标注，供备考参考，不表示真题频次。"
                              : "来源 ECDICT 词库标注",
                            children: tag.label,
                          },
                          tag.code,
                        ),
                      ),
                      hasRank &&
                        jsx("span", {
                          className: "wl-tag wl-tag-rank",
                          title: "ECDICT 通用语料词频排序",
                          children: `#${entry.rank.toLocaleString()}`,
                        }),
                      showHeadword &&
                        jsxs("span", {
                          className: "wl-hero-lemma-inline",
                          children: [
                            "原形 ",
                            jsx("strong", { lang: "en", children: contextHeadword }),
                          ],
                        }),
                    ],
                  }),
                  dictMetaNode,
                ],
              }),

            /* Merged Compact Definitions inside Hero Card (zero redundant header bar!) */
            jsxs("section", {
              className: "wl-hero-dict",
              "data-testid": "word-definitions",
              children: [
                !hasSubbar && dictMetaNode && jsx("div", { className: "wl-dict-inline-meta", children: dictMetaNode }),
                primaryEntry
                  ? renderDictBlock(primaryEntry, false)
                  : !dictionaryEntries.length &&
                    (aiDefinitions.length
                      ? jsxs("div", {
                          className: "wl-dict-ai-wrap",
                          children: [
                            jsx("span", { className: "wl-section-meta wl-ai-def-tag", children: "AI 补充" }),
                            renderDefList(aiDefinitions),
                          ],
                        })
                      : jsx("p", {
                          className: "wl-muted wl-dict-empty",
                          children: analyzing
                            ? "离线词典未收录，正在生成释义…"
                            : isPhrase ? "短语释义见下方 AI 语境精讲。" : "离线词典暂未收录该词。",
                        })),
                relatedEntries.length > 0 &&
                  jsx("div", {
                    className: "wl-related-forms",
                    children: jsx("div", {
                      className: "wl-dictionary-forms",
                      children: relatedEntries.map((item) => renderRelatedBlock(item)),
                    }),
                  }),
                englishDefs.length > 0 &&
                  jsxs("details", {
                    className: "wl-subtle-fold wl-en-defs",
                    children: [
                      jsx("summary", { children: "英英释义" }),
                      jsx("ul", {
                        className: "wl-en-list",
                        children: englishDefs.map((row, idx) =>
                          jsxs(
                            "li",
                            {
                              children: [
                                row.label &&
                                  jsx("span", {
                                    className: "wl-def-pos",
                                    children: row.label,
                                  }),
                                jsx("span", {
                                  lang: "en",
                                  children: row.meaning,
                                }),
                              ],
                            },
                            idx,
                          ),
                        ),
                      }),
                    ],
                  }),
              ],
            }),
          ],
        }),

        /* Module 2: Full Sentence & Contextual Role */
        jsxs("section", {
          className: "wl-section",
          "data-testid": "contextual-meaning",
          children: [
            jsxs("div", {
              className: "wl-section-head",
              children: [
                renderSectionTitle(moduleIcons.quote, "整句精讲"),
                jsxs("div", {
                  className: "wl-head-actions",
                  children: [
                    jsx("button", {
                      type: "button",
                      className: "wl-mini-btn wl-replay",
                      title: replayLabel,
                      onClick: () => {
                        const targetIdx =
                          sentenceCtx.startIndex >= 0
                            ? sentenceCtx.startIndex
                            : cues.findIndex((item) => item.id === cue.id);
                        if (targetIdx >= 0) controller.seek(targetIdx);
                      },
                      children: sentenceCtx.merged ? "重听整句" : "重听",
                    }),
                    jsxs("button", {
                      type: "button",
                      className: "wl-mini-btn",
                      title: "朗读完整英文原句",
                      onClick: () => speak(fullSentence, 0.9),
                      children: [speakerIcon(), "朗读"],
                    }),
                  ],
                }),
              ],
            }),
            jsxs("div", {
              className: "wl-section-body",
              children: [
                jsxs("div", {
                  className: "wl-sentence-card",
                  children: [
                    sentenceCtx.merged &&
                      jsx("p", {
                        className: "wl-merged-note",
                        "data-testid": "merged-sentence-note",
                        children: `已自动拼合完整句 · 共 ${sentenceCtx.cueCount} 段字幕`,
                      }),
                    jsx("p", {
                      className: "wl-sentence-en wl-full-cue",
                      lang: "en",
                      children: highlightMainSentence(fullSentence),
                    }),
                    displayTranslation &&
                      jsx("p", {
                        className: "wl-sentence-zh",
                        children: aiSentenceTranslation ? reveal(displayTranslation) : displayTranslation,
                      }),
                  ],
                }),
                meaning
                  ? jsxs("div", {
                      className: "wl-context-analysis",
                      children: [
                        jsxs("div", {
                          className: "wl-focal-meaning wl-context-meaning",
                          children: [
                            jsx("span", {
                              className: "wl-focal-kicker",
                              children: "本句义",
                            }),
                            jsx("strong", {
                              className: "wl-focal-text",
                              children: reveal(meaning),
                            }),
                            partOfSpeech &&
                              jsx("span", {
                                className: "wl-pos-pill",
                                children: partOfSpeech,
                              }),
                          ],
                        }),
                        phrase &&
                          jsxs("div", {
                            className: "wl-phrase-row",
                            children: [
                              jsx("span", {
                                className: "wl-sub-label",
                                children: "本句语块",
                              }),
                              jsx("span", {
                                className: "wl-phrase-chip",
                                lang: "en",
                                children: reveal(phrase,95),
                              }),
                            ],
                          }),
                        roleText &&
                          jsxs("div", {
                            className: "wl-analysis-block",
                            children: [
                              jsx("h3", {
                                className: "wl-sub-label",
                                children: "句中作用",
                              }),
                              jsx("p", { children: reveal(roleText,155) }),
                            ],
                          }),
                        structureText &&
                          jsxs("div", {
                            className: "wl-analysis-block wl-has-divider",
                            children: [
                              jsx("h3", {
                                className: "wl-sub-label",
                                children: "句子结构",
                              }),
                              jsx("p", { children: reveal(structureText,325) }),
                            ],
                          }),
                      ],
                    })
                  : analyzing
                    ? jsxs("div", {
                        className: "wl-loading-block",
                        role: "status",
                        children: [
                          jsx("div", { className: "wl-skel wl-skel-lg" }),
                          jsx("div", { className: "wl-skel" }),
                          jsx("div", { className: "wl-skel wl-skel-sm" }),
                          jsx("p", {
                            className: "wl-muted",
                            children: "正在分析语境…",
                          }),
                        ],
                      })
                    : jsxs("div", {
                        className: "wl-ai-notice",
                        children: [
                          jsx("span", {
                            className: "wl-muted",
                            role: analysisError ? "alert" : undefined,
                            children:
                              plain(analysisError) ||
                              "配置 AI 后可获取本句精讲、多义对比例句、搭配与写作好句。",
                          }),
                          jsx("button", {
                            type: "button",
                            className: "wl-ghost-btn",
                            onClick: () =>
                              configured ? retry() : {{OPEN_PAGE}}("model"),
                            children: configured ? "重试" : "配置 AI",
                          }),
                        ],
                      }),
              ],
            }),
          ],
        }),

        /* Module 3: Unified Sense Examples (Current Sense #1 + Other Senses #2..#4) */
        examples.length > 0 &&
          jsxs("section", {
            className: "wl-section",
            "data-testid": "other-sense-examples",
            children: [
              jsxs("div", {
                className: "wl-section-head",
                children: [
                  renderSectionTitle(moduleIcons.senses, "义项与例句"),
                  jsx("span", {
                    className: "wl-section-meta",
                    children: "AI 仿写",
                  }),
                ],
              }),
              jsx("div", {
                className: "wl-section-body",
                children: jsx("ol", {
                  className: "wl-numbered-examples",
                  children: examples.map((example, idx) => {
                    const isCurrent = !!example.isCurrentSense;
                    return jsxs(
                      "li",
                      {
                        className: isCurrent
                          ? "wl-example-item is-current"
                          : "wl-example-item",
                        children: [
                          jsx("span", {
                            className: isCurrent
                              ? "wl-example-num is-current"
                              : "wl-example-num",
                            "aria-hidden": true,
                            children: idx + 1,
                          }),
                          jsxs("div", {
                            className: "wl-example-content",
                            children: [
                              jsxs("div", {
                                className: "wl-example-head",
                                children: [
                                  plain(example.partOfSpeech) &&
                                    jsx("span", {
                                      className: "wl-def-pos",
                                      children: plain(example.partOfSpeech),
                                    }),
                                  jsx("strong", {
                                    className: "wl-example-sense",
                                    children: reveal(plain(example.meaning),160),
                                  }),
                                  isCurrent &&
                                    jsx("span", {
                                      className: "wl-sense-tag",
                                      children: "本句同义",
                                    }),
                                  jsx("button", {
                                    type: "button",
                                    className: "wl-icon-speak",
                                    title: "朗读例句",
                                    "aria-label": "朗读例句",
                                    onClick: () =>
                                      speak(plain(example.english), 0.9),
                                    children: speakerIcon(),
                                  }),
                                ],
                              }),
                              jsx("p", {
                                className: "wl-example-en",
                                lang: "en",
                                children: highlightWords(
                                  plain(example.english),
                                  exampleTargets, 175,
                                ),
                              }),
                              jsx("p", {
                                className: "wl-example-zh",
                                children: reveal(plain(example.chinese),240),
                              }),
                            ],
                          }),
                        ],
                      },
                      idx,
                    );
                  }),
                }),
              }),
            ],
          }),

        /* Module 4: Word Forms & High-Frequency Collocations */
        hasExpansions &&
          jsxs("section", {
            className: "wl-section",
            "data-testid": "word-expansions",
            children: [
              jsx("div", {
                className: "wl-section-head",
                children: renderSectionTitle(moduleIcons.forms, "词形与搭配"),
              }),
              jsxs("div", {
                className: "wl-section-body",
                children: [
                  allForms.length > 0 &&
                    jsxs("div", {
                      className: "wl-subblock",
                      children: [
                        jsx("h3", {
                          className: "wl-sub-label",
                          children: "时态与词形变化",
                        }),
                        jsx("div", {
                          className: "wl-forms-grid",
                          children: allForms.map((item, idx) =>
                            jsxs(
                              "button",
                              {
                                type: "button",
                                className: "wl-form-chip",
                                title: `点击朗读 ${item.form}`,
                                onClick: () => speak(item.form, 0.85),
                                children: [
                                  jsx("span", {
                                    className: "wl-form-label",
                                    children: item.label,
                                  }),
                                  jsx("strong", {
                                    className: "wl-form-word",
                                    lang: "en",
                                    children: item.form,
                                  }),
                                  item.note &&
                                    jsx("span", {
                                      className: "wl-form-note",
                                      children: item.note,
                                    }),
                                ],
                              },
                              `${item.form}-${idx}`,
                            ),
                          ),
                        }),
                      ],
                    }),
                  collocations.length > 0 &&
                    jsxs("div", {
                      className:
                        allForms.length > 0
                          ? "wl-subblock wl-has-divider"
                          : "wl-subblock",
                      children: [
                        jsx("h3", {
                          className: "wl-sub-label",
                          children: "常见搭配",
                        }),
                        jsx("ul", {
                          className: "wl-colloc-list",
                          children: collocations.map((item, idx) =>
                            jsxs(
                              "li",
                              {
                                className: "wl-colloc-item",
                                children: [
                                  jsxs("button", {
                                    type: "button",
                                    className: "wl-colloc-phrase",
                                    title: `点击朗读 ${item.phrase}`,
                                    onClick: () => speak(item.phrase, 0.88),
                                    children: [
                                      jsx("span", {
                                        lang: "en",
                                        children: item.phrase,
                                      }),
                                      speakerIcon(),
                                    ],
                                  }),
                                  item.meaning &&
                                    jsx("span", {
                                      className: "wl-colloc-meaning",
                                      children: reveal(item.meaning,230),
                                    }),
                                ],
                              },
                              idx,
                            ),
                          ),
                        }),
                      ],
                    }),
                ],
              }),
            ],
          }),

        /* Module 5: Writing Showcase & Exam Study Notes */
        hasWritingOrExam &&
          jsxs("section", {
            className: "wl-section",
            "data-testid": "exam-notes",
            children: [
              jsxs("div", {
                className: "wl-section-head",
                children: [
                  renderSectionTitle(moduleIcons.writing, "写作好句与考研提点"),
                  jsx("span", {
                    className: "wl-section-meta",
                    children: "AI 仿写",
                  }),
                ],
              }),
              jsxs("div", {
                className: "wl-section-body",
                children: [
                  writing &&
                    jsxs("div", {
                      className: "wl-writing-card",
                      "data-testid": "writing-sentence",
                      children: [
                        jsxs("div", {
                          className: "wl-writing-top",
                          children: [
                            jsx("span", {
                              className: "wl-sub-label",
                              children: "写作可套用",
                            }),
                            jsxs("div", {
                              className: "wl-head-actions",
                              children: [
                                jsxs("button", {
                                  type: "button",
                                  className: "wl-mini-btn",
                                  title: "朗读写作好句",
                                  onClick: () => speak(writing.english, 0.9),
                                  children: [speakerIcon(), "朗读"],
                                }),
                                jsx("button", {
                                  type: "button",
                                  className: "wl-mini-btn",
                                  title: "复制英文好句",
                                  onClick: (event) => {
                                    const btn = event.currentTarget;
                                    if (
                                      typeof navigator !== "undefined" &&
                                      navigator.clipboard?.writeText
                                    ) {
                                      navigator.clipboard
                                        .writeText(writing.english)
                                        .then(() => {
                                          btn.dataset.copied = "1";
                                          btn.textContent = "已复制";
                                          setTimeout(() => {
                                            if (btn.isConnected) {
                                              delete btn.dataset.copied;
                                              btn.textContent = "复制";
                                            }
                                          }, 1500);
                                        })
                                        .catch(() => {});
                                    }
                                  },
                                  children: "复制",
                                }),
                              ],
                            }),
                          ],
                        }),
                        jsx("p", {
                          className: "wl-writing-en",
                          lang: "en",
                          children: highlightWords(
                            writing.english,
                            exampleTargets, 235,
                          ),
                        }),
                        jsx("p", {
                          className: "wl-writing-zh",
                          children: reveal(writing.chinese,280),
                        }),
                        writing.note &&
                          jsx("p", {
                            className: "wl-writing-note",
                            children: reveal(writing.note,340),
                          }),
                      ],
                    }),
                  examNotes.length > 0 &&
                    jsxs("div", {
                      className: writing
                        ? "wl-subblock wl-has-divider"
                        : "wl-subblock",
                      children: [
                        writing &&
                          jsx("h3", {
                            className: "wl-sub-label",
                            children: "阅读辨义提点",
                          }),
                        jsx("ul", {
                          className: "wl-exam-list",
                          children: examNotes.map((note, idx) =>
                            jsx("li", { children: reveal(note,300) }, idx),
                          ),
                        }),
                      ],
                    }),
                ],
              }),
            ],
          }),

        /* Quiet Footer Action */
        jsx("div", {
          className: "wl-detail-footer",
          children: jsx("button", {
            type: "button",
            className: isKnown ? "wl-known-btn is-known" : "wl-known-btn",
            onClick: () => known(selected),
            children: isKnown ? "已掌握 · 点击重新学习" : "标为已掌握",
          }),
        }),
      ],
    },
    selected.detailRevision,
  );
}
/* Wordlight expanded detail end */
