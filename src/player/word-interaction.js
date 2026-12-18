/* The player is a portal in a second shadow root. Bind inside both roots so
   pointer targets are word buttons, not retargeted shadow hosts. */
function wlBindWordInteractions({
  sidebar, player, captionHover, controller, showWord, hideWord, clearCard,
  keepCard, getCue, selectPhrase, suppressClick, events = window,
}) {
  const roots = [...new Set([sidebar, player].filter(Boolean))];
  let drag = null, lastWord = null, leaveTimer = 0;
  const inCaption = (el) =>
    !!el?.closest?.(".caption-anchor .word-token, .caption-anchor .hover-card");

  function leaveCaption() {
    clearTimeout(leaveTimer);
    leaveTimer = setTimeout(() => {
      captionHover.current = false;
      controller.update();
    }, 120);
  }

  function clearDrag() {
    drag?.scope.querySelectorAll(".is-phrase-picking").forEach((el) =>
      el.classList.remove("is-phrase-picking"));
    drag = null;
  }

  function down(e) {
    if (e.button !== 0 || e.shiftKey || e.isPrimary === false) return;
    const word = e.target.closest?.(".word-token");
    const scope = word?.closest(".caption-line.original-line, .cue-original");
    if (!scope) return;
    clearDrag();
    const start = Number(word.dataset.tokenIdx);
    drag = { id: e.pointerId, cueId: word.dataset.cueId, start, end: start, scope };
  }

  function move(e) {
    const target = e.target;
    if (inCaption(target)) {
      clearTimeout(leaveTimer);
      captionHover.current = true;
    }
    const word = target.closest?.(".word-token");
    if (drag) {
      if (e.pointerId !== drag.id || !word || !drag.scope.contains(word) ||
          word.dataset.cueId !== drag.cueId) return;
      const end = Number(word.dataset.tokenIdx);
      if (drag.end === end) return;
      drag.end = end;
      lastWord = null;
      clearCard();
      const lo = Math.min(drag.start, end), hi = Math.max(drag.start, end);
      drag.scope.querySelectorAll(".word-token").forEach((button) => {
        const i = Number(button.dataset.tokenIdx);
        button.classList.toggle("is-phrase-picking", lo !== hi && i >= lo && i <= hi);
      });
      return;
    }
    if (target.closest?.(".hover-card")) {
      keepCard();
      return;
    }
    if (!word || !word.dataset.word || word === lastWord) return;
    const cue = getCue(word.dataset.cueId);
    if (cue) {
      lastWord = word;
      showWord(word.dataset.word, cue, word);
    }
  }

  function leave(e) {
    if (inCaption(e.target) && !inCaption(e.relatedTarget)) leaveCaption();
    if (drag) return;
    if (e.relatedTarget?.closest?.(".hover-card")) {
      keepCard();
      return;
    }
    if (e.target.closest?.(".word-token,.hover-card")) {
      lastWord = null;
      hideWord();
    }
  }

  function up(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const { cueId, start, end, scope } = drag;
    clearDrag();
    if (start === end || !scope.isConnected) return;
    const cue = getCue(cueId);
    const phrase = cue && wlBuildPhrase(cue.text, start, end);
    if (!phrase) return;
    suppressClick.current = Date.now() + 260;
    selectPhrase(phrase, cue, scope.getBoundingClientRect());
  }
  function cancel(e) {
    if (!drag || (e.pointerId != null && e.pointerId !== drag.id)) return;
    clearDrag();
    lastWord = null;
    hideWord();
    leaveCaption();
  }

  const captureOpts = { capture: true };
  const listeners = { pointerdown: down, pointerover: move, pointermove: move, pointerout: leave };
  for (const root of roots) {
    for (const [type, fn] of Object.entries(listeners)) root.addEventListener(type, fn, captureOpts);
  }
  events.addEventListener("pointerup", up, captureOpts);
  events.addEventListener("pointercancel", cancel, captureOpts);
  events.addEventListener("blur", cancel);
  return () => {
    clearDrag();
    clearTimeout(leaveTimer);
    captionHover.current = false;
    for (const root of roots) {
      for (const [type, fn] of Object.entries(listeners)) root.removeEventListener(type, fn, captureOpts);
    }
    events.removeEventListener("pointerup", up, captureOpts);
    events.removeEventListener("pointercancel", cancel, captureOpts);
    events.removeEventListener("blur", cancel);
  };
}
