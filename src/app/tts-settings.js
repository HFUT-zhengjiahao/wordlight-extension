/* Wordlight TTS settings card v1 */
// WL_DOUBAO3_VOICES is shared from shared/tts-settings-norm.js
const WL_TTS_SYNC_MODES = [
  { id: "smart", title: "智能流畅（默认）", desc: "按字幕时长适度调整配音语速，必要时在句末等配音读完。" },
  { id: "hold", title: "保持原速", desc: "保留配音语速，等一句读完再继续播放视频。" },
  { id: "fit", title: "视频连续播放", desc: "保持视频进度，适度调整配音语速，读完当前句再接下一句。" },
];

function WlDubbingSettingsPage({ settings, setSettings, notify }) {
  const [wlVolume, wlChangeVolume] = wlUseDubVolume(settings.tts?.duckVolume, _e, setSettings, notify);
  return (0, w.jsxs)(w.Fragment, {
    children: [
      (0, w.jsx)("div", {
        className: "page-heading",
        children: (0, w.jsx)("h1", { children: "听中文" }),
      }),
      (0, w.jsxs)("div", {
        className: "wl-tts-page",
        children: [
          (0, w.jsxs)("section", {
            className: "settings-card wl-tts-volume-card",
            "aria-label": "原视频音量",
            children: [
              (0, w.jsx)(WlDubVolumeSlider, { value: wlVolume, onChange: wlChangeVolume }),
              (0, w.jsx)("p", { children: "调节后自动保存。看视频时，也可以点击「听中文」旁的百分比。" }),
            ],
          }),
          (0, w.jsx)(WlTtsSettingsCard, { settings, setSettings }),
        ],
      }),
    ],
  });
}

function WlTtsSettingsCard({ settings, setSettings }) {
  const [wlEdits, wlSetEdits] = (0, tl.useState)({});
  const [showKey, setShowKey] = (0, tl.useState)(false);
  const [testing, setTesting] = (0, tl.useState)(false);
  const [saving, setSaving] = (0, tl.useState)(false);
  const [result, setResult] = (0, tl.useState)(null);
  const audioRef = (0, tl.useRef)(null);

  (0, tl.useEffect)(() => {
    return () => {
      if (audioRef.current) {
        try {
          audioRef.current.pause();
          audioRef.current.removeAttribute("src");
          audioRef.current.load();
        } catch {}
        audioRef.current = null;
      }
    };
  }, []);

  const savedTts = wlNormalizeTts(settings.tts);
  const draft = { ...savedTts, ...wlEdits };
  const wlFields = Object.keys(wlEdits);
  const isVolc = draft.provider === "volcengine";
  const isDoubaoReady = savedTts.provider === "volcengine" && !!savedTts.apiKey;
  const isCustomVoice = !WL_DOUBAO3_VOICES.some((v) => v.id === draft.voiceId);

  const patch = (p) => {
    wlSetEdits((wlPrevious) => ({ ...wlPrevious, ...p }));
    setResult(null);
  };

  async function ensureHostPermission() {
    if (!zl || !isVolc) return;
    const ep = draft.endpoint?.trim() || "https://voice.cn-beijing.volces.com";
    const parsed = new URL(ep);
    if (parsed.hostname === "voice.cn-beijing.volces.com") return;
    const origin = `${parsed.protocol}//${parsed.hostname}/*`;
    const granted = await chrome.permissions.request({ origins: [origin] });
    if (!granted) throw new Error("需要授权该语音服务域名才能连接");
  }

  async function handleSave() {
    try {
      setSaving(true);
      await ensureHostPermission();
      const norm = wlNormalizeTts(draft);
      const wlChanges = Object.fromEntries(wlFields.map((wlField) => [wlField, norm[wlField]]));
      const wlSaved = await _e({ type: "settings:set", patch: { tts: wlChanges } });
      setSettings((wlCurrent) => ({
        ...wlCurrent,
        tts: { ...wlCurrent.tts, ...Object.fromEntries(wlFields.map((wlField) => [wlField, wlSaved.tts[wlField]])) },
      }));
      wlSetEdits((wlCurrent) => Object.fromEntries(
        Object.entries(wlCurrent).filter(([wlField, wlValue]) => wlEdits[wlField] !== wlValue),
      ));
      setResult({ ok: true, text: "配音设置已保存。" });
    } catch (wlError) {
      setResult({ ok: false, text: wlError.message });
    } finally {
      setSaving(false);
    }
  }

  async function handleTest() {
    try {
      setTesting(true);
      setResult(null);
      await ensureHostPermission();
      if (audioRef.current) {
        try {
          audioRef.current.pause();
          audioRef.current.removeAttribute("src");
          audioRef.current.load();
        } catch {}
        audioRef.current = null;
      }
      const norm = wlNormalizeTts(draft);
      const res = await _e({
        type: "tts:test",
        tts: norm,
        text: "你好，这是一段中文配音试听。你可以在观看视频时调节原视频音量。",
      });
      if (!res?.dataUrl) throw new Error("未收到有效音频数据");
      const audio = new Audio();
      audio.preload = "auto";
      audio.src = res.dataUrl;
      audioRef.current = audio;
      audio.addEventListener(
        "ended",
        () => {
          try {
            audio.removeAttribute("src");
            audio.load();
          } catch {}
          if (audioRef.current === audio) audioRef.current = null;
        },
        { once: true },
      );
      await audio.play().catch(() => {});
      const label = res.provider === "volcengine" ? "豆包语音 3.0" : "免费在线中文语音";
      setResult({
        ok: true,
        text: `连接成功 · ${label} · 响应延迟 ${res.ms ?? "--"}ms · 正在播放试听`,
      });
    } catch (err) {
      setResult({ ok: false, text: err.message || "试听测试失败" });
    } finally {
      setTesting(false);
    }
  }

  return (0, w.jsxs)("section", {
    className: "settings-card wl-tts-card",
    "data-testid": "wl-tts-settings",
    children: [
      (0, w.jsxs)("div", {
        className: "settings-title",
        children: [
          (0, w.jsx)("span", { className: "model-logo", children: (0, w.jsx)(Ko, { size: 18 }) }),
          (0, w.jsx)("h2", { children: "配音与同步" }),
          (0, w.jsx)("span", {
            className: `connection-dot ${isDoubaoReady || savedTts.provider === "auto" ? "connected" : ""}`,
            children: isDoubaoReady ? "豆包已就绪" : savedTts.provider === "volcengine" ? "待填写 API Key" : "免费语音",
          }),
        ],
      }),
      (0, w.jsxs)("div", {
        className: "provider-options",
        role: "group",
        "aria-label": "配音服务",
        children: [
          (0, w.jsx)("button", {
            type: "button",
            className: !isVolc ? "active" : "",
            "data-testid": "wl-tts-provider-auto",
            "aria-pressed": !isVolc,
            onClick: () => patch({ provider: "auto" }),
            children: (0, w.jsxs)("div", {
              children: ["免费内置语音", (0, w.jsx)("small", { children: "自动选用可用的中文语音" })],
            }),
          }),
          (0, w.jsx)("button", {
            type: "button",
            className: isVolc ? "active" : "",
            "data-testid": "wl-tts-provider-volc",
            "aria-pressed": isVolc,
            onClick: () => patch({ provider: "volcengine" }),
            children: (0, w.jsxs)("div", {
              children: ["豆包语音合成大模型 3.0", (0, w.jsx)("small", { children: "使用火山引擎 API Key" })],
            }),
          }),
        ],
      }),
      isVolc && (0, w.jsxs)("div", {
        className: "wl-tts-volc-form",
        children: [
          (0, w.jsxs)("div", {
            className: "wl-tts-row",
            children: [
              (0, w.jsxs)("label", {
                className: "field",
                children: [
                  "X-Api-Key",
                  (0, w.jsxs)("div", {
                    className: "key-input",
                    children: [
                      (0, w.jsx)("input", {
                        value: draft.apiKey,
                        type: showKey ? "text" : "password",
                        onChange: (ev) => patch({ apiKey: ev.target.value }),
                        autoComplete: "off",
                        placeholder: "火山引擎 API Key",
                        spellCheck: false,
                      }),
                      (0, w.jsx)(et, {
                        label: showKey ? "隐藏密钥" : "显示密钥",
                        onClick: () => setShowKey((v) => !v),
                        children: (0, w.jsx)(showKey ? Vo : Tl, { size: 16 }),
                      }),
                    ],
                  }),
                ],
              }),
              (0, w.jsxs)("label", {
                className: "field",
                children: [
                  "音色",
                  (0, w.jsxs)("select", {
                    value: isCustomVoice ? "__custom__" : draft.voiceId,
                    onChange: (ev) => {
                      if (ev.target.value !== "__custom__") patch({ voiceId: ev.target.value });
                    },
                    children: [
                      WL_DOUBAO3_VOICES.map((v) =>
                        (0, w.jsx)("option", { value: v.id, children: v.label }, v.id),
                      ),
                      isCustomVoice && (0, w.jsx)("option", { value: "__custom__", children: "自定义 3.0 音色" }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, w.jsxs)("details", {
            className: "wl-tts-advanced",
            children: [
              (0, w.jsx)("summary", { children: "高级选项" }),
              (0, w.jsxs)("div", {
                className: "wl-tts-row",
                children: [
                  (0, w.jsxs)("label", {
                    className: "field",
                    children: ["自定义音色 ID", (0, w.jsx)("input", {
                      value: draft.voiceId,
                      onChange: (ev) => patch({ voiceId: ev.target.value }),
                      spellCheck: false,
                    })],
                  }),
                  (0, w.jsxs)("label", {
                    className: "field",
                    children: ["表达风格", (0, w.jsx)("input", {
                      value: draft.instructions,
                      onChange: (ev) => patch({ instructions: ev.target.value }),
                      placeholder: "例如：温和自然的解说",
                      spellCheck: false,
                    })],
                  }),
                  (0, w.jsxs)("label", {
                    className: "field",
                    children: ["服务域名", (0, w.jsx)("input", {
                      value: draft.endpoint,
                      onChange: (ev) => patch({ endpoint: ev.target.value }),
                      placeholder: WL_DEFAULT_TTS.endpoint,
                      spellCheck: false,
                    })],
                  }),
                ],
              }),
            ],
          }),
          (0, w.jsxs)("a", {
            className: "text-link wl-tts-voices-link",
            href: "https://docs.volcengine.com/docs/doubao-voice/voice-list-3-0-1?lang=zh",
            target: "_blank",
            rel: "noreferrer",
            children: ["试听更多豆包音色", (0, w.jsx)(bt, { size: 12 })],
          }),
        ],
      }),
      (0, w.jsxs)("div", {
        className: "wl-tts-row wl-tts-playback",
        children: [
          (0, w.jsxs)("label", {
            className: "field",
            children: [
              "配音同步方式",
              (0, w.jsx)("select", {
                value: draft.syncMode,
                onChange: (ev) => patch({ syncMode: ev.target.value }),
                children: WL_TTS_SYNC_MODES.map((wlMode) =>
                  (0, w.jsx)("option", { value: wlMode.id, children: wlMode.title }, wlMode.id)),
              }),
              (0, w.jsx)("small", { children: WL_TTS_SYNC_MODES.find((wlMode) => wlMode.id === draft.syncMode)?.desc }),
            ],
          }),
          (0, w.jsx)(at, {
            label: "配音基准语速",
            value: draft.speed,
            min: 0.8,
            max: 1.6,
            step: 0.05,
            unit: "x",
            onChange: (val) => patch({ speed: val }),
          }),
        ],
      }),
      result && (0, w.jsx)("div", {
        className: `model-result ${result.ok ? "success" : ""}`,
        role: "status",
        children: result.text,
      }),
      (0, w.jsxs)("div", {
        className: "model-buttons",
        children: [
          (0, w.jsxs)("button", {
            type: "button",
            className: "button-secondary",
            "data-testid": "wl-tts-test-btn",
            onClick: handleTest,
            disabled: testing || saving,
            children: [
              testing ? (0, w.jsx)(Oa, { size: 15, className: "spin" }) : (0, w.jsx)(Pe, { size: 15 }),
              "试听配音",
            ],
          }),
          (0, w.jsxs)("button", {
            type: "button",
            className: "button-primary",
            "data-testid": "wl-tts-save-btn",
            onClick: handleSave,
            disabled: !wlFields.length || testing || saving,
            children: [
              saving ? (0, w.jsx)(Oa, { size: 15, className: "spin" }) : (0, w.jsx)(Qe, { size: 16 }),
              "保存配音设置",
            ],
          }),
        ],
      }),
    ],
  });
}
/* Wordlight TTS settings card v1 end */
