/* Wordlight TTS settings schema */
const WL_DEFAULT_TTS = {
  provider: "auto",
  endpoint: "https://voice.cn-beijing.volces.com",
  apiKey: "",
  voiceId: "multi_female_liuchangnv_v3_uranus_bigtts",
  speed: 1.15,
  duckVolume: 14,
  instructions: "",
  syncMode: "smart",
  waitMs: 1300,
};

const WL_DOUBAO3_VOICES = [
  { id: "multi_female_liuchangnv_v3_uranus_bigtts", label: "流畅女声 3.0 · 视频配音（推荐）", shortLabel: "流畅女声 3.0" },
  { id: "multi_female_tuanzi_v3_uranus_bigtts", label: "团子 3.0 · 通用自然女声", shortLabel: "团子 3.0" },
  { id: "multi_female_wenroushunv_v3_uranus_bigtts", label: "温柔淑女 3.0 · 豆包/剪映同款", shortLabel: "温柔淑女 3.0" },
  { id: "multi_female_zhixingnv_v3_uranus_bigtts", label: "知性女声 3.0 · 科普/深度解说", shortLabel: "知性女声 3.0" },
  { id: "multi_female_wenrouxiaoya_v3_uranus_bigtts", label: "温柔小雅 3.0 · 温暖自然女声", shortLabel: "温柔小雅 3.0" },
  { id: "multi_male_m191_v3_uranus_bigtts", label: "云舟 3.0 · 沉稳标准男声", shortLabel: "云舟 3.0" },
  { id: "multi_male_taocheng_v3_uranus_bigtts", label: "小天 3.0 · 清澈自然男声", shortLabel: "小天 3.0" },
  { id: "multi_male_ruyayichen_v3_uranus_bigtts", label: "儒雅逸辰 3.0 · 温和视频解说", shortLabel: "儒雅逸辰 3.0" },
  { id: "multi_male_yizhipiannan_v3_uranus_bigtts", label: "译制片男 3.0 · 抖音/剪映同款", shortLabel: "译制片男 3.0" },
  { id: "multi_male_shenyeboke_v3_uranus_bigtts", label: "深夜播客 3.0 · 磁性播客男声", shortLabel: "深夜播客 3.0" },
  { id: "multi_male_qingcang_v3_uranus_bigtts", label: "擎苍 3.0 · 抖音/有声书解说", shortLabel: "擎苍 3.0" },
  { id: "multi_male_youyoujunzi_v3_uranus_bigtts", label: "悠悠君子 3.0 · 豆包同款男声", shortLabel: "悠悠君子 3.0" },
];

function wlDoubao3VoiceLabel(voiceId) {
  const id = typeof voiceId === "string" ? voiceId.trim() : "";
  if (!id) return "流畅女声 3.0";
  const hit = WL_DOUBAO3_VOICES.find((v) => v.id === id);
  return hit ? hit.shortLabel : id;
}

function wlNormalizeDuckVolume(wlVolume) {
  const wlPercent = Number(wlVolume);
  return Math.round(Number.isFinite(wlPercent) ? Math.min(100, Math.max(0, wlPercent)) : WL_DEFAULT_TTS.duckVolume);
}

function wlNormalizeTts(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  const t = { ...WL_DEFAULT_TTS };
  t.provider = src.provider === "volcengine" ? "volcengine" : "auto";

  const rawEp = typeof src.endpoint === "string" ? src.endpoint.trim().replace(/\/+$/, "") : "";
  // Drop legacy 2.0/V1 openspeech URLs cleanly when upgrading to Seed-TTS 3.0
  t.endpoint =
    rawEp && /^https?:\/\//i.test(rawEp) && !/openspeech\.bytedance\.com/i.test(rawEp)
      ? rawEp
      : WL_DEFAULT_TTS.endpoint;

  // Accept apiKey (3.0) and smoothly migrate accessKey if saved earlier
  const rawKey = typeof src.apiKey === "string" ? src.apiKey : typeof src.accessKey === "string" ? src.accessKey : "";
  t.apiKey = rawKey.trim();

  const rawVoice = typeof src.voiceId === "string" ? src.voiceId.trim() : "";
  t.voiceId = rawVoice || WL_DEFAULT_TTS.voiceId;

  const spd = Number(src.speed);
  t.speed = Math.round((Number.isFinite(spd) ? Math.min(1.6, Math.max(0.8, spd)) : 1.15) * 100) / 100;

  t.duckVolume = wlNormalizeDuckVolume(src.duckVolume);

  t.instructions = typeof src.instructions === "string" ? src.instructions.trim().slice(0, 80) : "";
  t.waitMs = Number.isFinite(src.waitMs) ? Math.min(8000,Math.max(0,src.waitMs)) : WL_DEFAULT_TTS.waitMs;
  t.syncMode = ["smart", "hold", "fit"].includes(src.syncMode) ? src.syncMode : "smart";
  return t;
}

function wlSanitizeTts(tts) {
  const norm = wlNormalizeTts(tts);
  const { apiKey, ...rest } = norm;
  return { ...rest, configured: !!apiKey };
}
/* Wordlight TTS settings schema end */
