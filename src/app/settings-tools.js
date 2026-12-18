const wlSettingsSymbols={
  find:"M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2.2 5.3L21 21",
  sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  moon:"M20.5 14A9 9 0 0 1 10 3.5a9 9 0 1 0 10.5 10.5Z",
  originalSize:"M2 18l5-12 5 12M4 14h6M15 11c4-2 6-1 6 3v4m0-4q-8-1-6 3 2 3 6-1",
  translatedSize:"M12 3v18M3 7h18v9H3z",
  baseSpeed:"M2 17a10 10 0 1 1 20 0M12 15l6-7M10 16a2 2 0 1 1 4 0 2 2 0 1 1-4 0M5 18h14",
  duckVolume:"M10 4 5 9H2v6h3l5 5ZM14 8a6 6 0 0 1 0 8M17 5a10 10 0 0 1 0 14"
};
function WlSettingsIcon({name,size=18}){
  const h=va.createElement;
  return h("svg",{width:size,height:size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",
    strokeWidth:1.9,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true},h("path",{d:wlSettingsSymbols[name]}));
}
const wlSettingsSearchTerms={
  settings:"常用设置 设置首页",subtitles:"字幕 原文字号 译文字号 位置 电影 译文 描边",
  fonts:"字幕字体与配色 描边",playback:"播放与快捷键 播放倍速 播放速度 循环 暂停 快进",
  web:"网页翻译 双语 整页 悬停",model:"AI翻译 模型 服务商 接口 密钥 APIKey DeepSeek 缓存",
  dubbing:"听中文时原视频音量 配音 语音 同步 朗读 TTS 豆包",appearance:"外观 显示 布局 界面 深色 浅色 侧栏 控制栏",
  library:"我的生词本 收藏 复习 单词 导入 导出",about:"开始使用 帮助 关于 版本 更新 检查更新 GitHub Release"
};
function wlSettingsMatches(query){
  const words=query.trim().toLowerCase().split(/\s+/);
  if(!words[0])return [];
  return Object.keys(wlSettingsSearchTerms).filter(key=>words.every(word=>wlSettingsSearchTerms[key].toLowerCase().includes(word)));
}
function WlSettingsFind({navigate}){
  const h=va.createElement;
  const [query,setQuery]=va.useState(""),[index,select]=va.useState(0);
  const input=va.useRef(null);
  const matches=wlSettingsMatches(query);
  const active=!!query.trim();
  const visit=key=>{
    if(key&&navigate(key)){
      setQuery("");input.current?.blur();
    }
  };
  va.useEffect(()=>{
    const focus=e=>{
      if(e.key!=="/"||e.ctrlKey||e.altKey||e.metaKey||e.isComposing||e.target.closest("input,textarea,select,[contenteditable=true],[role=dialog]"))return;
      if(!input.current?.getClientRects().length||document.querySelector(".review-modal,.word-drawer"))return;
      e.preventDefault();input.current.focus();
    };
    document.addEventListener("keydown",focus);
    return ()=>document.removeEventListener("keydown",focus);
  },[]);
  return h("div",{className:"wc-find",onBlur:e=>{if(!e.currentTarget.contains(e.relatedTarget))setQuery("")}},
    h("div",{className:"wc-find-box"},h(WlSettingsIcon,{name:"find",size:16}),
      h("input",{type:"search",ref:input,role:"combobox","aria-label":"搜索设置",placeholder:"搜索设置",
        autoComplete:"off","aria-controls":"wc-options","aria-expanded":active,
        "aria-activedescendant":active&&matches[index]?"wc-hit-"+matches[index]:undefined,
        value:query,onChange:e=>{setQuery(e.target.value);select(0)},onKeyDown:e=>{
          if(e.nativeEvent.isComposing)return;
          if(e.key==="Escape"){e.preventDefault();setQuery("");return}
          if(!active||!matches.length)return;
          if(e.key==="Enter"){e.preventDefault();visit(matches[index]);return}
          if(e.key==="ArrowDown"||e.key==="ArrowUp"){
            e.preventDefault();
            const next=(index+(e.key==="ArrowDown"?1:-1)+matches.length)%matches.length;
            select(next);
            document.getElementById("wc-hit-"+matches[next])?.scrollIntoView({block:"nearest"});
          }
        }}),!query&&h("span",{"aria-hidden":true},"/")),
    h("div",{className:"wc-hits",role:"listbox",id:"wc-options",hidden:!active,"aria-label":"设置入口"},
      matches.length?matches.map((key,i)=>h("button",{type:"button",key,id:"wc-hit-"+key,role:"option",
        "aria-selected":i===index,tabIndex:-1,onMouseDown:e=>e.preventDefault(),onClick:()=>visit(key)},
        h(WlNavIcon,{name:key==="fonts"?"subtitles":key,size:15}),key==="fonts"?"字幕字体与配色":wlSettingsLinks[key][0])):
      h("span",{role:"status"},"未找到相关设置")));
}
function WlSettingsHome({settings,update,navigate}){
  const h=va.createElement;
  const [draft,preview]=va.useState(null);
  const t={...settings,baseSpeed:settings.speed.baseSpeed,duckVolume:settings.tts.duckVolume,...draft};
  const save=patch=>update("baseSpeed" in patch?{speed:patch}:"duckVolume" in patch?{tts:patch}:patch);
  const control=(field,label,min,max,step=1,unit=" px")=>h("div",{className:"wc-level","data-field":field},
    h(WlSettingsIcon,{name:field,size:19}),h(WlCaptionRange,{field,label,min,max,step,unit,value:t[field],preview,update:save}));
  const link=(key,label)=>h("button",{type:"button","data-page":key,onClick:()=>navigate(key)},
    label,h(WlNavIcon,{name:"next",size:14}));
  const group=(title,action,...sliders)=>h("section",{className:"wc-home-group","aria-label":title},
    h("header",null,h("h2",null,title),action),h("div",{className:"wc-levels"},...sliders));
  return h("div",{className:"wc-home"},
    h("div",{className:"wc-film-card"},
      h(WlCaptionPreview,{settings:t,home:true}),
      group("电影字幕",link("subtitles","字幕设置"),
        control("originalSize","原文字号",16,44),control("translatedSize","译文字号",12,32))),
    group("播放与收听",h("div",null,link("playback","播放设置"),link("dubbing","听中文")),
      control("baseSpeed","播放倍速",.25,Math.max(4,settings.speed.baseSpeed),.05,"×"),
      control("duckVolume","听中文时原视频音量",0,100,1,"%")));
}
