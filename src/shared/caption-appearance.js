/* Shared by the settings preview and by both players. Keep video colors independent of page themes. */
function wlCaptionVars(t){
  return {
    "--original-size":t.originalSize+"px","--translated-size":t.translatedSize+"px",
    "--original-font":t.originalFont,"--translated-font":t.translatedFont,
    "--original-weight":t.originalWeight,"--translated-weight":t.translatedWeight,
    "--cinema-text":t.cinemaTextColor||"#ffffff","--cinema-outline":t.cinemaOutlineColor||"#000000",
    "--cinema-outline-width":`${t.cinemaOutlineWidth??3.2}px`,
    "--highlight-saved":t.savedHighlightColor
  };
}
// A drag previews each value locally, then writes the final value just once.
// Keyboard, assistive technology and single programmatic input events have no pointer phase.
function WlCaptionRange({field,label,value,min,max,unit=" px",step=1,preview,update}){
  const h={{REACT}}.createElement;
  const pointer={{REACT}}.useRef(null);
  {{REACT}}.useEffect(()=>()=>{
    if(pointer.current?.value!=null)preview(null);
  },[preview]);
  const finish=()=>{
    const draft=pointer.current;
    pointer.current=null;
    if(!draft||draft.value==null)return;
    preview(null);
    update({[field]:draft.value});
  };
  return h("label",{className:"wl-caption-range"},
    h("span",null,label),
    h("input",{type:"range",min,max,step,value,style:{"--fill":(max>min?Math.max(0,Math.min(100,(value-min)/(max-min)*100)):0)+"%"},"aria-label":label,
      onPointerDown:e=>{
        if(e.button!==0||!e.isPrimary)return;
        pointer.current={};
        e.currentTarget.setPointerCapture(e.pointerId);
      },
      onChange:e=>{
        const v=Number(e.target.value);
        if(pointer.current){pointer.current.value=v;preview({[field]:v})}
        else update({[field]:v});
      },
      onPointerUp:finish,onPointerCancel:finish,onLostPointerCapture:finish,onBlur:finish}),
    h("output",null,Number(value.toFixed(step<.1?2:1))+unit));
}
