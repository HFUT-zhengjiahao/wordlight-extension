/* One port per job keeps partial replies isolated across seeks and tabs. */
function wlPlayerRequest(request, send, onProgress) {
  if (typeof chrome === "undefined" || !chrome.runtime?.id || !chrome.runtime.connect) return send(request);
  return new Promise((resolve,reject)=>{
    const port=chrome.runtime.connect({name:"wl-player-stream"});
    let done=false;
    function finish(error,result) {
      if(done)return;
      done=true;
      port.disconnect();
      if(error)reject(new Error(error));
      else resolve(result);
    }
    port.onDisconnect.addListener(()=>{
      const error=chrome.runtime.lastError;
      if(!done)finish(error?.message || "连接中断，已收到的内容会保留");
    });
    port.onMessage.addListener(msg=>{
      if(msg.progress)onProgress(msg.progress);
      else finish(msg.error,msg.result);
    });
    port.postMessage(request);
  });
}

// One MediaSource for the live take. The completed file still goes into the ordinary replay cache.
function wlStreamingMp3() {
  const media=new MediaSource();
  const url=URL.createObjectURL(media);
  const queue=[];
  let buffer,closed=false,ended=false;
  const item={audio:new Audio(),src:url,provider:"volcengine",duration:0,trimStart:0,trimEnd:0,spokenDuration:0};
  const fail=()=>{
    if(!closed)item.audio?.dispatchEvent(new Event("error"));
  };
  const pump=()=>{
    if(closed||!buffer||buffer.updating||media.readyState!=="open")return;
    try{
      if(queue.length)buffer.appendBuffer(queue.shift());
      else if(ended)media.endOfStream();
    }catch{fail()}
  };
  media.addEventListener("sourceopen",()=>{
    if(closed||buffer)return;
    try{
      buffer=media.addSourceBuffer("audio/mpeg");
      buffer.addEventListener("updateend",pump);
      buffer.addEventListener("error",fail);
      pump();
    }catch{fail()}
  });
  item.audio.src=url;
  return {
    item,
    push(base64){
      if(closed)return;
      try{
        const data=atob(base64);
        queue.push(Uint8Array.from(data,c=>c.charCodeAt(0)));
        pump();
      }catch{fail()}
    },
    finish(){ended=true;pump()},
    close(){
      closed=true;
      queue.length=0;
      buffer?.removeEventListener("updateend",pump);
      buffer?.removeEventListener("error",fail);
      URL.revokeObjectURL(url);
    }
  };
}
