/* Shared by the YouTube and practice players. Keep color changes on the video. */
const wlCinemaPairs=[
  ["白字黑边","#ffffff","#000000"],["黄字黑边","#ffe066","#000000"],
  ["白字金边","#ffffff","#e09f00"],["白字蓝边","#ffffff","#1d4ed8"],["白字红边","#ffffff","#b91c1c"]
];
const wlCinemaInk=[["纯白","#ffffff"],["明黄","#ffe066"],["象牙白","#f5f0dc"],["浅蓝","#bae6fd"],["墨黑","#181c1a"]];
const wlCinemaStroke=[["纯黑","#000000"],["金黄","#e09f00"],["靛蓝","#1d4ed8"],["深红","#b91c1c"],["墨绿","#166534"]];

function wlQuickIcon(d,size=16){
  return w.createElement("svg",{width:size,height:size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",
    strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true},w.createElement("path",{d}));
}

function WlQuickCinema({settings:t,update,preview}){
  const h=w.createElement;
  const pending=w.useRef(null);
  // A native color picker can send an input event for every step of a drag.
  const commit=w.useCallback(()=>{
    const draft=pending.current;
    if(!draft)return;
    clearTimeout(draft.timer);
    pending.current=null;
    preview(null);
    update(draft.patch);
  },[preview,update]);
  w.useEffect(()=>commit,[commit]);
  const sample=(key,value)=>{
    const patch={...pending.current?.patch,[key]:value};
    clearTimeout(pending.current?.timer);
    pending.current={patch,timer:setTimeout(commit,180)};
    preview(patch);
  };
  const row=(key,label,colors)=>{
    const current=t[key].toLowerCase();
    const custom=!colors.some(([,hex])=>hex===current);
    return h("div",{className:"wl-ink-row",role:"group","aria-label":label},
      h("span",null,label),
      h("div",{className:"wl-ink-dots"},colors.map(([name,hex])=>
        h("button",{key:hex,type:"button",className:"wl-ink-dot",title:name+" "+hex,
          "aria-label":label+" · "+name,"aria-pressed":current===hex,style:{"--color":hex},
          onClick:()=>update({[key]:hex})}))),
      h("label",{className:"wl-ink-custom"+(custom?" is-custom":""),title:"自定义"+label+" "+current},
        h("span",{style:{backgroundColor:current}}),"自定义",
        h("input",{type:"color","aria-label":"自定义"+label,value:current,
          onChange:e=>sample(key,e.target.value),onBlur:commit})));
  };
  return h("section",{className:"wl-ink-panel","aria-label":"字幕配色",onPointerDownCapture:commit},
    h("div",{className:"wl-ink-head"},
      h("strong",null,"字幕配色"),
      h("button",{type:"button",className:"wl-ink-reset",title:"恢复白字、黑边和默认描边粗细",
        onClick:()=>update({cinemaTextColor:"#ffffff",cinemaOutlineColor:"#000000",cinemaOutlineWidth:3.2})},
        wlQuickIcon("M3 4v6h6M3.4 10a9 9 0 1 1 2.1 8",14),"恢复默认")),
    h("div",{className:"wl-ink-pairs",role:"group","aria-label":"常用字幕配色"},
      wlCinemaPairs.map(([label,ink,edge])=>h("button",{type:"button",key:label,title:label,
        "aria-label":label,"aria-pressed":t.cinemaTextColor.toLowerCase()===ink&&t.cinemaOutlineColor.toLowerCase()===edge,
        onClick:()=>update({cinemaTextColor:ink,cinemaOutlineColor:edge})},
        h("span",{style:{color:ink,WebkitTextStroke:"2.6px "+edge}},"Aa")))),
    row("cinemaTextColor","文字颜色",wlCinemaInk),
    row("cinemaOutlineColor","描边颜色",wlCinemaStroke));
}

/* The compact editor leaves the video visible while changing captions. */
function WlQuickAppearance({settings:t,update,preview,menuRef,close,openPage,position,maxBottom,transport,onRate}){
  const h=w.createElement;
  const [page,select]=w.useState("captions");
  const range=({field,...rest})=>h(WlCaptionRange,{field,key:field,value:t[field],update,preview,...rest});
  const slider=(field,label,min,max,value=t[field])=>range({field,label,min,max,value});
  const onArrow=ev=>{
    const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[ev.key];
    if(!delta)return;
    const choices=Array.from(ev.currentTarget.querySelectorAll('[role="radio"]'));
    const active=choices.indexOf(ev.target);
    if(active<0)return;
    ev.preventDefault();
    ev.stopPropagation();
    const next=choices[(active+delta+choices.length)%choices.length];
    next.focus();
    next.click();
  };
  const group=(title,choices)=>h("div",{className:"theme-picker"},h("span",null,title),
    h("div",{role:"radiogroup","aria-label":title,onKeyDown:onArrow},choices.map(([label,on,action])=>h("button",{
      key:label,type:"button",role:"radio","aria-checked":on,tabIndex:on?0:-1,className:on?"selected":"",onClick:()=>{if(!on)action()}
    },label))));
  const toggle=(field,label,key)=>h("button",{type:"button",className:"wl-quick-switch",role:"switch",
    "aria-label":label,"aria-checked":!!t[field],onClick:()=>update({[field]:!t[field]})},
    label,key&&h("kbd",null,key),h("i",{"aria-hidden":true}));
  const link=(id,label)=>h("button",{className:"wl-quick-link",type:"button",onClick:()=>openPage(id)},
    label,wlQuickIcon("M6 18 18 6M6 6h12v12",14));
  const captions=page==="captions";
  return h("div",{className:"appearance-popover wl-quick",ref:menuRef,role:"dialog","aria-label":"快速设置",
    onKeyDown:ev=>{if(ev.key==="Escape"){ev.stopPropagation();close()}}},
    h("div",{className:"wl-quick-header"},
      h("div",{className:"wl-quick-groups",role:"group","aria-label":"快速设置"},
        [["captions","电影字幕"],["play","播放与显示"]].map(([id,label])=>
          h("button",{key:id,type:"button","aria-pressed":id===page,onClick:()=>{
            select(id);
            if(menuRef.current)menuRef.current.scrollTop=0;
          }},label))),
      h("button",{type:"button",className:"wl-quick-close","aria-label":"关闭快速设置",onClick:close},wlQuickIcon("M6 6l12 12M6 18 18 6",18))),
    captions?h("div",{className:"wl-quick-captions"},
      group("字幕显示",[
        ["双语",t.showCaptions&&t.showTranslation,()=>update({showCaptions:true,showTranslation:true})],
        ["仅原文",t.showCaptions&&!t.showTranslation,()=>update({showCaptions:true,showTranslation:false})],
        ["关闭",!t.showCaptions,()=>update({showCaptions:false})]]),
      h(WlQuickCinema,{settings:t,update,preview}),
      range({field:"cinemaOutlineWidth",label:"描边粗细",min:0,max:8,step:.2}),
      t.cinemaOutlineWidth===0&&h("div",{className:"wl-quick-outline-off"},
        "描边已关闭，颜色会保留",h("button",{type:"button",className:"wl-quick-link",
          onClick:()=>update({cinemaOutlineWidth:3.2})},"开启描边")),
      h("div",{className:"wl-quick-sizes"},
        slider("originalSize","原文字号",16,44),
        slider("translatedSize","译文字号",12,32),
        slider("subtitleBottom","距视频底部",0,maxBottom,position))):
    h("div",{className:"wl-quick-play"},transport,
      t.speed.enabled?h("div",{className:"wl-quick-speed",role:"group","aria-label":"播放倍速"},
        h("div",null,"播放倍速",h("strong",null,t.speed.baseSpeed+"×")),
        h("div",null,[.75,1,1.25,1.5,2].map(rate=>h("button",{type:"button",key:rate,
          "aria-pressed":t.speed.baseSpeed===rate,onClick:()=>onRate(rate)},rate+"×")))):
        h("button",{className:"wl-quick-link",type:"button",onClick:()=>update({speed:{...t.speed,enabled:true}})},"启用倍速控制"),
      h("div",{className:"wl-quick-study"},
        toggle("autoPause","句末暂停","Q"),toggle("loop","单句循环","L"),toggle("hoverPause","悬停查词时句末暂停")),
      group("显示模式",[["浅色",t.uiTheme==="light",()=>update({uiTheme:"light"})],["深色",t.uiTheme==="dark",()=>update({uiTheme:"dark"})]]),
      group("播放控制栏",[["底置独立",t.bottomControls!==false,()=>update({bottomControls:!0})],
        ["页面原生",t.bottomControls===false,()=>update({bottomControls:!1})]])),
    h("div",{className:"wl-quick-links"},
      captions?link("fonts","字体与配色"):link("playback","播放与快捷键"),link("settings","全部设置")));
}
