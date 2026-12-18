/* @include shared/tts-settings-norm.js */
/* @include shared/settings-schema.js {"DEFAULTS_VAR":"w","NORM_FN":"k","SAN_FN":"P","CLAMP_FN":"f","HEX_FN":"E","FONT_FN":"N"} */
function W(t,e){if(!t)return e;let r=new Map(t.contexts.map(n=>[n.id,n]));return e.contexts.forEach(n=>r.set(n.id,{...r.get(n.id),...n})),{...t,...e,createdAt:t.createdAt,contexts:[...r.values()].sort((n,o)=>o.addedAt-n.addedAt),updatedAt:Date.now()}}function y(t){if(!t||typeof t!="object")return!1;let e=t;return typeof e.id=="string"&&e.id.length>0&&e.id.length<100&&typeof e.word=="string"&&typeof e.lemma=="string"&&typeof e.definition=="string"&&typeof e.notes=="string"&&Array.isArray(e.tags)&&e.tags.every(r=>typeof r=="string")&&["learning","known","ignored"].includes(e.status)&&Number.isFinite(e.createdAt)&&Number.isFinite(e.updatedAt)&&Array.isArray(e.contexts)&&e.contexts.every(r=>typeof r.id=="string"&&typeof r.sentence=="string"&&typeof r.translation=="string"&&Number.isFinite(r.start)&&Number.isFinite(r.end)&&r.source&&typeof r.source.id=="string"&&typeof r.source.title=="string"&&typeof r.source.url=="string"&&["youtube","demo"].includes(r.source.platform))}var S=class{async get(e){return(await chrome.storage.local.get(e))[e]}async set(e,r){await chrome.storage.local.set({[e]:r})}async setMany(o){await chrome.storage.local.set(o)}async remove(e){await chrome.storage.local.remove(e)}async removeMany(k){k.length&&await chrome.storage.local.remove(k)}};
/* @include shared/storage-repo.js {"CLASS_NAME":"b","NORM_FN":"k","VALID_WORD_FN":"y","MERGE_WORD_FN":"W"} */
var g=class extends Error{constructor(r,n=!1){super(r);this.retryable=n}retryable};function F(t){let e=new URL(t.trim());if(e.protocol!=="https:"&&!(e.protocol==="http:"&&["localhost","127.0.0.1"].includes(e.hostname)))throw new g("\u6A21\u578B\u5730\u5740\u9700\u8981 HTTPS\uFF08\u672C\u673A\u670D\u52A1\u53EF\u4F7F\u7528 HTTP\uFF09");if(e.username||e.password)throw new g("\u6A21\u578B\u5730\u5740\u4E0D\u80FD\u5305\u542B\u7528\u6237\u540D\u6216\u5BC6\u7801");e.hash="",e.search="";let r=e.pathname.replace(/\/+$/,"");return e.pathname=r.endsWith("/chat/completions")?r:`${r}/chat/completions`,e.toString()}function K(t){let e=t.trim().replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/,"");try{return JSON.parse(e)}catch{throw new g("\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u6709\u6548 JSON\uFF0C\u8BF7\u91CD\u8BD5\u6216\u68C0\u67E5\u6A21\u578B\u7684 JSON \u6A21\u5F0F\u8BBE\u7F6E")}}/* @include shared/ai-translation-parser.js {"U_FN":"U"} */

/* @include shared/ai-client.js {"SSE_FN":"J","CALL_FN":"x","URL_FN":"F","ERR_CLS":"g","PARSE_FN":"K","SALVAGE_FN":"U"} */
/* @include shared/ai-translation.js {"O_FN":"O","X_FN":"x","G_FN":"g"} */
/* @include shared/ai-context-analysis.js {"FN":"j","X_FN":"x","G_FN":"g"} */
function C(t,e){return wlReadCueCache(t,e)}var T=new Map,v=new Map;function H(t,e){let n=(v.get(t)??Promise.resolve()).catch(()=>{}).then(e);v.set(t,n);let o=()=>{v.get(t)===n&&v.delete(t)};return n.then(o,o),n}function z(t){return Array.isArray(t)&&t.length<=5e4&&t.every(e=>typeof e=="string"&&e.length>0&&e.length<100)}async function R(t){return[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t)))].map(e=>e.toString(16).padStart(2,"0")).join("")}async function I(t){return R(JSON.stringify([t.provider,t.baseUrl,t.model,t.temperature,t.reasoningEffort||"none",t.jsonMode]))}
/* @include shared/zh-tts-chunks.js */
/* @include shared/online-audio-fetcher.js */
/* @include shared/page-translator.js {"AI_CALL_FN":"x"} */
/* @include shared/broker.js {"FN":"L","SAN_FN":"P","VALID_IDS_FN":"z","AI_CALL_FN":"x","MODEL_HASH_FN":"I","TEXT_HASH_FN":"R","LOOKUP_FN":"C","TR_FN":"O","POOL_VAR":"T","ANALYZE_FN":"j"} */
var B=new b(new S);
/* @include shared/extension-routing.js */
/* @include shared/update-checker.js */
const WL_CUR_VERSION = chrome.runtime.getManifest?.().version || "1.0.0";
const WL_RAW_STORE = new S;
function wlSilentUpdateCheck(force = false) {
  return wlCheckForUpdates({ currentVersion: WL_CUR_VERSION, store: WL_RAW_STORE, force }).catch(() => wlGetUpdateState(WL_RAW_STORE, WL_CUR_VERSION));
}
chrome.runtime.onInstalled?.addListener(() => { wlSilentUpdateCheck(false); });
chrome.runtime.onStartup?.addListener(() => { wlSilentUpdateCheck(false); });
chrome.storage.local.setAccessLevel({accessLevel:"TRUSTED_CONTEXTS"});chrome.storage.onChanged.addListener((t,e)=>{if(e!=="local"||!("settings"in t)&&!("words"in t))return;chrome.tabs.query({url:["https://www.youtube.com/*"]}).then(r=>Promise.allSettled(r.filter(n=>n.id!=null).map(n=>chrome.tabs.sendMessage(n.id,{type:"wordlight:changed",changed:["settings","words"].filter(key=>key in t)})))).catch(()=>{});if("settings"in t){chrome.tabs.query({}).then(r=>Promise.allSettled(r.filter(n=>n.id!=null).map(n=>chrome.tabs.sendMessage(n.id,{type:"wordlight:page-prefs-changed"})))).catch(()=>{})}});chrome.runtime.onMessage.addListener((t,e,r)=>{if(e.id!==chrome.runtime.id)return;let n=!!e.url?.startsWith(chrome.runtime.getURL("")),o=e.url?.startsWith("https://www.youtube.com/"),wOk=n||/^https?:\/\//i.test(e.url||"");if(wOk&&(t.type==="page:prefs:get"||t.type==="page:prefs:set"||t.type==="page:translate")){(async()=>{if(t.type==="page:prefs:get"){let s=await B.settings(),san=P(s);return{pageTranslate:san.pageTranslate,uiTheme:san.uiTheme,uiPalette:san.uiPalette,aiConfigured:!!san.model?.configured&&san.model?.enabled!==!1}}if(t.type==="page:prefs:set"){if(!t.patch||typeof t.patch!=="object")throw new Error("无效的网页翻译设置");let cur=await B.settings(),next=await B.setSettings({pageTranslate:{...cur.pageTranslate,...t.patch}}),san=P(next);return{pageTranslate:san.pageTranslate,uiTheme:san.uiTheme,uiPalette:san.uiPalette,aiConfigured:!!san.model?.configured&&san.model?.enabled!==!1}}let s=await B.settings();const page=new URL(e.url);
return wlTranslateWebPageBatch(s,{...t,pageScope:page.origin+page.pathname})})().then(s=>r({ok:!0,data:s})).catch(s=>r({ok:!1,error:s instanceof Error?s.message:"网页翻译失败"}));return!0}if(n&&t.type==="page:toggle-active"){chrome.tabs.query({active:!0,currentWindow:!0}).then(async tabs=>{let tab=tabs?.[0];if(!tab?.id||(tab.url&&!/^https?:\/\//i.test(tab.url)))throw new Error("当前页面不支持网页沉浸式翻译");await chrome.tabs.sendMessage(tab.id,{type:"wordlight:page-toggle"});return{ok:!0}}).then(s=>r({ok:!0,data:s})).catch(s=>r({ok:!1,error:s instanceof Error&&/不支持/.test(s.message)?s.message:"请先刷新当前网页后再试"}));return!0}if(!n&&!o){r({ok:!1,error:"\u4E0D\u53D7\u652F\u6301\u7684\u9875\u9762"});return}if(t.type==="app:open"){
  wlOpenSettingsTab(t.page).then(()=>r({ok:true}),err=>r({ok:false,error:err.message}));
  return true;
}if(n&&t.type==="update:status"){
  wlSilentUpdateCheck(false).then(data=>r({ok:true,data}),err=>r({ok:false,error:err.message}));
  return true;
}if(n&&t.type==="update:check"){
  wlSilentUpdateCheck(true).then(data=>r({ok:true,data}),err=>r({ok:false,error:err.message}));
  return true;
}if(n&&t.type==="update:dismiss"){
  wlDismissUpdate({currentVersion:WL_CUR_VERSION,store:WL_RAW_STORE,version:t.version}).then(data=>r({ok:true,data}),err=>r({ok:false,error:err.message}));
  return true;
}return L(t,B,n).then(s=>r({ok:!0,data:s})).catch(s=>r({ok:!1,error:s instanceof Error?s.message:"\u8BF7\u6C42\u5931\u8D25"})),!0});
