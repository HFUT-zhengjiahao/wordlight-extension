/* Wordlight playback translation scheduler v2 */
var WL_TR_MAX_CONCURRENT=2,WL_TR_FAST_CUES=5,WL_TR_FAST_CHARS=700,WL_TR_BATCH_CUES=40,WL_TR_BATCH_CHARS=3200,WL_TR_LOOKAHEAD_TRIGGER=20,WL_TR_LOOKAHEAD_CAP=80,WL_TR_MERGE_SCAN=120,WL_TR_SEEK_DEBOUNCE=320,WL_TR_PREV_CONTEXT_CUES=2;
function wlPlaybackAnchor(cues, index, time) {
  if (!cues?.length) return 0;
  if (index>=0 && index<cues.length && (!Number.isFinite(time) || (cues[index].start<=time && time<cues[index].end))) return index;
  if (!Number.isFinite(time)) return 0;
  let lo=0,hi=cues.length;
  while(lo<hi){
    const mid=(lo+hi)>>>1;
    if(cues[mid].start<=time)lo=mid+1;
    else hi=mid;
  }
  if(lo && cues[lo-1].end>time)return lo-1;
  return Math.min(cues.length-1,lo);
}
// A cue is a time slot, not necessarily a sentence. Keep the original IDs and timings.
function wlSentenceStop(text) {
  const line=String(text||"").trimEnd().replace(/["'’”»）)\]】]+$/u,"").trimEnd();
  if(!/[.!?。！？…]$/u.test(line))return false;
  // Titles, initials and common abbreviations often occur right at a subtitle wrap.
  return !/(?:^|\s)(?:Mr|Mrs|Ms|Dr|Prof|Rev|Sr|Jr|St|vs|e\.g|i\.e)\.$/i.test(line)
    && !/(?:^|\s)(?:[A-Z]\.){2,}$/.test(line);
}
function wlBreakAfter(row,next) {
  return !next || wlSentenceStop(row.text) || next.start-row.end>=1.5;
}
function wlBatchWindow(list,batch,first,chapterStart,boundary) {
  let cursor=first;
  const rows=[];
  for(const cue of batch){
    if(cue.start>=boundary)break;
    while(cursor<list.length && list[cursor].id!==cue.id)cursor++;
    const next=list[cursor+1];
    const requested=batch[rows.length+1];
    const split=wlBreakAfter(cue,next)||next.start>=boundary||!!(requested && requested.id!==next.id);
    rows.push({...wlCuePayload(cue),sentenceEnd:split});
    cursor++;
  }
  const prev=list[first-1],next=list[cursor];
  const continues=prev && prev.start>=chapterStart && !wlBreakAfter(prev,list[first]);
  // Do not leak the first sentence of the next batch into a completed sentence.
  // If a long sentence exceeded the batch limit, include only its immediate continuation.
  const context=[];
  if(continues)context.push("上句未完 "+prev.text);
  if(next && !rows.at(-1).sentenceEnd){
    const continuation=next.text.split(/(?<=[.!?。！？])\s+/u,1)[0];
    context.push("下句续文 "+continuation);
  }
  return {rows,last:cursor-1,neighbors:context.join(" / "),
    prevContext:continues && prev.aiTranslation?wlCollectPrevContext(list,rows,1):[]};
}
function wlPlayableSeconds(list, anchor, time, speed, gaps) {
  let until = Math.max(time || 0, list[anchor]?.start || 0);
  const start=until;
  for (let i=anchor;i<Math.min(list.length,anchor+WL_TR_LOOKAHEAD_CAP);i++) {
    if (!list[i]?.aiTranslation && !gaps?.has(list[i]?.id)) break;
    until=Math.max(until,list[i].end);
  }
  return (until-start)/Math.max(0.25,speed||1);
}
function wlCuePayload({id,text,start,end}) {return {id,text,start,end}}
const wlCueFingerprints=new WeakMap();
function wlTrackVersion(cues) {
  // The complete timeline contributes to the identity, including changes to middle rows.
  let a=2166136261,b=5381;
  for(const cue of cues){
    let hash=wlCueFingerprints.get(cue);
    if(!wlSameLine(hash,cue)){
      const key=JSON.stringify(wlCuePayload(cue));
      let x=2166136261,y=5381;
      for(let i=0;i<key.length;i++){
        x=Math.imul(x^key.charCodeAt(i),16777619);
        y=Math.imul(y,33)^key.charCodeAt(i);
      }
      hash={...wlCuePayload(cue),x,y};
      wlCueFingerprints.set(cue,hash);
    }
    a=Math.imul(a^hash.x,16777619);
    b=Math.imul(b,33)^hash.y;
  }
  return [cues.length,a,b].join(".");
}
function wlSameLine(a,b){
  return !!a && !!b && a.id===b.id && a.start===b.start && a.end===b.end && a.text===b.text;
}
function wlNextGap(list,anchor,ids){
  let closest=null,distance=Infinity;
  for(let i=0;i<list.length;i++){
    const cue=list[i];
    if(cue.aiTranslation || !ids.has(cue.id))continue;
    const priority=i>=anchor?i-anchor:anchor-i+1;
    if(priority<distance){closest=cue;distance=priority}
  }
  return closest;
}
// A far-away cached gap can be a missed line or a whole section the viewer skipped.
// Only short bounded holes should be repaired beyond the normal playback range.
function wlCachedGap(list,anchor,blocked){
  let lastHit=-1;
  for(let i=anchor;i<list.length;i++){
    if(!list[i].aiTranslation)continue;
    if(lastHit>=0 && i-lastHit>1 && i-lastHit<=5){
      const batch=wlPickPriorityBatch(list.slice(lastHit+1,i),0,blocked);
      if(batch.length)return {mode:"repair",batch};
    }
    lastHit=i;
  }
  return null;
}
function wlEarlierGap(cues,end,blocked){
  const first=cues.findIndex((cue,i)=>i<end && !cue.aiTranslation && !blocked.has(cue.id));
  if(first<0)return null;
  const batch=wlPickPriorityBatch(cues.slice(0,end),first,blocked);
  return batch.length?{mode:"repair",batch}:null;
}
function wlPickPriorityBatch(cues,anchorIndex,inFlightIds,opts){
  let list=Array.isArray(cues)?cues:[],len=list.length;
  if(!len)return[];
  let start=Math.max(0,Math.min(len-1,Number.isFinite(anchorIndex)?anchorIndex:0));
  let maxCues=opts?.maxCues??WL_TR_BATCH_CUES;
  let maxChars=opts?.maxChars??WL_TR_BATCH_CHARS;
  let lookaheadCap=opts?.maxLookahead??WL_TR_LOOKAHEAD_CAP;
  let mergeScan=opts?.mergeScan??WL_TR_MERGE_SCAN;
  let infl=inFlightIds instanceof Set?inFlightIds:new Set();
  let lookEnd=Math.min(len,start+lookaheadCap);
  let hasUrgent=!1;
  for(let i=start;i<lookEnd;i++){
    let c=list[i];
    if(c&&!c.aiTranslation&&!infl.has(c.id)){hasUrgent=!0;break}
  }
  if(!hasUrgent)return[];
  let batch=[],chars=0,lastStop=0,lastIndex=-1,scanEnd=Math.min(len,start+mergeScan);
  for(let i=start;i<scanEnd&&batch.length<maxCues;i++){
    let c=list[i];
    if(!c||c.aiTranslation||infl.has(c.id))continue;
    let cLen=(c.text||"").length;
    if(batch.length>0&&chars+cLen>maxChars)break;
    if(batch.length && i!==lastIndex+1)lastStop=batch.length;
    batch.push(c);
    chars+=cLen;
    lastIndex=i;
    if(wlBreakAfter(c,list[i+1]))lastStop=batch.length;
  }
  // Back up to a sentence boundary without enlarging fast or rolling requests.
  // Long unpunctuated captions still make progress at the normal size limit.
  return lastStop && lastStop<batch.length ? batch.slice(0,lastStop) : batch;
}
function wlCountCoveredAhead(cues,anchorIndex,inFlightIds,limit=WL_TR_LOOKAHEAD_CAP){
  let list=Array.isArray(cues)?cues:[],len=list.length;
  if(!len)return 0;
  let start=Math.max(0,Math.min(len-1,Number.isFinite(anchorIndex)?anchorIndex:0));
  let infl=inFlightIds instanceof Set?inFlightIds:new Set();
  let end=Math.min(len,start+limit),covered=0;
  for(let i=start;i<end;i++){
    let c=list[i];
    if(c&&(c.aiTranslation||infl.has(c.id)))covered++;
    else break;
  }
  return covered;
}
// True when the cue currently on screen has no translation and is not already being fetched:
// triggers a fast 5-cue bootstrap batch for low-latency playback start or seek landing.
function wlNeedsFastBootstrap(cues,anchorIndex,inFlightIds){
  let list=Array.isArray(cues)?cues:[],len=list.length;
  if(!len)return!1;
  let start=Math.max(0,Math.min(len-1,Number.isFinite(anchorIndex)?anchorIndex:0));
  return wlCountCoveredAhead(list,start,inFlightIds,1)===0;
}
// Collect up to 2 immediately preceding already-translated cues right before batch[0]
// so the next 40-cue batch keeps pronouns, terminology, and split sentences seamless across boundaries.
function wlCollectPrevContext(cues,batch,maxPrev=WL_TR_PREV_CONTEXT_CUES){
  let list=Array.isArray(cues)?cues:[],b=Array.isArray(batch)?batch:[];
  if(!list.length||!b.length||maxPrev<=0)return[];
  let firstId=b[0]?.id;
  if(!firstId)return[];
  let firstIdx=list.findIndex(c=>c&&c.id===firstId);
  if(firstIdx<=0)return[];
  let out=[];
  for(let i=firstIdx-1;i>=Math.max(0,firstIdx-4)&&out.length<maxPrev;i--){
    let c=list[i];
    if(!c||!c.aiTranslation||!c.text)continue;
    let txt=String(c.text).trim();
    if(!/[A-Za-z]/.test(txt))continue;
    out.unshift({text:txt.slice(0,90),translation:String(c.aiTranslation).trim().slice(0,90)});
  }
  return out;
}
// Context-aware two-stage planner:
// 1. Cold open or seek into untranslated territory (covered===0) -> instant 5-cue fast batch (even on slot 2).
// 2. While fast batch is in-flight -> wait ~1s so the upcoming 40-cue batch inherits its freshly updated summary!
// 3. Sequential rolling 40-cue batches when covered < trigger (20 cues) -> every batch receives the previous batch's evolved summary!
function wlPlanNextTranslationBatch(cues,anchorIndex,inFlightIds,opts={}){
  let list=Array.isArray(cues)?cues:[];
  if(!list.length)return null;
  let activeWorkers=Math.max(0,Number(opts.activeWorkers)||0);
  let maxConcurrent=Math.max(1,Number(opts.maxConcurrent)||WL_TR_MAX_CONCURRENT);
  if(activeWorkers>=maxConcurrent)return null;
  let manual=!!opts.manual;
  let autoTranslate=!!opts.autoTranslate;
  let videoPaused=!!opts.videoPaused;
  let fastInFlight=!!opts.fastInFlight;
  let chainFromFast=!!opts.chainFromFast;

  // Stage 1: Instant 5-cue bootstrap whenever current anchor cue is untranslated & not in-flight
  if(wlNeedsFastBootstrap(list,anchorIndex,inFlightIds)){
    let fastBatch=wlPickPriorityBatch(list,anchorIndex,inFlightIds,{
      maxCues:opts.fastCues??WL_TR_FAST_CUES,
      maxChars:opts.fastChars??WL_TR_FAST_CHARS,
      maxLookahead:opts.fastCues??WL_TR_FAST_CUES,
      mergeScan:(opts.fastCues??WL_TR_FAST_CUES)+4,
    });
    if(fastBatch.length){
      return{mode:"fast",batch:fastBatch,chainNext:manual||autoTranslate};
    }
  }

  // Stage 2: Let in-flight 5-cue bootstrap finish (~1s) so the next 40-cue batch inherits its fresh summary & prevContext
  if(fastInFlight)return null;

  // Stage 3: Sequential 40-cue rolling prefetch (one rolling batch at a time so each batch builds on the previous summary!)
  if(activeWorkers>0)return null;
  if(!manual&&!chainFromFast&&(!autoTranslate||videoPaused))return null;

  let covered=wlCountCoveredAhead(list,anchorIndex,inFlightIds,WL_TR_LOOKAHEAD_CAP);
  const enough=Number.isFinite(opts.time)
    ? wlPlayableSeconds(list,anchorIndex,opts.time,opts.speed,opts.gaps)>=(opts.dubbing?40:28)
    : covered>=WL_TR_LOOKAHEAD_TRIGGER;
  if(enough&&!manual&&!opts.whole)return null;
  let rollingBatch=wlPickPriorityBatch(list,anchorIndex,inFlightIds,{
    maxCues:opts.batchCues??WL_TR_BATCH_CUES,
    maxChars:opts.batchChars??WL_TR_BATCH_CHARS,
    maxLookahead:WL_TR_LOOKAHEAD_CAP,
  });
  if(!rollingBatch.length)return null;
  return{mode:"rolling",batch:rollingBatch,chainNext:!1};
}
/* Wordlight playback translation scheduler v2 end */
