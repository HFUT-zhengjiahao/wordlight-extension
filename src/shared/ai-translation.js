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
  for(let idx=0;idx<rem.length;idx++){
    const cue=rem[idx];
    const position=e.indexOf(cue);
    let norm=wlNormTrText(cue.text);
    if (!/^(?:thank you|thanks|good morning)[.!]?$/i.test(norm)) {
      norm=JSON.stringify([e[position-1]?.text,norm,e[position+1]?.text]);
    }
    let grp=byNorm.get(norm);
    if(grp){grp.ids.push(cue.id)}
    else{
      grp={norm,position,sentenceEnd:cue.sentenceEnd,duration:Math.max(0,(cue.end-cue.start)||0),text:String(cue.text).trim().replace(/\s+/g," "),ids:[cue.id]};
      byNorm.set(norm,grp);
      groups.push(grp);
    }
  }

  let uncertainOrder=false;
  // The player schedules at most one final, isolated attempt for a persistent gap.
  const attempts=ctxOpts?.singleRepair?1:2;
  for(let a=0;a<attempts;a++){
    let todo=groups.filter(grp=>!n[grp.ids[0]]);
    if(!todo.length)break;
    const retry=a>0||ctxOpts?.singleRepair;
    const wantSummary=!!(!retry&&ctxOpts?.wantSummary);
    const promptFor=items=>{
      // Recompute boundaries after local resolution, cache hits, deduplication and renumbering.
      const stops=items.flatMap((g,i)=>{
        const next=items[i+1];
        return next && (retry || g.sentenceEnd || next.position!==g.position+1) ? [i] : [];
      }).join(",");
      let prompt=wlBuildTranslationSysPrompt({
        ...ctxOpts,style:ctxOpts?.style||"natural",stops,wantSummary,
        durations:ctxOpts?.style==="spoken"?items.map(g=>g.duration.toFixed(1)).join(","):"",
        summary:retry?"":latestSummary,
        neighbors:retry?"":ctxOpts?.neighbors,
        prevContext:retry?[]:ctxOpts?.prevContext
      });
      if(retry)prompt+="\n只翻译本次给出的原文，每个编号单独翻译。即使是残句也不可跳过、补全或合并。";
      return prompt;
    };
    let payloadObj={},todoChars=0;
    for(let idx=0;idx<todo.length;idx++){
      let key=String(idx);
      payloadObj[key]=todo[idx].text;
      todoChars+=todo[idx].text.length;
    }
    let maxTok=Math.min(8192,Math.max(1024,Math.ceil(todoChars*1.35)+todo.length*28+320+(wantSummary?180:0)));
    try{
      const receive = async raw => {
        if (!/"t"\s*:\s*\{\s*"0"\s*:/.test(raw)) return;
        const parts = wlSalvageEntries(raw);
        if (!parts.length) return;
        const patch = wlValidatedPatch({translations:parts},todo,true);
        for(const id of Object.keys(patch)) if(n[id]) delete patch[id];
        if(Object.keys(patch).length) {
          Object.assign(n,patch);
          await r?.(patch,"");
        }
      };
      // A partial 1-based response cannot identify even its first row reliably.
      // For small ambiguous sets, use a single unambiguous index per request.
      if(a===1 && uncertainOrder && todo.length<=4){
        for(const group of todo){
          const individual=await {{X_FN}}(t,promptFor([group]),JSON.stringify({0:group.text}),1024,true);
          const patch=wlValidatedPatch(individual,[group]);
          if(Object.keys(patch).length){
            Object.assign(n,patch);
            await r?.(patch,"");
          }
        }
        break;
      }
      let resp=await {{X_FN}}(t,promptFor(todo),JSON.stringify(payloadObj),maxTok,!0,receive);
      o=void 0;
      let rawSum=typeof resp?.s==="string"?resp.s:typeof resp?.summary==="string"?resp.summary:typeof resp?.translations?.summary==="string"?resp.translations.summary:"";
      let nextSum=wlCleanVideoSummary(rawSum);
      if(wantSummary&&nextSum&&(nextSum.length>=6||!latestSummary)){
        latestSummary=nextSum;
        summaryUpdated=!0;
      }
      const u=wlValidatedPatch(resp,todo);
      if(a===0 && !Object.keys(u).length && todo.length>1) {
        const keys=Array.isArray(resp?.translations)?resp.translations.map(v=>String(v.id)):Object.keys(resp?.t||{});
        uncertainOrder=keys.length>0 && (!keys.includes("0")||keys.some(k=>Number(k)>=todo.length));
      }
      for(const id of Object.keys(u)) if(n[id]) delete u[id];
      if(Object.keys(u).length){
        Object.assign(n,u);
        await r?.(u,summaryUpdated?latestSummary:"");
      }else if(a+1<attempts&&!todo.some(grp=>n[grp.ids[0]])){
        await new Promise(res=>setTimeout(res,300));
      }
    }catch(l){
      let h=l instanceof {{G_FN}}?l:new {{G_FN}}("\u8BD1\u6587\u6682\u65F6\u65E0\u6CD5\u4FDD\u5B58\uFF0C\u8BF7\u91CD\u8BD5");
      o=h.message;
      if(e.every(c=>n[c.id])&&h.retryable){o=void 0;break}
      if(!h.retryable||a+1===attempts){s=!0;break}
      await new Promise(res=>setTimeout(res,750*(a+1)));
    }
  }
  const missing=e.filter(c=>!n[c.id]).map(c=>c.id);
  if(!missing.length&&!s)o=undefined;
  if(missing.length&&!o)o="还有 "+missing.length+" 句待补译，已完成的译文已保存";
  return {translations:n,missing,error:o,interrupted:s,summary:summaryUpdated?latestSummary:""};
}
/* Wordlight translation engine v2 end */
