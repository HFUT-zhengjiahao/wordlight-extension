/* Wordlight Chinese TTS request chunks */
function wlEndsDubSentence(wlText) {
  const wlEnding = wlText.replace(/["'”’」』）)】\]]+$/u, "");
  return /[。！？!?]$/u.test(wlEnding) ||
    (/[^.]\.$/u.test(wlEnding) && !/\b(?:Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|vs|etc|e\.g|i\.e|[A-Z])\.$/i.test(wlEnding));
}

function wlSplitZhChunks(wlText, wlMaxLen = 165) {
  let wlRest = typeof wlText === "string" ? wlText.trim() : "";
  const wlChunks = [];
  while (wlRest.length > wlMaxLen) {
    const wlWindow = wlRest.slice(0, wlMaxLen);
    let wlSentenceEnd = 0;
    for (const wlMatch of wlWindow.matchAll(/[。！？.!?]+["'”’」』）)】\]]*/gu)) {
      const wlEnd = wlMatch.index + wlMatch[0].length;
      if (!/\d\.\d/u.test(wlRest.slice(wlMatch.index - 1, wlMatch.index + 2)) &&
        wlEndsDubSentence(wlWindow.slice(0, wlEnd))) wlSentenceEnd = wlEnd;
    }
    const wlClause = /[，、；：,;:\s][^，、；：,;:\s]*$/u.exec(wlWindow);
    let wlCut = wlSentenceEnd || (wlClause ? wlClause.index + 1 : wlMaxLen);
    if (wlCut > 1 && /[\uD800-\uDBFF]/u.test(wlRest[wlCut - 1])) wlCut--;
    wlChunks.push(wlRest.slice(0, wlCut).trim());
    wlRest = wlRest.slice(wlCut).trimStart();
  }
  if (wlRest) wlChunks.push(wlRest);
  return wlChunks;
}
/* Wordlight Chinese TTS request chunks end */
