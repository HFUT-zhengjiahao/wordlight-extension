/* Wordlight player translation session */
/* One live session per video, timeline and model. Only the timeline is persisted. */
function wlUseTranslation({source,player,cues,setCues,settings,dubber,ready,track,modelKey,index,dubbing,
  send,open,patch,toast,setBusy,setProgress,setError}) {
  const live=w.useRef(null), chapters=w.useRef([]), dispatch=w.useRef(null);
  const [whole,setWhole]=w.useState(false);
  const [loaded,setLoaded]=w.useState(0);
  const videoId=source.id;
  const video=player.video;
  const resetWhole=(session,value)=>{
    session.whole=value;
    setWhole(value);
  };
  const progress=list=>setProgress(list.filter(c=>c.aiTranslation).length/Math.max(1,list.length));
  const merge=(session,rows,translations)=>{
    if(live.current!==session || !translations)return;
    const updates=new Map(rows.filter(c=>translations[c.id]).map(c=>[c.id,c]));
    if(!updates.size)return;
    for(const id of updates.keys()){
      session.wlTrSkipped.delete(id);
      session.gaps.delete(id);
    }
    const apply=list=>list.map(c=>{
      if(!wlSameLine(updates.get(c.id),c) || c.aiTranslation===translations[c.id])return c;
      return {...c,aiTranslation:translations[c.id]};
    });
    const merged=apply(cues.current);
    if(!merged.some((row,i)=>row!==cues.current[i]))return;
    cues.current=merged;
    progress(cues.current);
    setCues(prev=>live.current===session?apply(prev):prev);
  };
  w.useLayoutEffect(()=>{
    const session={workers:0,fast:0,pending:new Set(),wlTrSkipped:new Set(),ready:false,whole:false,
      gaps:new Set(),fixing:false,onlyGaps:false,epoch:0,sequence:0,latest:0,summary:"",chapter:"",terms:new Map(),failed:false,repair:false};
    live.current=session;
    setBusy(false);
    setError("");
    setWhole(false);
    setProgress(0);
    if(cues.current.some(c=>c.aiTranslation)){
      const clear=list=>list.map(c=>({...c,aiTranslation:undefined}));
      cues.current=clear(cues.current);
      setCues(clear);
    }
    if(ready && track && cues.current.length){
      const snapshot=cues.current.map(wlCuePayload);
      send({type:"ai:translations:get",videoId,track,style:settings.translationStyle,cues:snapshot})
        .then(map=>merge(session,snapshot,map))
        .catch(err=>{if(live.current===session)setError(err.message)})
        .finally(()=>{
          if(live.current!==session)return;
          session.ready=true;
          setLoaded(n=>n+1);
          if(session.queued)dispatch.current(session.queued);
        });
    }
    return()=>{
      live.current=null;
      clearTimeout(session.timer);
    };
  },[videoId,track,modelKey,ready,settings.enabled,settings.model.enabled]);
  w.useEffect(()=>{
    chapters.current=[];
    const read=ev=>{
      const data=ev.data;
      if(ev.source===window && ev.origin===location.origin && data?.source==="wordlight:page" &&
        data.type==="player-state" && (!data.videoId||data.videoId===videoId) && Array.isArray(data.chapters)){
        chapters.current=data.chapters.filter(c=>Number.isFinite(c?.start));
      }
    };
    window.addEventListener("message",read);
    return()=>window.removeEventListener("message",read);
  },[videoId]);

  w.useEffect(()=>{
    const dub=dubber.current;
    if(!dub)return;
    dub.awaitingAI=id=>!!live.current?.pending.has(id);
    return()=>{dub.awaitingAI=null};
  },[video]);
  const launch=async(session,plan,anchor)=>{
    const list=cues.current;
    const first=list.findIndex(c=>c.id===plan.batch[0].id);
    const chapter=wlFindChapterAtTime(chapters.current,plan.batch[0].start);
    const section=chapter?.title || "";
    const boundary=chapters.current.find(c=>c.start>plan.batch[0].start+0.15)?.start ?? Infinity;
    const singleRepair=plan.mode==="gap";
    const {rows,last,neighbors,prevContext}=wlBatchWindow(list,plan.batch,first,chapter?.start??-Infinity,boundary);
    const seq=++session.sequence,epoch=session.epoch;
    const fromWhole=session.whole;
    const current=()=>live.current===session;
    const nearby=first>=anchor-2 && first<anchor+WL_TR_LOOKAHEAD_CAP;
    const context=nearby && section===session.chapter ? session.summary : "";
    const request={type:"ai:translate",videoId,track,style:settings.translationStyle,cues:rows,
      videoTitle:source.title || document.querySelector("h1.ytd-watch-metadata")?.textContent?.trim() || document.title.replace(/ - YouTube$/,""),
      videoChannel:source.channel || document.querySelector("ytd-channel-name #text a")?.textContent || "",
      chapter:section,nextStart:list[last+1]?.start,summary:context,terms:[...session.terms].map(pair=>pair.join("=")).slice(-16).join(", "),
      neighbors,prevContext,wantSummary:!singleRepair,singleRepair};
    if(singleRepair)session.fixing=true;
    for(const c of rows)session.pending.add(c.id);
    session.workers++;
    const dub=dubber.current;
    if(dub?.enabled && dub.ttsConfig.syncMode==="hold" && dub.activeIdx===anchor && !list[anchor]?.aiTranslation)
      dub.syncCue(dub.cues,dub.activeIdx);
    if(plan.mode==="fast")session.fast++;
    setBusy(true);
    let hadError=false;
    try {
      const result=await wlPlayerRequest(request,send,part=>merge(session,rows,part.translations));
      if(!current())return;
      const tr=result.translations||{};
      const gotCount=Object.keys(tr).length;
      merge(session,rows,tr);
      if(!singleRepair && epoch===session.epoch && seq>=session.latest && result.summary && gotCount){
        session.latest=seq;
        if(nearby){session.summary=result.summary;session.chapter=section}
        for(const term of result.summary.matchAll(/([A-Za-z][\w -]{0,35})\s*=\s*([\p{Script=Han}A-Za-z0-9]{1,24})/gu)){
          session.terms.set(term[1].trim(),term[2]);
          if(session.terms.size>48)session.terms.delete(session.terms.keys().next().value);
        }
      }
      if(result.repairable){
        const missing=rows.filter(c=>!tr[c.id]);
        for(const c of missing)session.wlTrSkipped.add(c.id);
        // A malformed batch must never fan out into 40 paid requests.
        if(!singleRepair && (!fromWhole||session.whole) && (epoch===session.epoch||session.whole)){
          for(const c of missing.slice(0,4))session.gaps.add(c.id);
        }
      }else if(result.error||!gotCount){
        throw new Error(result.error||"未收到有效译文");
      }
    }catch(err){
      if(!current())return;
      hadError=true;
      if(epoch===session.epoch || session.whole){
        session.failed=true;
        resetWhole(session,false);
        session.repair=false;
        const count=cues.current.filter(c=>c.aiTranslation).length;
        setError("已译 "+count+"/"+list.length+" 句。"+err.message);
      }
    }finally{
      if(current()){
        for(const c of rows)session.pending.delete(c.id);
        session.workers--;
        if(singleRepair)session.fixing=false;
        if(plan.mode==="fast")session.fast--;
        if(!session.workers)setBusy(false);
      }
    }
    if(hadError)return;
    if(current()&&!session.failed)setTimeout(()=>{
      if(current() && !session.failed && !(fromWhole&&!session.whole))dispatch.current(plan.chainNext&&epoch===session.epoch?"chain":"auto");
    },0);
  };

  dispatch.current=(action="auto")=>{
    const session=live.current;
    const manual=["current","repair","whole"].includes(action);
    const list=cues.current;
    if(!session||!list.length||!settings.enabled||(!manual&&session.seeking))return;
    if(action==="whole"&&session.whole){
      resetWhole(session,false);
      session.repair=false;
      session.gaps.clear();
      toast("已停止整片翻译，当前批次完成后保留译文");
      return;
    }
    if(!settings.model.enabled){if(manual)toast("请先在 AI 翻译设置中启用模型");return}
    if(!settings.model.configured){if(manual)open("model");return}
    if(!session.ready){if(manual)session.queued=action;return}
    if(manual){
      clearTimeout(session.timer);
      session.seeking=false;
      if(action==="whole"){
        const count=list.filter(c=>!c.aiTranslation).length;
        if(!count){toast("整段视频已译完");return}
        if(!window.confirm("翻译整段视频还需处理 "+count+" 句，可能增加 AI 用量和费用。确定继续吗？"))return;
        resetWhole(session,true);
      }
      session.onlyGaps=action==="repair"&&!session.whole&&session.wlTrSkipped.size>0;
      session.repair=action==="repair"&&!session.onlyGaps;
      session.failed=false;
      if(session.onlyGaps){
        for(const id of session.wlTrSkipped)if(!session.pending.has(id))session.gaps.add(id);
      }else if(action==="whole"){
        session.gaps.clear();
        session.wlTrSkipped.clear();
      }
      setError("");
      if(settings.translationSource!=="ai")patch({translationSource:"ai",showTranslation:true});
    }else{
      if(session.failed||settings.translationSource!=="ai")return;
      if(!session.whole&&!session.repair&&!session.onlyGaps&&!session.gaps.size&&action!=="chain"&&!settings.model.autoTranslate)return;
    }
    const time=video.currentTime, speed=video.playbackRate||1;
    const anchor=wlPlaybackAnchor(list,player.index,time);
    const blocked=new Set([...session.pending,...session.wlTrSkipped]);
    if(session.workers>=WL_TR_MAX_CONCURRENT)return;

    // The second slot can repair a single row while playback or a whole-video run moves on.
    // Neither a pending nor an exhausted row is eligible for another normal request.
    const canPlan=manual||session.whole||session.repair||action==="chain"||settings.model.autoTranslate;
    const activeWorkers=session.workers-Number(session.fixing);
    let plan=canPlan&&!session.onlyGaps && wlPlanNextTranslationBatch(list,anchor,blocked,{
      manual:manual||session.whole,whole:session.whole,autoTranslate:settings.model.autoTranslate,
      videoPaused:video.paused,activeWorkers,fastInFlight:session.fast>0,gaps:session.wlTrSkipped,
      chainFromFast:action==="chain",time,speed,dubbing,fastCues:dubbing?3:5,
      batchCues:session.whole?40:Math.min(40,Math.ceil((dubbing?14:24)*Math.max(.75,speed)))
    });
    if(!plan&&!activeWorkers&&(session.whole||session.repair)){
      // A manual repair can reach a hole in the middle of a previously cached section,
      // even when the playback cursor is more than one lookahead window away.
      plan=wlEarlierGap(list,session.whole?list.length:anchor,blocked);
      if(!plan&&!session.whole)plan=wlCachedGap(list,anchor,blocked);
    }
    if(plan)launch(session,plan,anchor);
    if(!session.fixing && session.gaps.size && session.workers<WL_TR_MAX_CONCURRENT){
      const gap=wlNextGap(list,anchor,session.gaps);
      if(gap){
        session.gaps.delete(gap.id);
        launch(session,{mode:"gap",batch:[gap]},anchor);
      }else session.gaps.clear();
    }
    if(session.workers)return;
    session.repair=false;
    session.onlyGaps=false;
    const wholeDone=session.whole;
    if(wholeDone)resetWhole(session,false);
    if(session.wlTrSkipped.size){
      const left=wholeDone?list.filter(c=>!c.aiTranslation).length:session.wlTrSkipped.size;
      setError("自动补译后仍有 "+left+" 句未译，其他译文已保留。");
    }else if(wholeDone){
      toast("整段视频已译完");
    }
  };
  w.useEffect(()=>{
    const seek=()=>{
      const session=live.current;
      if(!session)return;
      session.epoch++;
      session.summary="";
      session.failed=false;
      setError("");
      session.repair=false;
      session.onlyGaps=false;
      session.seeking=true;
      clearTimeout(session.timer);
      session.timer=setTimeout(()=>{
        session.seeking=false;
        if(session===live.current)dispatch.current();
      },WL_TR_SEEK_DEBOUNCE);
    };
    const update=()=>{if(!live.current?.seeking)dispatch.current()};
    video.addEventListener("seeking",seek);
    video.addEventListener("ratechange",update);
    video.addEventListener("playing",update);
    return()=>{
      video.removeEventListener("seeking",seek);
      video.removeEventListener("ratechange",update);
      video.removeEventListener("playing",update);
    };
  },[video]);
  w.useEffect(()=>{
    const session=live.current;
    if(!session)return;
    if(settings.translationSource!=="ai"){
      session.onlyGaps=false;
      session.gaps.clear();
      resetWhole(session,false);
      session.repair=false;
      return;
    }
    if(!session.seeking)dispatch.current();
  },[index,loaded,settings.translationSource,settings.model.autoTranslate,settings.model.configured,dubbing]);
  return {whole,run:action=>dispatch.current(action)};
}
/* Wordlight player translation session end */
