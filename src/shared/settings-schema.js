/* Wordlight settings schema */
var {{DEFAULTS_VAR}}={enabled:!0,uiTheme:"light",uiPalette:"cobalt",vocabularySize:3500,highlightUnknown:!1,hoverPause:!0,autoPause:!1,loop:!1,originalFont:"system-ui",translatedFont:"system-ui",originalSize:26,translatedSize:17,originalWeight:500,translatedWeight:400,unknownHighlightColor:"#e0ca86",savedHighlightColor:"#d6b8ec",cinemaTextColor:"#ffffff",cinemaOutlineColor:"#000000",cinemaOutlineWidth:3.2,captionBackground:"cinema",subtitleBottom:68,showCaptions:!0,bottomControls:!0,showTranslation:!0,translationSource:"native",translationStyle:"natural",sidebarWidth:390,speed:{enabled:!0,boostKey:"ArrowRight",boostSpeed:2,longPressMs:180,digits:!0,digitsRequireModifier:!1,stepKeys:!0,stepRate:.25,killSpaceBoost:!0,showToast:!0,baseSpeed:1},model:{provider:"deepseek",baseUrl:"https://api.deepseek.com",model:"deepseek-flash",apiKey:"",enabled:!0,autoTranslate:!1,jsonMode:!0,temperature:.2,reasoningEffort:"none"},tts:{...WL_DEFAULT_TTS},pageTranslate:{enabled:!0,autoTranslate:!1,engine:"google",mode:"bilingual",style:"harmony",scale:94,hoverShortcut:!0}};
function {{NORM_FN}}(t){
  let e={...{{DEFAULTS_VAR}}.model,...t?.model};
  ["none","low","high","max"].includes(e.reasoningEffort)||(e.reasoningEffort="none");
  let r={...{{DEFAULTS_VAR}}.speed,...t?.speed};
  ["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"].includes(r.boostKey)||(r.boostKey={{DEFAULTS_VAR}}.speed.boostKey);
  r.enabled=!!r.enabled;
  r.boostSpeed={{CLAMP_FN}}(r.boostSpeed,.25,16);
  r.baseSpeed={{CLAMP_FN}}(r.baseSpeed,.25,16);
  r.longPressMs={{CLAMP_FN}}(Math.round(r.longPressMs)||0,0,2e3);
  r.stepRate={{CLAMP_FN}}(r.stepRate,.05,1);
  r.digits=!!r.digits;
  r.digitsRequireModifier=!!r.digitsRequireModifier;
  r.stepKeys=!!r.stepKeys;
  r.killSpaceBoost=!!r.killSpaceBoost;
  r.showToast=!!r.showToast;
  let pt={...{{DEFAULTS_VAR}}.pageTranslate,...t?.pageTranslate};
  pt.enabled=pt.enabled!==!1;
  pt.autoTranslate=pt.autoTranslate===!0;
  ["google","ai"].includes(pt.engine)||(pt.engine="google");
  ["bilingual","replace"].includes(pt.mode)||(pt.mode="bilingual");
  if(pt.style==="silk")pt.style="aurora";
  ["harmony","aurora","glass","ink","underline","highlight","vivid","mist"].includes(pt.style)||(pt.style="harmony");
  pt.scale=Math.round({{CLAMP_FN}}(Number(pt.scale??94),75,125));
  pt.hoverShortcut=pt.hoverShortcut!==!1;
  return{
    ...{{DEFAULTS_VAR}},
    ...t,
    model:e,
    speed:r,
    tts:wlNormalizeTts(t?.tts),
    pageTranslate:pt,
    uiTheme:t?.uiTheme==="dark"?"dark":"light",
    uiPalette:"cobalt",
    originalFont:{{FONT_FN}}(t?.originalFont),
    translatedFont:{{FONT_FN}}(t?.translatedFont),
    vocabularySize:{{CLAMP_FN}}(t?.vocabularySize??3500,500,3e4),
    originalSize:{{CLAMP_FN}}(t?.originalSize??26,16,44),
    translatedSize:{{CLAMP_FN}}(t?.translatedSize??17,12,32),
    originalWeight:{{CLAMP_FN}}(t?.originalWeight??500,300,800),
    translatedWeight:{{CLAMP_FN}}(t?.translatedWeight??400,300,800),
    unknownHighlightColor:{{HEX_FN}}(t?.unknownHighlightColor,"#e0ca86"),
    savedHighlightColor:{{HEX_FN}}(t?.savedHighlightColor,"#d6b8ec"),
    cinemaTextColor:{{HEX_FN}}(t?.cinemaTextColor,"#ffffff"),
    cinemaOutlineColor:{{HEX_FN}}(t?.cinemaOutlineColor,"#000000"),
    cinemaOutlineWidth:Math.round({{CLAMP_FN}}(t?.cinemaOutlineWidth??3.2,0,8)*10)/10,
    // Keep older stored settings readable, but always render the single cinema style.
    highlightUnknown:!1,captionBackground:"cinema",
    subtitleBottom:{{CLAMP_FN}}(t?.subtitleBottom??68,0,2e3),
    showCaptions:t?.showCaptions!==!1,
    bottomControls:t?.bottomControls!==!1,
    translationStyle:["literal","natural","spoken"].includes(t?.translationStyle)?t.translationStyle:"natural",
    translationSource:t?.translationSource==="ai"?"ai":"native",
    sidebarWidth:{{CLAMP_FN}}(t?.sidebarWidth??390,330,520),
  };
}
function {{SAN_FN}}(t){
  let{apiKey:e,...r}=t.model;
  return{...t,model:{...r,configured:!!e.trim()||/localhost|127\.0\.0\.1/.test(r.baseUrl)},tts:wlSanitizeTts(t.tts)};
}
function {{CLAMP_FN}}(t,e,r){return Number.isFinite(t)?Math.min(r,Math.max(e,t)):e}
function {{HEX_FN}}(t,e){return typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t)?t.toLowerCase():e}
var wlFontAliases={Georgia:"Georgia, 'Times New Roman', serif",Arial:"Arial, Helvetica, sans-serif","'PingFang SC'":"'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif","'Microsoft YaHei'":"'Microsoft YaHei', 'PingFang SC', sans-serif","'Noto Serif SC',serif":"'Wordlight Noto Serif SC', 'Songti SC', SimSun, serif"};
function {{FONT_FN}}(t){return t?.trim()?wlFontAliases[t]??t:"system-ui"}
/* Wordlight settings schema end */
