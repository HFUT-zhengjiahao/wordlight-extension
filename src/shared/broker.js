/* Wordlight broker v6 */
async function {{FN}}(t,e,r=!1){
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
      let{model:wlModel}=await e.settings(),wlKey=`video-translations:v3:${await {{MODEL_HASH_FN}}(wlModel)}:${await {{TEXT_HASH_FN}}(t.videoId)}`;
      if(t.type==="ai:translations:get"){
        let wlGetC=await e.cached(wlKey)||{};
        return {{LOOKUP_FN}}(t.cues,wlGetC);
      }
      if(!wlModel.enabled)throw new Error("AI 翻译已关闭");
      let wlMap=(globalThis.__wlTrInFlight||(globalThis.__wlTrInFlight=new Map)).get(wlKey);
      if(!wlMap){wlMap=new Map;globalThis.__wlTrInFlight.set(wlKey,wlMap)}
      let wlCache0=await e.cached(wlKey)||{},wlPrevSum=typeof wlCache0?.__wlSummary?.summary==="string"?wlCache0.__wlSummary.summary:"",wlHit0={{LOOKUP_FN}}(t.cues,wlCache0),wlRem0=t.cues.filter(wlC=>!wlHit0[wlC.id]);
      if(!wlRem0.length)return{translations:wlHit0,missing:[],summary:wlPrevSum};
      let wlWait=new Set(),wlFresh=[];
      for(let wlC of wlRem0){
        let wlInfl=wlMap.get(wlC.id);
        if(wlInfl)wlWait.add(wlInfl);
        else wlFresh.push(wlC);
      }
      let wlCtxOpts={videoTitle:typeof t.videoTitle==="string"?t.videoTitle:"",videoChannel:typeof t.videoChannel==="string"?t.videoChannel:"",summary:wlPrevSum||(typeof t.summary==="string"?t.summary:""),prevContext:Array.isArray(t.prevContext)?t.prevContext.slice(-2):[],wantSummary:t.wantSummary!==!1},wlFreshRes={translations:{},missing:[],error:void 0,interrupted:!1,summary:wlPrevSum};
      if(wlFresh.length){
        let wlRunP;
        wlRunP=(async()=>{
          try{
            return await {{TR_FN}}(wlModel,wlFresh,async(wlPatch,wlNextSum)=>{
              await e.updateCached(wlKey,wlPrev=>{
                let wlNext={...wlPrev};
                for(let wlD of wlFresh)wlPatch[wlD.id]&&(wlNext[wlD.id]={text:wlD.text,translation:wlPatch[wlD.id]});
                return wlNextSum&&(wlNext.__wlSummary={summary:wlNextSum,updatedAt:Date.now()}),wlNext;
              });
            },wlCtxOpts);
          }finally{
            for(let wlD of wlFresh)wlMap.get(wlD.id)===wlRunP&&wlMap.delete(wlD.id);
            wlMap.size===0&&globalThis.__wlTrInFlight.delete(wlKey);
          }
        })();
        for(let wlD of wlFresh)wlMap.set(wlD.id,wlRunP);
        wlFreshRes=await wlRunP;
      }
      let wlWaited={};
      if(wlWait.size){
        let wlSettled=await Promise.allSettled([...wlWait]);
        for(let wlSt of wlSettled)if(wlSt.status==="fulfilled"&&wlSt.value?.translations)Object.assign(wlWaited,wlSt.value.translations);
        let wlCache1=await e.cached(wlKey)||{};
        Object.assign(wlWaited,{{LOOKUP_FN}}(wlRem0,wlCache1));
      }
      let wlMerged={...wlHit0,...wlWaited,...wlFreshRes.translations},wlMissing=t.cues.filter(wlC=>!wlMerged[wlC.id]).map(wlC=>wlC.id);
      return{translations:wlMerged,missing:wlMissing,error:wlMissing.length?wlFreshRes.error:void 0,interrupted:!!wlFreshRes.interrupted,summary:wlFreshRes.summary||wlPrevSum};
    }
    case"audio:fetch":{
      if(typeof wlFetchOnlineAudio!=="function")throw new Error("不支持的请求");
      let wlSt=t.accent==="zh"?await e.settings():null;
      return wlFetchOnlineAudio(t.text,t.accent,wlSt?.tts||null,{sessionId:t.sessionId,withAlignment:t.withAlignment===true});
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
