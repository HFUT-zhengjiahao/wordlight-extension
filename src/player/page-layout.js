/* Both surfaces share a React tree, but each occupies its own slot in the watch page. */
class WlPageLayout {
  constructor(host, video, css, loadFonts) {
    this.host=host;
    this.video=video;
    this.open=false;
    this.bottomControls=true;
    this.nativePeek=false;

    // Keep the portal target stable when YouTube moves the player for theater or fullscreen.
    this.dock=document.createElement("div");
    this.dock.id="wordlight-player";
    this.dock.setAttribute("data-wl-pt-ignore","");
    const shadow=this.dock.attachShadow({mode:"open"});
    const style=document.createElement("style");
    style.textContent=css;
    this.mount=document.createElement("div");
    shadow.append(style,this.mount);
    this.style=document.createElement("style");
    this.style.id="wordlight-page-layout";
    this.style.textContent=`
      /* Leave ytd-app, its masthead and its popup container at their native width. */
      [data-wl-columns]:not([hidden]) {
        display:grid!important;
        grid-template-columns:minmax(0,1fr) var(--wordlight-panel-width)!important;
        grid-template-rows:repeat(var(--wl-rows),auto)!important;
        align-items:start!important;
        overflow:visible!important;
        isolation:isolate;
      }
      [data-wl-columns] > :not(#wordlight-root) {grid-column:1!important;min-width:0!important}
      [data-wl-columns] #secondary,[data-wl-columns] #related {display:none!important}
      [data-wl-columns] #columns {
        display:block!important;box-sizing:border-box!important;width:100%!important;
        max-width:100%!important;min-width:0!important;padding-inline:16px!important
      }
      [data-wl-columns] :is(#primary,#primary-inner) {
        width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important;
        margin-inline:0!important;padding-right:0!important
      }
      [data-wl-columns] :is(#full-bleed-container,#player-full-bleed-container,#player-container-outer,#player-container-inner) {
        max-width:100%!important;min-width:0!important
      }
      [data-wl-columns] {
        --ytd-watch-flexy-min-player-width:240px;
        --ytd-watch-flexy-available-width:calc(100vw - var(--wordlight-panel-width) - 48px)
      }
      html.wordlight-enabled .ytp-caption-window-container{visibility:hidden!important}
      html.wordlight-bottom-controls:not(.wordlight-native-peek) #movie_player :is(.ytp-chrome-bottom,.ytp-gradient-bottom){opacity:0!important;pointer-events:none!important;visibility:hidden!important}
      html.wordlight-bottom-controls.wordlight-native-peek #movie_player.ytp-autohide :is(.ytp-chrome-bottom,.ytp-gradient-bottom){opacity:1!important;pointer-events:auto!important;visibility:visible!important}
      .wordlight-fullscreen-room:not(html,body){padding-right:var(--wordlight-panel-width)!important;box-sizing:border-box!important}
      :is(html,body).wordlight-fullscreen-room :is(#full-bleed-container,#player-full-bleed-container) {
        width:calc(100vw - var(--wordlight-panel-width))!important;
        max-width:calc(100vw - var(--wordlight-panel-width))!important;
        right:auto!important
      }
    `;
    document.documentElement.append(this.style);
    this.sync();
    loadFonts(shadow);
    document.addEventListener("fullscreenchange",this.sync);
    document.addEventListener("yt-player-updated",this.sync);
  }

  playerView(settings,children) {
    return {{DOM}}().createPortal(w.createElement("div",{
      className:"wordlight-ui","data-theme":settings.uiTheme,"data-palette":settings.uiPalette,
      style:{"--highlight-unknown":settings.unknownHighlightColor,"--highlight-saved":settings.savedHighlightColor}
    },...children),this.mount);
  }

  set(open,width,enabled=true,bottomControls=this.bottomControls,nativePeek=this.nativePeek) {
    this.open=!!(open&&enabled);
    this.width=width;
    this.bottomControls=bottomControls;
    this.nativePeek=nativePeek;
    const html=document.documentElement;
    html.classList.toggle("wordlight-panel-open",this.open);
    html.classList.toggle("wordlight-enabled",enabled);
    html.classList.toggle("wordlight-bottom-controls",enabled&&bottomControls);
    html.classList.toggle("wordlight-native-peek",enabled&&bottomControls&&nativePeek);
    html.style.setProperty("--wordlight-panel-width",width+"px");
    this.sync();
    const sig=[this.open,enabled,bottomControls,width].join("|");
    if(sig!==this.lastLayoutSig){
      this.lastLayoutSig=sig;
      cancelAnimationFrame(this.frame);
      this.frame=requestAnimationFrame(()=>window.dispatchEvent(new Event("resize")));
    }
  }

  setGrid(grid) {
    if(this.grid!==grid){
      this.grid?.removeAttribute("data-wl-columns");
      this.grid?.style.removeProperty("--wl-rows");
      this.grid=grid;
      if(grid){
        grid.setAttribute("data-wl-columns","");
        const masthead=grid!==document.body&&document.querySelector("#masthead-container, ytd-masthead");
        this.host.style.setProperty("--wl-page-top",masthead?"var(--ytd-masthead-height, "+Math.round(masthead.getBoundingClientRect().height)+"px)":"0px");
      }
    }
    // Every page-owned section stays in document order in column one. No native nodes are moved.
    if(grid){
      const count=String(Math.max(1,grid.childElementCount-1));
      if(grid.style.getPropertyValue("--wl-rows")!==count)grid.style.setProperty("--wl-rows",count);
    }
  }

  sync=()=>{
    const video=this.video;
    if(!video.isConnected)return;
    const full=document.fullscreenElement;
    const demo=video.closest(".demo-video-wrap");
    const watch=video.closest("ytd-watch-flexy,ytd-watch-grid");
    const grid=this.open&&!full?(demo?document.body:watch):null;
    const parent=full===document.documentElement?document.body:full||grid||document.body;
    if(this.host.parentNode!==parent){
      if(grid)parent.prepend(this.host);
      else parent.append(this.host);
    }
    this.host.toggleAttribute("data-wl-sidebar",!!grid);
    if(this.room!==full)this.room?.classList.remove("wordlight-fullscreen-room");
    this.room=full;
    full?.classList.toggle("wordlight-fullscreen-room",this.open);

    const anchor=!full&&(
      demo || video.closest("#full-bleed-container") || video.closest("#player-full-bleed-container") ||
      video.closest("#player-container-outer") || watch?.querySelector("#player-container-outer") ||
      video.closest("#player, ytd-player, #movie_player")
    );
    if(anchor){
      if(anchor.nextElementSibling!==this.dock)anchor.after(this.dock);
    }else if(this.dock.parentNode!==parent){
      parent.append(this.dock);
    }
    this.dock.toggleAttribute("data-wl-inline",!!anchor);
    this.dock.toggleAttribute("data-wl-demo",!!demo);
    this.setGrid(grid);
  };

  measure() {
    // Reuse the player's resize/navigation checks to recover after an in-place DOM replacement.
    this.sync();
    const full=!!document.fullscreenElement;
    const player=this.video.closest("#movie_player, .demo-video-wrap")||this.video;
    const rect=player.getBoundingClientRect();
    const inline=this.dock.hasAttribute("data-wl-inline");
    // A fullscreen player includes the padding reserved for the sidebar in its bounding box.
    const width=full&&this.open?Math.min(rect.width,window.innerWidth-this.width-rect.left):rect.width;
    const origin=inline?this.dock.getBoundingClientRect():full?{left:0,top:0}:{left:-window.scrollX,top:-window.scrollY};
    // YouTube parks the video one frame above the player while the poster is showing.
    // Align captions with the visible picture, or the player itself until playback starts.
    const video=this.video.getBoundingClientRect();
    const left=Math.max(rect.left,video.left),top=Math.max(rect.top,video.top);
    const right=Math.min(rect.left+width,video.left+video.width);
    const bottom=Math.min(rect.top+rect.height,video.top+video.height);
    const captionRect=right-left>1&&bottom-top>1
      ?{left,top,width:right-left,height:bottom-top}
      :{left:rect.left,top:rect.top,width,height:rect.height};
    return {
      origin,captionRect,
      box:{
        left:Math.round(rect.left-origin.left),top:Math.round(rect.top-origin.top),
        width:Math.max(0,Math.round(width)),height:Math.round(rect.height),
        inline,edge:inline&&rect.left<=4,full
      }
    };
  }

  dispose() {
    cancelAnimationFrame(this.frame);
    document.removeEventListener("fullscreenchange",this.sync);
    document.removeEventListener("yt-player-updated",this.sync);
    this.setGrid(null);
    this.room?.classList.remove("wordlight-fullscreen-room");
    this.dock.remove();
    this.style.remove();
    const html=document.documentElement;
    html.classList.remove("wordlight-panel-open","wordlight-enabled","wordlight-bottom-controls","wordlight-native-peek");
    html.style.removeProperty("--wordlight-panel-width");
  }
}
