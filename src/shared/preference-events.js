/* Send only changed key names across extension boundaries, never settings values. */
function wlObservePreferences(listener) {
  if ({{EXT}} && location.protocol !== "chrome-extension:") {
    const receive = (msg, sender) => {
      if (sender.id === chrome.runtime.id && msg.type === "wordlight:changed") listener(msg.changed);
    };
    chrome.runtime.onMessage.addListener(receive);
    return () => chrome.runtime.onMessage.removeListener(receive);
  }
  if ({{EXT}}) {
    const receive = (updates, area) => {
      if (area !== "local") return;
      const changed = ["settings","words"].filter(key => key in updates);
      if (changed.length) listener(changed);
    };
    chrome.storage.onChanged.addListener(receive);
    return () => chrome.storage.onChanged.removeListener(receive);
  }
  const receive = event => {
    const key = event.type === "storage" ? event.key?.replace("wordlight:","") : event.detail?.key;
    if (!key) listener();
    else if (key === "settings" || key === "words") listener([key]);
  };
  window.addEventListener("storage", receive);
  window.addEventListener("wordlight-storage", receive);
  return () => {
    window.removeEventListener("storage", receive);
    window.removeEventListener("wordlight-storage", receive);
  };
}
