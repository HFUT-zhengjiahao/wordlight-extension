/* Wordlight caption sound annotations */
const WL_CAPTION_SOUND_BRACKETS = /\([^()\[\]（）【】［］]*\)|（[^()\[\]（）【】［］]*）|\[[^()\[\]（）【】［］]*\]|【[^()\[\]（）【】［］]*】|［[^()\[\]（）【】［］]*］/gu;
const WL_CAPTION_SOUND_EN = /^(?:(?:soft|gentle|soothing|calm|ambient|background|instrumental|acoustic|piano|guitar|classical|dramatic|ominous|tense|sad|upbeat|cheerful|light|quiet|loud|faint|distant|audience|crowd)[\s-]+)*(?:(?:music|song|instrumental|bgm)(?:\s+(?:plays?|playing|starts?|continues?|stops?|fades?(?:\s+(?:in|out))?))?|applause|clapp(?:ing|s)|laughter|laugh(?:s|ing)?|cheer(?:s|ing)?|sigh(?:s|ing)?|singing|silence|inaudible|no speech|crosstalk|whistl(?:e|es|ing)|footsteps?|sound effects?|gasps?|cough(?:s|ing)?|sniff(?:s|ing)?|birds? chirping)$/iu;
const WL_CAPTION_SOUND_ZH = /^(?:(?:柔和|轻柔|舒缓|轻缓|缓慢|轻快|欢快|愉快|抒情|动感|低沉|悠扬|平静|宁静|紧张|激昂|悲伤|阴森|史诗|背景|环境|吉他|钢琴|管弦|古典|电子|爵士|纯|器乐|一阵|远处|微弱|持续|观众|现场|热烈|响亮|轻微)的?)*(?:音乐|乐曲|配乐|片头曲|片尾曲|伴奏|歌声|唱歌|掌声|鼓掌|笑声|笑|大笑|欢呼声?|叹气声?|咳嗽声?|沉默|静音|无人声|歌词|口哨声?|脚步声|风声|鸟鸣声?|敲门声|关门声|背景音|环境音|音效|呼吸声|哭声|雨声)(?:响起|响着|播放中|正在播放|继续播放|停止播放|播放|继续|结束|渐起|渐弱|淡入|淡出)?$/u;

function wlIsCaptionSoundLabel(wlLabel) {
  const wlParts = wlLabel.trim().replace(/[。.!！…]+$/u, "").split(/\s*[,，、/&＆]\s*/u);
  return wlParts.every((wlPart) =>
    WL_CAPTION_SOUND_EN.test(wlPart) || WL_CAPTION_SOUND_ZH.test(wlPart.replace(/\s+/gu, "")),
  );
}

function wlStripCaptionSoundAnnotations(wlRaw) {
  if (typeof wlRaw !== "string") return "";

  const wlClean = wlRaw.replace(WL_CAPTION_SOUND_BRACKETS, (wlMatch, wlIndex) => {
    if (!wlIsCaptionSoundLabel(wlMatch.slice(1, -1))) return wlMatch;
    const wlBefore = wlRaw[wlIndex - 1] || "";
    const wlAfter = wlRaw[wlIndex + wlMatch.length] || "";
    return /[\p{Script=Latin}\p{N}]/u.test(wlBefore) && /[\p{Script=Latin}\p{N}]/u.test(wlAfter) ? " " : "";
  }).replace(/[♪♫♬🎵🎶]+/gu, "");

  if (wlClean === wlRaw) return wlRaw;
  if (!/[\p{L}\p{N}]/u.test(wlClean)) return "";
  return wlClean
    .replace(/[ \t]{2,}/g, " ")
    .replace(/[ \t]+([,.;!?。，、；！？])/g, "$1")
    .trim();
}

function wlFilterCaptionSoundCues(wlCues) {
  const wlSpeechCues = [];
  let wlSoundBreak = false;
  for (const wlCue of wlCues) {
    const wlText = wlStripCaptionSoundAnnotations(wlCue.text);
    if (!wlText) {
      if (!wlCue.text) continue;
      const wlPrevious = wlSpeechCues.at(-1);
      if (wlPrevious && wlPrevious.start < wlCue.start && wlPrevious.end > wlCue.start) {
        wlSpeechCues[wlSpeechCues.length - 1] = { ...wlPrevious, end: wlCue.start };
      }
      wlSoundBreak = true;
      continue;
    }
    wlSpeechCues.push(wlSoundBreak
      ? { ...wlCue, text: wlText, wlSoundBreakBefore: true }
      : wlText === wlCue.text ? wlCue : { ...wlCue, text: wlText });
    wlSoundBreak = false;
  }
  return wlSpeechCues;
}
/* Wordlight caption sound annotations end */
