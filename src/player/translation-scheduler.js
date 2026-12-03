/* Wordlight playback translation scheduler v2 */
var WL_TR_MAX_CONCURRENT=2,WL_TR_FAST_CUES=5,WL_TR_FAST_CHARS=700,WL_TR_BATCH_CUES=40,WL_TR_BATCH_CHARS=3200,WL_TR_LOOKAHEAD_TRIGGER=20,WL_TR_LOOKAHEAD_CAP=80,WL_TR_MERGE_SCAN=120,WL_TR_SEEK_DEBOUNCE=320,WL_TR_PREV_CONTEXT_CUES=2;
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
  let batch=[],chars=0,scanEnd=Math.min(len,start+mergeScan);
  for(let i=start;i<scanEnd&&batch.length<maxCues;i++){
    let c=list[i];
    if(!c||c.aiTranslation||infl.has(c.id))continue;
    let cLen=(c.text||"").length;
    if(batch.length>0&&chars+cLen>maxChars)break;
    batch.push(c);
    chars+=cLen;
  }
  return batch;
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
  if(covered>=WL_TR_LOOKAHEAD_TRIGGER&&!manual)return null;
  let rollingBatch=wlPickPriorityBatch(list,anchorIndex,inFlightIds,{
    maxCues:opts.batchCues??WL_TR_BATCH_CUES,
    maxChars:opts.batchChars??WL_TR_BATCH_CHARS,
    maxLookahead:WL_TR_LOOKAHEAD_CAP,
  });
  if(!rollingBatch.length)return null;
  return{mode:"rolling",batch:rollingBatch,chainNext:!1};
}
/* Wordlight playback translation scheduler v2 end */
