/* Local, static artwork. Keep the preview independent from playback and remote assets. */
const WlCaptionScene=va.memo(function WlCaptionScene({night}){
  const h=va.createElement;
  const pick=(light,dark)=>night?dark:light;
  const gradient=(tag,name,stops,props={})=>h(tag,{id:"wl-scene-"+name,...props},stops.map(([offset,stopColor,stopOpacity=1])=>
    h("stop",{key:offset,offset,stopColor,stopOpacity})));
  const vertical=(name,stops)=>gradient("linearGradient",name,stops,{x1:0,y1:0,x2:0,y2:1});
  const fill=name=>"url(#wl-scene-"+name+")";
  const land=(d,color,props)=>h("path",{d,fill:color,...props});
  const stars=Array.from({length:94},(_,i)=>"M"+(i*967%1193)+" "+(i*i*13%136)+"h"+(i%3+.25)).join("");
  const reflection=Array.from({length:37},(_,i)=>{
    const length=5+((i*43)%63)*(1-i/48);
    return "M"+(810+Math.sin(i*655)*i*.88-length/2)+" "+(195+i*2.4)+"h"+length;
  }).join("");
  return h("svg",{className:"wc-caption-scene",viewBox:"0 0 1200 340",preserveAspectRatio:"xMidYMid slice","aria-hidden":true},
    h("defs",null,
      vertical("sky",night?[[0,"#0e1434"],[.65,"#3b467a"],[1,"#ba91bd"]]:[[0,"#5169be"],[.41,"#9fa8e9"],[.78,"#efb6c3"],[1,"#ffd3af"]]),
      gradient("radialGradient","glow",[[0,pick("#ffdcac","#afbefe"),.78],[1,pick("#ffcea2","#697bd0"),0]]),
      vertical("lake",[[0,pick("#ffcfa7","#afa2d4")],[.27,pick("#be9cbe","#60649d")],[1,pick("#393976","#191d4c")]]),
      vertical("near",[[0,pick("#313b7f","#252657")],[1,pick("#141b46","#0b102a")]])),
    h("rect",{width:1200,height:194,fill:fill("sky")}),
    h("circle",{cx:810,cy:134,r:240,fill:fill("glow"),opacity:night ? .42 : 1}),
    night&&land(stars,"none",{stroke:"#fff",strokeWidth:1.1,opacity:.58,strokeLinecap:"round"}),
    h("circle",{cx:810,cy:129,r:night?19:25,fill:pick("#fff5d9","#fffbe7")}),
    land("M0 124L153 106 246 126 323 113 365 124 414 122 471 143 539 149 567 144 655 169 696 172 750 183 830 179 910 160 981 143 1200 135V200H0Z",pick("#b488b4","#68639a")),
    land("M0 74L124 106 159 103 215 106 288 131 331 139 380 146 416 141 449 143 522 156 646 178 703 194H0Z",pick("#7379b2","#41457b")),
    land("M825 196L910 166 944 161 977 146 1027 136 1126 85 1200 60V200Z",pick("#856eaa","#424379")),
    h("rect",{x:0,y:193,width:1200,height:147,fill:fill("lake")}),
    land(reflection,"none",{stroke:pick("#ffdeb0","#cfcbf4"),strokeWidth:1.7,opacity:.83}),
    land("M1200 86Q1100 116 1067 145L1008 163 970 178 946 189 876 199 961 205 1200 217ZM0 104L147 128 235 150 356 158 440 184 585 200 289 207 0 245Z",pick("#525993","#303364")),
    land("M0 87Q97 95 195 143T372 203Q520 226 621 256L394 275 0 307ZM1200 123Q1137 138 1108 172T1010 211L875 233 1018 244 1200 262Z",pick("#3b437f","#292853")),
    land("M0 163Q124 221 267 241T502 289Q670 320 818 293T1022 251Q1108 237 1200 183V340H0Z",fill("near")),
    land("M0 230Q170 247 301 293T563 340H0ZM1200 250Q1060 301 1024 303L817 340H1200Z",pick("#141b42","#0b0e24")),
    land("M613 77q8 0 12 5 4-6 12-7M579 89q6-1 10 4 2-4 8-5M660 62q5-1 8 3 2-4 8-5","none",{stroke:pick("#393d70","#a8a9dc"),strokeWidth:2.2,strokeLinecap:"round"}));
});
function WlCaptionPreview({settings:t,home=false}){
  const h=va.createElement;
  return h("div",{className:"wc-caption-preview"},
    h(WlCaptionScene,{night:t.uiTheme==="dark"}),
    h("div",{className:"wc-scene-bar"},
      h("span",null,h(WlNavIcon,{name:"subtitles",size:16}),t.showCaptions?"字幕预览":"仅预览 · 字幕已关闭"),
      home&&h("a",{href:Eu("demo.html"),target:"_blank",rel:"noreferrer"},"练习视频",h(WlNavIcon,{name:"jump",size:14}))),
    h("div",{className:"caption-stage","data-background":"cinema",
      style:{...wlCaptionVars(t),"--raise":Math.pow(Math.min(t.subtitleBottom/480,1),.67)}},
      h("div",{className:"caption-content"},
        h("div",{className:"caption-line original-line",lang:"en"},"Every detail tells a story."),
        t.showTranslation&&h("div",{className:"caption-line translated-line"},"每个细节，都有故事。"))));
}
