/* Wordlight bottom video control bar v2 */
function wlFormatMediaClock(sec) {
  const s = Number.isFinite(sec) && sec > 0 ? Math.floor(sec) : 0;
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(r)}` : `${m}:${pad(r)}`;
}

function wlFindCueAtTime(cues, sec) {
  if (!Array.isArray(cues) || !cues.length || !Number.isFinite(sec)) return null;
  let lo = 0;
  let hi = cues.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    const c = cues[mid];
    if (sec < c.start) hi = mid - 1;
    else if (sec > c.end) lo = mid + 1;
    else return c;
  }
  const near = cues[lo] || cues[hi];
  if (near && Math.abs(near.start - sec) <= 1.5) return near;
  return null;
}

function wlFindChapterAtTime(chapters, sec) {
  if (!Array.isArray(chapters) || !chapters.length || !Number.isFinite(sec)) return null;
  let active = null;
  for (let i = 0; i < chapters.length; i++) {
    if (sec + 0.15 >= chapters[i].start) active = chapters[i];
    else break;
  }
  return active || chapters[0];
}

function wlShortQualityLabel(quality, label) {
  const raw = String(label || "").trim();
  const m = raw.match(/(\d{3,4}p(?:60|50)?|4K|8K|5K)/i);
  if (m) return m[1];
  const map = {
    highres: "8K",
    hd2880: "5K",
    hd2160: "4K",
    hd1440: "1440p",
    hd1080: "1080p",
    hd720: "720p",
    large: "480p",
    medium: "360p",
    small: "240p",
    tiny: "144p",
    auto: "自动",
  };
  return map[quality] || raw || "画质";
}

function wlFormatBarSpeed(rate) {
  const n = Number(rate);
  if (!Number.isFinite(n) || n <= 0) return "1.0x";
  return Number.isInteger(n) ? `${n.toFixed(1)}x` : `${Number(n.toFixed(2))}x`;
}

const WL_BAR_SPEED_PRESETS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

function WlVideoControlBar({
  video,
  controller,
  cues,
  savedWords,
  videoId,
  box,
  isFullscreen,
  isYouTube,
  nativePeek,
  onToggleNativePeek,
  showCaptions = true,
  onToggleCaptions,
  speedRate,
  onSelectSpeed,
  onToast,
}) {
  const [paused, setPaused] = (0, w.useState)(() => !!video?.paused);
  const [muted, setMuted] = (0, w.useState)(() => !!video?.muted);
  const [volume, setVolume] = (0, w.useState)(() =>
    typeof video?.volume === "number" ? Math.round(video.volume * 100) : 100,
  );
  const [duration, setDuration] = (0, w.useState)(() =>
    Number.isFinite(video?.duration) && video.duration > 0 ? video.duration : 0,
  );
  const [curSec, setCurSec] = (0, w.useState)(() => Math.floor(video?.currentTime || 0));
  const [liveRate, setLiveRate] = (0, w.useState)(() =>
    Number.isFinite(speedRate) && speedRate > 0 ? speedRate : video?.playbackRate || 1,
  );
  const [hoverInfo, setHoverInfo] = (0, w.useState)(null);
  const [dragging, setDragging] = (0, w.useState)(false);
  const [openMenu, setOpenMenu] = (0, w.useState)(null); // null | "quality" | "speed" | "chapters"
  const [isPip, setIsPip] = (0, w.useState)(() => !!document.pictureInPictureElement);
  const [ytState, setYtState] = (0, w.useState)({
    qualities: [],
    currentQuality: "",
    currentQualityLabel: "",
    qualityAuto: true,
    audioTracks: [],
    activeAudioId: "",
    chapters: [],
  });
  const [ytDom, setYtDom] = (0, w.useState)({
    hasNext: false,
    hasAutoplay: false,
    autoplayOn: false,
    hasMiniplayer: false,
    hasTheater: false,
    isTheater: false,
  });

  const barRef = (0, w.useRef)(null);
  const trackRef = (0, w.useRef)(null);
  const fillRef = (0, w.useRef)(null);
  const thumbRef = (0, w.useRef)(null);
  const bufRef = (0, w.useRef)(null);
  const draggingRef = (0, w.useRef)(false);
  const lastVolRef = (0, w.useRef)(typeof video?.volume === "number" && video.volume > 0 ? video.volume : 1);

  const canPip = typeof document !== "undefined" && !!document.pictureInPictureEnabled && !video?.disablePictureInPicture;

  (0, w.useEffect)(() => {
    if (Number.isFinite(speedRate) && speedRate > 0) setLiveRate(speedRate);
  }, [speedRate]);

  // Close open popover on outside pointerdown or Escape
  (0, w.useEffect)(() => {
    if (!openMenu) return;
    const onDown = (ev) => {
      const path = ev.composedPath?.() || [];
      if (barRef.current && path.includes(barRef.current)) return;
      setOpenMenu(null);
    };
    const onKey = (ev) => {
      if (ev.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("pointerdown", onDown, true);
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("pointerdown", onDown, true);
      document.removeEventListener("keydown", onKey, true);
    };
  }, [openMenu]);

  // YouTube bridge communication for quality, audio tracks, and chapters + DOM sync
  (0, w.useEffect)(() => {
    if (!isYouTube) return;
    setYtState({
      qualities: [],
      currentQuality: "",
      currentQualityLabel: "",
      qualityAuto: true,
      audioTracks: [],
      activeAudioId: "",
      chapters: [],
    });
    const requestState = () => {
      try {
        window.postMessage({ source: "wordlight:extension", type: "player-state-get" }, location.origin);
      } catch {}
    };
    const onMsg = (ev) => {
      if (ev.source !== window || ev.origin !== location.origin) return;
      const d = ev.data;
      if (d?.source !== "wordlight:page" || d.type !== "player-state") return;
      if (videoId && d.videoId && d.videoId !== videoId) return;
      setYtState((prev) => {
        const nextQualities = Array.isArray(d.qualities) && d.qualities.length ? d.qualities : prev.qualities;
        const nextCurQ = typeof d.currentQuality === "string" && d.currentQuality ? d.currentQuality : prev.currentQuality;
        const nextCurLabel = typeof d.currentQualityLabel === "string" && d.currentQualityLabel ? d.currentQualityLabel : prev.currentQualityLabel;
        const nextAuto = typeof d.qualityAuto === "boolean" ? d.qualityAuto : prev.qualityAuto;
        const nextAudio = Array.isArray(d.audioTracks) ? d.audioTracks : prev.audioTracks;
        const nextAudioId = typeof d.activeAudioId === "string" ? d.activeAudioId : prev.activeAudioId;
        const nextChaps = Array.isArray(d.chapters) && d.chapters.length ? d.chapters : prev.chapters;
        if (
          prev.currentQuality === nextCurQ &&
          prev.currentQualityLabel === nextCurLabel &&
          prev.qualityAuto === nextAuto &&
          prev.activeAudioId === nextAudioId &&
          prev.qualities.length === nextQualities.length &&
          prev.audioTracks.length === nextAudio.length &&
          prev.chapters.length === nextChaps.length
        ) {
          return prev;
        }
        return {
          qualities: nextQualities,
          currentQuality: nextCurQ,
          currentQualityLabel: nextCurLabel,
          qualityAuto: nextAuto,
          audioTracks: nextAudio,
          activeAudioId: nextAudioId,
          chapters: nextChaps,
        };
      });
    };
    const syncYtDom = () => {
      const nextBtn = document.querySelector("#movie_player .ytp-next-button");
      const autoBtn = document.querySelector("#movie_player .ytp-autonav-toggle-button");
      const miniBtn = document.querySelector("#movie_player .ytp-miniplayer-button");
      const sizeBtn = document.querySelector("#movie_player .ytp-size-button");
      const watch = document.querySelector("ytd-watch-flexy, ytd-watch-grid");
      const next = {
        hasNext: !!(nextBtn && (nextBtn.getAttribute("href") || nextBtn.dataset?.tooltipText)),
        hasAutoplay: !!autoBtn,
        autoplayOn: autoBtn?.getAttribute("aria-checked") === "true",
        hasMiniplayer: !!miniBtn,
        hasTheater: !!sizeBtn,
        isTheater: !!(watch && (watch.hasAttribute("theater") || watch.hasAttribute("full-bleed-player"))),
      };
      setYtDom((prev) =>
        prev.hasNext === next.hasNext &&
        prev.hasAutoplay === next.hasAutoplay &&
        prev.autoplayOn === next.autoplayOn &&
        prev.hasMiniplayer === next.hasMiniplayer &&
        prev.hasTheater === next.hasTheater &&
        prev.isTheater === next.isTheater
          ? prev
          : next,
      );
    };

    window.addEventListener("message", onMsg);
    requestState();
    syncYtDom();
    const timers = [400, 1800].map((ms) =>
      window.setTimeout(() => {
        requestState();
        syncYtDom();
      }, ms),
    );
    const mo = new MutationObserver(syncYtDom);
    const autoBtn = document.querySelector("#movie_player .ytp-autonav-toggle-button");
    const watch = document.querySelector("ytd-watch-flexy, ytd-watch-grid");
    if (autoBtn) mo.observe(autoBtn, { attributes: true, attributeFilter: ["aria-checked"] });
    if (watch) mo.observe(watch, { attributes: true, attributeFilter: ["theater", "full-bleed-player"] });
    return () => {
      window.removeEventListener("message", onMsg);
      timers.forEach(clearTimeout);
      mo.disconnect();
    };
  }, [isYouTube, videoId]);

  const paintProgress = (0, w.useCallback)((cur, dur) => {
    const d = Number.isFinite(dur) && dur > 0 ? dur : 0;
    const pct = d > 0 ? Math.max(0, Math.min(100, (cur / d) * 100)) : 0;
    if (fillRef.current) fillRef.current.style.width = `${pct}%`;
    if (thumbRef.current) thumbRef.current.style.left = `${pct}%`;
  }, []);

  const paintBuffered = (0, w.useCallback)(() => {
    if (!video || !bufRef.current) return;
    const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
    if (!dur || !video.buffered?.length) {
      bufRef.current.style.width = "0%";
      return;
    }
    const cur = video.currentTime || 0;
    let end = 0;
    for (let i = 0; i < video.buffered.length; i++) {
      const s = video.buffered.start(i);
      const e = video.buffered.end(i);
      if (cur >= s - 1 && e > end) end = e;
    }
    if (!end) end = video.buffered.end(video.buffered.length - 1);
    const pct = Math.max(0, Math.min(100, (end / dur) * 100));
    bufRef.current.style.width = `${pct}%`;
  }, [video]);

  (0, w.useEffect)(() => {
    if (!video) return;
    const syncAll = () => {
      const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
      setDuration(dur);
      setPaused(!!video.paused);
      setMuted(!!video.muted || video.volume === 0);
      setVolume(Math.round((video.muted ? 0 : video.volume) * 100));
      if (!video.muted && video.volume > 0) lastVolRef.current = video.volume;
      if (Number.isFinite(video.playbackRate) && video.playbackRate > 0) {
        setLiveRate((prev) => (Math.abs(prev - video.playbackRate) < 0.005 ? prev : video.playbackRate));
      }
      if (!draggingRef.current) {
        const cur = video.currentTime || 0;
        paintProgress(cur, dur);
        const s = Math.floor(cur);
        setCurSec((prev) => (prev === s ? prev : s));
      }
      paintBuffered();
    };
    let tickTimer = 0;
    const stopTick = () => {
      if (tickTimer) {
        clearInterval(tickTimer);
        tickTimer = 0;
      }
    };
    const startTick = () => {
      if (tickTimer || !video || video.paused || document.hidden) return;
      tickTimer = window.setInterval(() => {
        if (!video || video.paused || document.hidden) {
          stopTick();
          return;
        }
        if (!draggingRef.current) {
          const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
          const cur = video.currentTime || 0;
          paintProgress(cur, dur);
          const s = Math.floor(cur);
          setCurSec((prev) => (prev === s ? prev : s));
        }
      }, 120);
    };
    const onPlay = () => {
      setPaused(false);
      startTick();
    };
    const onPause = () => {
      setPaused(true);
      stopTick();
      syncAll();
    };
    const onPipEnter = () => setIsPip(true);
    const onPipLeave = () => setIsPip(false);
    const onVis = () => {
      if (document.hidden) {
        stopTick();
      } else {
        syncAll();
        startTick();
      }
    };
    const events = [
      ["play", onPlay],
      ["playing", onPlay],
      ["pause", onPause],
      ["ended", onPause],
      ["timeupdate", syncAll],
      ["seeked", syncAll],
      ["durationchange", syncAll],
      ["loadedmetadata", syncAll],
      ["volumechange", syncAll],
      ["ratechange", syncAll],
      ["progress", paintBuffered],
      ["enterpictureinpicture", onPipEnter],
      ["leavepictureinpicture", onPipLeave],
    ];
    for (const [ev, fn] of events) video.addEventListener(ev, fn);
    document.addEventListener("visibilitychange", onVis);
    syncAll();
    startTick();
    return () => {
      stopTick();
      for (const [ev, fn] of events) video.removeEventListener(ev, fn);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [video, paintProgress, paintBuffered]);

  const wordPins = (0, w.useMemo)(() => {
    if (!duration || !Array.isArray(savedWords) || !savedWords.length || !videoId) return [];
    const seen = new Set();
    const pins = [];
    for (const word of savedWords) {
      if (!Array.isArray(word?.contexts)) continue;
      for (const ctx of word.contexts) {
        if (ctx?.source?.id !== videoId || !Number.isFinite(ctx.start)) continue;
        const pct = Math.max(0.5, Math.min(99.5, (ctx.start / duration) * 100));
        const bucket = Math.round(pct * 2);
        if (seen.has(bucket)) continue;
        seen.add(bucket);
        pins.push({ id: `${word.id}:${bucket}`, pct, word: word.word || word.lemma, start: ctx.start });
        if (pins.length >= 60) return pins;
      }
    }
    return pins;
  }, [savedWords, videoId, duration]);

  const chapterMarks = (0, w.useMemo)(() => {
    if (!duration || ytState.chapters.length < 2) return [];
    return ytState.chapters
      .slice(1)
      .map((ch) => ({
        start: ch.start,
        title: ch.title,
        pct: Math.max(0.5, Math.min(99.5, (ch.start / duration) * 100)),
      }))
      .filter((m) => m.pct > 0.5 && m.pct < 99.5);
  }, [ytState.chapters, duration]);

  const activeChapter = (0, w.useMemo)(
    () => wlFindChapterAtTime(ytState.chapters, curSec),
    [ytState.chapters, curSec],
  );

  const ratioFromClientX = (clientX) => {
    const el = trackRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    if (!(rect.width > 0)) return 0;
    return Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  };

  const updateHoverAt = (clientX) => {
    const el = trackRef.current;
    if (!el || !duration) return;
    const rect = el.getBoundingClientRect();
    const ratio = ratioFromClientX(clientX);
    const sec = ratio * duration;
    const cue = wlFindCueAtTime(cues, sec);
    const chap = wlFindChapterAtTime(ytState.chapters, sec);
    const hasLong = !!(cue?.text || chap?.title);
    const pad = hasLong ? Math.min(140, rect.width / 2) : Math.min(34, rect.width / 2);
    const px = Math.max(pad, Math.min(rect.width - pad, ratio * rect.width));
    setHoverInfo({ px, sec, text: cue?.text || "", chapter: chap?.title || "" });
  };

  const seekToSeconds = (sec) => {
    if (!video || !duration) return;
    const target = Math.max(0, Math.min(duration - 0.05, sec));
    paintProgress(target, duration);
    setCurSec(Math.floor(target));
    try {
      video.currentTime = target;
    } catch {}
  };

  const seekToRatio = (ratio) => seekToSeconds(ratio * duration);

  const onTrackPointerDown = (ev) => {
    if (ev.button !== 0 || !duration) return;
    ev.preventDefault();
    ev.stopPropagation();
    draggingRef.current = true;
    setDragging(true);
    try {
      ev.currentTarget.setPointerCapture(ev.pointerId);
    } catch {}
    seekToRatio(ratioFromClientX(ev.clientX));
    updateHoverAt(ev.clientX);
  };

  const onTrackPointerMove = (ev) => {
    if (!duration) return;
    updateHoverAt(ev.clientX);
    if (draggingRef.current) {
      ev.preventDefault();
      seekToRatio(ratioFromClientX(ev.clientX));
    }
  };

  const finishDrag = (ev) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDragging(false);
    try {
      ev.currentTarget.releasePointerCapture(ev.pointerId);
    } catch {}
  };

  const onTrackKeyDown = (ev) => {
    if (!video || !duration) return;
    let delta = 0;
    if (ev.key === "ArrowLeft") delta = -5;
    else if (ev.key === "ArrowRight") delta = 5;
    else if (ev.key === "Home") delta = -video.currentTime;
    else if (ev.key === "End") delta = duration - video.currentTime;
    else return;
    ev.preventDefault();
    ev.stopPropagation();
    seekToSeconds((video.currentTime || 0) + delta);
  };

  const handleTogglePlay = () => {
    if (controller?.toggle) controller.toggle();
    else if (video) video.paused ? video.play().catch(() => {}) : video.pause();
  };

  const handleNextVideo = () => {
    document.querySelector("#movie_player .ytp-next-button")?.click();
  };

  const handleToggleMute = () => {
    if (!video) return;
    if (video.muted || video.volume === 0) {
      video.muted = false;
      if (video.volume === 0) video.volume = Math.max(0.2, lastVolRef.current || 1);
    } else {
      lastVolRef.current = video.volume || 1;
      video.muted = true;
    }
  };

  const handleVolumeInput = (ev) => {
    if (!video) return;
    const pct = Number(ev.target.value);
    const v = Math.max(0, Math.min(1, pct / 100));
    video.muted = v === 0;
    video.volume = v;
    if (v > 0) lastVolRef.current = v;
  };

  const handleToggleAutoplay = () => {
    const btn = document.querySelector("#movie_player .ytp-autonav-toggle-button");
    if (!btn) return;
    btn.click();
    setTimeout(() => {
      setYtDom((prev) => ({ ...prev, autoplayOn: btn.getAttribute("aria-checked") === "true" }));
    }, 80);
  };

  const handleOpenQuality = () => {
    if (openMenu !== "quality" && isYouTube) {
      try {
        window.postMessage({ source: "wordlight:extension", type: "player-state-get" }, location.origin);
      } catch {}
    }
    setOpenMenu((m) => (m === "quality" ? null : "quality"));
  };

  const handlePickQuality = (item) => {
    try {
      window.postMessage({ source: "wordlight:extension", type: "set-quality", quality: item.quality }, location.origin);
    } catch {}
    setYtState((prev) => ({
      ...prev,
      qualityAuto: item.quality === "auto",
      ...(item.quality !== "auto" ? { currentQuality: item.quality, currentQualityLabel: item.label } : {}),
    }));
    onToast?.(item.quality === "auto" ? "已切换画质：自动" : `已切换画质：${item.label}`);
    setOpenMenu(null);
  };

  const handlePickAudio = (track) => {
    try {
      window.postMessage({ source: "wordlight:extension", type: "set-audio-track", index: track.index }, location.origin);
    } catch {}
    setYtState((prev) => ({ ...prev, activeAudioId: track.id }));
    onToast?.(`已切换音轨：${track.name}`);
    setOpenMenu(null);
  };

  const handlePickSpeed = (rate) => {
    if (onSelectSpeed) onSelectSpeed(rate);
    else if (video) video.playbackRate = rate;
    setLiveRate(rate);
    setOpenMenu(null);
  };

  const handleTogglePip = () => {
    if (!video || !canPip) return;
    if (document.pictureInPictureElement) {
      document.exitPictureInPicture?.().catch(() => {});
    } else {
      video.requestPictureInPicture?.().catch(() => {});
    }
  };

  const handleMiniplayer = () => {
    document.querySelector("#movie_player .ytp-miniplayer-button")?.click();
  };

  const handleTheater = () => {
    const btn = document.querySelector("#movie_player .ytp-size-button");
    btn?.click();
  };

  const handleFullscreen = () => {
    if (isYouTube) {
      const btn = document.querySelector("#movie_player .ytp-fullscreen-button");
      if (btn) {
        btn.click();
        return;
      }
    }
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    } else {
      const target = video?.closest("#movie_player, .demo-video-wrap") || video;
      target?.requestFullscreen?.().catch(() => {});
    }
  };

  if (!box || box.width < 180 || box.height < 80) return null;

  const edgeInset = isYouTube && !isFullscreen && box.pageLeft <= 4 ? 8 : 0;
  const barStyle = isFullscreen
    ? { left: box.left + 12, width: Math.max(240, box.width - 24), bottom: nativePeek ? 72 : 10 }
    : {
        left: box.pageLeft + edgeInset,
        top: box.pageTop + box.height + (isYouTube ? 8 : 12),
        width: Math.max(200, box.width - edgeInset * 2),
      };

  const clockText = wlFormatMediaClock(curSec);
  const curPct = duration > 0 && video ? Math.round(((video.currentTime || 0) / duration) * 100) : 0;
  const shortQ = wlShortQualityLabel(ytState.currentQuality, ytState.currentQualityLabel);
  const qBadge = /4K|8K|5K|2160|4320/i.test(`${ytState.currentQuality} ${ytState.currentQualityLabel}`)
    ? "4K"
    : /1440|1080|720|HD/i.test(`${ytState.currentQuality} ${ytState.currentQualityLabel}`)
      ? "HD"
      : "";
  const isCustomSpeed = Math.abs((liveRate || 1) - 1) >= 0.005;

  const svg = (children, size = 15) =>
    (0, y.jsxs)("svg", {
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2.1,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
      children,
    });

  const chaptersPopover =
    openMenu === "chapters" &&
    ytState.chapters.length >= 2 &&
    (0, y.jsxs)("div", {
      className: "wl-vb-popover wl-vb-pop-chapters",
      role: "menu",
      "aria-label": "视频章节列表",
      children: [
        (0, y.jsxs)("div", {
          className: "wl-vb-pop-head",
          children: [
            (0, y.jsx)("span", { children: `视频章节 (${ytState.chapters.length})` }),
            (0, y.jsx)("button", {
              type: "button",
              className: "wl-vb-pop-close",
              "aria-label": "关闭章节列表",
              onClick: () => setOpenMenu(null),
              children: "×",
            }),
          ],
        }),
        (0, y.jsx)("div", {
          className: "wl-vb-pop-list",
          children: ytState.chapters.map((ch, idx) => {
            const isAct = activeChapter?.start === ch.start;
            return (0, y.jsxs)(
              "button",
              {
                type: "button",
                role: "menuitem",
                className: `wl-vb-pop-item${isAct ? " is-active" : ""}`,
                onClick: () => {
                  seekToSeconds(ch.start);
                  setOpenMenu(null);
                },
                children: [
                  (0, y.jsx)("code", { className: "wl-vb-pop-time", children: wlFormatMediaClock(ch.start) }),
                  (0, y.jsx)("span", { className: "wl-vb-pop-title", children: ch.title }),
                ],
              },
              `${ch.start}-${idx}`,
            );
          }),
        }),
      ],
    });

  const speedPopover =
    openMenu === "speed" &&
    (0, y.jsxs)("div", {
      className: "wl-vb-popover wl-vb-pop-speed",
      role: "menu",
      "aria-label": "播放速度",
      children: [
        (0, y.jsx)("div", {
          className: "wl-vb-pop-head",
          children: (0, y.jsx)("span", { children: "播放速度" }),
        }),
        (0, y.jsx)("div", {
          className: "wl-vb-pop-list",
          children: WL_BAR_SPEED_PRESETS.map((rate) => {
            const isAct = Math.abs((liveRate || 1) - rate) < 0.02;
            return (0, y.jsxs)(
              "button",
              {
                type: "button",
                role: "menuitemradio",
                "aria-checked": isAct,
                className: `wl-vb-pop-item${isAct ? " is-active" : ""}`,
                onClick: () => handlePickSpeed(rate),
                children: [
                  (0, y.jsx)("span", { children: rate === 1 ? "1.0x（正常）" : wlFormatBarSpeed(rate) }),
                  isAct && (0, y.jsx)("b", { className: "wl-vb-check", children: "✓" }),
                ],
              },
              rate,
            );
          }),
        }),
      ],
    });

  const qualityPopover =
    openMenu === "quality" &&
    isYouTube &&
    (0, y.jsxs)("div", {
      className: "wl-vb-popover wl-vb-pop-quality",
      role: "menu",
      "aria-label": "画质与播放选项",
      children: [
        (0, y.jsxs)("div", {
          className: "wl-vb-pop-head",
          children: [
            (0, y.jsx)("span", { children: "视频画质" }),
            ytState.currentQualityLabel &&
              (0, y.jsx)("small", {
                className: "wl-vb-pop-meta",
                children: ytState.qualityAuto ? `自动 · ${shortQ}` : shortQ,
              }),
          ],
        }),
        (0, y.jsx)("div", {
          className: "wl-vb-pop-list",
          children: ytState.qualities.length
            ? ytState.qualities.map((item) => {
                const isAct =
                  item.quality === "auto"
                    ? ytState.qualityAuto
                    : !ytState.qualityAuto && ytState.currentQuality === item.quality;
                return (0, y.jsxs)(
                  "button",
                  {
                    type: "button",
                    role: "menuitemradio",
                    "aria-checked": isAct,
                    className: `wl-vb-pop-item${isAct ? " is-active" : ""}`,
                    onClick: () => handlePickQuality(item),
                    children: [
                      (0, y.jsxs)("span", {
                        className: "wl-vb-q-label",
                        children: [
                          item.quality === "auto" && ytState.currentQualityLabel
                            ? `自动 (${shortQ})`
                            : item.label,
                          item.badge && (0, y.jsx)("em", { className: "wl-vb-badge", children: item.badge }),
                        ],
                      }),
                      isAct && (0, y.jsx)("b", { className: "wl-vb-check", children: "✓" }),
                    ],
                  },
                  item.quality,
                );
              })
            : (0, y.jsx)("div", { className: "wl-vb-pop-empty", children: "正在读取可用画质…" }),
        }),
        ytState.audioTracks.length > 1 &&
          (0, y.jsxs)(y.Fragment, {
            children: [
              (0, y.jsx)("div", { className: "wl-vb-pop-divider" }),
              (0, y.jsx)("div", {
                className: "wl-vb-pop-head",
                children: (0, y.jsx)("span", { children: "音轨" }),
              }),
              (0, y.jsx)("div", {
                className: "wl-vb-pop-list",
                children: ytState.audioTracks.map((tr) => {
                  const isAct = tr.id === ytState.activeAudioId || tr.name === ytState.activeAudioId;
                  return (0, y.jsxs)(
                    "button",
                    {
                      type: "button",
                      role: "menuitemradio",
                      "aria-checked": isAct,
                      className: `wl-vb-pop-item${isAct ? " is-active" : ""}`,
                      onClick: () => handlePickAudio(tr),
                      children: [
                        (0, y.jsxs)("span", {
                          className: "wl-vb-q-label",
                          children: [
                            tr.name,
                            tr.isAutoDubbed && (0, y.jsx)("em", { className: "wl-vb-badge", children: "AI配音" }),
                          ],
                        }),
                        isAct && (0, y.jsx)("b", { className: "wl-vb-check", children: "✓" }),
                      ],
                    },
                    `${tr.index}-${tr.id}`,
                  );
                }),
              }),
            ],
          }),
        (0, y.jsx)("div", { className: "wl-vb-pop-divider" }),
        (0, y.jsx)("button", {
          type: "button",
          className: "wl-vb-pop-footer-btn",
          onClick: () => {
            setOpenMenu(null);
            onToggleNativePeek?.();
          },
          children: nativePeek ? "收起 YouTube 原生控制栏" : "临时显示 YouTube 原生控制栏（更多设置）",
        }),
      ],
    });

  return (0, y.jsxs)("div", {
    ref: barRef,
    className: `wl-video-bar${isFullscreen ? " is-fullscreen" : ""}${dragging ? " is-dragging" : ""}`,
    style: barStyle,
    "data-testid": "wl-video-bar",
    role: "region",
    "aria-label": "Wordlight 视频播放控制栏",
    onPointerDown: (ev) => ev.stopPropagation(),
    children: [
      /* Top: Scrubbable progress track */
      (0, y.jsxs)("div", {
        ref: trackRef,
        className: "wl-vb-track-wrap",
        role: "slider",
        tabIndex: 0,
        "aria-label": "视频播放进度",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": curPct,
        "aria-valuetext": `${clockText} / ${wlFormatMediaClock(duration)}`,
        onPointerDown: onTrackPointerDown,
        onPointerMove: onTrackPointerMove,
        onPointerUp: finishDrag,
        onPointerCancel: finishDrag,
        onPointerLeave: () => {
          if (!draggingRef.current) setHoverInfo(null);
        },
        onKeyDown: onTrackKeyDown,
        children: [
          hoverInfo &&
            (0, y.jsxs)("div", {
              className: "wl-vb-tooltip",
              style: { left: `${hoverInfo.px}px` },
              children: [
                (0, y.jsx)("strong", { children: wlFormatMediaClock(hoverInfo.sec) }),
                hoverInfo.chapter && (0, y.jsx)("em", { className: "wl-vb-tip-chap", children: hoverInfo.chapter }),
                hoverInfo.text && (0, y.jsx)("span", { children: hoverInfo.text }),
              ],
            }),
          (0, y.jsxs)("div", {
            className: "wl-vb-rail",
            children: [
              (0, y.jsx)("div", { ref: bufRef, className: "wl-vb-buffered" }),
              (0, y.jsx)("div", { ref: fillRef, className: "wl-vb-fill" }),
              chapterMarks.map((m, idx) =>
                (0, y.jsx)(
                  "span",
                  {
                    className: "wl-vb-chap-mark",
                    style: { left: `${m.pct}%` },
                    title: `${wlFormatMediaClock(m.start)} ${m.title}`,
                  },
                  `ch-${m.start}-${idx}`,
                ),
              ),
              wordPins.map((pin) =>
                (0, y.jsx)(
                  "span",
                  {
                    className: "wl-vb-pin",
                    style: { left: `${pin.pct}%` },
                    title: `生词：${pin.word} (${wlFormatMediaClock(pin.start)})`,
                  },
                  pin.id,
                ),
              ),
              (0, y.jsx)("span", { ref: thumbRef, className: "wl-vb-thumb" }),
            ],
          }),
        ],
      }),

      /* Bottom row: Left playback & chapter controls, Right quality/speed/native controls */
      (0, y.jsxs)("div", {
        className: "wl-vb-row",
        children: [
          (0, y.jsxs)("div", {
            className: "wl-vb-group wl-vb-left",
            children: [
              (0, y.jsx)("button", {
                type: "button",
                className: "wl-vb-btn wl-vb-play",
                title: paused ? "播放 (Space / W)" : "暂停 (Space / W)",
                "aria-label": paused ? "播放" : "暂停",
                onClick: handleTogglePlay,
                children: paused
                  ? (0, y.jsx)("svg", {
                      viewBox: "0 0 24 24",
                      width: 15,
                      height: 15,
                      fill: "currentColor",
                      "aria-hidden": true,
                      children: (0, y.jsx)("polygon", { points: "6 4 20 12 6 20 6 4" }),
                    })
                  : (0, y.jsxs)("svg", {
                      viewBox: "0 0 24 24",
                      width: 15,
                      height: 15,
                      fill: "currentColor",
                      "aria-hidden": true,
                      children: [
                        (0, y.jsx)("rect", { x: 6, y: 4, width: 4, height: 16, rx: 1 }),
                        (0, y.jsx)("rect", { x: 14, y: 4, width: 4, height: 16, rx: 1 }),
                      ],
                    }),
              }),
              isYouTube &&
                ytDom.hasNext &&
                (0, y.jsx)("button", {
                  type: "button",
                  className: "wl-vb-btn wl-vb-next-video",
                  title: "下一个视频 (Shift+N)",
                  "aria-label": "下一个视频",
                  onClick: handleNextVideo,
                  children: svg([
                    (0, y.jsx)("polygon", { points: "5 4 15 12 5 20 5 4" }, "a"),
                    (0, y.jsx)("line", { x1: 19, y1: 5, x2: 19, y2: 19 }, "b"),
                  ], 14),
                }),
              (0, y.jsxs)("div", {
                className: "wl-vb-cue-steps",
                children: [
                  (0, y.jsx)("button", {
                    type: "button",
                    className: "wl-vb-btn",
                    title: "上一句 (A)",
                    "aria-label": "上一句",
                    onClick: () => controller?.previous?.(),
                    children: svg([(0, y.jsx)("polyline", { points: "15 18 9 12 15 6" }, "a")], 14),
                  }),
                  (0, y.jsx)("button", {
                    type: "button",
                    className: "wl-vb-btn",
                    title: "重播当前句 (S)",
                    "aria-label": "重播当前句",
                    onClick: () => controller?.replay?.(),
                    children: svg([
                      (0, y.jsx)("path", { d: "M3 12a9 9 0 1 0 3-6.7L3 8" }, "a"),
                      (0, y.jsx)("path", { d: "M3 3v5h5" }, "b"),
                    ], 13),
                  }),
                  (0, y.jsx)("button", {
                    type: "button",
                    className: "wl-vb-btn",
                    title: "下一句 (D)",
                    "aria-label": "下一句",
                    onClick: () => controller?.next?.(),
                    children: svg([(0, y.jsx)("polyline", { points: "9 18 15 12 9 6" }, "a")], 14),
                  }),
                ],
              }),
              (0, y.jsxs)("div", {
                className: "wl-vb-vol",
                children: [
                  (0, y.jsx)("button", {
                    type: "button",
                    className: "wl-vb-btn",
                    title: muted ? "取消静音 (M)" : "静音 (M)",
                    "aria-label": muted ? "取消静音" : "静音",
                    onClick: handleToggleMute,
                    children: muted
                      ? svg([
                          (0, y.jsx)("polygon", { points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5" }, "a"),
                          (0, y.jsx)("line", { x1: 23, y1: 9, x2: 17, y2: 15 }, "b"),
                          (0, y.jsx)("line", { x1: 17, y1: 9, x2: 23, y2: 15 }, "c"),
                        ], 14)
                      : svg([
                          (0, y.jsx)("polygon", { points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5" }, "a"),
                          (0, y.jsx)("path", { d: "M15.54 8.46a5 5 0 0 1 0 7.07" }, "b"),
                          volume > 50 && (0, y.jsx)("path", { d: "M19.07 4.93a10 10 0 0 1 0 14.14" }, "c"),
                        ], 14),
                  }),
                  (0, y.jsx)("input", {
                    type: "range",
                    className: "wl-vb-vol-slider",
                    min: 0,
                    max: 100,
                    step: 1,
                    value: volume,
                    "aria-label": "视频音量",
                    onChange: handleVolumeInput,
                  }),
                ],
              }),
              (0, y.jsxs)("span", {
                className: "wl-vb-clock",
                children: [
                  (0, y.jsx)("b", { children: clockText }),
                  (0, y.jsx)("i", { children: "/" }),
                  wlFormatMediaClock(duration),
                ],
              }),
              activeChapter &&
                ytState.chapters.length >= 2 &&
                (0, y.jsxs)("span", {
                  className: "wl-vb-anchor wl-vb-chapter-anchor",
                  children: [
                    chaptersPopover,
                    (0, y.jsxs)("button", {
                      type: "button",
                      className: `wl-vb-chapter${openMenu === "chapters" ? " is-open" : ""}`,
                      title: `当前章节：${activeChapter.title}（点击切换章节）`,
                      "aria-haspopup": "menu",
                      "aria-expanded": openMenu === "chapters",
                      onClick: () => setOpenMenu((m) => (m === "chapters" ? null : "chapters")),
                      children: [
                        (0, y.jsx)("span", { children: activeChapter.title }),
                        svg([(0, y.jsx)("polyline", { points: "6 9 12 15 18 9" }, "a")], 12),
                      ],
                    }),
                  ],
                }),
            ],
          }),
          (0, y.jsxs)("div", {
            className: "wl-vb-group wl-vb-right",
            children: [
              isYouTube &&
                nativePeek &&
                (0, y.jsx)("button", {
                  type: "button",
                  className: "wl-vb-pill is-active",
                  title: "隐藏 YouTube 原生控制栏",
                  onClick: onToggleNativePeek,
                  children: "收起原生栏",
                }),
              isYouTube &&
                ytDom.hasAutoplay &&
                (0, y.jsx)("button", {
                  type: "button",
                  className: `wl-vb-autoplay${ytDom.autoplayOn ? " is-on" : ""}`,
                  role: "switch",
                  "aria-checked": ytDom.autoplayOn,
                  title: ytDom.autoplayOn ? "自动播放：已开启" : "自动播放：已关闭",
                  "aria-label": ytDom.autoplayOn ? "关闭自动播放" : "开启自动播放",
                  onClick: handleToggleAutoplay,
                  children: (0, y.jsx)("span", {
                    className: "wl-vb-auto-knob",
                    children: ytDom.autoplayOn ? "▶" : "‖",
                  }),
                }),
              onToggleCaptions &&
                (0, y.jsx)("button", {
                  type: "button",
                  className: `wl-vb-chip wl-vb-cc${showCaptions ? " is-active" : ""}`,
                  title: showCaptions ? "隐藏插件字幕" : "显示插件字幕",
                  "aria-label": showCaptions ? "隐藏插件字幕" : "显示插件字幕",
                  "aria-pressed": !!showCaptions,
                  onClick: onToggleCaptions,
                  children: "CC",
                }),
              (0, y.jsxs)("span", {
                className: "wl-vb-anchor",
                children: [
                  speedPopover,
                  (0, y.jsx)("button", {
                    type: "button",
                    className: `wl-vb-chip wl-vb-speed${isCustomSpeed ? " is-active" : ""}${openMenu === "speed" ? " is-open" : ""}`,
                    title: "调整播放速度",
                    "aria-label": "调整播放速度",
                    "aria-haspopup": "menu",
                    "aria-expanded": openMenu === "speed",
                    onClick: () => setOpenMenu((m) => (m === "speed" ? null : "speed")),
                    children: wlFormatBarSpeed(liveRate),
                  }),
                ],
              }),
              isYouTube &&
                (0, y.jsxs)("span", {
                  className: "wl-vb-anchor",
                  children: [
                    qualityPopover,
                    (0, y.jsxs)("button", {
                      type: "button",
                      className: `wl-vb-pill wl-vb-quality${openMenu === "quality" ? " is-open" : ""}`,
                      "data-testid": "wl-vb-quality-btn",
                      title: "调整视频画质、音轨与原生设置",
                      "aria-label": "调整视频画质与设置",
                      "aria-haspopup": "menu",
                      "aria-expanded": openMenu === "quality",
                      onClick: handleOpenQuality,
                      children: [
                        svg([
                          (0, y.jsx)("circle", { cx: 12, cy: 12, r: 3 }, "a"),
                          (0, y.jsx)("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 .99-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51.99H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" }, "b"),
                        ], 12),
                        (0, y.jsx)("span", { children: shortQ }),
                        qBadge && (0, y.jsx)("em", { className: "wl-vb-badge", children: qBadge }),
                      ],
                    }),
                  ],
                }),
              canPip &&
                (0, y.jsx)("button", {
                  type: "button",
                  className: `wl-vb-btn${isPip ? " is-active" : ""}`,
                  title: isPip ? "退出画中画" : "画中画播放",
                  "aria-label": isPip ? "退出画中画" : "画中画播放",
                  "aria-pressed": isPip,
                  onClick: handleTogglePip,
                  children: svg([
                    (0, y.jsx)("rect", { x: 2, y: 4, width: 20, height: 15, rx: 2 }, "a"),
                    (0, y.jsx)("rect", { x: 12, y: 11, width: 7, height: 5, rx: 1, fill: "currentColor" }, "b"),
                  ], 15),
                }),
              isYouTube &&
                ytDom.hasMiniplayer &&
                !isFullscreen &&
                (0, y.jsx)("button", {
                  type: "button",
                  className: "wl-vb-btn wl-vb-mini",
                  title: "迷你播放器 (I)",
                  "aria-label": "迷你播放器",
                  onClick: handleMiniplayer,
                  children: svg([
                    (0, y.jsx)("rect", { x: 2, y: 4, width: 20, height: 15, rx: 2 }, "a"),
                    (0, y.jsx)("path", { d: "M13 13h6v4h-6z" }, "b"),
                  ], 15),
                }),
              isYouTube &&
                ytDom.hasTheater &&
                !isFullscreen &&
                (0, y.jsx)("button", {
                  type: "button",
                  className: `wl-vb-btn${ytDom.isTheater ? " is-active" : ""}`,
                  title: ytDom.isTheater ? "退出剧场模式 (T)" : "切换剧场模式 (T)",
                  "aria-label": "切换剧场模式",
                  "aria-pressed": ytDom.isTheater,
                  onClick: handleTheater,
                  children: svg([
                    (0, y.jsx)("rect", { x: 2, y: 5, width: 20, height: 14, rx: 2 }, "a"),
                  ], 15),
                }),
              (0, y.jsx)("button", {
                type: "button",
                className: "wl-vb-btn",
                title: isFullscreen ? "退出全屏 (F)" : "全屏播放 (F)",
                "aria-label": isFullscreen ? "退出全屏" : "全屏播放",
                onClick: handleFullscreen,
                children: isFullscreen
                  ? svg([
                      (0, y.jsx)("path", { d: "M8 3v3a2 2 0 0 1-2 2H3" }, "a"),
                      (0, y.jsx)("path", { d: "M21 8h-3a2 2 0 0 1-2-2V3" }, "b"),
                      (0, y.jsx)("path", { d: "M3 16h3a2 2 0 0 1 2 2v3" }, "c"),
                      (0, y.jsx)("path", { d: "M16 21v-3a2 2 0 0 1 2-2h3" }, "d"),
                    ], 15)
                  : svg([
                      (0, y.jsx)("path", { d: "M8 3H5a2 2 0 0 0-2 2v3" }, "a"),
                      (0, y.jsx)("path", { d: "M21 8V5a2 2 0 0 0-2-2h-3" }, "b"),
                      (0, y.jsx)("path", { d: "M3 16v3a2 2 0 0 0 2 2h3" }, "c"),
                      (0, y.jsx)("path", { d: "M16 21h3a2 2 0 0 0 2-2v-3" }, "d"),
                    ], 15),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
/* Wordlight bottom video control bar v2 end */
