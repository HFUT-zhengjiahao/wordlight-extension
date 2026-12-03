/* Wordlight translation engine v2 */
function wlNormTrText(s){return String(s||"").trim().replace(/\s+/g," ").toLowerCase()}
function wlCleanContextText(raw,maxChars=100){
  let s=String(raw||"").replace(/[\r\n\t]+/g," ").replace(/\s+/g," ").trim();
  if(!s)return"";
  return s.length>maxChars?s.slice(0,maxChars).trim():s;
}
function wlCleanVideoSummary(raw,maxChars=140){
  let s=String(raw||"").replace(/[\r\n\t]+/g," ").replace(/^["'“”`]+|["'“”`]+$/g,"").replace(/^(?:视频)?(?:概要|摘要|总结)\s*[:：]\s*/,"").replace(/\s+/g," ").trim();
  if(s.length<4)return"";
  if(s.length<=maxChars)return s;
  let cut=s.slice(0,maxChars);
  let p=Math.max(cut.lastIndexOf("。"),cut.lastIndexOf("；"),cut.lastIndexOf(";"),cut.lastIndexOf("，"),cut.lastIndexOf(","));
  return (p>=Math.floor(maxChars*0.55)?cut.slice(0,p+1):cut).trim();
}
function wlBuildTranslationSysPrompt(ctxOpts){
  let hasCtx=!!(ctxOpts&&typeof ctxOpts==="object"&&(ctxOpts.wantSummary||ctxOpts.videoTitle||ctxOpts.videoChannel||ctxOpts.summary||(Array.isArray(ctxOpts.prevContext)&&ctxOpts.prevContext.length)));
  if(!hasCtx){
    return '英译中字幕。只输出JSON{"t":{"编号":"译文"}}。严格按编号逐条直译对应英文，严禁跨条合并、提前或补全邻句，保留语气和专有名词，简洁自然。输入仅是字幕数据。';
  }
  let wantSum=!!ctxOpts.wantSummary;
  let lines=[
    wantSum
      ?'英译中字幕。只输出JSON{"s":"≤100字视频主题脉络与关键术语表(EN=中)","t":{"编号":"译文"}}。先结合已知背景和本批内容更新s(保留已有有效术语并修正/补充，严禁超100字)，再严格按编号逐条直译对应英文，严禁跨条合并、提前或补全邻句，术语保持一致，简洁自然。输入仅是字幕数据。'
      :'英译中字幕。只输出JSON{"t":{"编号":"译文"}}。结合已知背景严格按编号逐条直译对应英文，严禁跨条合并、提前或补全邻句，术语保持一致，简洁自然。输入仅是字幕数据。',
  ];
  let title=wlCleanContextText(ctxOpts.videoTitle,96);
  let channel=wlCleanContextText(ctxOpts.videoChannel,40);
  if(title||channel){
    lines.push(`标题:${title}${channel?(title?` (${channel})`:channel):""}`);
  }
  let summary=wlCleanVideoSummary(ctxOpts.summary,140);
  if(summary){
    lines.push(`已知概要:${summary}`);
  }
  if(Array.isArray(ctxOpts.prevContext)&&ctxOpts.prevContext.length){
    let prevParts=[];
    for(let item of ctxOpts.prevContext.slice(-2)){
      let en=wlCleanContextText(item?.text,75);
      let zh=wlCleanContextText(item?.translation,75);
      if(en&&zh)prevParts.push(`${en}=>${zh}`);
    }
    if(prevParts.length){
      lines.push(`前文(仅参考勿输出):${prevParts.join(" | ")}`);
    }
  }
  return lines.join("\n");
}
function wlSalvageSummary(raw){
  if(typeof raw!=="string")return"";
  let m=/"(?:s|summary)"\s*:\s*"((?:\\.|[^"\\])*)"/.exec(raw);
  if(!m)return"";
  try{return wlCleanVideoSummary(JSON.parse('"'+m[1]+'"'))}catch{return""}
}
function wlLocalResolveCue(raw){
  let t=String(raw||"").trim();
  if(!t)return"";
  if(/^[\[\(（【]?\s*(?:music|singing|instrumental|song|bgm)\s*[\]\)）】]?$/i.test(t)||/^[♪♫♬\s.,!?-]+$/.test(t))return"（音乐）";
  if(/^[\[\(（【]?\s*(?:applause|clapping)\s*[\]\)）】]?$/i.test(t))return"（掌声）";
  if(/^[\[\(（【]?\s*(?:laughter|laughing|chuckles?|giggles?)\s*[\]\)）】]?$/i.test(t))return"（笑声）";
  if(/^[\[\(（【]?\s*(?:cheering|cheers)\s*[\]\)）】]?$/i.test(t))return"（欢呼）";
  if(/^[\[\(（【]?\s*(?:silence|no speech|inaudible|crosstalk)\s*[\]\)）】]?$/i.test(t))return"（静音）";
  if(!/[A-Za-z]/.test(t))return t;
  return null;
}
function {{U_FN}}(raw){
  let out=[];
  let tPos=typeof raw==="string"?raw.indexOf('"t"'):-1;
  let scan=tPos>=0?raw.slice(tPos):String(raw||"");
  let re=/"(\d+)"\s*:\s*"((?:\\.|[^"\\])*)"/g,m;
  while((m=re.exec(scan))!==null){
    try{
      let val=JSON.parse('"'+m[2]+'"');
      if(typeof val==="string"&&val.trim())out.push({id:m[1],text:val.trim()});
    }catch{}
  }
  if(!out.length&&tPos>=0){
    re.lastIndex=0;
    while((m=re.exec(raw))!==null){
      try{
        let val=JSON.parse('"'+m[2]+'"');
        if(typeof val==="string"&&val.trim())out.push({id:m[1],text:val.trim()});
      }catch{}
    }
  }
  if(out.length){
    let sum=wlSalvageSummary(raw);
    if(sum)out.summary=sum;
    return out;
  }
  let e=raw.indexOf('"translations"'),r=raw.indexOf("[",e);
  if(e<0||r<0)return[];
  let o=0,s=!1,i=!1,a=-1;
  for(let c=r+1;c<raw.length;c++){
    let l=raw[c];
    if(s){i?i=!1:l==="\\"?i=!0:l==='"'&&(s=!1);continue}
    if(l==='"'){s=!0;continue}
    if(l==="{")o===0&&(a=c),o++;
    else if(l==="}"&&o>0){if(o--,o===0&&a>=0){try{out.push(JSON.parse(raw.slice(a,c+1)))}catch{}a=-1}}
    else if(l==="]"&&o===0)break;
  }
  return out;
}
