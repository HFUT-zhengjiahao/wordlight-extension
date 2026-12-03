/* Wordlight speed engine v2 */
var wlSpDigits={1:1,2:2,3:3},wlSpStepMap={Minus:-1,NumpadSubtract:-1,Equal:1,NumpadAdd:1},wlSpMinRate=.25,wlSpMaxRate=16,wlSpSpaceGap=500,wlSpSeekSec=5,wlSpInputSel='input, textarea, select, [contenteditable="true"], [role="textbox"]';
function {{CLAMP_FN}}(e){let a=Number(e);return!Number.isFinite(a)||a<=0?1:Math.min(wlSpMaxRate,Math.max(wlSpMinRate,Math.round(a*100)/100))}
function wlSpClampStep(e){let a=Number(e);return!Number.isFinite(a)||a<=0?.25:Math.min(1,Math.max(.05,Math.round(a*100)/100))}
function {{FMT_FN}}(e){let a={{CLAMP_FN}}(e);return Number.isInteger(a)?`${a.toFixed(1)}x`:`${a}x`}
function wlBoostKeySymbol(code){return code==="ArrowLeft"?"←":code==="ArrowUp"?"↑":code==="ArrowDown"?"↓":"→"}
function wlSpFirstEl(e){for(let a of e.composedPath())if(a instanceof Element)return a;return null}
function wlSpIsInteractive(e){let a=wlSpFirstEl(e);return!!a?.closest('[role="slider"], [role="tab"], [role="radio"]')}
function wlSpIsEditable(e){let a=wlSpFirstEl(e);return a?!!a.closest(wlSpInputSel)||a.isContentEditable:!1}
function wlSpIsButton(e){return!!wlSpFirstEl(e)?.closest('button, a, [role="button"], [role="menuitem"], [role="slider"], [role="switch"]')}
function wlSpHasModifier(e){return!!(e.altKey||e.ctrlKey||e.metaKey)}
var {{CLASS_NAME}}=class{
  constructor(a,t,l={}){
    this.video=a;this.options=l;this.settings=t;
    this.baseSpeed={{CLAMP_FN}}(t.baseSpeed);
    if(this.baseSpeed!==1)this.lastNonOneSpeed=this.baseSpeed;
    window.addEventListener("keydown",this.onKeyDown,!0);
    window.addEventListener("keyup",this.onKeyUp,!0);
    window.addEventListener("blur",this.onBlur);
    document.addEventListener("visibilitychange",this.onVisibility);
    a.addEventListener("ratechange",this.onRateChange);
    a.addEventListener("loadedmetadata",this.onPlayerReset);
    this.apply();
  }
  video;options;settings;baseSpeed;lastNonOneSpeed=1.5;boosting=!1;applying=!1;pendingKey=null;holdTimer;resetTimer;hudTimer;spaceDownAt=null;spaceHintShown=!1;attachedAt=Date.now();disposed=!1;
  setSettings(a){
    let t=this.settings;this.settings=a;
    let nextBase={{CLAMP_FN}}(a.baseSpeed);
    if(nextBase!==this.baseSpeed){
      if(nextBase!==1)this.lastNonOneSpeed=nextBase;
      this.baseSpeed=nextBase;
    }
    a.boostKey!==t.boostKey&&this.cancelPending();
    if(a.enabled){this.apply();}
    else{this.cancelPending();this.spaceDownAt=null;this.stopBoost();}
  }
  getBaseSpeed(){return this.baseSpeed}
  isBoosting(){return this.boosting}
  getBoostRate(){
    let target={{CLAMP_FN}}(this.settings.boostSpeed);
    if(this.baseSpeed>=target){
      let step=Math.max(.5,wlSpClampStep(this.settings.stepRate)*2);
      return {{CLAMP_FN}}(Math.min(4,this.baseSpeed+step));
    }
    return target;
  }
  setBaseSpeed(a,t=!1){
    let l={{CLAMP_FN}}(a);
    let prev=this.baseSpeed;
    if(l!==1)this.lastNonOneSpeed=l;
    if(l===prev&&!this.boosting){
      t||this.emitHud({kind:"rate",rate:l,label:l===1?"原速":"当前倍速",sticky:!1},950);
      return;
    }
    this.baseSpeed=l;
    this.apply();
    if(!t){
      this.emitHud({kind:"rate",rate:l,label:l===1?"恢复原速":l>prev?"加速":"减速",sticky:!1},1150);
    }
    this.options.onBaseSpeedChange?.(l);
  }
  toggleNormalSpeed(silent=!1){
    if(Math.abs(this.baseSpeed-1)<.001){
      let back=this.lastNonOneSpeed&&Math.abs(this.lastNonOneSpeed-1)>=.001?this.lastNonOneSpeed:1.5;
      this.setBaseSpeed(back,silent);
    }else{
      this.setBaseSpeed(1,silent);
    }
  }
  step(dir,silent=!1){
    let s=wlSpClampStep(this.settings.stepRate);
    let raw=this.baseSpeed+s*dir;
    let snapped=Math.round(raw/s)*s;
    let next={{CLAMP_FN}}(snapped);
    if(Math.abs(next-this.baseSpeed)<.001)next={{CLAMP_FN}}(raw);
    this.setBaseSpeed(next,silent);
  }
  dispose(){
    this.disposed=!0;this.cancelPending();
    clearTimeout(this.resetTimer);this.resetTimer=void 0;
    clearTimeout(this.hudTimer);this.hudTimer=void 0;
    window.removeEventListener("keydown",this.onKeyDown,!0);
    window.removeEventListener("keyup",this.onKeyUp,!0);
    window.removeEventListener("blur",this.onBlur);
    document.removeEventListener("visibilitychange",this.onVisibility);
    this.video.removeEventListener("ratechange",this.onRateChange);
    this.video.removeEventListener("loadedmetadata",this.onPlayerReset);
    this.stopBoost();
  }
  inPlayerContext(){
    if(!this.video||this.disposed||!this.video.isConnected)return!1;
    let a=document.getElementById("movie_player");
    return!!(a&&a.contains(this.video)||location.pathname==="/watch"||location.pathname.startsWith("/shorts/")||location.pathname.startsWith("/embed/")||document.fullscreenElement?.querySelector?.("video")||document.querySelector("video")===this.video);
  }
  shouldIgnore(a){
    return!this.settings.enabled||a.isComposing||wlSpIsEditable(a);
  }
  onKeyDown=a=>{
    if(this.shouldIgnore(a)||!this.inPlayerContext())return;
    if(this.settings.killSpaceBoost&&(a.code==="Space"||a.key===" ")&&!wlSpHasModifier(a)&&!wlSpIsButton(a)){
      a.preventDefault();a.stopImmediatePropagation();
      !a.repeat&&this.spaceDownAt===null&&(this.spaceDownAt=performance.now());
      return;
    }
    if(this.settings.digits&&wlSpDigits[a.key]!==void 0){
      let l=wlSpHasModifier(a)||a.shiftKey;
      if(this.settings.digitsRequireModifier!==l)return;
      a.preventDefault();a.stopImmediatePropagation();
      if(!a.repeat){
        if(a.key==="1")this.toggleNormalSpeed();
        else this.setBaseSpeed(wlSpDigits[a.key]);
      }
      return;
    }
    if(this.settings.stepKeys&&wlSpStepMap[a.code]!==void 0){
      if(wlSpHasModifier(a))return;
      a.preventDefault();a.stopImmediatePropagation();
      if(!a.repeat)this.step(wlSpStepMap[a.code]);
      return;
    }
    if(a.code===this.settings.boostKey){
      if(wlSpHasModifier(a)||a.shiftKey||wlSpIsInteractive(a))return;
      a.preventDefault();a.stopImmediatePropagation();
      if(a.repeat)return;
      this.pendingKey=a.code;
      clearTimeout(this.holdTimer);
      this.holdTimer=setTimeout(()=>{this.pendingKey===a.code&&this.startBoost()},this.settings.longPressMs);
    }
  };
  onKeyUp=a=>{
    if(this.shouldIgnore(a))return;
    if(this.settings.killSpaceBoost&&(a.code==="Space"||a.key===" ")&&this.spaceDownAt!==null){
      a.preventDefault();a.stopImmediatePropagation();
      let l=performance.now()-this.spaceDownAt;this.spaceDownAt=null;
      if(l<wlSpSpaceGap){this.togglePlay();}
      else if(!this.spaceHintShown){
        this.spaceHintShown=!0;
        this.emitHud({kind:"action",text:`长按 ${wlBoostKeySymbol(this.settings.boostKey)} 临时倍速`,sticky:!1},1600);
      }
      return;
    }
    if(a.code!==this.settings.boostKey||this.pendingKey!==a.code)return;
    let t=this.boosting;
    this.cancelPending();
    t||(a.preventDefault(),a.stopImmediatePropagation(),this.replayNativeArrow(a.code));
    this.stopBoost();
  };
  onBlur=()=>{this.cancelPending();this.spaceDownAt=null;this.stopBoost()};
  onVisibility=()=>{document.hidden&&this.onBlur()};
  cancelPending(){clearTimeout(this.holdTimer);this.holdTimer=void 0;this.pendingKey=null}
  startBoost(){
    if(this.boosting||!this.video||this.disposed)return;
    this.boosting=!0;
    let rate=this.desiredRate();
    this.apply();
    this.options.onBoostChange?.(!0,rate);
    this.emitHud({kind:"boost",rate,label:"倍速播放中",sticky:!0});
  }
  stopBoost(){
    if(!this.boosting)return;
    this.boosting=!1;
    this.apply();
    this.options.onBoostChange?.(!1,this.baseSpeed);
    this.emitHud(null);
  }
  desiredRate(){return {{CLAMP_FN}}(this.boosting?this.getBoostRate():this.baseSpeed)}
  apply(){
    if(this.disposed)return;
    let a=this.desiredRate();
    if(!(Math.abs(this.video.playbackRate-a)<.001)){
      this.applying=!0;
      try{this.video.playbackRate=a}catch{}finally{this.applying=!1}
      this.options.onRateApplied?.();
    }
  }
  onRateChange=()=>{
    if(this.applying||this.disposed)return;
    let a={{CLAMP_FN}}(this.video.playbackRate);
    if(!(Math.abs(a-this.desiredRate())<.001)){
      if(Date.now()-this.attachedAt<1500){this.apply();return}
      if(a!==1)this.lastNonOneSpeed=a;
      this.baseSpeed=a;
      this.options.onBaseSpeedChange?.(a);
    }
  };
  onPlayerReset=()=>{
    this.attachedAt=Date.now();
    clearTimeout(this.resetTimer);
    this.resetTimer=setTimeout(()=>{this.resetTimer=void 0;this.stopBoost();this.apply()},80);
  };
  togglePlay(){this.video.paused?this.video.play().catch(()=>{}):this.video.pause()}
  replayNativeArrow(a){
    if(a==="ArrowRight"||a==="ArrowLeft"){
      let o=a==="ArrowRight"?wlSpSeekSec:-wlSpSeekSec;
      let r=Number.isFinite(this.video.duration)?this.video.duration:0;
      let n=Math.min(r>0?Math.max(0,r-.1):Number.POSITIVE_INFINITY,Math.max(0,this.video.currentTime+o));
      try{this.video.currentTime=n}catch{}
      this.emitHud({kind:"action",text:`${o>0?"+":""}${o} 秒`,icon:o>0?"fwd":"rew",sticky:!1},900);
      return;
    }
    let t=document.getElementById("movie_player"),l=null;
    try{l=t?.getVolume?.()??null}catch{l=null}
    (l==null||!Number.isFinite(l))&&(l=this.video.volume*100);
    let u=Math.min(100,Math.max(0,l+(a==="ArrowUp"?5:-5)));
    t?.setVolume?t.setVolume(u):this.video.volume=u/100;
    this.emitHud({kind:"action",text:`音量 ${Math.round(u)}%`,icon:"vol",sticky:!1},900);
  }
  emitHud(payload,ttl=1100){
    clearTimeout(this.hudTimer);this.hudTimer=void 0;
    if(!payload){this.options.onHudChange?.(null);return}
    if(!this.settings.showToast)return;
    if(this.options.onHudChange){
      this.options.onHudChange(payload);
      if(!payload.sticky&&ttl>0){
        this.hudTimer=setTimeout(()=>{this.hudTimer=void 0;this.boosting||this.options.onHudChange?.(null)},ttl);
      }
    }else{
      let msg=payload.kind==="boost"?`长按倍速 ${{{FMT_FN}}(payload.rate)}`:payload.kind==="rate"?{{FMT_FN}}(payload.rate):payload.text;
      this.toast(msg);
    }
  }
  toast(a){this.settings.showToast&&this.options.onToast?.(a)}
};
/* Wordlight speed engine v2 end */
