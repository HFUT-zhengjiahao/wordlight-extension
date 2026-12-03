/* Wordlight sidebar resize handle */
function WlPanelResizeHandle({ width, rootRef, layout, enabled, onCommit }) {
  const dragRef = (0, w.useRef)(null);
  const [dragging, setDragging] = (0, w.useState)(false);
  const clampW = (v) => Math.min(520, Math.max(330, Math.round(v)));
  return (0, y.jsx)("div", {
    className: `wl-resize-rail${dragging ? " is-dragging" : ""}`,
    role: "separator",
    "aria-orientation": "vertical",
    "aria-label": "左右拖动调整侧栏宽度，双击恢复默认宽度",
    title: "拖动调整侧栏宽度 · 双击恢复默认",
    onPointerDown: (ev) => {
      if (ev.button !== 0) return;
      ev.preventDefault();
      ev.stopPropagation();
      dragRef.current = { startX: ev.clientX, startW: width, curW: width };
      setDragging(true);
      ev.currentTarget.setPointerCapture(ev.pointerId);
    },
    onPointerMove: (ev) => {
      const d = dragRef.current;
      if (!d) return;
      ev.preventDefault();
      const nextW = clampW(d.startW + (d.startX - ev.clientX));
      if (nextW !== d.curW) {
        d.curW = nextW;
        rootRef.current?.style.setProperty("--panel-width", `${nextW}px`);
        layout?.set(true, nextW, enabled);
      }
    },
    onPointerUp: (ev) => {
      const d = dragRef.current;
      if (!d) return;
      dragRef.current = null;
      setDragging(false);
      try { ev.currentTarget.releasePointerCapture(ev.pointerId); } catch {}
      if (d.curW !== d.startW) onCommit(d.curW);
    },
    onPointerCancel: () => {
      const d = dragRef.current;
      dragRef.current = null;
      setDragging(false);
      if (d) {
        rootRef.current?.style.setProperty("--panel-width", `${d.startW}px`);
        layout?.set(true, d.startW, enabled);
      }
    },
    onDoubleClick: (ev) => {
      ev.stopPropagation();
      rootRef.current?.style.setProperty("--panel-width", "390px");
      layout?.set(true, 390, enabled);
      onCommit(390);
    },
  });
}
/* Wordlight sidebar resize handle end */
