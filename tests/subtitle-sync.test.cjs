const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

// The supplied extension contains compiled bundles. Exercise their actual
// subtitle functions without loading React, Chrome storage, or a model account.
const root = process.env.WORDLIGHT_DIR || path.resolve(__dirname, '..');
const bundles = [
  { file: 'content.js', clean: 'Di', format: 'Rr', parse: 'u0', sentences: 'Wu', plain: 'kc', player: 'Qi' },
  { file: 'demo.js', clean: 'ji', format: 'Hr', parse: 'y0', sentences: 'tu', plain: 'Nc', player: 'ed' },
];

class Video extends EventTarget {
  currentTime = 0;
  playbackRate = 1;
  paused = true;
  ended = false;
  play() { this.paused = false; this.dispatchEvent(new Event('play')); return Promise.resolve(); }
  pause() { this.paused = true; this.dispatchEvent(new Event('pause')); }
}

function load(bundle) {
  const source = fs.readFileSync(path.join(root, bundle.file), 'utf8');
  const from = source.indexOf(`var ${bundle.clean}=`);
  const to = source.indexOf(`function ${bundle.format}(`, from);
  const playerFrom = source.indexOf(`var ${bundle.player}=class{`);
  const playerTo = source.indexOf(';var ', playerFrom) + 1;
  const alignFrom = source.indexOf('/* Wordlight native translation alignment */');
  const alignTo = source.indexOf('/* Wordlight native translation alignment end */', alignFrom);
  assert.ok(from >= 0 && to > from && playerFrom >= 0 && playerTo > playerFrom && alignFrom >= 0 && alignTo > alignFrom, 'Bundle module markers changed');
  const document = new EventTarget();
  document.hidden = false;
  let timerId = 0;
  const timers = new Map();
  const context = vm.createContext({ document, requestAnimationFrame: () => 1, cancelAnimationFrame() {}, setTimeout: (fn, delay) => { const id = ++timerId; timers.set(id, { fn, delay }); return id; }, clearTimeout: id => timers.delete(id) });
  vm.runInContext(source.slice(from, to) + source.slice(alignFrom, alignTo) + source.slice(playerFrom, playerTo), context);
  return {
    parse: text => JSON.parse(JSON.stringify(context[bundle.parse](text))),
    sentences: cues => JSON.parse(JSON.stringify(context[bundle.sentences](cues))),
    plain: text => JSON.parse(JSON.stringify(context[bundle.plain](text))),
    align: (en, zh) => JSON.parse(JSON.stringify(context.Fi(en, zh))),
    Player: context[bundle.player],
    timers,
  };
}

const words = 'When people talk slowly about complicated ideas they sometimes pause and then speed up again before finishing the sentence'.split(' ');
const compact = text => text.replace(/\s/g, '');
function fixture(direction) {
  const starts = words.map((_, i) => i < 9 ? i * (direction === 'late' ? 0.1 : 0.6) : (direction === 'late' ? 0.9 + (i - 9) * 0.6 : 5.4 + (i - 9) * 0.1));
  const end = starts.at(-1) + 0.4;
  const text = words.map((word, i) => word + (i === words.length - 1 ? '.' : ''));
  const segs = text.map((word, i) => ({ utf8: (i ? ' ' : '') + word, tOffsetMs: Math.round(starts[i] * 1000) }));
  let offset = 0;
  const boundaries = text.map((word, i) => {
    const boundary = { from: offset, start: Math.round(starts[i] * 1000) / 1000 };
    offset += compact(word).length;
    return boundary;
  });
  return { text: text.join(' '), boundaries, starts, end, segs, raw: JSON.stringify({ events: [{ tStartMs: 0, dDurationMs: Math.round(end * 1000), segs }] }) };
}

function checkWordBoundaries(cues, fixture) {
  assert.ok(cues.length > 1, 'Fixture must trigger sentence reflow');
  assert.equal(compact(cues.map(cue => cue.text).join('')), compact(fixture.text), 'Reflow must preserve every word');
  let from = 0;
  for (const cue of cues) {
    const start = compact(fixture.text).indexOf(compact(cue.text), from);
    const boundary = fixture.boundaries.find(word => word.from === start);
    assert.ok(boundary, `Caption must begin on a source word: ${cue.text}`);
    assert.ok(Math.abs(cue.start - boundary.start) < 1e-8, `Expected word timestamp ${boundary.start}, got ${cue.start}`);
    assert.ok(Number.isFinite(cue.end) && cue.end > cue.start);
    from = start + compact(cue.text).length;
  }
  for (let i = 1; i < cues.length; i++) assert.ok(cues[i - 1].end <= cues[i].start, 'Caption intervals must not overlap');
}

function delayedTail({ previous = 'This is what we', word = 'learn', next = "We're", music = true } = {}) {
  const words = previous.split(' ');
  return JSON.stringify({ events: [
    { tStartMs: 1000, dDurationMs: 3000, segs: words.map((text, index) => ({ utf8: (index ? ' ' : '') + text, tOffsetMs: index * 250 })) },
    ...(music ? [{ tStartMs: 5000, dDurationMs: 4000, segs: [{ utf8: '[Music]' }] }] : []),
    { tStartMs: 10000, dDurationMs: 5000, segs: [{ utf8: word }, { utf8: ' ' + next, tOffsetMs: 800 }, { utf8: ' ready', tOffsetMs: 1200 }] },
  ] });
}

for (const bundle of bundles) {
  const api = load(bundle);
  const realTail = fs.readFileSync(path.join(root, 'tests/fixtures/7EgTPPduIQE-tail.json'), 'utf8');
  const misplacedEvent = JSON.parse(realTail).events.find(event => event.tStartMs === 17199);
  const misplacedWord = misplacedEvent.segs[0].utf8;
  const followingSentence = misplacedEvent.segs.slice(1).map(segment => segment.utf8).join('').trim();

  test(`${bundle.file}: real 7EgTPPduIQE example keeps find with the sentence before music`, () => {
    const cues = api.parse(realTail);
    assert.equal(cues.length, 2);
    assert.ok(cues[0].text.endsWith(misplacedWord));
    assert.equal(cues[0].end, 11.38);
    assert.equal(cues[1].text, followingSentence);
    assert.equal(cues[1].start, 18.199);
    assert.equal(cues.map(cue => cue.text).join(' ').match(/\bfind\b/g)?.length, 1);
  });

  test(`${bundle.file}: the real trailing-word correction also applies to SRV3`, () => {
    const events = JSON.parse(realTail).events;
    const xml = `<timedtext><body>${events.filter(event => event.segs).map(event => `<p t="${event.tStartMs}" d="${event.dDurationMs || 2500}">${event.segs.map(segment => `<s${segment.tOffsetMs == null ? '' : ` t="${segment.tOffsetMs}"`}>${segment.utf8}</s>`).join('')}</p>`).join('')}</body></timedtext>`;
    const cues = api.parse(xml);
    assert.ok(cues[0].text.endsWith(misplacedWord));
    assert.equal(cues[1].text, followingSentence);
    assert.equal(cues[1].start, 18.199);
  });

  test(`${bundle.file}: trailing-word repair uses structural evidence rather than a specific word or video`, () => {
    const cues = api.parse(delayedTail());
    assert.equal(cues[0].text, 'This is what we learn');
    assert.equal(cues[1].text, "We're ready");
    assert.equal(cues[1].start, 10.8);
  });

  test(`${bundle.file}: an ordinary long pause alone never relocates a word`, () => {
    const cues = api.parse(delayedTail({ music: false }));
    assert.equal(cues[0].text, 'This is what we');
    assert.equal(cues[1].text, "learn We're ready");
    assert.equal(cues[1].start, 10);
  });

  test(`${bundle.file}: sound annotations are hidden while the dialogue and silence boundaries survive`, () => {
    const raw = JSON.stringify({ events: [
      { tStartMs: 0, dDurationMs: 2500, segs: [{ utf8: '[Soft music] Keep (this context).' }] },
      { tStartMs: 1800, dDurationMs: 500, segs: [{ utf8: '（柔和' }, { utf8: '音乐）', tOffsetMs: 150 }] },
      { tStartMs: 2400, dDurationMs: 1500, segs: [{ utf8: 'We' }, { utf8: ' continue.', tOffsetMs: 300 }] },
    ] });
    const cues = api.parse(raw);
    assert.deepEqual(cues.map(cue => cue.text), ['Keep (this context).', 'We continue.']);
    assert.equal(cues[0].end, 1.8);
    assert.equal(cues[1].start, 2.4);
    assert.equal(cues[1].wlSoundBreakBefore, true);

    const plain = api.plain(JSON.stringify({ events: [
      { tStartMs: 0, dDurationMs: 2000, segs: [{ utf8: '逐字稿（舒缓的背景音乐）仍然准确（真的）。' }] },
      { tStartMs: 0, dDurationMs: 400, segs: [{ utf8: '[Music]' }] },
      { tStartMs: 2000, dDurationMs: 300, segs: [{ utf8: '【掌' }, { utf8: '声】', tOffsetMs: 150 }] },
      { tStartMs: 2300, dDurationMs: 800, segs: [{ utf8: '继续。' }] },
    ] }));
    assert.deepEqual(plain.map(cue => cue.text), ['逐字稿仍然准确（真的）。', '继续。']);
    assert.equal(plain[1].wlSoundBreakBefore, true);
  });

  test(`${bundle.file}: a complete preceding clause is left unchanged across music`, () => {
    const cues = api.parse(delayedTail({ previous: 'This is what we know' }));
    assert.equal(cues[0].text, 'This is what we know');
    assert.equal(cues[1].text, "learn We're ready");
    assert.equal(cues[1].start, 10);
  });

  test(`${bundle.file}: a new phrase without a distinct sentence start keeps its first word`, () => {
    const cues = api.parse(delayedTail({ next: 'more' }));
    assert.equal(cues[0].text, 'This is what we');
    assert.equal(cues[1].text, 'learn more ready');
    assert.equal(cues[1].start, 10);
  });

  test(`${bundle.file}: an incomplete determiner before a music gap can retain its delayed noun`, () => {
    const cues = api.parse(delayedTail({ previous: 'We reached the', word: 'village' }));
    assert.equal(cues[0].text, 'We reached the village');
    assert.equal(cues[1].text, "We're ready");
  });

  test(`${bundle.file}: conjunctions starting a new clause are never borrowed as a trailing word`, () => {
    const cues = api.parse(delayedTail({ word: 'and' }));
    assert.equal(cues[0].text, 'This is what we');
    assert.equal(cues[1].text, "and We're ready");
    assert.equal(cues[1].start, 10);
  });

  for (const direction of ['late', 'early']) {
    test(`${bundle.file}: JSON3 preserves word timestamps with ${direction} reflow`, () => checkWordBoundaries(api.parse(fixture(direction).raw), fixture(direction)));
    test(`${bundle.file}: SRV3 preserves word timestamps with ${direction} reflow`, () => {
      const f = fixture(direction);
      const xml = `<timedtext><body><p t="0" d="${Math.round(f.end * 1000)}">${f.segs.map(seg => `<s t="${seg.tOffsetMs}">${seg.utf8}</s>`).join('')}</p></body></timedtext>`;
      checkWordBoundaries(api.parse(xml), f);
    });
  }

  test(`${bundle.file}: imported SRT keeps original fragment timing and the silence gap`, () => {
    const srt = '1\n00:00:00,000 --> 00:00:01,200\nWhen people talk slowly about complicated ideas they sometimes pause\n\n2\n00:00:01,500 --> 00:00:06,700\nand then speed up again before finishing the sentence.\n';
    const cues = api.sentences(api.plain(srt));
    assert.equal(cues.length, 2);
    assert.equal(cues[0].end, 1.2);
    assert.equal(cues[1].start, 1.5);
  });

  test(`${bundle.file}: equal timestamp segments retain repeated words`, () => {
    const cues = api.parse(JSON.stringify({ events: [{ tStartMs: 1000, dDurationMs: 2000, segs: [{ utf8: 'very ', tOffsetMs: 0 }, { utf8: 'very ', tOffsetMs: 0 }, { utf8: 'good.', tOffsetMs: 500 }] }] }));
    assert.equal(cues.map(cue => cue.text).join(' '), 'very very good.');
  });

  test(`${bundle.file}: mixed timed and untimed JSON3 keeps complete text`, () => {
    const cues = api.parse(JSON.stringify({ events: [
      { tStartMs: 0, dDurationMs: 800, segs: [{ utf8: 'Hello.', tOffsetMs: 0 }] },
      { tStartMs: 2000, dDurationMs: 1500, segs: [{ utf8: 'Keep ' }, { utf8: 'all ' }, { utf8: 'words.' }] },
    ] }));
    assert.equal(cues.map(cue => cue.text).join(' '), 'Hello. Keep all words.');
    assert.equal(cues[1].start, 2);
  });

  test(`${bundle.file}: short captions keep their original interval`, () => {
    const cues = api.parse(JSON.stringify({ events: [{ tStartMs: 1250, dDurationMs: 2250, segs: [{ utf8: 'A short sentence.' }] }] }));
    assert.deepEqual(cues.map(({ text, start, end }) => ({ text, start, end })), [{ text: 'A short sentence.', start: 1.25, end: 3.5 }]);
  });

  test(`${bundle.file}: CJK reflow respects source caption boundaries`, () => {
    const cues = api.sentences([{ text: '甲'.repeat(30), start: 0, end: 2 }, { text: '乙'.repeat(30), start: 2.5, end: 6 }]);
    assert.equal(cues.length, 2);
    assert.equal(cues[0].end, 2);
    assert.equal(cues[1].start, 2.5);
  });

  test(`${bundle.file}: long uneven speech retains all words across multiple reflow groups`, () => {
    let offset = 0, time = 0;
    const text = [], boundaries = [], segs = [];
    for (let i = 0; i < 150; i++) {
      const word = `word${i}` + (i === 149 ? '.' : '');
      text.push(word);
      boundaries.push({ from: offset, start: time / 1000 });
      segs.push({ utf8: (i ? ' ' : '') + word, tOffsetMs: time });
      offset += word.length;
      time += 40 + (i * 137 % 850);
    }
    checkWordBoundaries(api.parse(JSON.stringify({ events: [{ tStartMs: 0, dDurationMs: time, segs }] })), { text: text.join(' '), boundaries });
  });

  test(`${bundle.file}: mixed timed and untimed SRV3 retains every paragraph`, () => {
    const cues = api.parse('<timedtext><body><p t="0" d="1000"><s>Hello </s><s t="500">there.</s></p><p t="2000" d="1000">Keep this sentence.</p></body></timedtext>');
    assert.equal(cues.map(cue => cue.text).join(' '), 'Hello there. Keep this sentence.');
    assert.equal(cues[1].start, 2);
  });

  test(`${bundle.file}: pause and resume use the corrected boundary without seeking backwards`, async () => {
    const cues = api.parse(fixture('late').raw);
    const video = new Video();
    const player = new api.Player(video);
    player.setCues(cues);
    player.configure({ hoverPause: true, autoPause: true, loop: false });
    await video.play();
    video.currentTime = 1.49;
    player.update();
    assert.equal(video.paused, false);
    video.currentTime = 1.505;
    player.update();
    assert.equal(video.paused, true);
    assert.equal(player.index, 0);
    assert.equal(video.currentTime, 1.505);
    player.toggle();
    player.update();
    assert.equal(video.paused, false);
    assert.equal(player.index, 1);
    player.dispose();
  });

  test(`${bundle.file}: seeking and speed changes select the current corrected caption`, async () => {
    const cues = api.parse(fixture('early').raw);
    const video = new Video();
    const player = new api.Player(video);
    player.setCues(cues);
    await video.play();
    video.currentTime = 5.49;
    player.update();
    assert.equal(player.index, 0);
    video.currentTime = 5.51;
    video.dispatchEvent(new Event('seeking'));
    assert.equal(player.index, 1);
    video.playbackRate = 2;
    video.dispatchEvent(new Event('ratechange'));
    assert.equal(player.index, 1);
    video.currentTime = 0.2;
    video.dispatchEvent(new Event('seeking'));
    assert.equal(player.index, 0);
    player.dispose();
  });

  test(`${bundle.file}: seeking into a silence gap clears the rendered caption`, () => {
    const video = new Video();
    const player = new api.Player(video);
    player.setCues([{ id: 'a', text: 'First.', start: 0, end: 1.2 }, { id: 'b', text: 'Second.', start: 1.5, end: 3 }]);
    let renderedIndex = player.index;
    player.onChange = index => { renderedIndex = index; };
    video.currentTime = 1.3;
    video.dispatchEvent(new Event('seeking'));
    assert.equal(renderedIndex, -1);
    player.dispose();
  });

  test(`${bundle.file}: replacing captions clears a stale caption outside the new timeline`, () => {
    const video = new Video();
    const player = new api.Player(video);
    player.setCues([{ id: 'a', text: 'First.', start: 0, end: 1 }]);
    let renderedIndex = player.index;
    player.onChange = index => { renderedIndex = index; };
    player.setCues([{ id: 'b', text: 'Later.', start: 2, end: 3 }]);
    assert.equal(renderedIndex, -1);
    player.dispose();
  });

  test(`${bundle.file}: ordinary playback schedules the next start at the current speed`, async () => {
    const video = new Video();
    const player = new api.Player(video);
    player.setCues([{ id: 'a', text: 'First.', start: 1.25, end: 3 }]);
    await video.play();
    const timer = api.timers.get(player.timer);
    assert.ok(timer, 'Display transitions need a timer even without pause or loop mode');
    assert.ok(Math.abs(timer.delay - 1250) < 5);
    video.currentTime = 0.5;
    video.playbackRate = 2;
    video.dispatchEvent(new Event('ratechange'));
    assert.ok(Math.abs(api.timers.get(player.timer).delay - 375) < 5);
    player.dispose();
  });

  test(`${bundle.file}: boundary timers update captions and gaps when animation frames stall`, async () => {
    const video = new Video();
    const player = new api.Player(video);
    player.setCues([{ id: 'a', text: 'First.', start: 0, end: 1.2 }, { id: 'b', text: 'Second.', start: 1.5, end: 3 }]);
    video.currentTime = 1;
    await video.play();
    const end = api.timers.get(player.timer);
    assert.ok(end);
    assert.ok(Math.abs(end.delay - 200) < 5);
    video.currentTime = 1.205;
    end.fn();
    assert.equal(player.index, -1);
    assert.equal(video.currentTime, 1.205);
    const next = api.timers.get(player.timer);
    assert.ok(Math.abs(next.delay - 295) < 5);
    video.currentTime = 1.505;
    next.fn();
    assert.equal(player.index, 1);
    player.dispose();
  });

  test(`${bundle.file}: early timer callbacks recheck media time after buffering`, async () => {
    const video = new Video();
    const player = new api.Player(video);
    player.setCues([{ id: 'a', text: 'First.', start: 0, end: 1.2 }, { id: 'b', text: 'Second.', start: 1.5, end: 3 }]);
    video.currentTime = 1;
    await video.play();
    const timer = api.timers.get(player.timer);
    video.currentTime = 1.1;
    timer.fn();
    assert.equal(player.index, 0);
    assert.equal(video.currentTime, 1.1);
    assert.ok(Math.abs(api.timers.get(player.timer).delay - 100) < 5);
    player.dispose();
  });

  test(`${bundle.file}: loop mode replays at the preserved word boundary`, async () => {
    const video = new Video();
    const player = new api.Player(video);
    player.setCues(api.parse(fixture('late').raw));
    player.configure({ hoverPause: true, autoPause: false, loop: true });
    await video.play();
    const timer = api.timers.get(player.timer);
    video.currentTime = 1.505;
    timer.fn();
    assert.equal(video.currentTime, 0.005);
    assert.equal(video.paused, false);
    assert.equal(player.index, 0);
    player.dispose();
  });

  test(`${bundle.file}: hover pauses at the corrected boundary and leaving resumes`, async () => {
    const video = new Video();
    const player = new api.Player(video);
    player.setCues(api.parse(fixture('late').raw));
    await video.play();
    player.hover(true);
    const timer = api.timers.get(player.timer);
    video.currentTime = 1.505;
    timer.fn();
    assert.equal(video.paused, true);
    assert.equal(player.index, 0);
    player.hover(false);
    assert.equal(video.paused, false);
    assert.equal(player.index, 1);
    player.dispose();
  });

  test(`${bundle.file}: opening a detail after hover pause keeps playback stopped on leave`, async () => {
    const video = new Video();
    const player = new api.Player(video);
    player.setCues(api.parse(fixture('late').raw));
    await video.play();
    player.hover(true);
    const timer = api.timers.get(player.timer);
    video.currentTime = 1.505;
    timer.fn();
    assert.equal(player.hoverPaused, true);
    player.pause();
    player.hover(false);
    assert.equal(video.paused, true);
    assert.equal(player.index, 0);
    player.dispose();
  });

  test(`${bundle.file}: native translation alignment prevents cross-subtitle bleed and stray leading punctuation`, () => {
    const en = [
      { id: 'c0', start: 0, end: 4, text: 'Expand your vocabulary with our core 2000 words ebook.' },
      { id: 'c1', start: 4, end: 9, text: "It's free and packed with essential expressions." },
    ];
    const zh = [
      { id: 'z0', start: 0, end: 2.4, text: '通过我们包含 2000 个核心词汇的电子书' },
      { id: 'z1', start: 2.4, end: 5.0, text: '来扩展您的词汇量。它是免费的，并且' },
      { id: 'z2', start: 5.0, end: 7.0, text: '。包含了' },
      { id: 'z3', start: 7.0, end: 9.2, text: '基本表达方式。' },
    ];
    const aligned = api.align(en, zh);
    assert.equal(aligned[0].nativeTranslation, '通过我们包含 2000 个核心词汇的电子书来扩展您的词汇量。');
    assert.equal(aligned[0].nativeTranslation.includes('它是免费的'), false);
    assert.equal(aligned[1].nativeTranslation, '它是免费的，并且包含了基本表达方式。');
    assert.equal(aligned[1].nativeTranslation.startsWith('。'), false);
  });

  test(`${bundle.file}: json3 native translation preserves segment offsets and does not glue rolling aAppend lines`, () => {
    const raw = JSON.stringify({
      events: [
        { tStartMs: 0, dDurationMs: 4200, segs: [{ utf8: '第一句前半' }, { utf8: '第一句后半。', tOffsetMs: 1800 }] },
        { tStartMs: 4100, dDurationMs: 3000, aAppend: 1, segs: [{ utf8: '第二句内容。' }] },
      ],
    });
    const zh = api.plain(raw);
    const en = [
      { id: 'e0', start: 0, end: 4.0, text: 'First sentence.' },
      { id: 'e1', start: 4.0, end: 7.2, text: 'Second sentence.' },
    ];
    const aligned = api.align(en, zh);
    assert.equal(aligned[0].nativeTranslation, '第一句前半第一句后半。');
    assert.equal(aligned[1].nativeTranslation, '第二句内容。');
  });

  test(`${bundle.file}: slight timestamp jitter never duplicates a translation into adjacent cues`, () => {
    const en = [
      { id: 'e0', start: 0, end: 3.0, text: 'First line.' },
      { id: 'e1', start: 3.0, end: 6.0, text: 'Second line.' },
      { id: 'e2', start: 6.0, end: 9.0, text: 'Third line.' },
    ];
    const zh = [
      { id: 'z0', start: 0, end: 3.25, text: '第一句译文。' },
      { id: 'z1', start: 3.25, end: 6.2, text: '第二句译文。' },
      { id: 'z2', start: 6.2, end: 9.0, text: '第三句译文。' },
    ];
    const aligned = api.align(en, zh);
    assert.equal(aligned[0].nativeTranslation, '第一句译文。');
    assert.equal(aligned[1].nativeTranslation, '第二句译文。');
    assert.equal(aligned[2].nativeTranslation, '第三句译文。');
  });

  test(`${bundle.file}: a long Chinese cue straddling split English cues divides cleanly at clause punctuation`, () => {
    const en = [
      { id: 'e0', start: 0, end: 4.0, text: 'Although the process was difficult,' },
      { id: 'e1', start: 4.0, end: 8.0, text: 'the final result was worthwhile.' },
    ];
    const zh = [
      { id: 'z0', start: 0, end: 8.0, text: '尽管过程十分艰难，但最终结果非常值得。' },
    ];
    const aligned = api.align(en, zh);
    assert.equal(aligned[0].nativeTranslation, '尽管过程十分艰难，');
    assert.equal(aligned[1].nativeTranslation, '但最终结果非常值得。');
  });

  test(`${bundle.file}: strips >> marker from captions without removing single > or other symbols`, () => {
    const json3 = JSON.stringify({
      events: [
        { tStartMs: 0, dDurationMs: 2000, segs: [{ utf8: '>> ', tOffsetMs: 0 }, { utf8: 'Hello', tOffsetMs: 100 }, { utf8: ' world.', tOffsetMs: 400 }] },
        { tStartMs: 2500, dDurationMs: 2000, segs: [{ utf8: 'Yes. >> No, 5 > 3.', tOffsetMs: 0 }] },
      ],
    });
    const parsed = api.parse(json3);
    assert.deepEqual(
      parsed.map((c) => c.text),
      ['Hello world.', 'Yes.', 'No, 5 > 3.'],
    );

    const srv3 = '<timedtext><body><p t="0" d="2000">&gt;&gt; First speaker</p><p t="2500" d="2000">&gt;&gt;</p></body></timedtext>';
    const plain = api.plain(srv3);
    assert.equal(plain.length, 1);
    assert.equal(plain[0].text, 'First speaker');
  });
}
