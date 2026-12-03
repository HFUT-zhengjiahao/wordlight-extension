function wlUseDubVolume(wlStoredVolume, wlSend, wlSetSettings, wlOnError) {
  const [wlPending, wlSetPending] = (0, {{REACT_NS}}.useState)(null);
  const wlWriteRef = (0, {{REACT_NS}}.useRef)(null);
  const wlSaved = wlNormalizeDuckVolume(wlStoredVolume);

  (0, {{REACT_NS}}.useEffect)(() => () => {
    const wlWrite = wlWriteRef.current;
    wlWriteRef.current = null;
    if (wlWrite?.timer) wlWrite.commit();
  }, []);

  function wlChangeVolume(wlValue) {
    const wlNext = wlNormalizeDuckVolume(wlValue);
    const wlPrevious = wlWriteRef.current;
    if (wlNext === (wlPrevious?.value ?? wlSaved)) return;
    clearTimeout(wlPrevious?.timer);

    const wlWrite = {
      value: wlNext,
      timer: null,
      async commit() {
        clearTimeout(wlWrite.timer);
        wlWrite.timer = null;
        try {
          const wlSettings = await wlSend({ type: "settings:set", patch: { tts: { duckVolume: wlNext } } });
          if (wlWriteRef.current === wlWrite) {
            wlSetSettings((wlCurrent) => ({
              ...wlCurrent,
              tts: { ...wlCurrent.tts, duckVolume: wlSettings.tts.duckVolume },
            }));
          }
        } catch (wlError) {
          if (wlWriteRef.current === wlWrite) wlOnError(wlError.message);
        } finally {
          if (wlWriteRef.current === wlWrite) {
            wlWriteRef.current = null;
            wlSetPending(null);
          }
        }
      },
    };
    wlWriteRef.current = wlWrite;
    wlSetPending(wlNext);
    wlWrite.timer = setTimeout(wlWrite.commit, 160);
  }

  return [wlPending ?? wlSaved, wlChangeVolume];
}

function WlDubVolumeSlider({ value: wlValue, onChange: wlOnChange }) {
  return (0, {{JSX_NS}}.jsxs)("div", {
    className: "wl-dub-volume-slider",
    children: [
      (0, {{JSX_NS}}.jsxs)("label", {
        children: [
          (0, {{JSX_NS}}.jsxs)("span", {
            className: "wl-dub-volume-label",
            children: ["听中文时原视频音量", (0, {{JSX_NS}}.jsx)("b", { children: `${wlValue}%` })],
          }),
          (0, {{JSX_NS}}.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: wlValue,
            "aria-label": "听中文时原视频音量",
            "aria-valuetext": `${wlValue}%`,
            onChange: (wlEvent) => wlOnChange(wlEvent.target.valueAsNumber),
          }),
        ],
      }),
      (0, {{JSX_NS}}.jsx)("div", {
        className: "wl-dub-volume-presets",
        children: [[0, "静音"], [WL_DEFAULT_TTS.duckVolume, "默认"], [100, "保留原音量"]]
          .map(([wlPercent, wlLabel]) => (0, {{JSX_NS}}.jsx)("button", {
            type: "button",
            "aria-pressed": wlValue === wlPercent,
            onClick: () => wlOnChange(wlPercent),
            children: wlLabel,
          }, wlPercent)),
      }),
    ],
  });
}
