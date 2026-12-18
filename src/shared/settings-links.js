/* Shared navigation names and line icons */
const wlSettingsLinks = {
  settings:["常用设置","M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"],
  subtitles:["字幕","M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2M6 12h3m4 0h5M6 16h7m3 0h2"],
  playback:["播放与快捷键","M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M10 8l6 4-6 4z"],
  web:["网页翻译","M2 5h12M8 2v3M5 9l6 6M12 5q-1 7-9 11M12 21l5-12 5 12m-8-4h6"],
  model:["AI 翻译","M10 4q1 9 8 9-7 1-8 9-1-8-8-9 7 0 8-9zM19 2v6M16 5h6"],
  dubbing:["听中文","M3 16v-4a9 9 0 0 1 18 0v4M3 13h4v8H5q-2 0-2-2zM21 13h-4v8h2q2 0 2-2z"],
  appearance:["显示与布局","M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM14 4v13M8 21h8M12 17v4"],
  library:["我的生词本","M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"],
  about:["开始使用","M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9a3 3 0 1 1 4.5 2.6Q12 12.5 12 14M12 17v.2"],
  next:["进入","M9 6l6 6-6 6"],
  check:["已保存","M4 12l5 5L20 6"],
  jump:["打开","M6 18 18 6M7 6h11v11"]
};
function WlNavIcon({name,size=18}){
  const h={{REACT_NS}}.createElement;
  return h("svg",{width:size,height:size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",
    strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true},
    h("path",{d:wlSettingsLinks[name][1]}));
}
