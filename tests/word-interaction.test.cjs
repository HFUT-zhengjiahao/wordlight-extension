const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const root = process.env.WORDLIGHT_DIR || path.resolve(__dirname, '..');
function setup(){
  const roots = [new EventTarget(), new EventTarget()];
  const events = new EventTarget(), active = new Set(), log = [];
  const timers = new Map(); let id=0;
  const context = vm.createContext({
    setTimeout(fn){timers.set(++id,fn);return id}, clearTimeout(k){timers.delete(k)},
    wlBuildPhrase(text,a,b){return text.split(' ').slice(Math.min(a,b),Math.max(a,b)+1).join(' ')},
  });
  vm.runInContext(fs.readFileSync(path.join(root,'src/player/word-interaction.js'),'utf8'),context);
  const words=roots.map((_,r)=>{
    const items=[];
    const scope={contains: n=>items.includes(n),isConnected:true,getBoundingClientRect:()=>({}),querySelectorAll:()=>items};
    for(const [i,word] of ['under','their','own','gravity'].entries()){
      const key=r+'-'+i;
      const button={
        dataset:{word, tokenIdx:String(i),cueId:'cue'},
        closest(selector){
          if(selector.startsWith('.caption-anchor'))return r===1?button:null;
          if(selector.includes('original-line'))return scope;
          return selector.includes('word-token')?button:null;
        },
        classList:{toggle(name,v){if(v)active.add(key);else active.delete(key)}, remove(){active.delete(key)}},
      };
      items.push(button);
    }
    return items;
  });
  const hover={current:false},click={current:0};
  const stop=context.wlBindWordInteractions({
    sidebar:roots[0],player:roots[1],events,captionHover:hover,suppressClick:click,
    controller:{update(){log.push('update')}},getCue:()=>({text:'under their own gravity'}),
    showWord:word=>log.push(word),hideWord:()=>log.push('leave'),clearCard(){},keepCard(){},
    selectPhrase:text=>log.push('picked '+text),
  });
  function send(r,i,type,extra={}){
    const e=new Event(type);
    Object.assign(e,{button:0,pointerId:8,relatedTarget:null,...extra});
    Object.defineProperty(e,'target',{value:words[r][i]});
    (['pointercancel','pointerup'].includes(type)?events:roots[r]).dispatchEvent(e);
  }
  return {hover,click,send,log,active,stop,flush(){for(const fn of timers.values()) fn();timers.clear()}};
}
test('binds both native surfaces in the production and practice players',()=>{
  for(const file of ['content.js','demo.js']){
    const code=fs.readFileSync(path.join(root,file),'utf8');
    assert.match(code,/return wlBindWordInteractions\(\{\s*sidebar: \w+\.current, player: a\.mount,/);
  }
});
test('caption hover arms pause while transcript lookups do not, listeners detach',()=>{
  const h=setup();
  h.send(0,0,'pointerover');assert.equal(h.hover.current,false);
  h.send(1,1,'pointerover');h.send(1,1,'pointermove');assert.equal(h.hover.current,true);
  assert.deepEqual(h.log,['under','their']);
  h.send(1,1,'pointerout');h.send(1,2,'pointerover');h.flush();assert.equal(h.hover.current,true);
  h.send(1,2,'pointerout');h.flush();assert.equal(h.hover.current,false);
  h.stop();const before=h.log.length;h.send(1,2,'pointerover');assert.equal(h.log.length,before);
});
test('drag works both ways inside each root without selecting a duplicate row',()=>{
  for(const r of [0,1])for(const [start,end] of [[0,3],[3,0]]){
    const h=setup();
    h.send(r,start,'pointerdown');h.send(1-r,end,'pointermove');assert.equal(h.active.size,0);
    h.send(r,end,'pointermove');assert.equal(h.active.size,4);
    h.send(r,end,'pointerup');assert.deepEqual(h.log,['picked under their own gravity']);
    assert.equal(h.active.size,0);assert.ok(h.click.current>0);h.stop();
  }
});
test('cancel, Shift and single clicks never submit a dragged phrase',()=>{
  const h=setup();
  h.send(1,0,'pointerdown');h.send(1,2,'pointermove');h.send(1,2,'pointercancel');h.send(1,2,'pointerup');
  h.send(1,0,'pointerdown',{shiftKey:true});h.send(1,2,'pointermove');h.send(1,2,'pointerup');
  h.send(1,0,'pointerdown');h.send(1,0,'pointerup');
  assert.equal(h.active.size,0);assert.equal(h.click.current,0);assert.ok(!h.log.some(m=>m.startsWith('picked')));h.stop();
});
