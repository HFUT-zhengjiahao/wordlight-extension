/* Keep a theme click local to the controls. An older read must never undo a newer click. */
function wlUsePlayerPreferences(send, setSettings, setWords, ready, report) {
  const ref = w.useRef(null);
  w.useEffect(() => {
    let live = true, reads = 0, lists = 0, writes = 0;
    const fail = err => { if (live) report(err.message); };
    const refresh = (changed = ["settings","words"]) => {
      if (changed.includes("settings") && writes === 0) {
        const id = ++reads;
        send({type:"settings:get"}).then(settings => {
          if (!live || id !== reads) return;
          setSettings(settings);
          ready(true);
        }).catch(fail);
      }
      if (changed.includes("words")) {
        const id = ++lists;
        send({type:"words:list"}).then(words => {
          if (live && id === lists) setWords(words);
        }).catch(fail);
      }
    };
    ref.current = patch => {
      ++writes;
      ++reads;
      setSettings(prev => ({...prev, ...patch}));
      send({type:"settings:set",patch}).catch(fail).finally(() => {
        if (--writes === 0 && live) refresh(["settings"]);
      });
    };
    const stop = wlObservePreferences(refresh);
    refresh();
    return () => { live = false; stop(); ref.current = null; };
  }, [send, setSettings, setWords, ready, report]);
  return w.useCallback(patch => ref.current?.(patch), []);
}
