const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');

function loadDomWalker() {
  const src = fs.readFileSync(path.join(root, 'src/immersive/dom-walker.js'), 'utf8');
  const ctx = vm.createContext({
    NodeFilter: { SHOW_ELEMENT: 1, FILTER_REJECT: 2, FILTER_ACCEPT: 1 },
    performance: { now: () => Date.now() },
    setTimeout,
  });
  vm.runInContext(
    `${src}\nthis.__exports = { wlPtShouldTranslateText, wlPtIsBlockedElement, wlPtIsInlineAtom };`,
    ctx,
  );
  return ctx.__exports;
}

function loadPageTranslator(fakeFetch, fakeAiCall) {
  let src = fs.readFileSync(path.join(root, 'src/shared/page-translator.js'), 'utf8');
  src = src.replace(/\{\{AI_CALL_FN\}\}/g, '__fakeAiCall');
  const ctx = vm.createContext({
    fetch: fakeFetch,
    URLSearchParams,
    AbortController,
    setTimeout,
    clearTimeout,
    __fakeAiCall: fakeAiCall || (async () => { throw new Error('unexpected AI call'); }),
  });
  vm.runInContext(
    `${src}\nthis.__exports = { wlPtGoogleBatch, wlPtAiBatch, wlTranslateWebPageBatch, wlPtNormalizeTokenSpacing };`,
    ctx,
  );
  return ctx.__exports;
}

test('wlPtShouldTranslateText accepts foreign prose, skips Chinese/code/URLs, and filters short chrome unless hovered', () => {
  const { wlPtShouldTranslateText } = loadDomWalker();

  assert.equal(wlPtShouldTranslateText('Building fast browser extensions requires minimal DOM work.'), true);
  assert.equal(wlPtShouldTranslateText('Use ⟦C0⟧ instead of polling on every animation frame.'), true);
  assert.equal(wlPtShouldTranslateText('ブラウザ拡張機能の設計について解説します。'), true);
  assert.equal(wlPtShouldTranslateText('프론트엔드 성능 최적화 가이드'), true);

  // Skip already-Chinese text
  assert.equal(wlPtShouldTranslateText('这是一段已经翻译好的简体中文段落，不需要再次翻译。'), false);
  assert.equal(wlPtShouldTranslateText('使用 React 和 TypeScript 构建现代前端应用指南'), false);

  // Skip URLs, numbers, timestamps, code identifiers, pure placeholders
  assert.equal(wlPtShouldTranslateText('https://github.com/HFUT-zhengjiahao/wordlight-extension'), false);
  assert.equal(wlPtShouldTranslateText('12:34 / 45:00'), false);
  assert.equal(wlPtShouldTranslateText('useEffectCallback'), false);
  assert.equal(wlPtShouldTranslateText('foo_bar_baz'), false);
  assert.equal(wlPtShouldTranslateText('⟦C0⟧'), false);

  // Short chrome labels & YouTube view/time metadata skipped in whole-page mode, allowed on explicit hover shortcut
  assert.equal(wlPtShouldTranslateText('Sign in', { inChrome: true, forceHover: false }), false);
  assert.equal(wlPtShouldTranslateText('Sign in', { inChrome: true, forceHover: true }), true);
  assert.equal(wlPtShouldTranslateText('9.8M views', { forceHover: false }), false);
  assert.equal(wlPtShouldTranslateText('15h ago', { forceHover: false }), false);
  assert.equal(wlPtShouldTranslateText('3 days ago', { forceHover: false }), false);
  assert.equal(wlPtShouldTranslateText('9.8M views', { forceHover: true }), true);
  assert.equal(
    wlPtShouldTranslateText('Read the full technical announcement for Chrome 130', { inChrome: true, forceHover: false }),
    true,
  );
});

test('wlTranslateWebPageBatch defaults to free Edge batch engine, preserves inline atoms, caches hits, and fails over cleanly to Google on errors', async () => {
  const calls = [];
  const { wlTranslateWebPageBatch } = loadPageTranslator(async (url, opts) => {
    calls.push(url);
    if (String(url).includes('edge.microsoft.com')) {
      const arr = JSON.parse(opts.body);
      return {
        ok: true,
        status: 200,
        json: async () => arr.map((line) => ({ translations: [{ text: `Edge:${line.replace('⟦C0⟧', '⟦ C0 ⟧')}` }] })),
      };
    }
    throw new Error('unexpected host: ' + url);
  });

  const baseSettings = {
    pageTranslate: { enabled: true, engine: 'google', mode: 'bilingual', style: 'harmony', hoverShortcut: true },
    model: { enabled: true, apiKey: '', baseUrl: 'https://api.deepseek.com', model: 'deepseek-flash' },
  };

  // 1. Batched Edge JSON-array request preserves ⟦C0⟧ spacing normalization
  const res1 = await wlTranslateWebPageBatch(baseSettings, {
    items: [
      { id: 'p1', text: 'First paragraph with ⟦C0⟧ inline code.' },
      { id: 'p2', text: 'Second paragraph about smooth typography.' },
    ],
  });
  assert.equal(res1.engineUsed, 'google');
  assert.equal(calls.length, 1);
  assert.ok(calls[0].includes('edge.microsoft.com'));
  assert.equal(res1.translations.p1, 'Edge:First paragraph with ⟦C0⟧ inline code.');
  assert.equal(res1.translations.p2, 'Edge:Second paragraph about smooth typography.');

  // 2. Cache hit avoids duplicate network call
  const res2 = await wlTranslateWebPageBatch(baseSettings, {
    items: [{ id: 'p9', text: 'First paragraph with ⟦C0⟧ inline code.' }],
  });
  assert.equal(calls.length, 1);
  assert.equal(res2.translations.p9, 'Edge:First paragraph with ⟦C0⟧ inline code.');

  // 3. Requesting AI without API key smoothly falls back to free channel
  const res3 = await wlTranslateWebPageBatch(baseSettings, {
    engine: 'ai',
    items: [{ id: 'p3', text: 'Fallback test paragraph.' }],
  });
  assert.equal(res3.engineUsed, 'google');
  assert.equal(res3.fallbackFromAi, true);
  assert.equal(res3.translations.p3, 'Edge:Fallback test paragraph.');
});

test('wlTranslateWebPageBatch automatically fails over Edge -> translate.google.com -> translate.googleapis.com and handles split mismatch', async () => {
  const hosts = [];
  const { wlTranslateWebPageBatch } = loadPageTranslator(async (url, opts) => {
    const u = String(url);
    hosts.push(new URL(u).hostname);
    if (u.includes('edge.microsoft.com')) {
      return { ok: false, status: 503 };
    }
    if (u.includes('translate.google.com/')) {
      return { ok: false, status: 429 };
    }
    const q = new URLSearchParams(opts.body).get('q');
    if (q.includes('\n\n') && q.includes('MISMATCH_TRIGGER')) {
      return {
        ok: true,
        status: 200,
        json: async () => [[['合并后的一整行译文', q]]],
      };
    }
    const translated = q.split('\n\n').map((line) => `G:${line}`).join('\n\n');
    return {
      ok: true,
      status: 200,
      json: async () => [[[translated, q]]],
    };
  });

  const baseSettings = {
    pageTranslate: { enabled: true, engine: 'google', mode: 'bilingual', style: 'harmony', hoverShortcut: true },
    model: { enabled: true, apiKey: '', baseUrl: 'https://api.deepseek.com', model: 'deepseek-flash' },
  };

  // First call fails over Edge (503) -> translate.google.com (429) -> translate.googleapis.com (200)
  const r1 = await wlTranslateWebPageBatch(baseSettings, {
    items: [{ id: 'x1', text: 'Failover test line.' }],
  });
  assert.deepEqual(hosts, ['edge.microsoft.com', 'translate.google.com', 'translate.googleapis.com']);
  assert.equal(r1.translations.x1, 'G:Failover test line.');

  // Second call skips cooled hosts and directly uses healthy translate.googleapis.com + handles split mismatch
  hosts.length = 0;
  const r2 = await wlTranslateWebPageBatch(baseSettings, {
    items: [
      { id: 'm1', text: 'MISMATCH_TRIGGER alpha line.' },
      { id: 'm2', text: 'Second independent line.' },
    ],
  });
  assert.deepEqual(hosts, ['translate.googleapis.com', 'translate.googleapis.com', 'translate.googleapis.com']);
  assert.equal(r2.translations.m1, 'G:MISMATCH_TRIGGER alpha line.');
  assert.equal(r2.translations.m2, 'G:Second independent line.');
});

test('wlTranslateWebPageBatch uses configured AI engine when requested and preserves code tokens', async () => {
  let aiPromptSeen = '';
  const { wlTranslateWebPageBatch } = loadPageTranslator(
    async () => { throw new Error('should not call Google when AI is configured and requested'); },
    async (_model, _sys, user) => {
      aiPromptSeen = user;
      return { t: { '0': '使用 ⟦C0⟧ 钩子管理副作用。' } };
    },
  );
  const settings = {
    pageTranslate: { enabled: true, engine: 'ai', mode: 'bilingual', style: 'harmony', hoverShortcut: true },
    model: { enabled: true, apiKey: 'mock-key', baseUrl: 'https://api.deepseek.com', model: 'deepseek-flash' },
  };
  const res = await wlTranslateWebPageBatch(settings, {
    engine: 'ai',
    pageTitle: 'React Docs',
    items: [{ id: 'a1', text: 'Use the ⟦C0⟧ hook to manage side effects.' }],
  });
  assert.equal(res.engineUsed, 'ai');
  assert.equal(res.fallbackFromAi, false);
  assert.ok(aiPromptSeen.includes('React Docs'));
  assert.equal(res.translations.a1, '使用 ⟦C0⟧ 钩子管理副作用。');
});

test('immersive webpage translation is properly wired in manifest, bundles, security boundary, Popup, and Options', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
  const ptScript = manifest.content_scripts.find((cs) => cs.js?.includes('page-translate.js'));
  assert.ok(ptScript, 'manifest.json should register page-translate.js content script');
  assert.deepEqual(ptScript.matches, ['http://*/*', 'https://*/*']);
  assert.equal(ptScript.run_at, 'document_idle');
  assert.ok(manifest.host_permissions.includes('https://edge.microsoft.com/*'));
  assert.ok(manifest.host_permissions.includes('https://translate.google.com/*'));
  assert.ok(manifest.host_permissions.includes('https://translate.googleapis.com/*'));

  const ptBundle = fs.readFileSync(path.join(root, 'page-translate.js'), 'utf8');
  assert.ok(ptBundle.includes('autoTranslate: false') && ptBundle.includes('maybeAutoTranslate()'), 'page-translate.js should stay idle by default and only auto-start when autoTranslate is enabled');
  assert.ok(ptBundle.includes('characterData: true') && ptBundle.includes('scheduleViewportSweep') && ptBundle.includes('wlPtIsInlineCompositionLeaf'), 'page-translate.js should cover inline composition containers, SPA text mutations, and viewport sweep');
  assert.ok(!ptBundle.includes('title === cacheKey('), 'page-translate.js must never discard translated batches when document.title changes mid-flight');
  assert.ok(ptBundle.includes('e.code === "KeyA"'), 'page-translate.js should bind Option+A via KeyA');
  assert.ok(ptBundle.includes('e.code === "KeyS"'), 'page-translate.js should bind Option+S hover single-paragraph via KeyS');
  assert.ok(ptBundle.includes('#wordlight-root') && ptBundle.includes('#movie_player'), 'page-translate.js must hard-skip Wordlight UI and YouTube player');
  assert.ok(ptBundle.includes('wlPtHasMarkedRelation') && ptBundle.includes('data-wl-pt-observed'), 'page-translate.js must prevent nested duplicate translations');
  assert.ok(ptBundle.includes('yt-content-metadata-view-model') && ptBundle.includes('ytd-channel-name') && ptBundle.includes('ytd-expandable-metadata-renderer'), 'page-translate.js should skip YouTube author/channel and collapsed chapter metadata during whole-page scan');
  assert.ok(!ptBundle.includes('overflow: visible !important;'), 'unclamp rule must never force overflow: visible !important which spills text over adjacent cards');
  for (const st of ['harmony', 'aurora', 'glass', 'ink', 'underline', 'highlight', 'vivid', 'mist']) {
    assert.ok(ptBundle.includes(`data-wl-pt-style="${st}"`), `page-translate.js should style ${st}`);
  }
  assert.ok(!ptBundle.includes(':where(html[data-wl-pt-style='), 'style rules must not use zero-specificity :where() that gets overridden by site CSS resets like YouTube span reset');
  assert.ok(ptBundle.includes('--wl-pt-scale'), 'page-translate.js should support adjustable font-size scaling');

  const bg = fs.readFileSync(path.join(root, 'background.js'), 'utf8');
  assert.ok(
    bg.includes('page:prefs:get') &&
      bg.includes('page:prefs:set') &&
      bg.includes('page:translate') &&
      bg.includes('page:toggle-active') &&
      bg.includes('chrome.tabs.query({})') &&
      bg.includes('if(!n&&!o){r({ok:!1,error:'),
    'background.js must broadcast prefs to all tabs and allow scoped page translation RPCs on general webpages while keeping broker strictly restricted to YouTube + extension pages',
  );

  const appJs = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  assert.ok(
    appJs.includes('网页沉浸式翻译') &&
      appJs.includes('打开网页时自动整页翻译') &&
      appJs.includes('wl-pt-preview') &&
      appJs.includes('wl-pt-style-grid') &&
      appJs.includes('wl-pt-swatch') &&
      appJs.includes('译文字号比例') &&
      appJs.includes('暖黄荧光笔') &&
      appJs.includes('极光渐变字') &&
      appJs.includes('主题引用条') &&
      appJs.includes('暖纸手账卡') &&
      appJs.includes('珊瑚波浪线') &&
      appJs.includes('翡翠虚线框') &&
      appJs.includes('雾纱盲听罩'),
    'app.js should render live bilingual preview, auto-translate toggle, size slider, and all 8 visual style cards',
  );

  // Verify dist/ is synchronized with latest built artifacts and manifest icons
  const distManifest = JSON.parse(fs.readFileSync(path.join(root, 'dist/manifest.json'), 'utf8'));
  assert.deepEqual(distManifest, manifest, 'dist/manifest.json should stay synchronized with root manifest.json');
  for (const file of ['app.js', 'app.css', 'background.js', 'content.js', 'page-translate.js', 'popup.js', 'popup.css', 'demo.js', 'demo.css']) {
    assert.equal(
      fs.readFileSync(path.join(root, 'dist', file), 'utf8'),
      fs.readFileSync(path.join(root, file), 'utf8'),
      `dist/${file} should match freshly built root ${file}`,
    );
  }
  for (const sz of [16, 32, 48, 128]) {
    assert.ok(fs.existsSync(path.join(root, `dist/icons/folio/${sz}.png`)), `dist/icons/folio/${sz}.png must exist`);
  }

  const popupJs = fs.readFileSync(path.join(root, 'popup.js'), 'utf8');
  assert.ok(popupJs.includes('page:toggle-active') && popupJs.includes('Option+A'));
});

test('free translation keeps successful paragraphs and sends only missing or damaged ones to the fallback',async()=>{
  const calls=[];
  const {wlTranslateWebPageBatch}=loadPageTranslator(async(url,opts)=>{
    calls.push(url);
    if(url.includes('edge.microsoft.com'))return Response.json([
      {translations:[{text:'第一段'}]}, {translations:[]}, {translations:[{text:'第三段丢了代码'}]}
    ]);
    const query=new URLSearchParams(opts.body).get('q');
    assert.equal(query,'Second.\n\nThird ⟦C0⟧');
    return Response.json([[['第二段\n\n第三段 ⟦ C0 ⟧']]]);
  });
  const result=await wlTranslateWebPageBatch({}, {items:['First.','Second.','Third ⟦C0⟧'].map((text,i)=>({id:'p'+i,text}))});
  assert.deepEqual({...result.translations},{p0:'第一段',p1:'第二段',p2:'第三段 ⟦C0⟧'});
  assert.equal(calls.length,2);
});

test('page titles and AI configurations isolate cache entries and broken math tokens never replace the original',async()=>{
  let calls=0;
  const {wlTranslateWebPageBatch}=loadPageTranslator(null,async()=>{
    calls++;
    return {t:{0:'公式 ⟦C0⟧ '+calls,1:'多次 ⟦C0⟧ ⟦C0⟧'}};
  });
  const ask=(pageTitle,model='x',broken=false)=>wlTranslateWebPageBatch({model:{apiKey:'mock',model}},
    {engine:'ai',pageTitle,items:[{id:'a',text:'Math ⟦C0⟧'},...(broken?[{id:'b',text:'Formula ⟦C0⟧'}]:[])]});
  assert.equal((await ask('Title')).translations.a,'公式 ⟦C0⟧ 1');
  await ask('Title');assert.equal(calls,1);
  await ask('Other');await ask('Other','y');assert.equal(calls,3);
  const data=await ask('More','x',true);assert.equal(data.protectedMissing,true);
  assert.equal(data.translations.b,undefined);
});

test('wlPtNormalizeTokenSpacing recovers translator-mangled code brackets without corrupting unrelated brackets', () => {
  const { wlPtNormalizeTokenSpacing } = loadPageTranslator(async () => { throw new Error('unused'); });
  const src = 'Use ⟦C0⟧ and ⟦C1⟧ with array[0] carefully.';
  assert.equal(
    wlPtNormalizeTokenSpacing('请谨慎使用 【C0】 和 [c1] 以及 array[0]。', src),
    '请谨慎使用 ⟦C0⟧ 和 ⟦C1⟧ 以及 array[0]。',
  );
  // Real non-token [C9] (not in source) must stay untouched
  assert.equal(
    wlPtNormalizeTokenSpacing('参考 [C9] 与 ⟪C0⟫ 说明。', 'See [C9] and ⟦C0⟧ docs.'),
    '参考 [C9] 与 ⟦C0⟧ 说明。',
  );
});
