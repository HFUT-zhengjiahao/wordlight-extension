/* Wordlight settings and library shell */
const Xx = (()=>{
  const {createElement:h,useEffect,useState,useRef}=va;
  const pages=["subtitles","playback","web","model","dubbing","appearance"];
  const menu=["settings",...pages,"library","about"];
  const names=id=>wlSettingsLinks[id][0];
  const icon=(name,size)=>h(WlNavIcon,{name,size});
  const route=()=>{
    const raw=location.hash.slice(1);
    return raw==="speed"?"playback":raw==="fonts"?"subtitles":menu.includes(raw)?raw:"settings";
  };
  function merge(base,patch){
    const next={...base,...patch};
    for(const key of ["tts","speed","model","pageTranslate"])if(patch[key])next[key]={...base[key],...patch[key]};
    return next;
  }
  function usePreferences(notify){
    const [saved,setSaved]=useState(Rl),[words,setWords]=useState([]),[ready,setReady]=useState(false);
    const [pending,setPending]=useState([]),[error,setError]=useState("");
    const version=useRef({settings:0,words:0,issued:0,applied:0});
    const refresh=async changed=>{
      const keys=Array.isArray(changed)?changed:["settings","words"];
      await Promise.all(keys.map(async key=>{
        const id=++version.current[key];
        try{
          const data=await _e(key==="settings"?{type:"settings:get",secret:true}:{type:"words:list"});
          if(version.current[key]!==id)return;
          if(key==="settings"){setSaved(data);setReady(true)}
          else setWords(data);
        }catch(err){if(version.current[key]===id)setError(err.message)}
      }));
    };
    useEffect(()=>{refresh();return wlObservePreferences(refresh)},[]);
    async function write(change){
      const order=++version.current.issued;
      ++version.current.settings;
      setPending(queue=>[...queue,{order,change}]);
      setError("");
      try{
        const result=await _e({type:"settings:set",patch:change});
        if(order>version.current.applied){
          version.current.applied=order;
          ++version.current.settings;
          setSaved(result);
        }
        return result;
      }catch(err){
        setError("保存失败，请重试");
        notify(err.message);
        throw err;
      }finally{setPending(list=>list.filter(x=>x.order!==order&&x.order>version.current.applied))}
    }
    return {settings:pending.reduce((base,x)=>merge(base,x.change),saved),words,ready,refresh,write,setSaved,
      update:patch=>write(patch).catch(()=>{}),status:error||(pending.length?"正在保存…":"已自动保存"),saving:!!pending.length};
  }
  function panel(title,...children){
    return h("section",{className:"wc-card"},title&&h("h2",null,title),...children);
  }
  function advanced(...children){
    return h("details",{className:"wc-card wc-more"},h("summary",null,"高级设置"),...children);
  }
  function row(title,note,control,props={}){
    return h("div",{className:"wc-row",...props},
      h("div",{className:"wc-label"},h("strong",null,title),note&&h("small",null,note)),
      h("div",{className:"wc-controls"},control));
  }
  function toggle(title,value,change,note){
    return row(title,note,h("input",{className:"wc-switch",type:"checkbox",role:"switch",
      "aria-label":title,checked:!!value,onChange:event=>change(event.target.checked)}));
  }
  function slider(title,value,min,max,step,unit,change,note){
    return row(title,note,h("div",{className:"wc-slider"},
      h("input",{type:"range","aria-label":title,min,max,step,value,style:{"--fill":((value-min)/(max-min)*100)+"%"},onChange:e=>change(Number(e.target.value))}),
      h("output",null,Number(value.toFixed(2))+unit)),{"data-kind":"wide"});
  }
  function select(title,value,options,change,note){
    return row(title,note,h("select",{value,"aria-label":title,onChange:e=>change(e.target.value)},
      !options.some(o=>o.value===value)&&h("option",{value},value),
      options.map(o=>h("option",{key:o.value,value:o.value},o.label))),{"data-kind":"wide"});
  }
  const options=values=>Object.entries(values).map(([value,label])=>({value,label}));
  function actions(...buttons){return h("div",{className:"wc-actions"},...buttons)}
  function button(text,onClick,primary=false,disabled=false){
    return h("button",{type:"button",className:primary?"wc-primary":"wc-secondary",onClick,disabled},text);
  }
  function Model({settings:t,update,edits,setEdits,write,notify}){
    const [busy,setBusy]=useState(""),[result,setResult]=useState(""),[visible,setVisible]=useState(false);
    const model={...t.model,...edits},dirty=Object.keys(edits).length>0;
    const configured=t.model.apiKey||/localhost|127\.0\.0\.1/.test(t.model.baseUrl||"");
    const edit=patch=>{
      setEdits(old=>Object.fromEntries(Object.entries({...old,...patch}).filter(([key,v])=>v!==t.model[key])));
      setResult("");
    };
    const run=async testing=>{
      const snapshot={...edits};
      setBusy(testing?"test":"save");
      try{
        const url=new URL(ns(model.baseUrl));
        if(!model.model.trim())throw new Error("请填写模型名称");
        if(zl && !await chrome.permissions.request({origins:[url.protocol+"//"+url.hostname+"/*"]}))throw new Error("请先授权访问模型服务");
        if(testing){
          await _e({type:"ai:test",settings:model});
          setResult(dirty?"连接成功，当前填写的配置还未保存。":"连接成功。");
        }else{
          await write({model:snapshot});
          setEdits(prev=>Object.fromEntries(Object.entries(prev).filter(([k,v])=>v!==snapshot[k])));
          setResult("连接配置已保存。");
        }
      }catch(err){setResult(err.message)}finally{setBusy("")}
    };
    const field=(key,title,secret=false)=>row(title,null,h("div",{className:"wc-input"},
      h("input",{value:model[key],"aria-label":title,disabled:!!busy,onChange:e=>edit({[key]:e.target.value}),
        type:secret&&!visible?"password":"text",autoComplete:"off",spellCheck:false}),
      secret&&button(visible?"隐藏":"显示",()=>setVisible(!visible))),{"data-kind":"wide"});
    return h(va.Fragment,null,
      panel("字幕翻译",
        toggle("启用 AI 翻译和语境解析",t.model.enabled,v=>update({model:{enabled:v}})),
        select("翻译风格",t.translationStyle,options({literal:"逐句对照",natural:"自然中文",spoken:"口语解说"}),
          v=>update({translationStyle:v}),"只生成选中的版本。切换后分别保留译文。"),
        toggle("自动预译",t.model.autoTranslate,v=>update({model:{autoTranslate:v}}),
          "播放时按进度分批翻译。整段视频需在字幕栏手动确认。")),
      panel("模型连接",select("服务商",model.provider,options({deepseek:"DeepSeek",compatible:"OpenAI 兼容接口"}),
        v=>edit(v==="deepseek"?{provider:v,baseUrl:"https://api.deepseek.com",model:"deepseek-flash"}:{provider:v}),
        dirty?"有未保存的修改":configured?"已配置":"尚未配置"),
        field("apiKey","API Key",true),
        h("details",{className:"wc-endpoint",open:model.provider==="compatible"||undefined},
          h("summary",null,"接口地址与模型"),field("baseUrl","接口地址"),field("model","模型名称")),
        h("p",{className:"wc-hint"},"密钥保存在本机。测试会向填写的服务发送一次请求，可能产生费用。"),
        result&&h("p",{className:"wc-feedback",role:"status"},result),
        actions(dirty&&button("撤销更改",()=>{setEdits({});setResult("")},false,!!busy),
          button(busy==="test"?"测试中…":"测试连接",()=>run(true),false,!!busy),
          button(busy==="save"?"保存中…":"保存配置",()=>run(false),true,!dirty||!!busy))),
      advanced(select("思考强度",t.model.reasoningEffort,options({none:"关闭",low:"轻度",high:"深度",max:"最高"}),
        v=>update({model:{reasoningEffort:v}}),"强度越高，通常耗时越长。"),
        toggle("JSON 输出模式",t.model.jsonMode,v=>update({model:{jsonMode:v}}),"兼容接口不支持时可以关闭。"),
        row("译文与解析缓存","清理后保留生词。",button("清理缓存",async()=>{
          if(!window.confirm("确定清理本机的翻译与解析缓存吗？"))return;
          try{await _e({type:"cache:clear"});notify("已清理缓存，生词已保留")}catch(err){notify(err.message)}
        })))
    );
  }

  function CaptionEditor({settings,update}){
    const [draft,preview]=useState(null);
    const t=draft?{...settings,...draft}:settings;
    const set=key=>value=>update({[key]:value});
    const range=({field,...props})=>h(WlCaptionRange,{key:field,field,value:t[field],update,preview,...props});
    const slider=(field,label,min,max,step=1,unit=" px")=>range({field,label,min,max,step,unit});
    const color=(label,key)=>h("label",null,label,h("input",{type:"color","aria-label":label,value:t[key],
      onChange:e=>set(key)(e.target.value)}));
    const reset=()=>update({cinemaTextColor:"#ffffff",cinemaOutlineColor:"#000000",cinemaOutlineWidth:3.2});
    return h("div",{className:"wc-captions","aria-label":"电影字幕"},
      h(WlCaptionPreview,{settings:t}),
      h("section",{className:"wc-card wc-caption-options"},
        h("h2",null,"电影字幕"),
        h("div",{className:"wc-caption-body"},
          slider("originalSize","原文字号",16,44),slider("translatedSize","译文字号",12,32),
          slider("subtitleBottom","距视频底部",0,Math.max(480,settings.subtitleBottom)),
          toggle("显示字幕",t.showCaptions,set("showCaptions")),
          toggle("显示中文译文",t.showTranslation,set("showTranslation")),
          select("译文来源",t.translationSource,options({native:"站点译文",ai:"AI 翻译"}),set("translationSource")))),
      h("details",{className:"wc-card wc-more wc-fonts",open:location.hash==="#fonts"||undefined},
        h("summary",null,"字体与配色"),
        select("英文字体",t.originalFont,Q1,set("originalFont")),
        select("中文字体",t.translatedFont,K1,set("translatedFont")),
        h("div",{className:"wc-caption-body"},
          range({field:"cinemaOutlineWidth",label:"描边粗细",min:0,max:8,step:.2}),
          h("div",{className:"wc-colors"},color("文字","cinemaTextColor"),color("描边","cinemaOutlineColor"),
            button("恢复默认配色",reset)))));
  }

  function Page({id,store,navigate,notify,modelEdits,setModelEdits,ttsEdits,setTtsEdits}){
    const {settings:t,update}=store;
    const set=key=>v=>update({[key]:v});
    const speed=key=>value=>update({speed:{[key]:value}});
    const web=key=>value=>update({pageTranslate:{[key]:value}});
    const speak=key=>value=>update({tts:{[key]:value}});
    const volume=slider("听中文时原视频音量",t.tts.duckVolume,0,100,1,"%",speak("duckVolume"),
      "配音停下 1.2 秒后恢复原声。设为 0% 时持续静音。");
    const rate=slider("播放倍速",t.speed.baseSpeed,.25,Math.max(4,t.speed.baseSpeed),.05,"×",speed("baseSpeed"));
    const tt=t.tts,sp=t.speed,pt=t.pageTranslate;
    switch(id){
      case "settings":return h(WlSettingsHome,{settings:t,update,navigate});
      case "subtitles":return h(CaptionEditor,{settings:t,update});
      case "playback":return h(va.Fragment,null,
        h("div",{className:"wl-speed-card"},panel("倍速",rate,
          toggle("启用倍速控制",sp.enabled,speed("enabled")),
          select("长按加速键",sp.boostKey,J1,speed("boostKey")),
          slider("长按目标倍速",sp.boostSpeed,1.25,Math.max(4,sp.boostSpeed),.25,"×",speed("boostSpeed")))),
        panel("播放与精听",toggle("句末暂停",t.autoPause,set("autoPause"),"按 Q 切换，每句结束时暂停。"),
          toggle("单句循环",t.loop,set("loop"),"按 L 切换，反复播放当前句。"),
          toggle("悬停查词时句末暂停",t.hoverPause,set("hoverPause"))),
        advanced(toggle("数字键快速调速",sp.digits,speed("digits"),"按 1、2、3 切换常用倍速。"),
          toggle("用 - / = 微调倍速",sp.stepKeys,speed("stepKeys")),
          toggle("关闭 YouTube 长按空格加速",sp.killSpaceBoost,speed("killSpaceBoost")),
          toggle("显示倍速提示",sp.showToast,speed("showToast"))));
      case "web":return h(va.Fragment,null,
        panel("网页沉浸式翻译",
          select("翻译服务",pt.engine,options({google:"免费翻译",ai:"AI 精译"}),web("engine"),"默认走 Edge / Google 免费通道自动容灾；未配置 AI 时自动回退免费翻译。"),
          select("显示方式",pt.mode,options({bilingual:"双语对照",replace:"仅译文"}),web("mode")),
          toggle("启用网页翻译快捷键",pt.enabled,web("enabled"),"默认静默零负担，按 Option + A 开关当前页整页翻译。Windows 使用 Alt 键。"),
          toggle("打开网页时自动整页翻译",pt.autoTranslate,web("autoTranslate"),"默认关闭以减少页面负担；开启后访问任意外语网页将自动翻译。"),
          toggle("悬停单段翻译",pt.hoverShortcut,web("hoverShortcut"),"鼠标指向任意外语段落按 Option + S，仅翻译或还原这一段。")),
        panel("网页译文排版与样式",
          h(WlWebPreview,{settings:t,update,sizeRow:slider("译文字号比例",pt.scale,75,125,1,"%",web("scale"))})));
      case "dubbing":return h(va.Fragment,null,
        panel("音量与同步",volume,slider("配音语速",tt.speed,.8,1.6,.05,"×",speak("speed")),
          select("同步方式",tt.syncMode,WL_TTS_SYNC_MODES.map(x=>({value:x.id,label:x.title})),speak("syncMode"),
            WL_TTS_SYNC_MODES.find(x=>x.id===tt.syncMode)?.desc),
          slider("等待 AI 译文",tt.waitMs/1000,0,8,.1," 秒",v=>speak("waitMs")(Math.round(v*1000)),
            "保持原速时可短暂停住画面等译文，超时跳过。设为 0 秒关闭等待。")),
        h(WlTtsSettingsCard,{settings:t,setSettings:store.setSaved,edits:ttsEdits,setEdits:setTtsEdits}));
      case "model":return h(Model,{settings:t,update,notify,edits:modelEdits,setEdits:setModelEdits,write:store.write});
      case "appearance":return panel("界面",
        select("显示模式",t.uiTheme,options({light:"浅色",dark:"深色"}),set("uiTheme")),
        slider("侧栏宽度",t.sidebarWidth,330,520,1," px",set("sidebarWidth")),
        toggle("底置独立播放控制栏",t.bottomControls,d=>update({bottomControls:d}),"在视频下方显示进度条和播放按钮。"));
    }
  }

  return function WordlightApp(){
    const [id,setPage]=useState(route),[message,announce]=useState(null),[review,showReview]=useState(false);
    const [modelEdits,setModelEdits]=useState({}),[ttsEdits,setTtsEdits]=useState({});
    const notify=(text,action)=>announce({text,action});
    const store=usePreferences(notify);
    const updateInfo=useWlUpdateStatus(notify);
    const {settings:t,words,ready,refresh}=store;
    const dirty=key=>Object.keys(key==="model"?modelEdits:key==="dubbing"?ttsEdits:{}).length>0;
    const unsaved=dirty("model")||dirty("dubbing");
    const pageRef=useRef(null);
    function focusPage(){
      requestAnimationFrame(()=>{
        if(location.hash==="#fonts"){
          const details=pageRef.current?.querySelector(".wc-fonts");
          if(details)details.open=true;
          requestAnimationFrame(()=>{
            const el=pageRef.current?.querySelector('[aria-label="英文字体"]');
            el?.scrollIntoView({block:"nearest"});el?.focus({preventScroll:true});
          });
          return;
        }
        const target=location.hash==="#speed"?pageRef.current?.querySelector('[aria-label="播放倍速"]'):null;
        if(target){target.scrollIntoView({block:"center"});target.focus({preventScroll:true})}
        else window.scrollTo({top:0});
      });
    }
    const navigate=next=>{
      const page=next==="fonts"?"subtitles":next==="speed"?"playback":next;
      if(page!==id && dirty(id) && !window.confirm("当前服务配置尚未保存。要保留草稿并切换页面吗？"))return false;
      if(location.hash!=="#"+next)history.pushState(null,"","#"+next);
      setPage(page);focusPage();return true;
    };
    va.useLayoutEffect(()=>{
      document.documentElement.dataset.theme=t.uiTheme;
      document.documentElement.dataset.palette=t.uiPalette||"cobalt";
    },[t.uiTheme,t.uiPalette]);
    useEffect(()=>{
      if(!message)return;
      const timer=setTimeout(()=>announce(null),message.action?6000:3400);
      return()=>clearTimeout(timer);
    },[message]);
    useEffect(()=>{if(ready)focusPage()},[ready,id]);
    useEffect(()=>{
      const changed=()=>{
        const next=route();
        if(next!==id&&dirty(id)&&!window.confirm("当前服务配置尚未保存。要保留草稿并切换页面吗？")){
          history.replaceState(null,"","#"+id);return;
        }
        setPage(next);focusPage();
      };
      const warn=event=>{event.preventDefault();event.returnValue=""};
      const receive=(msg,sender,reply)=>{
        if(msg?.type!=="wordlight:navigate"||sender.id!==chrome.runtime.id)return;
        chrome.tabs.getCurrent().then(tab=>{
          if(tab?.id===msg.tabId){reply({handled:true});navigate(msg.page)}
        });
        return true;
      };
      if(zl)chrome.runtime.onMessage.addListener(receive);
      window.addEventListener("hashchange",changed);
      if(unsaved||store.saving)window.addEventListener("beforeunload",warn);
      return()=>{
        if(zl)chrome.runtime.onMessage.removeListener(receive);
        window.removeEventListener("hashchange",changed);
        window.removeEventListener("beforeunload",warn);
      };
    },[id,unsaved,modelEdits,ttsEdits,store.saving]);
    const saveWord=async word=>{
      await _e({type:"words:save",word:{...word,updatedAt:Date.now()}});
      await refresh();
    };
    const navItem=key=>h("button",{key,type:"button","data-page":key,"aria-label":names(key),onClick:()=>navigate(key),"aria-current":key===id?"page":undefined},
      icon(key,18),names(key),dirty(key)&&h("small",null,"未保存"),key==="library"&&h("small",null,words.length),key==="about"&&updateInfo.state?.shouldNotify&&h("small",{className:"wc-nav-new"},"新版本"));
    const utility=id==="library"||id==="about";
    return h("div",{className:"wc-shell","data-section":id},
      h("aside",{className:"wc-sidebar"},
        h("button",{className:"wc-brand",onClick:()=>navigate("settings")},h(Xd,{small:true})),
        h(WlSettingsFind,{navigate}),
        h("nav",{"aria-label":"主导航"},navItem("settings"),
          h("div",{className:"wc-separator"},h("span",null,"偏好设置")),pages.map(navItem),
          h("div",{className:"wc-separator"},h("span",null,"学习")),navItem("library"),navItem("about")),
        h("select",{"aria-label":"页面导航",value:id,onChange:e=>navigate(e.target.value)},menu.map(key=>h("option",{key,value:key},names(key)+(dirty(key)?" · 未保存":"")))),
        h("a",{className:"wc-demo",href:Eu("demo.html"),target:"_blank",rel:"noreferrer"},"打开练习视频",icon("jump",16))),
      h("main",{className:"wc-main",ref:pageRef},
        id!=="about"&&h(WlUpdateBanner,{update:updateInfo,onOpenAbout:()=>navigate("about")}),
        !utility&&h("header",{className:"wc-heading"},
          h("h1",null,names(id)),
          h("span",{role:"status"},!store.saving&&!unsaved&&icon("check",16),unsaved?"有未保存的服务配置":store.status),
          id!=="appearance"&&h("button",{className:"wc-light",type:"button",
            title:t.uiTheme==="dark"?"切换到浅色模式":"切换到深色模式",
            "aria-label":t.uiTheme==="dark"?"切换到浅色模式":"切换到深色模式",
            onClick:()=>store.update({uiTheme:t.uiTheme==="dark"?"light":"dark"})},
            h(WlSettingsIcon,{name:t.uiTheme==="dark"?"sun":"moon"}))),
        !ready?h("p",null,store.status==="已自动保存"?"正在读取本地设置…":store.status,button("重新读取",refresh)):
        id==="library"?h(Ux,{words,save:saveWord,reload:refresh,notify,onReview:subset=>showReview(subset||true),uiTheme:t.uiTheme,onToggleTheme:()=>store.update({uiTheme:t.uiTheme==="dark"?"light":"dark"})}):
        id==="about"?h(va.Fragment,null,h(WlUpdateCard,{update:updateInfo}),h(_x)):h(Page,{id,key:id,store,navigate,notify,modelEdits,setModelEdits,ttsEdits,setTtsEdits})),
      message&&h("div",{className:"app-toast",role:"status"},message.text,message.action&&button(message.action.label,()=>{
        announce(null);message.action.run();
      })),
      review&&h(Fx,{words:Array.isArray(review)?review:words.filter(word=>word.status==="learning"),save:saveWord,close:()=>showReview(false)}));
  };
})();
