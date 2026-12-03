/* Wordlight speed UI components */
var WL_SPEED_PRESETS=[0.75,0.85,1,1.25,1.5,1.75,2,2.5];
var WL_BOOST_PRESETS=[1.5,2,2.5,3];
function WlSpeedHud({hud}){
  if(!hud)return null;
  let pct=hud.rate?Math.min(100,Math.max(0,((hud.rate-0.5)/2.5)*100)):0;
  return(0,y.jsxs)("div",{className:"wl-speed-hud","data-mode":hud.kind,role:"status","aria-live":"polite",children:[
    hud.kind==="boost"&&(0,y.jsxs)(y.Fragment,{children:[
      (0,y.jsxs)("span",{className:"wl-hud-chevrons","aria-hidden":"true",children:[
        (0,y.jsx)("svg",{width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:2.1,strokeLinecap:"round",strokeLinejoin:"round",children:(0,y.jsx)("path",{d:"M3.5 3.5L8 8l-4.5 4.5M9 3.5L13.5 8 9 12.5"})})
      ]}),
      (0,y.jsx)("strong",{className:"wl-hud-rate",children:{{FMT_FN}}(hud.rate)}),
      (0,y.jsx)("span",{className:"wl-hud-label",children:hud.label||"倍速中"})
    ]}),
    hud.kind==="rate"&&(0,y.jsxs)("div",{className:"wl-hud-rate-wrap",children:[
      (0,y.jsxs)("div",{className:"wl-hud-rate-top",children:[
        (0,y.jsx)("svg",{width:13,height:13,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round",className:"wl-hud-gauge","aria-hidden":"true",children:(0,y.jsx)("path",{d:"M2.5 11a6 6 0 1 1 11 0M8 10.5l2.8-3.4"})}),
        (0,y.jsx)("strong",{className:"wl-hud-rate",children:{{FMT_FN}}(hud.rate)}),
        hud.label&&(0,y.jsx)("span",{className:"wl-hud-label",children:hud.label})
      ]}),
      (0,y.jsx)("div",{className:"wl-hud-bar",children:(0,y.jsx)("span",{style:{width:`${pct}%`}})})
    ]}),
    hud.kind==="action"&&(0,y.jsx)("span",{className:"wl-hud-action",children:hud.text})
  ]});
}
function WlSpeedPopover({speed,liveRate,boosting,popoverRef,onSelectRate,onStep,onReset,onPatchSpeed,onOpenSettings,onClose}){
  let activeRate=Number(speed.baseSpeed)||1;
  let sliderVal=Math.min(3.5,Math.max(0.5,activeRate));
  let isNormal=Math.abs(activeRate-1)<0.001;
  let keySym=wlBoostKeySymbol(speed.boostKey);
  return(0,y.jsxs)("div",{className:"wl-speed-popover",ref:popoverRef,role:"dialog","aria-label":"播放倍速控制",children:[
    (0,y.jsxs)("div",{className:"wl-sp-head",children:[
      (0,y.jsxs)("div",{className:"wl-sp-title-group",children:[
        (0,y.jsx)("span",{className:"wl-sp-kicker",children:"播放倍速"}),
        (0,y.jsx)("strong",{className:"wl-sp-readout",children:{{FMT_FN}}(boosting?liveRate:activeRate)}),
        boosting?(0,y.jsx)("span",{className:"wl-sp-badge is-boost",children:"长按加速中"}):isNormal?(0,y.jsx)("span",{className:"wl-sp-badge",children:"原速"}):(0,y.jsx)("span",{className:"wl-sp-badge is-custom",children:"自定义"})
      ]}),
      (0,y.jsxs)("div",{className:"wl-sp-head-actions",children:[
        !isNormal&&(0,y.jsx)("button",{type:"button",className:"wl-sp-reset",onClick:onReset,children:"恢复 1.0x"}),
        (0,y.jsx)("button",{type:"button",className:"wl-sp-close","aria-label":"关闭倍速面板",onClick:onClose,children:(0,y.jsx)({{CLOSE_ICON}},{size:14})})
      ]})
    ]}),
    (0,y.jsx)("div",{className:"wl-sp-presets",role:"group","aria-label":"常用倍速",children:WL_SPEED_PRESETS.map(r=>{
      let selected=Math.abs(activeRate-r)<0.005;
      return(0,y.jsx)("button",{type:"button",className:`wl-sp-chip${selected?" is-active":""}`,onClick:()=>onSelectRate(r),children:{{FMT_FN}}(r)},r);
    })}),
    (0,y.jsxs)("div",{className:"wl-sp-stepper",children:[
      (0,y.jsx)("button",{type:"button",className:"wl-sp-step-btn",title:`减速 -${speed.stepRate}x (-)`,"aria-label":"减速",onClick:()=>onStep(-1),children:"−"}),
      (0,y.jsxs)("div",{className:"wl-sp-slider-wrap",children:[
        (0,y.jsx)("input",{type:"range",className:"wl-sp-slider","aria-label":"精细调节倍速",min:0.5,max:3.5,step:0.05,value:sliderVal,onChange:ev=>onSelectRate(Number(ev.target.value),!0)}),
        (0,y.jsxs)("div",{className:"wl-sp-scale",children:[
          (0,y.jsx)("span",{children:"0.5x"}),
          (0,y.jsx)("span",{children:"1.5x"}),
          (0,y.jsx)("span",{children:"2.5x"}),
          (0,y.jsx)("span",{children:"3.5x"})
        ]})
      ]}),
      (0,y.jsx)("button",{type:"button",className:"wl-sp-step-btn",title:`加速 +${speed.stepRate}x (=)`,"aria-label":"加速",onClick:()=>onStep(1),children:"+"})
    ]}),
    (0,y.jsxs)("div",{className:"wl-sp-boost-box",children:[
      (0,y.jsxs)("div",{className:"wl-sp-boost-head",children:[
        (0,y.jsxs)("span",{className:"wl-sp-boost-label",children:["长按 ",(0,y.jsx)("kbd",{children:keySym})," 临时加速"]}),
        (0,y.jsx)("button",{type:"button",role:"switch","aria-checked":!!speed.enabled,className:`wl-sp-switch${speed.enabled?" is-on":""}`,onClick:()=>onPatchSpeed({enabled:!speed.enabled}),children:(0,y.jsx)("span",{})})
      ]}),
      (0,y.jsx)("div",{className:`wl-sp-boost-chips${speed.enabled?"":" is-dim"}`,children:WL_BOOST_PRESETS.map(r=>{
        let active=Math.abs((speed.boostSpeed||2)-r)<0.005;
        return(0,y.jsx)("button",{type:"button",disabled:!speed.enabled,className:`wl-sp-bchip${active?" is-active":""}`,onClick:()=>onPatchSpeed({boostSpeed:r}),children:{{FMT_FN}}(r)},r);
      })})
    ]}),
    (0,y.jsxs)("div",{className:"wl-sp-foot",children:[
      (0,y.jsxs)("span",{children:[(0,y.jsx)("kbd",{children:"1"})," 切原速 · ",(0,y.jsx)("kbd",{children:"-/="})," 微调"]}),
      (0,y.jsx)("button",{type:"button",className:"wl-sp-more",onClick:onOpenSettings,children:"更多倍速设置 →"})
    ]})
  ]});
}
/* Wordlight speed UI components end */
