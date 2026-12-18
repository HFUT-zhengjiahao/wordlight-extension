/* Wordlight broker v6 */
async function {{FN}}(t,e,r=!1,onProgress){
  switch(t.type){
    case"settings:get":{
      let n=await e.settings();
      return t.secret&&r?n:{{SAN_FN}}(n);
    }
    case"settings:set":{
      if(!r){
        if(t.patch?.model)throw new Error("模型配置只能在扩展设置页面修改");
        if(t.patch?.tts&&typeof t.patch.tts==="object"){
          let wlBadTtsKeys=Object.keys(t.patch.tts).filter(k=>k!=="duckVolume");
          if(wlBadTtsKeys.length)throw new Error("语音服务配置只能在扩展设置页面修改");
        }
      }
      let n=await e.setSettings(t.patch);
      return r?n:{{SAN_FN}}(n);
    }
    case"words:list":return e.words();
    case"words:save":return e.saveWord(t.word);
    case"words:delete":return e.deleteWord(t.id);
    case"words:delete-many":
      if(!r)throw new Error("请在生词本中操作");
      if(!{{VALID_IDS_FN}}(t.ids))throw new Error("批量删除的数据不正确");
      return e.deleteWords(t.ids);
    case"words:set-status":
      if(!r)throw new Error("请在生词本中操作");
      if(!{{VALID_IDS_FN}}(t.ids)||!["learning","known","ignored"].includes(t.status))throw new Error("批量修改的数据不正确");
      return e.setStatus(t.ids,t.status);
    case"words:import":
      if(!r)throw new Error("请在生词本中导入");
      return e.importWords(t.words);
    case"words:clear":
      if(!r)throw new Error("请在生词本中操作");
      return e.clearWords();
    case"cache:clear":
      if(!r)throw new Error("请在设置中操作");
      return typeof e.clearCache==="function"?e.clearCache():e.store.remove("cache");
    case"ai:test":{
      if(!r)throw new Error("请在设置中测试模型");
      await {{AI_CALL_FN}}(t.settings,'只输出 JSON 对象 {"ok":true,"translation":"你好，世界"}。',"Translate Hello, world into Chinese. Return JSON.",100);
      return{ok:!0};
    }
    case"ai:translations:get":
    case"ai:translate":{
      if(!Array.isArray(t.cues)||t.cues.length>(t.type==="ai:translate"?40:3e4)||t.cues.some(wlC=>typeof wlC.id!="string"||!wlC.id||typeof wlC.text!="string"||wlC.text.length>3e3))throw new Error("字幕批次过大");
      const settings=await e.settings(), model=settings.model;
      const style=settings.translationStyle || "natural";
      if(t.style && t.style!==style) throw new Error("翻译风格已改变，请按新设置继续");
      const track=JSON.stringify([t.videoId,t.track||"",style]);
      const key="video-translations:v4:"+await {{MODEL_HASH_FN}}(model)+":"+await {{TEXT_HASH_FN}}(track);
      const cache=await e.cached(key)||{};
      const hits={{LOOKUP_FN}}(t.cues,cache);
      if(t.type==="ai:translations:get")return hits;
      if(!model.enabled)throw new Error("AI 翻译已关闭");
      const scopes=globalThis.__wlTrInFlight||(globalThis.__wlTrInFlight=new Map());
      const jobs=scopes.get(key)||new Map();
      const signature=c=>JSON.stringify([c.id,c.text,c.start,c.end]);
      const waiting=new Map(),fresh=[];
      for(const cue of t.cues){
        if(hits[cue.id])continue;
        const job=jobs.get(signature(cue));
        if(job)waiting.set(cue.id,job);
        else fresh.push(cue);
      }
      // A cached summary is valid only at the boundary immediately following its own batch.
      // Late requests write to their own position, never to a shared "latest chapter" slot.
      const chapter=String(t.chapter||"").slice(0,120);
      const before=cache.__wlSummary?.[String(fresh[0]?.start)];
      const nearbySummary=before?.chapter===chapter ? before.summary : "";
      const ctx={videoTitle:t.videoTitle,videoChannel:t.videoChannel,style,summary:t.summary||nearbySummary,
        chapter:t.chapter,terms:t.terms,neighbors:t.neighbors,singleRepair:t.singleRepair===true && fresh.length===1,
        prevContext:Array.isArray(t.prevContext)?t.prevContext.slice(-2):[],wantSummary:t.wantSummary!==false};
      let result={translations:{}};
      if(fresh.length){
        scopes.set(key,jobs);
        let pending={},lastSave=0;
        const flush=async()=>{
          if(!Object.keys(pending).length)return;
          const patch=pending;
          await e.updateCached(key,previous=>({...previous,...patch}));
          lastSave=Date.now();
          pending={};
        };
        const job=(async()=>{
          try{
            const translated=await {{TR_FN}}(model,fresh,async patch=>{
              onProgress?.({translations:patch});
              for(const cue of fresh)if(patch[cue.id])pending[cue.id]={
                text:cue.text,start:cue.start,end:cue.end,translation:patch[cue.id],segmented:true
              };
              if(Date.now()-lastSave>450)await flush();
            },ctx);
            if(translated.summary && !translated.missing.length && Number.isFinite(t.nextStart)){
              const signature=String(t.nextStart);
              await e.updateCached(key,previous=>{
                const sections={...previous?.__wlSummary};
                sections[signature]={chapter,summary:translated.summary,at:Date.now()};
                const keep=Object.entries(sections).sort((a,b)=>b[1].at-a[1].at).slice(0,64);
                return {...previous,__wlSummary:Object.fromEntries(keep)};
              });
            }
            return translated;
          }finally{
            try{await flush()}finally{
              for(const cue of fresh)jobs.delete(signature(cue));
              if(!jobs.size)scopes.delete(key);
            }
          }
        })();
        for(const cue of fresh)jobs.set(signature(cue),job);
        result=await job;
      }
      const translations={...hits,...result.translations};
      await Promise.all([...waiting].map(async([id,job])=>{
        try{
          const other=await job;
          if(other.translations[id])translations[id]=other.translations[id];
          else if(other.interrupted)result={...result,interrupted:true,error:other.error};
        }catch(err){result={...result,interrupted:true,error:err.message}}
      }));
      const missing=t.cues.filter(c=>!translations[c.id]).map(c=>c.id);
      return{translations,missing,error:missing.length?(result.error||"部分字幕没有译文，请继续补译"):undefined,
        interrupted:!!result.interrupted,
        // Content gaps can be repaired. Never fan out requests after auth, quota or network errors.
        repairable:missing.length>0 && !result.interrupted && (missing.length<t.cues.length || t.cues.length<=2),
        summary:result.summary||""};
    }
    case"audio:fetch":{
      if(typeof wlFetchOnlineAudio!=="function")throw new Error("不支持的请求");
      let wlSt=t.accent==="zh"?await e.settings():null;
      return wlFetchOnlineAudio(t.text,t.accent,wlSt?.tts||null,{sessionId:t.sessionId,withAlignment:t.withAlignment===true,onAudio:t.streamAudio&&onProgress?(audio=>onProgress({audio})):undefined});
    }
    case"tts:test":{
      if(!r)throw new Error("请在扩展设置页面测试语音服务");
      if(typeof wlFetchOnlineAudio!=="function")throw new Error("不支持的请求");
      let wlT0=Date.now(),wlSt=await e.settings(),wlTts=wlNormalizeTts({...wlSt.tts,...t.tts}),wlRes=await wlFetchOnlineAudio(t.text||"你好，我是豆包语音合成大模型 3.0，现在为你流畅配音。","zh",wlTts,{strict:!0});
      return{...wlRes,ms:Date.now()-wlT0};
    }
    case"ai:analyze":{
      if(t.word.length>100||t.sentence.length>5e3)throw new Error("单词或上下文过长");
      let{model:n}=await e.settings();
      if(!n.enabled)throw new Error("AI 解析已关闭");
      let o=`analyze:context-v6:${await {{MODEL_HASH_FN}}(n)}:${await {{TEXT_HASH_FN}}(JSON.stringify([t.word,t.sentence,t.previous,t.next]))}`,s=await e.cached(o);
      if(
        s?.schemaVersion===6&&
        typeof s.context?.meaning==="string"&&s.context.meaning.trim()&&
        typeof s.context.role==="string"&&s.context.role.trim()&&
        Array.isArray(s.definitions)&&
        Array.isArray(s.senseExamples)&&
        Array.isArray(s.forms)&&
        Array.isArray(s.collocations)&&
        Array.isArray(s.examNotes)
      )return s;
      if({{POOL_VAR}}.has(o))return {{POOL_VAR}}.get(o);
      let i={{ANALYZE_FN}}(n,t.word,t.sentence,t.previous,t.next).then(async a=>(await e.cache(o,a),a)).finally(()=>{{POOL_VAR}}.delete(o));
      return {{POOL_VAR}}.set(o,i),i;
    }
    default:throw new Error("不支持的请求");
  }
}
/* Wordlight broker v6 end */
