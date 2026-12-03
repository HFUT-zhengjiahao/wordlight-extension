async function {{O_FN}}(t,e,r,ctxOpts){
  let n={},o,s=!1;
  let latestSummary=wlCleanVideoSummary(ctxOpts?.summary||"");
  let summaryUpdated=!1;
  // Step 1: 0-token local resolution for sound effects / non-Latin lines
  let localSaved={},rem=[];
  for(let cue of e){
    let loc=wlLocalResolveCue(cue.text);
    if(loc!==null){
      if(loc)localSaved[cue.id]=loc;
    }else{
      rem.push(cue);
    }
  }
  if(Object.keys(localSaved).length){
    Object.assign(n,localSaved);
    await r?.(localSaved,"");
  }
  if(!rem.length)return{translations:n,missing:[],error:void 0,interrupted:!1,summary:latestSummary};

  // Step 2: Intra-batch text deduplication (identical normalized text billed only ONCE)
  let groups=[],byNorm=new Map();
  for(let cue of rem){
    let norm=wlNormTrText(cue.text);
    let grp=byNorm.get(norm);
    if(grp){grp.ids.push(cue.id)}
    else{
      grp={norm,text:String(cue.text).trim().replace(/\s+/g," "),ids:[cue.id]};
      byNorm.set(norm,grp);
      groups.push(grp);
    }
  }

  for(let a=0;a<2;a++){
    let todo=groups.filter(grp=>!n[grp.ids[0]]);
    if(!todo.length)break;
    let wantSummary=!!(ctxOpts&&ctxOpts.wantSummary&&!summaryUpdated&&(a===0||todo.length>=4));
    let sysPrompt=wlBuildTranslationSysPrompt(ctxOpts?{
      videoTitle:ctxOpts.videoTitle,
      videoChannel:ctxOpts.videoChannel,
      summary:latestSummary,
      prevContext:ctxOpts.prevContext,
      wantSummary,
    }:null);
    let payloadObj={},todoChars=0,idToGrp=new Map();
    for(let idx=0;idx<todo.length;idx++){
      let key=String(idx);
      payloadObj[key]=todo[idx].text;
      todoChars+=todo[idx].text.length;
      for(let cid of todo[idx].ids)idToGrp.set(cid,todo[idx]);
    }
    let maxTok=Math.min(8192,Math.max(1024,Math.ceil(todoChars*1.35)+todo.length*28+320+(wantSummary?180:0)));
    try{
      let resp=await {{X_FN}}(t,sysPrompt,JSON.stringify(payloadObj),maxTok,!0);
      let rawSum=typeof resp?.s==="string"?resp.s:typeof resp?.summary==="string"?resp.summary:typeof resp?.translations?.summary==="string"?resp.translations.summary:"";
      let nextSum=wlCleanVideoSummary(rawSum);
      if(nextSum&&(nextSum.length>=6||!latestSummary)){
        latestSummary=nextSum;
        summaryUpdated=!0;
      }
      let u={};
      let applyVal=(key,val)=>{
        if(typeof val!=="string"||!val.trim())return;
        let clean=val.trim();
        let numIdx=/^\d+$/.test(key)?Number(key):-1;
        let grp=numIdx>=0&&numIdx<todo.length?todo[numIdx]:idToGrp.get(key);
        if(!grp)return;
        for(let cid of grp.ids)u[cid]=clean;
      };
      let mapObj=resp&&typeof resp==="object"&&resp.t&&typeof resp.t==="object"&&!Array.isArray(resp.t)?resp.t:null;
      if(mapObj){
        for(let[k,val]of Object.entries(mapObj))applyVal(k,val);
      }else if(Array.isArray(resp?.t)&&resp.t.length===todo.length){
        for(let idx=0;idx<resp.t.length;idx++)applyVal(String(idx),resp.t[idx]);
      }else if(Array.isArray(resp?.translations)){
        for(let item of resp.translations){
          if(item&&typeof item==="object")applyVal(String(item.id),item.text);
        }
      }else if(resp&&typeof resp==="object"){
        for(let[k,val]of Object.entries(resp))if(/^\d+$/.test(k))applyVal(k,val);
      }
      if(Object.keys(u).length){
        Object.assign(n,u);
        await r?.(u,summaryUpdated?latestSummary:"");
      }else if(a===0){
        await new Promise(res=>setTimeout(res,600));
      }
    }catch(l){
      let h=l instanceof {{G_FN}}?l:new {{G_FN}}("\u8BD1\u6587\u6682\u65F6\u65E0\u6CD5\u4FDD\u5B58\uFF0C\u8BF7\u91CD\u8BD5");
      o=h.message;
      if(!h.retryable||a===1){s=!0;break}
      await new Promise(res=>setTimeout(res,750*(a+1)));
    }
  }
  let i=e.filter(c=>!n[c.id]).map(c=>c.id);
  return!i.length&&!s?o=void 0:o||(o=`\u8FD8\u6709 ${i.length} \u53E5\u5F85\u8865\u8BD1\uFF0C\u5DF2\u5B8C\u6210\u7684\u8BD1\u6587\u5DF2\u4FDD\u5B58`),{translations:n,missing:i,error:o,interrupted:s||!Object.keys(n).length&&!!i.length,summary:latestSummary};
}
/* Wordlight translation engine v2 end */
