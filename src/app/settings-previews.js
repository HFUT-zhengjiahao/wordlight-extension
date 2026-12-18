function WlWebPreview({settings:t,update,sizeRow}) {
  const [ptTone,setPtTone]=Qd.useState(t.uiTheme);
  const ptSet=patch=>update({pageTranslate:patch});
  let pt=t.pageTranslate||{},curStyle=pt.style==="silk"?"aurora":(pt.style||"harmony"),curMode=pt.mode||"bilingual",curScale=Math.max(75,Math.min(125,Number(pt.scale??94)||94));
  let ptStyles=[
    ["harmony","极简无框","纯净素雅 · 零装饰"],
    ["highlight","暖黄荧光笔","手绘半涂荧光划重点"],
    ["aurora","极光渐变字","蓝紫粉流光彩字 · 无框"],
    ["vivid","主题引用条","粗竖条 + 鲜明色块"],
    ["glass","暖纸手账卡","米黄便签纸实卡"],
    ["underline","珊瑚波浪线","鲜明珊瑚橙波浪下划线"],
    ["ink","翡翠虚线框","青绿虚线批注框 + 宋体"],
    ["mist","雾纱盲听罩","磨砂遮罩 · 悬停显影"]
  ];
  return(0,b.jsxs)(b.Fragment,{children:[
    (0,b.jsxs)("div",{className:`wl-pt-preview is-${ptTone}`,"data-pt-style":curStyle,"data-pt-mode":curMode,"data-pt-tone":ptTone,"data-wl-pt-ignore":"",translate:"no",style:{"--wl-pt-scale":String((curScale/100).toFixed(2)),"--preview-accent":ptTone==="dark"?"#b3baff":"#484bc1"},children:[
      (0,b.jsxs)("div",{className:"wl-pt-preview-bar",children:[
        (0,b.jsxs)("span",{className:"wl-pt-preview-dots","aria-hidden":"true",children:[(0,b.jsx)("i",{}),(0,b.jsx)("i",{}),(0,b.jsx)("i",{})]}),
        (0,b.jsx)("span",{className:"wl-pt-preview-cap",children:curStyle==="mist"?"网页实时预览（悬停译文看显影效果）":"网页译文实时预览（点选即自动保存并同步各标签页）"}),
        (0,b.jsxs)("div",{className:"wl-pt-tone-toggle",children:[
          (0,b.jsx)("button",{type:"button",className:ptTone==="light"?"is-active":"",onClick:()=>setPtTone("light"),children:"浅色页"}),
          (0,b.jsx)("button",{type:"button",className:ptTone==="dark"?"is-active":"",onClick:()=>setPtTone("dark"),children:"深色页"})
        ]})
      ]}),
      (0,b.jsxs)("div",{className:"wl-pt-preview-body",children:[
        (0,b.jsxs)("div",{className:"wl-pt-pv-h",children:[
          curMode!=="replace"&&(0,b.jsx)("span",{className:"wl-pt-pv-en",children:"Designing Calm Bilingual Reading"}),
          (0,b.jsx)("span",{className:"wl-pt-pv-zh is-head",children:(0,b.jsx)("span",{className:"wl-pt-pv-text",children:"设计平静、优雅的双语阅读体验"})})
        ]}),
        (0,b.jsxs)("div",{className:"wl-pt-pv-p",children:[
          curMode!=="replace"&&(0,b.jsxs)("span",{className:"wl-pt-pv-en",children:["Press ",(0,b.jsx)("code",{children:"Option+A"})," on any foreign webpage to read smoothly without breaking the layout."]}),
          (0,b.jsx)("span",{className:"wl-pt-pv-zh is-block",children:(0,b.jsxs)("span",{className:"wl-pt-pv-text",children:["在任意外语网页按下 ",(0,b.jsx)("code",{className:"wl-pt-pv-atom",children:"Option+A"}),"，即可在不破坏原排版的前提下顺滑双语阅读。"]})})
        ]})
      ]})
    ]}),
    sizeRow,
    (0,b.jsxs)("div",{className:"wc-web-styles",children:[
      (0,b.jsxs)("div",{className:"wc-web-styles-head",children:[
        (0,b.jsx)("strong",{children:"译文排版样式"}),
        (0,b.jsx)("span",{children:(ptStyles.find(([k])=>k===curStyle)||ptStyles[0])[1]})
      ]}),
      (0,b.jsx)("div",{className:"wl-pt-style-grid",role:"radiogroup","aria-label":"网页译文样式",children:ptStyles.map(([k,name,desc])=>{
        let active=curStyle===k;
        return(0,b.jsxs)("button",{type:"button",role:"radio","aria-checked":active,className:`wl-pt-style-card${active?" is-active":""}`,onClick:()=>ptSet({style:k}),children:[
          (0,b.jsx)("span",{className:`wl-pt-swatch is-${k}`,"aria-hidden":"true",children:k==="ink"?"宋":k==="mist"?"雾":k==="aurora"?"彩":k==="underline"?"波":"译"}),
          (0,b.jsxs)("span",{className:"wl-pt-style-meta",children:[
            (0,b.jsx)("strong",{children:name}),
            (0,b.jsx)("small",{children:desc})
          ]})
        ]},k);
      })})
    ]})
  ]});
}
