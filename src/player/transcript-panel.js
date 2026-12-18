/* Wordlight transcript panel v2 */
const WlTranscriptRow=(0,{{REACT_NS}}.memo)(function WlTranscriptRow({cue:v,idx:R,isCurrent,isLooping,isCopied,showTranslation,dictionary,saved,showWord,selectWord,ready,onSeek,onReplay,onLoop,onCopy}){
  return(0,{{JSX_NS}}.jsxs)("div",{className:`transcript-row wl-stream-row${isCurrent?" current":""}${isLooping?" is-looping":""}`,"data-cue-index":R,children:[
    (0,{{JSX_NS}}.jsx)("button",{type:"button",className:"wl-stream-time",onClick:()=>onSeek(R),"aria-label":`跳转 ${{{FMT_TIME}}(v.start)}`,children:{{FMT_TIME}}(v.start)}),
    (0,{{JSX_NS}}.jsxs)("div",{className:"wl-stream-body",children:[
      (0,{{JSX_NS}}.jsx)("div",{className:"cue-original",children:(0,{{JSX_NS}}.jsx)({{TOKEN_COMP}},{cue:v,dictionary,saved,showWord,selectWord,ready})}),
      showTranslation&&(0,{{JSX_NS}}.jsx)("p",{className:"cue-translation",onClick:()=>onSeek(R),children:v.translation||"等待翻译…"})
    ]}),
    (0,{{JSX_NS}}.jsxs)("div",{className:"wl-stream-acts",children:[
      (0,{{JSX_NS}}.jsx)("button",{type:"button",className:"wl-cue-act",title:"重播此句",onClick:ev=>onReplay(ev,R),children:(0,{{JSX_NS}}.jsx)({{REPLAY_ICON}},{size:12})}),
      (0,{{JSX_NS}}.jsx)("button",{type:"button",className:`wl-cue-act${isLooping?" is-active":""}`,title:isLooping?"取消单句循环":"单句循环此句",onClick:ev=>onLoop(ev,R),children:(0,{{JSX_NS}}.jsx)({{LOOP_ICON}},{size:12})}),
      (0,{{JSX_NS}}.jsx)("button",{type:"button",className:`wl-cue-act${isCopied?" is-copied":""}`,title:isCopied?"已复制":"复制中英双语",onClick:ev=>onCopy(ev,v),children:isCopied?(0,{{JSX_NS}}.jsx)("svg",{width:12,height:12,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",children:(0,{{JSX_NS}}.jsx)("path",{d:"M3.5 8.5L6.5 11.5L12.5 4.5"})}):(0,{{JSX_NS}}.jsx)("svg",{width:12,height:12,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round",strokeLinejoin:"round",children:[(0,{{JSX_NS}}.jsx)("rect",{x:5.5,y:5.5,width:8,height:8,rx:1.5}),(0,{{JSX_NS}}.jsx)("path",{d:"M3.5 10.5H3a1.5 1.5 0 0 1-1.5-1.5V3A1.5 1.5 0 0 1 3 1.5h6A1.5 1.5 0 0 1 10.5 3v.5"})]})})
    ]})
  ]});
});
// Preserve the reading line when the panel width changes, without measuring on playback ticks.
class WlReadingPosition extends {{REACT_NS}}.Component {
  getSnapshotBeforeUpdate(prev) {
    if (prev.sidebarWidth===this.props.sidebarWidth || prev.first!==this.props.first) return null;
    const box=this.props.scroll.current;
    const rows=box?.querySelector(".wl-stream-list")?.children;
    if (!rows?.length || box.scrollTop<=1) return null;
    const origin=box.getBoundingClientRect().top;
    let lo=0,hi=rows.length-1;
    while(lo<hi) {
      const mid=(lo+hi)>>1;
      if(rows[mid].getBoundingClientRect().top<origin) lo=mid+1;
      else hi=mid;
    }
    const row=rows[lo];
    return {box,row,offset:row.getBoundingClientRect().top-origin};
  }
  componentDidUpdate(prev,state,anchor) {
    if(!anchor)return;
    const {box,row,offset}=anchor;
    if(!box.contains(row))return;
    const dy=row.getBoundingClientRect().top-box.getBoundingClientRect().top-offset;
    if(Math.abs(dy)<1)return;
    this.props.guard.current=Date.now()+180;
    box.scrollTop+=dy;
    this.props.last.current=box.scrollTop;
  }
  render(){return this.props.children}
}
function {{FN}}({cues:e,index:a,sidebarWidth,controller:t,tokenProps:l,message:u,reload:r,translate:i,whole,onWhole,error:s,loop:wlLoop,onToggleLoop:wlToggleLoop,onToast:wlToast}){
  let[S,b]=(0,{{REACT_NS}}.useState)(!0),[copiedId,setCopiedId]=(0,{{REACT_NS}}.useState)(""),D=(0,{{REACT_NS}}.useRef)(null),copyTimer=(0,{{REACT_NS}}.useRef)(null),lastIdxRef=(0,{{REACT_NS}}.useRef)(-1),autoScrollUntilRef=(0,{{REACT_NS}}.useRef)(0),lastScrollTopRef=(0,{{REACT_NS}}.useRef)(0),followRef=(0,{{REACT_NS}}.useRef)(S);
  followRef.current=S;
  if(a>=0&&a<e.length)lastIdxRef.current=a;
  let firstCueId=e[0]?.id||"";
  (0,{{REACT_NS}}.useEffect)(()=>{lastIdxRef.current=-1;autoScrollUntilRef.current=0;lastScrollTopRef.current=0},[firstCueId]);
  let targetIdx=a>=0&&a<e.length?a:(lastIdxRef.current>=0&&lastIdxRef.current<e.length?lastIdxRef.current:-1);
  let scrollToRow=(0,{{REACT_NS}}.useCallback)((idx,smooth=!0)=>{
    let box=D.current;
    if(!box||idx<0)return;
    let row=box.querySelector(`[data-cue-index="${idx}"]`);
    if(!row)return;
    let relTop=row.getBoundingClientRect().top-box.getBoundingClientRect().top+box.scrollTop;
    let offset=Math.max(0,relTop-Math.min(96,box.clientHeight*0.25));
    autoScrollUntilRef.current=Date.now()+(smooth?750:180);
    lastScrollTopRef.current=offset;
    box.scrollTo({top:offset,behavior:smooth?"smooth":"auto"});
  },[]);
  (0,{{REACT_NS}}.useEffect)(()=>{
    if(!S||a<0)return;
    scrollToRow(a,!0);
  },[a,S,scrollToRow]);
  (0,{{REACT_NS}}.useEffect)(()=>()=>{clearTimeout(copyTimer.current)},[]);
  let detachFollow=(0,{{REACT_NS}}.useCallback)(()=>{
    autoScrollUntilRef.current=0;
    if(followRef.current)b(!1);
  },[]);
  let handleScroll=(0,{{REACT_NS}}.useCallback)(ev=>{
    let top=ev.currentTarget.scrollTop;
    let moved=Math.abs(top-lastScrollTopRef.current)>4;
    lastScrollTopRef.current=top;
    if(moved&&Date.now()>autoScrollUntilRef.current&&followRef.current){
      b(!1);
    }
  },[]);
  let handlePointerDown=(0,{{REACT_NS}}.useCallback)(ev=>{
    let box=ev.currentTarget;
    let rect=box.getBoundingClientRect();
    // Pointer click inside the vertical scrollbar track immediately detaches follow mode
    if(ev.clientX>=rect.left+box.clientWidth){
      detachFollow();
    }
  },[detachFollow]);
  let handleCopy=(0,{{REACT_NS}}.useCallback)((ev,cue)=>{
    ev.stopPropagation();
    let payload=cue.translation?`${cue.text}\n${cue.translation}`:cue.text;
    navigator.clipboard?.writeText(payload).then(()=>{
      setCopiedId(cue.id);
      clearTimeout(copyTimer.current);
      copyTimer.current=setTimeout(()=>setCopiedId(""),1300);
      wlToast?.("已复制中英双语");
    }).catch(()=>{});
  },[wlToast]);
  let handleReplay=(0,{{REACT_NS}}.useCallback)((ev,idx)=>{
    ev.stopPropagation();
    t.seek(idx);
    t.video?.paused&&t.toggle();
  },[t]);
  let handleLoop=(0,{{REACT_NS}}.useCallback)((ev,idx)=>{
    ev.stopPropagation();
    wlToggleLoop?.(idx);
  },[wlToggleLoop]);
  const translated=e.filter(row=>row.aiTranslation).length;
  let handleSeek=(0,{{REACT_NS}}.useCallback)(idx=>{t.seek(idx)},[t]);
  return(0,{{JSX_NS}}.jsxs)("div",{className:"transcript-pane wl-tr-pane-v4",children:[
    e.length>0&&(0,{{JSX_NS}}.jsxs)("div",{className:"wl-tr-tools",children:[
      (0,{{JSX_NS}}.jsx)("span",{children:"AI 已译 "+translated+"/"+e.length}),
      !s&&!whole&&translated<e.length&&(0,{{JSX_NS}}.jsx)("button",{type:"button",onClick:i,children:"继续补译"}),
      (whole||translated<e.length)&&(0,{{JSX_NS}}.jsx)("button",{type:"button",onClick:onWhole,children:whole?"停止整片翻译":"翻译整段视频"})
    ]}),
    s&&(0,{{JSX_NS}}.jsxs)("div",{className:"inline-error",children:[s,(0,{{JSX_NS}}.jsx)("button",{onClick:i,children:"继续补译"})]}),
    (0,{{JSX_NS}}.jsx)("div",{ref:D,className:"transcript-scroll wl-stream-scroll",onWheel:detachFollow,onTouchMove:detachFollow,onPointerDown:handlePointerDown,onScroll:handleScroll,"data-testid":"transcript-list",children:e.length?(0,{{JSX_NS}}.jsx)(WlReadingPosition,{sidebarWidth,first:firstCueId,scroll:D,guard:autoScrollUntilRef,last:lastScrollTopRef,
      children:(0,{{JSX_NS}}.jsx)("div",{className:"wl-stream-list",children:e.map((v,R)=>{
      let isCurrent=R===a;
      let isLooping=!!wlLoop&&isCurrent;
      let isCopied=copiedId===v.id;
      return(0,{{JSX_NS}}.jsx)(WlTranscriptRow,{cue:v,idx:R,isCurrent,isLooping,isCopied,showTranslation:!!l.showTranslation,dictionary:l.dictionary,saved:l.saved,showWord:l.showWord,selectWord:l.selectWord,ready:l.ready,onSeek:handleSeek,onReplay:handleReplay,onLoop:handleLoop,onCopy:handleCopy},v.id);
    })})}):(0,{{JSX_NS}}.jsxs)("div",{className:"empty-state",children:[(0,{{JSX_NS}}.jsx)("div",{className:"empty-icon",children:(0,{{JSX_NS}}.jsx)({{EMPTY_ICON}},{size:26})}),(0,{{JSX_NS}}.jsx)("h3",{children:"等待字幕加载"}),(0,{{JSX_NS}}.jsx)("p",{children:u||"正在读取字幕…"}),(0,{{JSX_NS}}.jsxs)("button",{className:"primary-button",onClick:()=>r(),children:[(0,{{JSX_NS}}.jsx)({{RELOAD_ICON}},{size:14}),"重新读取"]})]})}),
    e.length>0&&!S&&targetIdx>=0&&(0,{{JSX_NS}}.jsxs)("button",{type:"button",className:"wl-follow-float",onClick:()=>{b(!0),scrollToRow(targetIdx,!0)},children:[(0,{{JSX_NS}}.jsx)({{FOLLOW_ICON}},{size:12}),"回到当前句",(0,{{JSX_NS}}.jsx)("span",{children:`${targetIdx+1}/${e.length}`})]})
  ]});
}
/* Wordlight transcript panel v2 end */
