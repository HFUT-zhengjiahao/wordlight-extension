/* Wordlight extension navigation and progressive player responses */
const wlAppPages = new Set(["library","settings","subtitles","fonts","playback","speed","web","model","dubbing","appearance","about"]);
let wlNavigation = Promise.resolve();
function wlOpenSettingsTab(requested) {
  const page = wlAppPages.has(requested) ? requested : "settings";
  const navigate = async () => {
    const app = chrome.runtime.getURL("app.html");
    const contexts = await chrome.runtime.getContexts({contextTypes:["TAB"]});
    const existing = contexts.find(ctx => ctx.tabId >= 0 && ctx.documentUrl?.split("#")[0] === app);
    if (existing) {
      try {
        const tab = await chrome.tabs.update(existing.tabId, {active:true});
        if (tab.windowId >= 0) await chrome.windows.update(tab.windowId, {focused:true}).catch(()=>{});
        // Ask the mounted page to navigate. Reloading the tab would erase pending key edits.
        const response = await chrome.runtime.sendMessage({type:"wordlight:navigate",tabId:existing.tabId,page}).catch(()=>null);
        if (!response?.handled) await chrome.tabs.update(existing.tabId, {url:app+"#"+page});
        return;
      } catch (error) {
        if (!/No tab with id/i.test(error.message)) throw error;
      }
    }
    await chrome.tabs.create({url:app+"#"+page});
  };
  wlNavigation = wlNavigation.then(navigate,navigate);
  return wlNavigation;
}

chrome.runtime.onConnect.addListener(port=>{
  const sender=port.sender;
  if(port.name!=="wl-player-stream" || sender?.id!==chrome.runtime.id ||
     !(sender.url?.startsWith("https://www.youtube.com/") || sender.url?.startsWith(chrome.runtime.getURL("demo.html")))) {
    port.disconnect();
    return;
  }
  let closed=false,started=false;
  port.onDisconnect.addListener(()=>{closed=true});
  const post=data=>{if(!closed)try{port.postMessage(data)}catch{closed=true}};
  port.onMessage.addListener(request=>{
    if(started || !["ai:translate","audio:fetch"].includes(request?.type))return;
    started=true;
    L(request,B,false,progress=>post({progress})).then(
      result=>post({result}),
      err=>post({error:err?.message||"请求未完成"})
    );
  });
});
