function WlDubVolumeQuick({ value: wlValue, onChange: wlOnChange, onOpenSettings: wlOnOpenSettings }) {
  const [wlOpen, wlSetOpen] = (0, w.useState)(false);
  const wlContainer = (0, w.useRef)(null);
  const wlTrigger = (0, w.useRef)(null);
  const wlId = (0, w.useId)();

  (0, w.useEffect)(() => {
    if (!wlOpen) return;
    const wlCloseOutside = (wlEvent) => {
      if (!wlEvent.composedPath().includes(wlContainer.current)) wlSetOpen(false);
    };
    const wlEscape = (wlEvent) => {
      if (wlEvent.key !== "Escape") return;
      wlSetOpen(false);
      wlTrigger.current?.focus();
    };
    document.addEventListener("pointerdown", wlCloseOutside, true);
    document.addEventListener("focusin", wlCloseOutside, true);
    document.addEventListener("keydown", wlEscape, true);
    return () => {
      document.removeEventListener("pointerdown", wlCloseOutside, true);
      document.removeEventListener("focusin", wlCloseOutside, true);
      document.removeEventListener("keydown", wlEscape, true);
    };
  }, [wlOpen]);

  return (0, y.jsxs)("div", {
    ref: wlContainer,
    className: "wl-dub-volume-quick",
    children: [
      (0, y.jsx)("button", {
        type: "button",
        ref: wlTrigger,
        className: `wl-dock-pill wl-dub-volume-trigger${wlOpen ? " is-active" : ""}`,
        title: `原视频音量 ${wlValue}%`,
        "aria-label": `调节原视频音量，当前 ${wlValue}%`,
        "aria-expanded": wlOpen,
        "aria-controls": wlOpen ? wlId : undefined,
        onClick: () => wlSetOpen((wlWasOpen) => !wlWasOpen),
        children: `${wlValue}%`,
      }),
      wlOpen && (0, y.jsxs)("div", {
        id: wlId,
        className: "wl-dub-volume-popover",
        role: "group",
        "aria-label": "原视频音量",
        onKeyDown: (wlEvent) => wlEvent.stopPropagation(),
        children: [
          (0, y.jsx)(WlDubVolumeSlider, { value: wlValue, onChange: wlOnChange }),
          (0, y.jsx)("button", {
            type: "button",
            className: "wl-dub-settings-link",
            onClick: () => {
              wlSetOpen(false);
              wlOnOpenSettings();
            },
            children: "配音设置 ↗",
          }),
        ],
      }),
    ],
  });
}
