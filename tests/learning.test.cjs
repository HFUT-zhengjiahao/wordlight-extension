const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const root = process.env.WORDLIGHT_DIR || path.resolve(__dirname, '..');
const configs = [
  { file: 'content.js', forms: 'f0', dictionary: 'ji', player: 'Qi', runtime: 'T', phone: 'Ki', detail: 'I0', time: 'Rr', openModel: 'Hl' },
  { file: 'demo.js', forms: 'v0', dictionary: '$i', player: 'ed', runtime: 'T', phone: 'Oi', detail: 'D0', time: 'Hr', openModel: '_l' },
];

function dictionaryFor(config) {
  const source = fs.readFileSync(path.join(process.env.WORDLIGHT_SOURCE_DIR || root, config.file), 'utf8');
  const from = source.indexOf(`var ${config.forms}={am:`);
  const to = source.indexOf(';var ', from) + 1;
  assert.ok(from >= 0 && to > from, 'Dictionary module markers changed');
  const context = vm.createContext({ fetch: async name => ({ ok: true, json: async () => JSON.parse(fs.readFileSync(path.join(root, name), 'utf8')) }) });
  vm.runInContext(`function qi(value){return value.toLowerCase().replace(/’/g,"'").trim();}` + source.slice(from, to), context);
  return new context[config.dictionary](name => name);
}

for (const config of configs) {
  const dictionary = dictionaryFor(config);
  for (const [word, meaning] of [['means', '手段'], ['found', '建立'], ['saw', '锯'], ['left', '左'], ['rose', '玫瑰'], ['better', '较好']]) {
    test(`${config.file}: ${word} keeps its independent entry`, async () => {
      const entry = await dictionary.lookup(word);
      assert.equal(entry.word, word);
      assert.ok(entry.translation.includes(meaning));
      assert.equal(dictionary.lemma(word), word);
    });
  }

  test(`${config.file}: means still offers mean as an alternative instead of discarding it`, async () => {
    const entry = await dictionary.lookup('means');
    assert.equal(entry.word, 'means');
    assert.ok(entry.alternatives.some(candidate => candidate.word === 'mean'));
    assert.equal(entry.source, 'ECDICT');
    assert.ok(entry.sourceRevision);
  });

  test(`${config.file}: leaves exposes both noun and verb candidates`, async () => {
    const entry = await dictionary.lookup('leaves');
    assert.equal(entry.word, 'leaves');
    assert.equal(entry.ambiguous, true);
    assert.ok(entry.alternatives.some(candidate => candidate.word === 'leaf'));
    assert.ok(entry.alternatives.some(candidate => candidate.word === 'leave'));
    assert.equal(dictionary.lemma('leaves'), 'leaves');
    assert.deepEqual(Array.from(entry.tags), []);
  });

  test(`${config.file}: axes retains the tool and geometric-axis readings`, async () => {
    const entry = await dictionary.lookup('axes');
    assert.equal(entry.ambiguous, true);
    for (const word of ['ax', 'axe', 'axis']) assert.ok(entry.alternatives.some(candidate => candidate.word === word));
  });

  test(`${config.file}: recorded forms do not acquire unrelated suffix guesses`, async () => {
    const entry = await dictionary.lookup('leaves');
    assert.deepEqual(entry.alternatives.map(candidate => candidate.word).sort().join(','), 'leaf,leave');
  });

  test(`${config.file}: known auxiliary forms and case normalization still work`, async () => {
    assert.equal((await dictionary.lookup('FOUND')).word, 'found');
    assert.equal((await dictionary.lookup('is')).word, 'be');
    assert.equal((await dictionary.lookup("don't")).word, 'do');
  });

  test(`${config.file}: prefetch loads all required shards for immediate lookup`, async () => {
    await dictionary.prefetch(['saw', 'means', 'found']);
    assert.equal(dictionary.lookupSync('saw').word, 'saw');
    assert.equal(dictionary.lookupSync('means').word, 'means');
    assert.ok(dictionary.lookupSync('found').alternatives.some(entry => entry.word === 'find'));
  });

  test(`${config.file}: an unknown word is not assigned an invented lemma`, async () => {
    assert.equal(await dictionary.lookup('zzwordlightunknownzz'), null);
    assert.equal(dictionary.lemma('zzwordlightunknownzz'), 'zzwordlightunknownzz');
  });
}

function moduleSource(file, name) {
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  const begin = `/* Wordlight ${name} */`;
  const end = `/* Wordlight ${name} end */`;
  const from = source.indexOf(begin), to = source.indexOf(end, from);
  assert.ok(from >= 0 && to > from, `Missing ${name} module in ${file}`);
  return source.slice(from + begin.length, to);
}

const modules = JSON.parse(fs.readFileSync(path.join(__dirname, 'learning-symbols.json'), 'utf8'));
function structuredAnalysis(context = {}, extra = {}) {
  return {
    schemaVersion: 6,
    definitions: [{ partOfSpeech: 'n.', meaning: '手段；方法' }],
    context: {
      meaning: '手段；方法',
      partOfSpeech: 'n. 复数',
      headword: 'means',
      phrase: 'several means to solve it',
      sentenceTranslation: '他们动用了几种方法来解决这个问题。',
      role: '作动词 used 的宾语，受 several 修饰，表示解决问题的具体方法。',
      sentenceStructure: '主干：They used several means；to solve it 为不定式作后置定语。',
      ...context,
    },
    senseExamples: [
      { isCurrentSense: true, partOfSpeech: 'n.', meaning: '手段；方法', english: 'Effective communication is a vital means of resolving workplace conflicts.', chinese: '有效沟通是化解职场矛盾的重要手段。' },
      { isCurrentSense: false, partOfSpeech: 'n.', meaning: '收入；财力', english: 'They struggled to live within their means.', chinese: '他们努力做到量入为出。' },
      { isCurrentSense: false, partOfSpeech: 'v.', meaning: '意味着（mean）', english: 'This decision means a fresh start for the team.', chinese: '这一决定对团队意味着新的开始。' },
    ],
    forms: [
      { label: '形容词', form: 'meaningful', note: '有意义的' },
    ],
    collocations: [
      { phrase: 'by means of', meaning: '借助；通过' },
      { phrase: "beyond one's means", meaning: '入不敷出' },
    ],
    writing: {
      english: 'Education remains an indispensable means of promoting social mobility.',
      chinese: '教育依然是促进社会流动不可或缺的途径。',
      note: '适用于考研教育与社会话题议论文，替代普通表达 way。',
    },
    examNotes: [
      'means 表「方法」时单复数同形（a means / several means），勿误作动词三单。',
    ],
    ...extra,
  };
}

for (const module of modules) {
  const analyzeWith = result => {
    const calls = [];
    const context = vm.createContext({
      [module.errorClass]: Error,
      [module.caller]: async (...args) => { calls.push(args); return result; },
    });
    vm.runInContext(moduleSource(module.file, 'context analysis v6'), context);
    return { calls, run: () => context[module.analyze]({}, 'means', 'They used several means to solve it.', '', '') };
  };

  test(`${module.file}: v6 contextual analysis preserves clicked form, requests unified senseExamples, and drops exam stars`, async () => {
    const api = analyzeWith({ ...structuredAnalysis(), examPriority: 6 });
    const result = await api.run();
    assert.equal(result.schemaVersion, 6);
    assert.equal(result.context.headword, 'means');
    assert.ok(result.context.role.includes('several'));
    assert.ok(result.context.sentenceStructure.includes('主干'));
    assert.equal(result.senseExamples[0].isCurrentSense, true);
    assert.equal(result.senseExamples.length, 3);
    assert.equal(Object.hasOwn(result, 'examPriority'), false);
    assert.equal(JSON.parse(api.calls[0][2]).word, 'means');
    assert.ok(api.calls[0][1].includes('禁止生成考试星级'));
    assert.ok(api.calls[0][1].includes('"isCurrentSense": true'));
    for (const field of ['definitions', 'context', 'senseExamples', 'forms', 'collocations', 'writing', 'examNotes']) {
      assert.ok(api.calls[0][1].includes(`"${field}"`));
    }
  });

  test(`${module.file}: v6 fields keep 1 current-sense example + up to 3 distinct other senses, deduplicated and stripped of fake metadata`, async () => {
    const example = { isCurrentSense: false, meaning: '收入', english: 'They lived beyond their means.', chinese: '他们入不敷出。', source: 'real-exam', year: 2025 };
    const api = analyzeWith({
      ...structuredAnalysis({ meaning: '手段', role: 'several\n 指向复数名词。' }),
      definitions: [null, ...['手段', '收入', '工具', '方法', '途径'].map(meaning => ({ meaning, partOfSpeech: 'n.' }))],
      senseExamples: [
        null,
        { ...example, chinese: '' },
        // Verbatim copy of subtitle sentence is rejected even for current sense
        { isCurrentSense: true, meaning: '手段', english: 'They used several means to solve it.', chinese: '同原句不收。' },
        example,
        // Current sense placed later in array still moves to #1!
        { isCurrentSense: true, meaning: '手段', english: 'Public transit is a green means of daily travel.', chinese: '公共交通是绿色日常出行方式。', source: 'real-exam', year: 2023 },
        { isCurrentSense: false, meaning: '手段', english: 'Another means sentence.', chinese: '重复本句义不作为第二条。' },
        { ...example, english: 'They had few means.' },
        { isCurrentSense: false, meaning: '意思是', english: 'This means we can start.', chinese: '这意味着我们可以开始了。' },
        { isCurrentSense: false, meaning: '打算', english: 'He means to stay.', chinese: '他打算留下。' },
        { isCurrentSense: false, meaning: '吝啬', english: 'That was a mean remark.', chinese: '那是一句刻薄的话。' },
      ],
      forms: [
        { label: '重复原词', form: 'means', note: '' },
        { label: '原形', form: 'mean', note: '意味着' },
        { label: '重复', form: 'MEAN', note: '忽略' },
        { label: '形容词', form: 'meaningful', note: '有意义的' },
      ],
      collocations: [
        { phrase: 'by means of', meaning: '凭借' },
        'by all means: 务必',
        'by means of — 重复',
        { phrase: 'a means to an end', meaning: '达到目的的手段' },
        { phrase: "beyond one's means", meaning: '入不敷出' },
        { phrase: 'extra fifth', meaning: '超限' },
      ],
      writing: {
        english: 'Education is a reliable means of narrowing inequality.',
        chinese: '教育是缩小不平等的可靠途径。',
        note: '适合议论文。',
        source: 'real-exam',
        year: 2024,
      },
      examNotes: [null, 'a'.repeat(180), '第二条提示', '第三条提示'],
    });
    const result = await api.run();
    assert.equal(result.definitions.length, 4);
    assert.equal(result.context.role, 'several 指向复数名词。');
    assert.equal(result.senseExamples.length, 4);
    assert.equal(result.senseExamples[0].isCurrentSense, true);
    assert.equal(result.senseExamples[0].meaning, '手段');
    assert.deepEqual(Array.from(result.senseExamples, item => item.meaning), ['手段', '收入', '意思是', '打算']);
    assert.equal(result.senseExamples[0].source, 'ai-generated');
    assert.equal(Object.hasOwn(result.senseExamples[0], 'year'), false);
    assert.equal(result.otherSenseExamples.length, 3);
    assert.deepEqual(Array.from(result.forms, item => item.form), ['mean', 'meaningful']);
    assert.equal(result.collocations.length, 4);
    assert.equal(result.collocations[1].phrase, 'by all means');
    assert.equal(result.collocations[1].meaning, '务必');
    assert.equal(result.writing.source, 'ai-generated');
    assert.equal(Object.hasOwn(result.writing, 'year'), false);
    assert.equal(result.examNotes.length, 2);
    assert.equal(result.examNotes[0].length, 140);
  });

  test(`${module.file}: malformed v6 analysis fails instead of rendering blank meaning or role`, async () => {
    await assert.rejects(analyzeWith(structuredAnalysis({ meaning: ' ' })).run(), /解析格式不正确/);
    await assert.rejects(analyzeWith(structuredAnalysis({ role: ' ' })).run(), /解析格式不正确/);
  });

  test(`${module.file}: legacy v4 / v5 compatible responses normalize cleanly into v6`, async () => {
    const result = await analyzeWith({
      meaning: '方法',
      reason: '句中有 several，表示多种方法。',
      explanation: '可数名词单复数同形。',
      otherSenseExamples: [{ meaning: '收入', english: 'Live within your means.', chinese: '量入为出。' }],
      collocations: ['by means of'],
    }).run();
    assert.equal(result.schemaVersion, 6);
    assert.equal(result.context.role, '句中有 several，表示多种方法。');
    assert.equal(result.context.sentenceStructure, '可数名词单复数同形。');
    assert.equal(result.senseExamples.length, 1);
    assert.equal(result.senseExamples[0].isCurrentSense, false);
    assert.equal(result.collocations[0].phrase, 'by means of');
    assert.equal(result.writing, null);
  });

  test(`${module.file}: broker v6 isolates older caches and rejects incomplete v6 entries`, async () => {
    let requests = 0;
    const data = new Map([
      ['analyze:context-v5:model:context', { schemaVersion: 5, context: { meaning: '旧解析', role: '旧作用' } }],
      ['analyze:context-v6:model:context', { schemaVersion: 6, context: { meaning: '不完整解析', role: '作用' } }],
    ]);
    const keys = [];
    const context = vm.createContext({
      [module.modelHash]: async () => 'model',
      [module.textHash]: async () => 'context',
      [module.pool]: new Map(),
      [module.analyze]: async () => { requests++; return structuredAnalysis({ meaning: '手段' }); },
    });
    vm.runInContext(moduleSource(module.file, 'broker v6'), context);
    const repo = {
      settings: async () => ({ model: { enabled: true } }),
      cached: async key => { keys.push(key); return data.get(key); },
      cache: async (key, value) => data.set(key, value),
    };
    const request = { type: 'ai:analyze', word: 'means', sentence: 'Several means are available.', previous: '', next: '' };
    const first = await context[module.broker](request, repo);
    const second = await context[module.broker](request, repo);
    assert.equal(first.context.meaning, '手段');
    assert.equal(second, first);
    assert.equal(requests, 1);
    assert.ok(keys.every(key => key.startsWith('analyze:context-v6:')));
    assert.equal(data.get('analyze:context-v5:model:context').context.meaning, '旧解析');
  });

  test(`${module.file}: simultaneous v6 contextual requests share a single model call`, async () => {
    let requests = 0;
    const context = vm.createContext({
      [module.modelHash]: async () => 'model', [module.textHash]: async () => 'context', [module.pool]: new Map(),
      [module.analyze]: async () => { requests++; await new Promise(resolve => setTimeout(resolve, 5)); return structuredAnalysis(); },
    });
    vm.runInContext(moduleSource(module.file, 'broker v6'), context);
    const repo = { settings: async () => ({ model: { enabled: true } }), cached: async () => undefined, cache: async () => {} };
    const request = { type: 'ai:analyze', word: 'means', sentence: 'Several means are available.', previous: '', next: '' };
    const results = await Promise.all([context[module.broker](request, repo), context[module.broker](request, repo)]);
    assert.equal(requests, 1);
    assert.equal(results[0], results[1]);
  });
}

const textOf = item => Array.isArray(item) ? item.map(textOf).join('') : item && typeof item === 'object' ? textOf(item.props?.children) : item == null || typeof item === 'boolean' ? '' : String(item);
const section = (view, name) => view.nodes.find(node => node.props['data-testid'] === name);

function detailModuleFor(config) {
  const node = (type, props, key) => ({ type, props: props || {}, key });
  const calls = [];
  const context = vm.createContext({
    [config.runtime]: { jsx: node, jsxs: node, Fragment: 'fragment' },
    [config.phone]: () => {}, [config.time]: sec => `0:${String(Math.floor(sec)).padStart(2, '0')}`, [config.openModel]: page => calls.push(page),
  });
  vm.runInContext(moduleSource(config.file, 'expanded detail'), context);
  return { context, calls };
}

function renderDetail(config, props) {
  const { context, calls } = detailModuleFor(config);
  const tree = context[config.detail](props);
  const nodes = [];
  const visit = item => {
    if (Array.isArray(item)) item.forEach(visit);
    else if (item && typeof item === 'object') { nodes.push(item); visit(item.props?.children); }
  };
  visit(tree);
  return { tree, nodes, text: textOf(tree), calls };
}

for (const config of configs) {
  const dictionary = dictionaryFor(config);
  const { context: helpers } = detailModuleFor(config);

  test(`${config.file}: wlResolveSentence stitches split cues from the same sentence group`, () => {
    const cues = [
      { id: 'sentence-1000', start: 1, end: 3, text: 'Previous sentence ends here.', translation: '上一句在这里结束。' },
      { id: 'sentence-4000', start: 4, end: 7, text: 'Although Dr. Smith doubted whether this approach', translation: '尽管史密斯博士怀疑这种方法' },
      { id: 'sentence-4000-2', start: 7, end: 10, text: 'could offer a reliable means of solving it,', translation: '能否提供解决问题的可靠手段，' },
      { id: 'sentence-4000-3', start: 10, end: 13, text: 'later studies confirmed its value.', translation: '后续研究证实了它的价值。' },
      { id: 'sentence-14000', start: 14, end: 17, text: 'Next topic begins now.', translation: '下一个话题现在开始。' },
    ];
    const resolved = helpers.wlResolveSentence(cues, cues[2]);
    assert.equal(resolved.merged, true);
    assert.equal(resolved.cueCount, 3);
    assert.equal(resolved.startIndex, 1);
    assert.equal(resolved.endIndex, 3);
    assert.equal(resolved.start, 4);
    assert.equal(resolved.end, 13);
    assert.equal(
      resolved.text,
      'Although Dr. Smith doubted whether this approach could offer a reliable means of solving it, later studies confirmed its value.',
    );
    assert.equal(resolved.previousText, 'Previous sentence ends here.');
    assert.equal(resolved.nextText, 'Next topic begins now.');
    assert.ok(resolved.translation.includes('尽管史密斯博士怀疑这种方法') && resolved.translation.includes('后续研究证实了它的价值。'));
  });

  test(`${config.file}: wlResolveSentence trims intra-cue boundaries and respects stage cues`, () => {
    const cues = [
      { id: 'c0', start: 0, end: 2, text: '[Music]', translation: '' },
      { id: 'c1', start: 2.1, end: 5, text: 'Earlier point done. When researchers examine the', translation: '前一点结束。当研究者审视' },
      { id: 'c2', start: 5.1, end: 8, text: 'novel evidence carefully. Another chapter starts', translation: '新证据时。另一章开始了' },
    ];
    const resolved = helpers.wlResolveSentence(cues, cues[1], 'examine');
    assert.equal(resolved.merged, true);
    assert.equal(resolved.text, 'When researchers examine the novel evidence carefully.');
    const earlier = helpers.wlResolveSentence(cues, cues[1], 'Earlier');
    assert.equal(earlier.merged, false);
    assert.equal(earlier.text, 'Earlier point done.');
  });

  test(`${config.file}: wlResolveSentence keeps complete single sentences unmerged and bounds unpunctuated ASR`, () => {
    const punctuated = [
      { id: 'd0', start: 0, end: 3, text: 'Curiosity begins with a simple question.', translation: '好奇心始于简单的问题。' },
      { id: 'd1', start: 3.2, end: 7, text: 'Why do we walk past the same things every day?', translation: '为何我们每天经过同样的事物？' },
    ];
    const single = helpers.wlResolveSentence(punctuated, punctuated[0]);
    assert.equal(single.merged, false);
    assert.equal(single.text, 'Curiosity begins with a simple question.');

    const asr = Array.from({ length: 6 }, (_, i) => ({
      id: `asr-${i}`, start: i * 2, end: i * 2 + 1.8, text: `fragment number ${i} keeps going`, translation: '',
    }));
    const bounded = helpers.wlResolveSentence(asr, asr[3]);
    assert.equal(bounded.merged, true);
    assert.equal(bounded.cueCount, 3);
    assert.equal(bounded.startIndex, 2);
    assert.equal(bounded.endIndex, 4);
  });

  test(`${config.file}: wlParseExchange produces clean combined tense and inflection forms`, async () => {
    const abandon = await dictionary.lookup('abandon');
    const forms = helpers.wlParseExchange(abandon);
    assert.ok(forms.some(f => f.form === 'abandoned' && f.label === '过去式/分词'));
    assert.ok(forms.some(f => f.form === 'abandoning' && f.label === '现在分词'));
    assert.ok(forms.some(f => f.form === 'abandons' && f.label === '三单'));

    const saw = await dictionary.lookup('saw');
    const sawForms = helpers.wlParseExchange(saw);
    assert.equal(sawForms[0].form, 'see');
    assert.equal(sawForms[0].label, '原形');
    assert.ok(sawForms.some(f => f.form === 'sawn' && f.label === '过去分词'));
  });

  const propsFor = async (word = 'means') => {
    const entry = await dictionary.lookup(word);
    const cue = { id: 'cue', start: 2, end: 5, text: `They used several ${word} to solve it.`, translation: '他们使用了几种方法。' };
    return {
      selected: { word, lemma: dictionary.lemma(word), entry, cue, detailRevision: 1 },
      cues: [cue],
      controller: { seek() {} },
      saved: new Map(),
      saveWord() {},
      known() {},
      analysis: structuredAnalysis({ headword: word }),
      configured: true,
      retry() {},
    };
  };

  test(`${config.file}: editorial single-page detail renders all five sections in requested study order`, async () => {
    const props = await propsFor();
    const cues = [
      { id: 'sentence-2000', start: 2, end: 4, text: 'They used several', translation: '他们动用了几种' },
      { id: 'sentence-2000-2', start: 4, end: 7, text: 'means to solve it.', translation: '方法来解决。' },
    ];
    props.cues = cues;
    props.selected.cue = cues[1];
    let seekIndex;
    props.controller.seek = index => { seekIndex = index; };

    const view = renderDetail(config, props);
    const sections = view.nodes.filter(node => node.type === 'section' && node.props['data-testid']);
    assert.deepEqual(sections.map(node => node.props['data-testid']), [
      'word-definitions',
      'contextual-meaning',
      'other-sense-examples',
      'word-expansions',
      'exam-notes',
    ]);
    assert.deepEqual(
      view.nodes.filter(node => node.props.className === 'wl-section-title').map(textOf),
      ['整句精讲', '义项与例句', '词形与搭配', '写作好句与考研提点'],
    );
    assert.ok(view.nodes.some(node => node.props.className?.includes('wl-hero-unified')), 'word detail should merge hero, pronunciation, and compact definitions into one top card');
    // No 01-04 boxed numbers or fake star ratings
    assert.equal(view.nodes.some(node => node.props.className === 'wl-module-number'), false);
    assert.equal(view.text.includes('考研优先级'), false);

    // Complete stitched sentence + phrase underline + word mark + replay from sentence start
    assert.ok(textOf(section(view, 'contextual-meaning')).includes('已自动拼合完整句 · 共 2 段字幕'));
    assert.equal(textOf(view.nodes.find(node => node.props.className === 'wl-sentence-en wl-full-cue')), 'They used several means to solve it.');
    assert.equal(textOf(view.nodes.find(node => node.props.className === 'wl-phrase-span')), 'several means to solve it');
    assert.ok(textOf(section(view, 'contextual-meaning')).includes('他们动用了几种方法来解决这个问题。'));
    const replay = view.nodes.find(node => node.type === 'button' && node.props.className?.includes('wl-replay'));
    assert.equal(textOf(replay), '重听整句');
    replay.props.onClick();
    assert.equal(seekIndex, 0);

    // Unified numbered sense examples (#1 current sense with 本句同义 badge + #2, #3 other senses)
    assert.deepEqual(view.nodes.filter(node => node.props.className?.includes('wl-example-num')).map(textOf), ['1', '2', '3']);
    const senseSectionText = textOf(section(view, 'other-sense-examples'));
    assert.ok(senseSectionText.includes('本句同义'));
    assert.ok(senseSectionText.includes('Effective communication is a vital means'));
    assert.ok(senseSectionText.includes('收入；财力'));

    // Offline exchange + AI forms merged + bilingual collocations
    const expansions = textOf(section(view, 'word-expansions'));
    assert.ok(expansions.includes('mean') && expansions.includes('meaningful'));
    assert.ok(expansions.includes('by means of') && expansions.includes('借助；通过'));

    // Writing sentence card
    const writing = textOf(section(view, 'writing-sentence'));
    assert.ok(writing.includes('indispensable means') && writing.includes('复制'));
    assert.equal(view.tree.key, 1);
  });

  test(`${config.file}: KY tag stays visible in header with honest ECDICT provenance tooltip`, async () => {
    const view = renderDetail(config, await propsFor('abandon'));
    const badge = view.nodes.find(node => node.props.className?.includes('wl-ky-tag'));
    assert.ok(badge);
    assert.equal(textOf(badge), '考研');
    assert.ok(badge.props.title.includes('ECDICT'));
    assert.ok(badge.props.title.includes('不表示真题频次'));
  });

  test(`${config.file}: missing KY metadata is never represented as non-exam`, async () => {
    const view = renderDetail(config, await propsFor('subject'));
    assert.equal(view.nodes.some(node => node.props.className?.includes('wl-ky-tag')), false);
    assert.equal(view.text.includes('非考研'), false);
  });

  test(`${config.file}: offline meanings, English definitions, and offline word forms work while AI loads or fails`, async () => {
    const props = await propsFor('abandon');
    const loading = renderDetail(config, { ...props, analysis: null, analyzing: true });
    assert.ok(textOf(section(loading, 'word-definitions')).includes('放弃'));
    assert.ok(textOf(section(loading, 'word-definitions')).includes('英英释义'));
    assert.ok(textOf(section(loading, 'word-expansions')).includes('abandoned'));
    assert.ok(loading.nodes.some(node => node.props.role === 'status'));

    const failed = renderDetail(config, { ...props, analysis: null, analyzing: false, analysisError: '测试连接失败' });
    assert.ok(textOf(section(failed, 'word-definitions')).includes('放弃'));
    assert.ok(failed.nodes.some(node => node.props.role === 'alert'));
  });

  test(`${config.file}: ambiguous forms show both complete candidate entries inline`, async () => {
    const props = await propsFor('leaves');
    const view = renderDetail(config, { ...props, analysis: null });
    const forms = view.nodes.find(node => node.props.className === 'wl-dictionary-forms');
    assert.equal(forms.props.children.length, 2);
    const definitions = textOf(forms);
    assert.ok(definitions.includes('leaf') && definitions.includes('树叶'));
    assert.ok(definitions.includes('leave') && definitions.includes('离开'));
  });

  test(`${config.file}: AI definitions fill a dictionary gap with clear provenance`, async () => {
    const props = await propsFor('zzwordlightunknownzz');
    props.analysis.definitions = [{ meaning: '补充词义', partOfSpeech: 'n.' }];
    const view = renderDetail(config, props);
    const definitions = textOf(section(view, 'word-definitions'));
    assert.ok(definitions.includes('AI 补充') && definitions.includes('补充词义'));
    assert.ok(!definitions.includes('ECDICT'));
  });

  test(`${config.file}: collections keep means distinct from an existing mean entry`, async () => {
    const props = await propsFor();
    props.saved.set('mean', { status: 'known' });
    let saved;
    props.saveWord = value => { saved = value; };
    const view = renderDetail(config, props);
    const button = view.nodes.find(node => node.type === 'button' && node.props.className === 'save-word');
    assert.ok(button);
    button.props.onClick();
    assert.equal(saved.lemma, 'means');
  });

  test(`${config.file}: overflowing dictionary lines stay accessible via subtle fold without duplication`, async () => {
    const props = await propsFor();
    props.selected.entry.translation = Array.from({ length: 8 }, (_, index) => `n. 释义${index + 1}`).join('\n');
    const view = renderDetail(config, props);
    const defs = textOf(section(view, 'word-definitions'));
    assert.ok(defs.includes('释义1') && defs.includes('释义5'));
    assert.ok(defs.includes('展开其余 3 条词典释义') && defs.includes('释义8'));
    assert.equal(defs.split('释义1').length, 2);
  });
}

test('background.js: online zero-cache audio fetcher routes words to Youdao (US/UK) and sentences to Google TTS', async () => {
  const calls = [];
  const sampleMp3 = new Uint8Array(256).fill(0x55);
  const context = vm.createContext({
    AbortController,
    setTimeout,
    clearTimeout,
    btoa: str => Buffer.from(str, 'binary').toString('base64'),
    fetch: async (url, opts) => {
      calls.push({ url, opts });
      return {
        ok: true,
        headers: { get: () => 'audio/mpeg' },
        arrayBuffer: async () => sampleMp3.buffer,
      };
    },
  });
  vm.runInContext(moduleSource('background.js', 'online audio fetcher'), context);

  const usWord = await context.wlFetchOnlineAudio('plain', 'us');
  assert.ok(usWord.dataUrl.startsWith('data:audio/mpeg;base64,'));
  assert.ok(calls[0].url.includes('dict.youdao.com/dictvoice?audio=plain&type=2'));
  assert.equal(calls[0].opts.cache, 'no-store');
  assert.equal(calls[0].opts.credentials, 'omit');

  const ukWord = await context.wlFetchOnlineAudio('plain', 'uk');
  assert.ok(ukWord.dataUrl.startsWith('data:audio/mpeg;base64,'));
  assert.ok(calls[1].url.includes('dict.youdao.com/dictvoice?audio=plain&type=1'));

  const sent = await context.wlFetchOnlineAudio('They used several means to solve it.', 'us');
  assert.ok(sent.dataUrl.startsWith('data:audio/mpeg;base64,'));
  assert.ok(calls[2].url.includes('translate.googleapis.com/translate_tts') && calls[2].url.includes('tl=en-US'));
});

test('all bundles support the curated 3 subtitle styles (glass, cinema, scrim) and purge legacy presets', () => {
  for (const file of ['background.js', 'content.js', 'demo.js', 'app.js', 'popup.js']) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    assert.ok(
      src.includes('["glass","cinema","scrim"].includes('),
      `${file} should validate the 3 curated captionBackground presets (glass, cinema, scrim)`,
    );
    assert.ok(
      !/data-background=(?:'|"|)(?:solid|card|bar|light)\b|--caption-light-bg/.test(src),
      `${file} should not retain dead solid/card/bar/light caption preset CSS or vars`,
    );
  }
  for (const file of ['content.js', 'demo.js']) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    assert.ok(
      src.includes('"--scrim-opacity":t.backgroundOpacity/100') &&
        src.includes(".caption-stage[data-background='scrim'] .caption-content::before") &&
        src.includes('label:t.captionBackground==="scrim"?"柔幕浓度":"背景不透明度"'),
      `${file} should wire scrim feathered veil CSS, opacity var, and adaptive slider label`,
    );
  }
  const appJs = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  const appCss = fs.readFileSync(path.join(root, 'app.css'), 'utf8');
  assert.ok(
    appJs.includes('value:"scrim",label:"柔幕 · 流媒体渐影"') &&
      appCss.includes('.subtitle-preview[data-background=scrim] .preview-captions:before') &&
      !/data-background=(?:solid|card|bar|light)\b/.test(appCss),
    'app.js and app.css should expose the 3 curated caption styles with live scrim preview and zero legacy preset rules',
  );
});

test('cinema preset applies crisp outer stroke outline without bleeding onto letter faces', () => {
  for (const file of ['content.js', 'demo.js']) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    assert.ok(
      src.includes(".caption-stage[data-background='cinema'] .caption-line .word-token {\n  -webkit-text-stroke: inherit;\n  paint-order: inherit;\n  text-shadow: inherit !important;\n  text-decoration: none;\n}"),
      `${file} should inherit crisp outer stroke outline on English word-token buttons without transparent underline shadow`,
    );
    assert.ok(
      src.includes('paint-order: stroke fill;') &&
        src.includes('-webkit-text-stroke: var(--cinema-outline-width, 3.2px) var(--cinema-outline, #000000);') &&
        src.includes('-webkit-text-stroke: calc(var(--cinema-outline-width, 3.2px) * 0.78) var(--cinema-outline, #000000);'),
      `${file} should render adjustable cinema outline via paint-order stroke fill strictly outside glyphs`,
    );
  }
});

test('out-of-vocabulary unknown word highlighting is disabled across all bundles', () => {
  for (const file of ['content.js', 'demo.js']) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    assert.ok(
      src.includes('let p=t.lemma(i.text),g=l.get(p)?.status,c=g==="learning"?"saved":"";'),
      `${file} should not assign unknown highlight class to out-of-vocabulary words`,
    );
    assert.ok(
      !src.includes('d>u.vocabularySize||d===0') && !src.includes('d>o.vocabularySize||d===0'),
      `${file} should remove vocabulary-threshold unknown highlight branch`,
    );
  }
  for (const file of ['background.js', 'content.js', 'demo.js', 'app.js', 'popup.js']) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    assert.ok(
      src.includes('vocabularySize:3500,highlightUnknown:!1,'),
      `${file} should default highlightUnknown to false`,
    );
    assert.ok(
      src.includes('highlightUnknown:!1,captionBackground:'),
      `${file} should force highlightUnknown to false during normalization`,
    );
  }
});

test('subtitle move dock is hidden when not hovered and uses refined side capsule with 6-dot grip', () => {
  for (const file of ['content.js', 'demo.js']) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    assert.ok(
      src.includes('/* Wordlight hover-only side caption dock */'),
      `${file} should include hover-only side caption dock styles`,
    );
    assert.ok(
      src.includes('opacity: 0;\n  visibility: hidden;\n  pointer-events: none;'),
      `${file} should completely hide caption-toolbar when cursor is away from subtitles`,
    );
    assert.ok(
      src.includes('viewBox:"0 0 10 14"') && src.includes('r.currentTarget.blur()'),
      `${file} should render crisp 6-dot grip icon and blur handle after drag`,
    );
  }
});

test('speed engine v2 supports smart hold-boost, 1x A/B toggle, snapped stepping, live HUD clear, and non-blocking sidebar focus', () => {
  for (const [file, clsName] of [['content.js', 'Ji'], ['demo.js', 'td']]) {
    const listeners = {};
    const video = {
      playbackRate: 1,
      currentTime: 10,
      duration: 120,
      volume: 1,
      paused: false,
      isConnected: true,
      addEventListener() {},
      removeEventListener() {},
      play: async () => {},
      pause() {},
    };
    class FakeElement {
      constructor(tag, attrs = {}) {
        this.tagName = tag;
        this.attrs = attrs;
        this.isContentEditable = false;
      }
      closest(sel) {
        if (sel.includes('input') && this.tagName === 'INPUT') return this;
        if (sel.includes('[role="slider"]') && this.attrs.role === 'slider') return this;
        if (sel.includes('button') && this.tagName === 'BUTTON') return this;
        return null;
      }
    }
    const ctx = vm.createContext({
      Element: FakeElement,
      HTMLElement: FakeElement,
      window: {
        addEventListener(type, fn) { listeners[type] = fn; },
        removeEventListener() {},
      },
      document: {
        hidden: false,
        fullscreenElement: null,
        addEventListener() {},
        removeEventListener() {},
        getElementById: () => null,
        querySelector: () => video,
      },
      location: { pathname: '/watch' },
      performance: { now: () => 1000 },
      setTimeout,
      clearTimeout,
      Date,
      Math,
      Number,
    });
    vm.runInContext(moduleSource(file, 'speed engine v2'), ctx);

    const huds = [];
    const boosts = [];
    const ctrl = new ctx[clsName](
      video,
      {
        enabled: true,
        boostKey: 'ArrowRight',
        boostSpeed: 2,
        longPressMs: 180,
        digits: true,
        digitsRequireModifier: false,
        stepKeys: true,
        stepRate: 0.25,
        killSpaceBoost: true,
        showToast: true,
        baseSpeed: 1,
      },
      {
        onHudChange: (h) => huds.push(h),
        onBoostChange: (b, r) => boosts.push([b, r]),
      },
    );

    // 1. Snapped stepping + 1x A/B toggle
    ctrl.step(1);
    assert.equal(video.playbackRate, 1.25);
    ctrl.step(1);
    assert.equal(video.playbackRate, 1.5);
    ctrl.toggleNormalSpeed();
    assert.equal(video.playbackRate, 1);
    ctrl.toggleNormalSpeed();
    assert.equal(video.playbackRate, 1.5);

    // 2. Hold-to-boost live HUD + immediate clear on stopBoost
    ctrl.startBoost();
    assert.equal(video.playbackRate, 2);
    assert.equal(huds.at(-1)?.kind, 'boost');
    assert.equal(huds.at(-1)?.sticky, true);
    assert.deepEqual(boosts.at(-1), [true, 2]);
    ctrl.stopBoost();
    assert.equal(video.playbackRate, 1.5);
    assert.equal(huds.at(-1), null);
    assert.deepEqual(boosts.at(-1), [false, 1.5]);

    // 3. Smart boost above existing >=2x baseSpeed
    ctrl.setBaseSpeed(2);
    ctrl.startBoost();
    assert.equal(video.playbackRate, 2.5);
    ctrl.stopBoost();
    assert.equal(video.playbackRate, 2);

    // 4. Focus on sidebar button does NOT block Equal key; focus on INPUT DOES block it
    const sidebarBtn = new FakeElement('BUTTON');
    let prevented = false;
    listeners.keydown({
      code: 'Equal',
      key: '=',
      repeat: false,
      isComposing: false,
      altKey: false,
      ctrlKey: false,
      metaKey: false,
      shiftKey: false,
      composedPath: () => [sidebarBtn],
      preventDefault() { prevented = true; },
      stopImmediatePropagation() {},
    });
    assert.equal(prevented, true);
    assert.equal(video.playbackRate, 2.25);

    const textInput = new FakeElement('INPUT');
    let inputPrevented = false;
    listeners.keydown({
      code: 'Equal',
      key: '=',
      repeat: false,
      isComposing: false,
      altKey: false,
      ctrlKey: false,
      metaKey: false,
      shiftKey: false,
      composedPath: () => [textInput],
      preventDefault() { inputPrevented = true; },
      stopImmediatePropagation() {},
    });
    assert.equal(inputPrevented, false);
    assert.equal(video.playbackRate, 2.25);

    ctrl.dispose();
  }
});

test('speed UI components and redesigned settings card are present across player and options bundles', () => {
  for (const file of ['content.js', 'demo.js']) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    assert.ok(src.includes('function WlSpeedHud('), `${file} should define WlSpeedHud`);
    assert.ok(src.includes('function WlSpeedPopover('), `${file} should define WlSpeedPopover`);
    assert.ok(src.includes('wl-speed-trigger'), `${file} should mount footer speed trigger`);
  }
  const appJs = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  assert.ok(appJs.includes('wl-speed-card') && appJs.includes('长按触发延迟') && appJs.includes('- / = 微调步长'));
});

test('wlBuildPhrase & wlParseHoverDefs parse multi-word phrases and POS hover definitions cleanly', () => {
  for (const [file, tokName] of [['content.js', 'zi'], ['demo.js', 'Ji']]) {
    const tokenize = (text) => {
      const out = [];
      const re = /[A-Za-z]+(?:['’][A-Za-z]+)*/g;
      let last = 0;
      for (const m of text.matchAll(re)) {
        if (m.index > last) out.push({ text: text.slice(last, m.index), word: false });
        out.push({ text: m[0], word: true });
        last = m.index + m[0].length;
      }
      if (last < text.length) out.push({ text: text.slice(last), word: false });
      return out;
    };
    const ctx = vm.createContext({ [tokName]: tokenize });
    vm.runInContext(moduleSource(file, 'hover card, shortcuts & phrase helpers'), ctx);

    const sentence = 'Sometimes, the most remarkable things are hiding in plain sight.';
    const tokens = tokenize(sentence);
    const idxIn = tokens.findIndex((t) => t.word && t.text === 'in');
    const idxSight = tokens.findIndex((t) => t.word && t.text === 'sight');

    assert.equal(ctx.wlBuildPhrase(sentence, idxIn, idxSight), 'in plain sight');
    // Reverse drag works identically
    assert.equal(ctx.wlBuildPhrase(sentence, idxSight, idxIn), 'in plain sight');
    // Single word returns null (not a phrase)
    assert.equal(ctx.wlBuildPhrase(sentence, idxIn, idxIn), null);
    // Caps long drag cleanly at 8 words
    const longSpan = ctx.wlBuildPhrase(sentence, 0, tokens.length - 1);
    assert.equal(longSpan.split(/\s+/).length, 8);

    // Structured POS definition parser for WlHoverCard
    const defs = JSON.parse(JSON.stringify(ctx.wlParseHoverDefs('n. 平原；平地\nadj. 清楚的；朴素的\n[计] 纯文本\n普通释义无词性\n第五条应截断')));
    assert.equal(defs.length, 4);
    assert.deepEqual(defs[0], { pos: 'n.', text: '平原；平地' });
    assert.deepEqual(defs[1], { pos: 'adj.', text: '清楚的；朴素的' });
    assert.deepEqual(defs[2], { pos: '[计]', text: '纯文本' });
    assert.deepEqual(defs[3], { pos: '', text: '普通释义无词性' });
  }
});

test('hover card v2, shortcuts popover, true-height transcript actions, and phrase AI prompt are wired in bundles', () => {
  for (const file of ['content.js', 'demo.js']) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    assert.ok(src.includes('function WlHoverCard('), `${file} should define WlHoverCard`);
    assert.ok(src.includes('function WlShortcutsPopover('), `${file} should define WlShortcutsPopover`);
    assert.ok(src.includes('/* Wordlight transcript panel v2 */') && src.includes('wl-stream-acts'), `${file} should include compact transcript panel with hover actions`);
    assert.ok(src.includes('data-token-idx') && src.includes('is-phrase-picking'), `${file} should wire phrase drag-selection attributes`);
  }
  for (const file of ['background.js', 'content.js', 'demo.js', 'app.js', 'popup.js']) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    assert.ok(src.includes('8. 短语/词组支持'), `${file} should include multi-word phrase AI guidance`);
  }
});

test('cinema preset supports customizable text color, outline color, and outline width across all bundles', () => {
  for (const file of ['background.js', 'content.js', 'demo.js', 'app.js', 'popup.js']) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    assert.ok(
      src.includes('cinemaTextColor:"#ffffff",cinemaOutlineColor:"#000000",cinemaOutlineWidth:3.2,'),
      `${file} should default cinemaTextColor, cinemaOutlineColor, and cinemaOutlineWidth`,
    );
  }
  for (const file of ['content.js', 'demo.js']) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    assert.ok(
      src.includes('"--cinema-text":t.cinemaTextColor||"#ffffff"') &&
        src.includes('"--cinema-outline":t.cinemaOutlineColor||"#000000"') &&
        src.includes('"--cinema-outline-width":`${t.cinemaOutlineWidth??3.2}px`') &&
        src.includes('wl-cc-range'),
      `${file} should bind cinema color + width CSS vars and render outline width slider`,
    );
  }
  const appJs = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  assert.ok(
    appJs.includes('wl-app-cinema-box') &&
      appJs.includes('"--cinema-outline-width":`${t.cinemaOutlineWidth??3.2}px`') &&
      appJs.includes('label:"描边粗细"'),
  );
});

test('compact editorial sidebar stream removes search/import and provides one-click copy all original subtitles, resize handle, floating return pill, and unified dock', () => {
  for (const file of ['content.js', 'demo.js']) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    assert.ok(src.includes('function WlPanelResizeHandle('), `${file} should define drag-resize handle`);
    assert.ok(
      !src.includes('wl-tr-bar-v3') &&
        !src.includes('wl-search-drawer') &&
        !src.includes('搜索字幕') &&
        !src.includes('导入 SRT / VTT'),
      `${file} should remove the old dropdown toolbar, subtitle search drawer, and SRT/VTT import UI`,
    );
    assert.ok(
      src.includes('wl-tabs-row') &&
        src.includes('复制全部字幕原文') &&
        src.includes('已复制全部 ${lines.length} 条字幕原文') &&
        src.includes('wl-stream-row') &&
        src.includes('wl-stream-time') &&
        src.includes('wl-follow-float'),
      `${file} should include inline copy-all-original button, 2-column compact stream rows, and floating return pill`,
    );
    assert.ok(
      src.includes('wl-dock-v3') &&
        src.includes('隐藏中文译文') &&
        src.includes('显示中文译文') &&
        src.includes('/* Wordlight sidebar redesign v3 */'),
      `${file} should include unified bottom dock with translation toggle and palette styles`,
    );
  }
});

test('5 switchable UI themes (default cobalt + vibrant, skeuo, inclusive, hero) and deduplicated options page are synced across all bundles', () => {
  for (const file of ['background.js', 'content.js', 'demo.js', 'app.js', 'popup.js']) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    assert.ok(
      src.includes('enabled:!0,uiTheme:"light",uiPalette:"cobalt",'),
      `${file} should default uiPalette to cobalt`,
    );
    assert.ok(
      src.includes('["cobalt","vibrant","skeuo","inclusive","hero"].includes('),
      `${file} should validate all 5 switchable uiPalette themes`,
    );
  }
  for (const file of ['content.js', 'demo.js']) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    assert.ok(
      src.includes('"data-palette":t.uiPalette||"cobalt"') &&
        src.includes('wl-palette-picker') &&
        src.includes("[data-palette='cobalt']") &&
        src.includes("[data-palette='vibrant']") &&
        src.includes("[data-palette='skeuo']") &&
        src.includes("[data-palette='inclusive']") &&
        src.includes("[data-palette='hero']") &&
        !src.includes("[data-palette='mono']") &&
        !src.includes("[data-palette='warm']") &&
        !src.includes("[data-palette='violet']"),
      `${file} should bind data-palette, render 5-theme picker in popover, and style all 5 themes without legacy removed palettes`,
    );
  }
  const appJs = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  assert.ok(
    appJs.includes('document.documentElement.dataset.palette=t.uiPalette||"cobalt"') &&
      appJs.includes('wl-palette-grid') &&
      appJs.includes('界面风格与主题配色') &&
      appJs.includes('字幕字体与风格') &&
      appJs.includes('霓虹色块') &&
      appJs.includes('拟物皮革') &&
      appJs.includes('无障碍高对比') &&
      appJs.includes('星云渐变'),
    'app.js should sync data-palette to default cobalt and render all 5 visual theme cards',
  );
  // Deduplicated: live sidebar controls should no longer clutter Options page Hx
  const hxSlice = appJs.slice(appJs.indexOf('function Hx('), appJs.indexOf('function We('));
  assert.ok(
    !hxSlice.includes('label:"侧栏宽度"') &&
      !hxSlice.includes('label:"字幕上下位置"') &&
      !hxSlice.includes('label:"背景圆角"') &&
      !hxSlice.includes('label:"背景留白"') &&
      !hxSlice.includes('theme-option'),
    'app.js Hx should deduplicate live sidebar sliders and remove legacy green theme-option cards',
  );
  const appCss = fs.readFileSync(path.join(root, 'app.css'), 'utf8');
  assert.ok(
    appCss.includes('/* Wordlight 5-theme options engine */') &&
      appCss.includes('html[data-palette=cobalt]') &&
      appCss.includes('html[data-palette=vibrant]') &&
      appCss.includes('html[data-palette=skeuo]') &&
      appCss.includes('html[data-palette=inclusive]') &&
      appCss.includes('html[data-palette=hero]') &&
      !appCss.includes('html[data-palette=mono]') &&
      !appCss.includes('html[data-palette=warm]') &&
      !appCss.includes('html[data-palette=violet]') &&
      !appCss.includes('.theme-option{'),
    'app.css should include 5-theme options engine, drop removed palettes, and remove dead theme-option CSS',
  );
  const popupJs = fs.readFileSync(path.join(root, 'popup.js'), 'utf8');
  const popupCss = fs.readFileSync(path.join(root, 'popup.css'), 'utf8');
  assert.ok(
    popupJs.includes('document.documentElement.dataset.palette=e.uiPalette||"cobalt"') &&
      popupCss.includes('/* Wordlight 5-theme popup engine */') &&
      popupCss.includes('html[data-palette=vibrant]') &&
      popupCss.includes('html[data-palette=skeuo]') &&
      popupCss.includes('html[data-palette=inclusive]') &&
      popupCss.includes('html[data-palette=hero]'),
    'popup should sync data-palette to default cobalt and theme all 5 themes',
  );
  const demoCss = fs.readFileSync(path.join(root, 'demo.css'), 'utf8');
  assert.ok(
    demoCss.includes("html[data-palette='cobalt']") &&
      demoCss.includes("html[data-palette='vibrant']") &&
      demoCss.includes("html[data-palette='skeuo']") &&
      demoCss.includes("html[data-palette='inclusive']") &&
      demoCss.includes("html[data-palette='hero']"),
    'demo.css should default to cobalt and theme all 5 themes',
  );
});

test('AI translation v2 resolves non-verbal cues locally, deduplicates repeated lines, uses compact indexed JSON, and salvages truncated output', async () => {
  const specs = [
    ['background.js', 'U', 'O', 'x', 'g'],
    ['content.js', 'Pv', 'o0', '_i', 'qe'],
    ['demo.js', 'Ov', 'i0', '_i', 'Ue'],
    ['app.js', 'H1', 'kx', '_d', 'De'],
    ['popup.js', 'WS', 'dh', 'ld', 'Se'],
  ];
  for (const [file, uName, oName, xName, gName] of specs) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    const uStart = src.indexOf('/* Wordlight translation engine v2 */');
    const uEnd = src.indexOf('async function ', uStart);
    const oStart = src.indexOf(`async function ${oName}(`);
    const oEnd = src.indexOf('/* Wordlight translation engine v2 end */', oStart);
    assert.ok(uStart > 0 && uEnd > uStart && oStart > uEnd && oEnd > oStart, `${file} should contain translation engine v2`);

    const calls = [];
    const savedBatches = [];
    class FakeErr extends Error {
      constructor(msg, retryable = false) {
        super(msg);
        this.retryable = retryable;
      }
    }
    const ctx = vm.createContext({
      [gName]: FakeErr,
      [xName]: async (settings, sys, user, maxTok) => {
        calls.push({ sys, user, maxTok });
        const input = JSON.parse(user);
        assert.ok(!user.includes('"subtitles"') && !user.includes('sentence-'), `${file} should send compact integer keys without verbose IDs`);
        const out = {};
        for (const [k, v] of Object.entries(input)) out[k] = `译:${v}`;
        return { t: out };
      },
      setTimeout,
      Promise,
      Map,
      Set,
      Object,
      Array,
      Math,
      Number,
      String,
      JSON,
    });
    vm.runInContext(src.slice(uStart, uEnd) + '\n' + src.slice(oStart, oEnd), ctx);

    const cues = [
      { id: 'sentence-1000', text: '[Music]' },
      { id: 'sentence-2000', text: '[Applause]' },
      { id: 'sentence-3000', text: '♪ ♪' },
      { id: 'sentence-4000', text: '2026' },
      { id: 'sentence-5000', text: 'Thank you.' },
      { id: 'sentence-6000', text: '  thank   you. ' },
      { id: 'sentence-7000', text: 'THANK YOU.' },
      { id: 'sentence-8000', text: 'Curiosity begins with a simple question.' },
      { id: 'sentence-9000', text: 'This is China.' },
    ];
    const res = await ctx[oName]({ model: 'deepseek-chat' }, cues, async (u) => {
      savedBatches.push(u);
    });

    // Only 3 unique English cues ("Thank you.", "Curiosity...", "This is China.") hit the LLM!
    assert.equal(calls.length, 1, `${file} should make exactly 1 LLM call`);
    const sentObj = JSON.parse(calls[0].user);
    assert.deepEqual(Object.keys(sentObj), ['0', '1', '2'], `${file} should deduplicate & skip 0-token cues down to 3 keys`);
    assert.equal(res.missing.length, 0);
    assert.equal(res.translations['sentence-1000'], '（音乐）');
    assert.equal(res.translations['sentence-2000'], '（掌声）');
    assert.equal(res.translations['sentence-3000'], '（音乐）');
    assert.equal(res.translations['sentence-4000'], '2026');
    assert.equal(res.translations['sentence-5000'], '译:Thank you.');
    assert.equal(res.translations['sentence-6000'], '译:Thank you.');
    assert.equal(res.translations['sentence-7000'], '译:Thank you.');
    assert.equal(res.translations['sentence-8000'], '译:Curiosity begins with a simple question.');
    assert.equal(res.translations['sentence-9000'], '译:This is China.');
    assert.equal(savedBatches.length, 2, `${file} should persist 0-token local batch and LLM batch`);

    // Verify truncated compact JSON salvage U()
    const salvaged = JSON.parse(JSON.stringify(ctx[uName]('{"t":{"0":"第一句","1":"第二\\"引\\"句","2":"被截断')));
    assert.deepEqual(salvaged, [
      { id: '0', text: '第一句' },
      { id: '1', text: '第二"引"句' },
    ]);
  }
});

test('playback-priority 2-way translation scheduler merges fragmented gaps into full 40-cue batches, prioritizes seeks, and enforces quota cap', () => {
  for (const file of ['content.js', 'demo.js']) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    const ctx = vm.createContext({ Set, Array, Math, Number });
    vm.runInContext(moduleSource(file, 'playback translation scheduler v2'), ctx);

    // Build 600 cues
    const cues = Array.from({ length: 600 }, (_, i) => ({
      id: `c-${i}`,
      text: `Sample subtitle sentence number ${i}.`,
      aiTranslation: '',
    }));

    // 1. First batch from anchor 0 packs full 40 cues (0..39)
    const inFlight = new Set();
    const b1 = ctx.wlPickPriorityBatch(cues, 0, inFlight);
    assert.equal(b1.length, 40);
    assert.equal(b1[0].id, 'c-0');
    assert.equal(b1[39].id, 'c-39');

    // 2. While 0..39 are in-flight, Slot 2 packs FULL next 40 cues (40..79) — zero overlap & zero 31-cue fragments!
    for (const c of b1) inFlight.add(c.id);
    const b2 = ctx.wlPickPriorityBatch(cues, 0, inFlight);
    assert.equal(b2.length, 40);
    assert.equal(b2[0].id, 'c-40');
    assert.equal(b2[39].id, 'c-79');

    // 3. Strict 80-cue quota ceiling: once 0..79 are covered (translated or in-flight), do NOT waste quota on 80..599!
    for (const c of b2) inFlight.add(c.id);
    const b3 = ctx.wlPickPriorityBatch(cues, 0, inFlight);
    assert.equal(b3.length, 0);

    // 4. Playback seek priority: user jumps to cue 500 while 0..79 are in-flight -> immediately packs 500..539!
    const bSeek = ctx.wlPickPriorityBatch(cues, 500, inFlight);
    assert.equal(bSeek.length, 40);
    assert.equal(bSeek[0].id, 'c-500');
    assert.equal(bSeek[39].id, 'c-539');

    // 5. Merge small gap (5..9) + post-translated frontier (50..84) into ONE single 40-cue request!
    for (let i = 10; i < 50; i++) cues[i].aiTranslation = `译${i}`;
    const bMerged = ctx.wlPickPriorityBatch(cues, 5, new Set());
    assert.equal(bMerged.length, 40);
    assert.equal(bMerged[0].id, 'c-5');
    assert.equal(bMerged[4].id, 'c-9');
    assert.equal(bMerged[5].id, 'c-50');
    assert.equal(bMerged[39].id, 'c-84');

    // 6. Verify per-cue concurrent handler is wired without full-video serialization lock
    assert.ok(src.includes('__wlTrInFlight'), `${file} should wire per-cue concurrent in-flight deduplication`);
  }
  const bgSrc = fs.readFileSync(path.join(root, 'background.js'), 'utf8');
  assert.ok(bgSrc.includes('__wlTrInFlight'), 'background.js should wire per-cue concurrent in-flight deduplication');
});

test('modular src/ build pipeline, slimmed assets/fonts, and clean dist/ packaging remain intact', () => {
  for (const rel of [
    'package.json',
    'scripts/build.cjs',
    'scripts/package-dist.cjs',
    'src/shared/ai-translation.js',
    'src/shared/ai-context-analysis.js',
    'src/shared/online-speech.js',
    'src/player/speed-engine.js',
    'src/player/word-detail.js',
    'src/player/translation-scheduler.js',
    'src/styles/player-captions.css',
    'src/styles/player-themes-stream.css',
    'src/styles/options-palettes.css',
    'src/styles/popup-palettes.css',
  ]) {
    assert.ok(fs.existsSync(path.join(root, rel)), `${rel} should exist in modular source tree`);
  }

  // Verify slimmed assets & fonts (zero Noto CJK bloat, zero unused raw icon)
  assert.ok(!fs.existsSync(path.join(root, 'assets/wordlight-icon.png')), 'unused 1.16MB raw icon should be removed');
  assert.ok(!fs.existsSync(path.join(root, 'icons/256.png')), 'unused 256px icon should be removed');
  const fontFiles = fs.readdirSync(path.join(root, 'fonts'));
  assert.equal(fontFiles.filter((f) => /^noto/i.test(f)).length, 0, 'Noto CJK font shards should be removed');
  assert.ok(fontFiles.some((f) => f.startsWith('literata-')), 'Literata English editorial font should be kept');
  assert.ok(fs.statSync(path.join(root, 'fonts.css')).size < 6000, 'fonts.css should be trimmed under 6 KB');

  // Verify deepseek-flash default model name is preserved intact
  const bgSrc = fs.readFileSync(path.join(root, 'background.js'), 'utf8');
  assert.ok(bgSrc.includes('model:"deepseek-flash"'), 'deepseek-flash default model should remain intact');

  // Verify clean dist/ excludes dev-only directories if present
  const distDir = path.join(root, 'dist');
  if (fs.existsSync(distDir)) {
    assert.ok(fs.existsSync(path.join(distDir, 'manifest.json')), 'dist/ should include manifest.json');
    for (const devDir of ['src', 'docs', 'tests', 'scripts']) {
      assert.ok(!fs.existsSync(path.join(distDir, devDir)), `dist/ should exclude dev directory ${devDir}`);
    }
  }
});

test('wlFetchOnlineAudio routes zh Chinese TTS directly to Google translate_tts with cache: no-store and skips Youdao', async () => {
  const src = fs.readFileSync(path.join(root, 'background.js'), 'utf8');
  const start = src.indexOf('/* Wordlight online audio fetcher */');
  const end = src.indexOf('/* Wordlight online audio fetcher end */', start);
  assert.ok(start > 0 && end > start, 'background.js should contain online audio fetcher');

  const calls = [];
  const fakeMp3 = new Uint8Array(512).fill(0xff);
  const ctx = vm.createContext({
    AbortController,
    setTimeout,
    clearTimeout,
    Uint8Array,
    btoa: (s) => Buffer.from(s, 'binary').toString('base64'),
    encodeURIComponent,
    fetch: async (url, init) => {
      calls.push({ url, init });
      return {
        ok: true,
        headers: { get: (k) => (k.toLowerCase() === 'content-type' ? 'audio/mpeg' : null) },
        arrayBuffer: async () => fakeMp3.buffer,
      };
    },
  });
  vm.runInContext(src.slice(start, end), ctx);

  const res = await ctx.wlFetchOnlineAudio('好奇心始于一个简单的问题。', 'zh');
  assert.equal(calls.length, 1);
  assert.ok(calls[0].url.includes('translate.googleapis.com/translate_tts'), 'should use Google translate_tts');
  assert.ok(calls[0].url.includes('tl=zh-CN'), 'should request zh-CN Mandarin voice');
  assert.ok(!calls[0].url.includes('dict.youdao.com'), 'should never hit Youdao for Chinese TTS');
  assert.equal(calls[0].init.cache, 'no-store', 'must bypass browser HTTP disk cache');
  assert.equal(calls[0].init.referrerPolicy, 'no-referrer', 'must omit Referer so Google translate_tts returns 200 audio/mpeg');
  assert.equal(calls[0].init.credentials, 'omit');
  assert.ok(res.dataUrl.startsWith('data:audio/mpeg;base64,'));
});

test('Chinese dubbing groups short cues at sentence boundaries, prefetches one group, and reuses cached audio', async () => {
  for (const [file, sendName] of [['content.js', 'la'], ['demo.js', 'ra']]) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    assert.ok(
      src.includes('data-testid":"wl-dub-toggle"') &&
        src.includes('wl-dub-pill') &&
        src.includes('wl-dub-eq') &&
        src.includes('听中文'),
      `${file} should wire bottom dock 听中文 button and speaking equalizer styles`,
    );

    const fetchedTexts = [];
    const alignmentRequests = [];
    const audioInstances = [];
    class FakeAudio {
      constructor() {
        this.src = '';
        this.paused = true;
        this.duration = 9.0;
        this.currentTime = 0;
        this.playbackRate = 1;
        this.preservesPitch = true;
        this.listeners = new Map();
        audioInstances.push(this);
      }
      addEventListener(type, fn) {
        if (!this.listeners.has(type)) this.listeners.set(type, []);
        this.listeners.get(type).push(fn);
      }
      removeEventListener(type, fn) {
        const arr = this.listeners.get(type);
        if (!arr) return;
        const i = arr.indexOf(fn);
        if (i !== -1) arr.splice(i, 1);
      }
      removeAttribute(attr) {
        if (attr === 'src') this.src = '';
      }
      load() {}
      play() {
        this.paused = false;
        return Promise.resolve();
      }
      pause() {
        this.paused = true;
      }
      emit(type) {
        for (const fn of [...(this.listeners.get(type) || [])]) fn();
      }
    }

    const spokenUtterances = [];
    const fakeSpeech = {
      voices: [],
      pauseCount: 0,
      resumeCount: 0,
      getVoices() { return this.voices; },
      speak(u) { spokenUtterances.push(u); u.onstart?.(); },
      pause() { this.pauseCount++; },
      resume() { this.resumeCount++; },
      cancel() {},
      addEventListener() {},
      removeEventListener() {},
    };
    class FakeUtterance {
      constructor(t) { this.text = t; this.rate = 1; this.lang = 'zh-CN'; }
    }

    const videoListeners = {};
    let pauseCalls = 0;
    let playCalls = 0;
    const video = {
      volume: 0.85,
      muted: false,
      paused: false,
      playbackRate: 1,
      currentTime: 0.5,
      addEventListener(type, fn) { videoListeners[type] = fn; },
      removeEventListener(type) { delete videoListeners[type]; },
      pause() {
        pauseCalls++;
        this.paused = true;
        videoListeners.pause?.();
      },
      play() {
        playCalls++;
        this.paused = false;
        videoListeners.play?.();
        return Promise.resolve();
      },
    };

    const ctx = vm.createContext({
      Audio: FakeAudio,
      window: {},
      crypto: { randomUUID: () => 'sess-uuid-test' },
      speechSynthesis: fakeSpeech,
      SpeechSynthesisUtterance: FakeUtterance,
      [sendName]: async (msg) => {
        if (msg.type === 'audio:fetch' && msg.accent === 'zh') {
          fetchedTexts.push(msg.text);
          alignmentRequests.push(msg.withAlignment);
          return { dataUrl: `data:audio/mpeg;base64,TEST_${fetchedTexts.length}`, provider: 'volcengine' };
        }
        throw new Error('unexpected msg');
      },
      Date,
      Math,
      Number,
      String,
      Array,
      Map,
      Set,
      Promise,
      Float32Array,
      Uint8Array,
      encodeURIComponent,
      setTimeout,
      clearTimeout,
    });
    vm.runInContext([
      'TTS settings schema',
      'caption sound annotations',
      'Chinese TTS request chunks',
      'chinese dubbing v1',
    ].map((wlName) => moduleSource(file, wlName)).join('\n'), ctx);

    // 1. Text cleaning, URL stripping & stage directions
    assert.equal(ctx.wlCleanZhDubText('（音乐）'), '');
    assert.equal(ctx.wlCleanZhDubText('[Music] ♪ ♪'), '');
    assert.equal(ctx.wlCleanZhDubText('>> （笑声） 好奇心始于一个问题！！！'), '好奇心始于一个问题！');
    assert.equal(ctx.wlCleanZhDubText('正在读取站点译文…'), '');

    // 2. Leading & trailing silence detection trims dead air accurately
    const sr = 1000;
    const pcm = new Float32Array(4000);
    for (let i = 200; i < 3200; i++) pcm[i] = 0.25;
    const bounds = ctx.wlDetectSpeechBounds(pcm, sr, 0.018);
    assert.ok(bounds.trimStart >= 0.17 && bounds.trimStart <= 0.19);
    assert.ok(bounds.trimEnd >= 3.27 && bounds.trimEnd <= 3.29);
    pcm.fill(0.009, 3200, 3420);
    assert.ok(ctx.wlDetectSpeechBounds(pcm, sr).trimEnd > 3.42, 'quiet final syllables stay in the clip');

    // 3. Smart paragraph block builder: merges split sentences seamlessly, breaks at sentence end & silence gaps!
    const splitCues = [
      { id: 's0', start: 0, end: 2.5, translation: '你见过的每一张' },
      { id: 's1', start: 2.6, end: 5.0, translation: '旋转的蓝色世界照片，' },
      { id: 's2', start: 5.1, end: 7.5, translation: '都来自旅行者二号。' },
      { id: 's3', start: 7.6, end: 10.0, translation: '它飞行了十几年，' },
      { id: 's4', start: 10.1, end: 12.5, translation: '穿越了太阳系边缘，' },
      { id: 's5', start: 12.6, end: 15.0, translation: '拍下了珍贵影像。' },
      { id: 's6', start: 15.1, end: 17.5, translation: '这一句属于下一段。', wlSoundBreakBefore: true },
    ];
    const blkSplit = ctx.wlBuildDubBlock(splitCues, 0);
    assert.equal(blkSplit.startIdx, 0);
    assert.equal(blkSplit.endIdx, 2, 'a typical group ends on its third cue');
    assert.ok(
      blkSplit.text.startsWith('你见过的每一张旋转的蓝色世界照片，'),
      'should seamlessly join split CJK clauses without inserting artificial breaks',
    );
    assert.equal(ctx.wlBuildDubBlock(splitCues, 3, { targetCues: 5 }).endIdx, 5,
      'a sound cue should separate groups even when the gap is short');
    // Silence gap (>=1.6s) or music forces immediate paragraph break so dubbing never talks over music!
    const musicCues = [
      { id: 'm0', start: 0, end: 2, translation: '开场白第一句，' },
      { id: 'm1', start: 2.1, end: 4, translation: '开场白第二句。' },
      { id: 'm2', start: 6.5, end: 9, translation: '音乐结束后继续。' },
    ];
    const blkGap = ctx.wlBuildDubBlock(musicCues, 0, { targetCues: 10, gapBreakSec: 1.6 });
    assert.equal(blkGap.endIdx, 1, 'should break cleanly before >=1.6s silence gap');

    const wlLongCues = Array.from({ length: 10 }, (_, wlIndex) => ({
      id: `long-${wlIndex}`,
      start: wlIndex * 2 + (wlIndex >= 3 ? 2 : 0),
      end: wlIndex * 2 + (wlIndex >= 3 ? 2 : 0) + 1.9,
      translation: wlIndex === 2 ? '句子继续，' : wlIndex === 7 ? '到这里才结束。」' : '下一部分',
    }));
    const wlExtended = ctx.wlBuildDubBlock(wlLongCues, 0);
    assert.equal(wlExtended.endIdx, 7, 'an unfinished sentence can extend past five cues and thirteen seconds');
    assert.ok(wlExtended.text.endsWith('结束。」'));
    assert.equal(wlExtended.cueOffsets.at(-1).charEnd, wlExtended.text.length);
    assert.equal(wlExtended.pauseGaps.length, 0, 'a long subtitle gap after a comma never pauses the same sentence');
    const wlWithEarlierEnd = wlLongCues.map((wlCue, wlIndex) =>
      wlIndex === 1 ? { ...wlCue, translation: '较早的完整句。' } : wlCue,
    );
    const wlEarlier = ctx.wlBuildDubBlock(wlWithEarlierEnd, 0);
    assert.equal(wlEarlier.endIdx, 1, 'select the closer sentence end before the target when the later one is farther');
    assert.equal(wlEarlier.cueOffsets.length, 2);
    assert.equal(wlEarlier.text.length, wlEarlier.cueOffsets.at(-1).charEnd);
    const wlAtDurationLimit = ctx.wlBuildDubBlock(wlWithEarlierEnd, 0, {
      maxDurationSec: 5,
    });
    assert.equal(wlAtDurationLimit.endIdx, 1, 'use the last complete sentence when the nominal duration runs out');
    const wlNoSentenceEnd = wlLongCues.map((cue) => ({ ...cue, translation: '没有标点的片段' }));
    assert.equal(ctx.wlBuildDubBlock(wlNoSentenceEnd, 0).endIdx, 9, 'play through the end of a short track without punctuation');
    const wlClauseOnly = wlNoSentenceEnd.map((cue, i) => i === 2 ? { ...cue, translation: '在这里喘口气，' } : cue);
    assert.equal(ctx.wlBuildDubBlock(wlClauseOnly, 0).endIdx, 9, 'a comma is not a split point');
    const longUnpunctuated = wlNoSentenceEnd.map((cue) => ({ ...cue, translation: '没有标点'.repeat(20) }));
    const bounded = ctx.wlBuildDubBlock(longUnpunctuated, 0);
    assert.ok(bounded.endIdx < 9 && bounded.totalChars <= 550, 'unpunctuated tracks stay within a bounded group');

    // 4. Smart rate computation: no double-speedup for Doubao 3.0, gentle micro-fit <=1.32x!
    assert.equal(ctx.wlComputeDubRate({ videoRate: 1.0, baseSpeed: 1.15, syncMode: 'hold', serverAppliedSpeed: true }), 1.0);
    const smartBlockRate = ctx.wlComputeDubRate({
      videoRate: 1.0,
      baseSpeed: 1.15,
      syncMode: 'smart',
      serverAppliedSpeed: true,
      cueRemainingSec: 22.0,
      gapSec: 0.2,
      exactSpokenSec: 25.0,
    });
    assert.ok(smartBlockRate >= 1.1 && smartBlockRate <= 1.2, `10-cue block should only need gentle ~1.14x micro-fit (got ${smartBlockRate})`);
    const shortAudio = { cueRemainingSec: 4, exactSpokenSec: 3.05, serverAppliedSpeed: true };
    const paced = ctx.wlComputeDubRate(shortAudio);
    assert.ok(paced >= 0.78 && paced < 1);
    assert.ok(4 - 3.05 / paced < 0.3, 'measured early audio leaves a short breath instead of a large gap');
    assert.equal(ctx.wlComputeDubRate({ ...shortAudio, exactSpokenSec: 3.65 }), 1, 'small gaps keep the original pace');
    assert.equal(ctx.wlComputeDubRate({ ...shortAudio, exactSpokenSec: 1 }), 0.78, 'large gaps never require excessive stretching');
    assert.equal(ctx.wlComputeDubRate({ ...shortAudio, syncMode: 'hold' }), 1, 'hold keeps the selected voice speed');

    // 5. The current group and the next group are each fetched once.
    let pauseLocked = false;
    let loopOn = false;
    const cues = Array.from({ length: 30 }, (_, i) => ({
      id: `cue-${i}`,
      start: i * 3,
      end: i * 3 + 2.8,
      text: `English line ${i}`,
      translation: i % 3 === 2 ? `第${i}句结束。` : `第${i}句连贯内容，`,
    }));
    const dubber = ctx.wlCreateChineseDubber(video, {
      isExtension: true,
      seekDebounceMs: 40,
      jitLeadSec: 4.5,
      ttsConfig: {
        provider: 'volcengine',
        voiceId: 'multi_female_liuchangnv_v3_uranus_bigtts',
        speed: 1.15,
        syncMode: 'smart',
        configured: true,
      },
      getPauseLock: () => pauseLocked,
      getLoop: () => loopOn,
    });

    dubber.setEnabled(true, cues, 0);
    assert.equal(video.volume, 0.14);
    await new Promise((r) => setTimeout(r, 25));
    assert.equal(fetchedTexts.length, 1, `${file}: enabling must ONLY fetch current block (0 eager over-prefetch waste!)`);
    assert.deepEqual(alignmentRequests, [true]);
    assert.equal(dubber.currentBlock.startIdx, 0);
    assert.equal(dubber.currentBlock.endIdx, 2);

    video.currentTime = 3.1;
    dubber.syncCue(cues, 1);
    await new Promise((r) => setTimeout(r, 20));
    assert.equal(fetchedTexts.length, 1, 'advancing inside active paragraph block must make 0 extra requests');

    // Just before the next three-cue group, prefetch only that group.
    video.currentTime = 4.6;
    dubber.syncCue(cues, 1);
    videoListeners.timeupdate();
    await new Promise((r) => setTimeout(r, 25));
    assert.equal(fetchedTexts.length, 2, 'JIT prefetch should request only the next group');
    assert.equal(dubber.cache.size, 2, 'RAM cache holds current block + pre-fetched next block');

    // Block 0 ends while still speaking -> brief hold-pause ONLY at paragraph boundary, then auto-resumes & plays Block 1 with 0 extra fetches!
    const blk0Audio = dubber.currentAudio;
    assert.ok(blk0Audio && !blk0Audio.paused);
    blk0Audio.emit('loadedmetadata');
    assert.equal(dubber.currentItem.trimEnd, 0, 'audio without decoded bounds ends naturally');
    video.currentTime = 8.93;
    videoListeners.timeupdate();
    assert.equal(video.paused, false, 'the short gap before the next subtitle can absorb a little overflow');
    video.currentTime = 9;
    videoListeners.timeupdate();
    assert.equal(dubber.dubHoldingVideo, true, 'should briefly hold-pause at paragraph end if still speaking');
    assert.equal(video.paused, true);
    assert.equal(blk0Audio.paused, false, 'paragraph audio must finish cleanly without mid-word cutoff');

    dubber.syncCue(cues, 3);
    const playsBefore = playCalls;
    blk0Audio.emit('ended');
    await new Promise((r) => setTimeout(r, 20));
    assert.equal(dubber.dubHoldingVideo, false);
    assert.equal(playCalls, playsBefore + 1);
    assert.equal(dubber.currentBlock.startIdx, 3);
    assert.equal(fetchedTexts.length, 2, 'transitioning to JIT-prefetched Block 1 must cost 0 new fetches!');

    // Seeking back inside the first group uses the cached audio.
    const callsBeforeRewind = fetchedTexts.length;
    videoListeners.seeking();
    dubber.activeIdx = 1;
    video.currentTime = 3.1;
    videoListeners.seeked();
    await new Promise((r) => setTimeout(r, 20));
    assert.equal(fetchedTexts.length, callsBeforeRewind, 'rewinding into cached paragraph block must reuse RAM at ¥0 cost');
    assert.equal(dubber.currentBlock.startIdx, 0);

    // Rapid uncached scrubbing is debounced -> 3 seeks in 20ms produce ONLY 1 final request!
    const callsBeforeScrub = fetchedTexts.length;
    for (const jumpIdx of [18, 22, 24]) {
      video.seeking = true;
      videoListeners.seeking();
      video.currentTime = jumpIdx * 3 + 0.1;
      dubber.syncCue(cues, jumpIdx);
      assert.equal(dubber.currentBlock, null, 'the cue clock must not start audio while media is seeking');
      video.seeking = false;
      videoListeners.seeked();
      dubber.syncCue(cues, jumpIdx);
      assert.equal(dubber.currentBlock, null, 'uncached audio waits until scrubbing settles');
    }
    await new Promise((r) => setTimeout(r, 70));
    assert.equal(fetchedTexts.length, callsBeforeScrub + 1, 'rapid scrubbing must debounce to 1 single TTS call');
    assert.equal(dubber.currentBlock.startIdx, 24);

    // Loop mode only synthesizes and plays one cue.
    loopOn = true;
    dubber.startBlockAt(20, { forceCut: true });
    await new Promise((r) => setTimeout(r, 20));
    assert.equal(dubber.currentBlock.startIdx, 20);
    assert.equal(dubber.currentBlock.endIdx, 20, 'loop mode should only synthesize the single looped cue');
    assert.equal(alignmentRequests.at(-1), false, 'no additional timing data needed for one cue');
    loopOn = false;

    // Live duckVolume adjustment updates active video volume immediately WITHOUT evicting cached TTS audio!
    const cacheSizeBeforeDuck = dubber.cache.size;
    dubber.setTtsConfig({
      provider: 'volcengine',
      voiceId: 'multi_female_liuchangnv_v3_uranus_bigtts',
      speed: 1.15,
      duckVolume: 30,
      syncMode: 'smart',
      configured: true,
    });
    assert.equal(video.volume, 0.3, 'live duckVolume update should adjust active video volume to 30%');
    assert.equal(dubber.cache.size, cacheSizeBeforeDuck, 'changing duckVolume must NOT wipe cached TTS audio');
    video.volume = 0.85;
    videoListeners.volumechange();
    assert.equal(video.volume, 0.3, 'a delayed reset from the player should leave the configured background level in place');
    video.volume = 0.92;
    videoListeners.loadedmetadata();
    assert.equal(video.volume, 0.3, 'media reloads should reapply the configured background level');
    video.muted = true;
    dubber.setTtsConfig({
      provider: 'volcengine',
      voiceId: 'multi_female_liuchangnv_v3_uranus_bigtts',
      speed: 1.15,
      duckVolume: 0,
      syncMode: 'smart',
      configured: true,
    });
    assert.equal(video.volume, 0, 'setting duckVolume to 0% should cleanly mute original video voice');

    // Cache cap strictly <= 3 blocks & disable wipes ALL RAM + restores exact original volume!
    assert.ok(dubber.cache.size <= 3, `cache must stay <= 3 blocks (got ${dubber.cache.size})`);
    dubber.setEnabled(false, cues, 20);
    assert.equal(dubber.cache.size, 0, 'disabling must wipe all volatile RAM blocks');
    assert.equal(video.volume, 0.85, 'disabling must restore exact original video volume');
    assert.equal(video.muted, true, 'native mute state is independent of the dubbing volume');
    video.volume = 0.4;
    videoListeners.volumechange();
    assert.equal(video.volume, 0.4, 'the video controls should work normally after disabling');

    // An unfinished sentence waits for the missing translation, even if the visible cue has advanced.
    const continuation = [
      { id: 'wait-0', start: 0, end: 2, translation: '只要话还没有说完，' },
      { id: 'wait-1', start: 2, end: 4 },
      { id: 'wait-2', start: 4, end: 6, translation: '就接着说下去。' },
      { id: 'wait-3', start: 6, end: 8, translation: '这里开始下一句。' },
    ];
    dubber.ttsConfig.syncMode = 'fit';
    video.currentTime = 0.1;
    video.paused = false;
    const beforeContinuation = fetchedTexts.length;
    dubber.setEnabled(true, continuation, 0);
    assert.equal(fetchedTexts.length, beforeContinuation, 'do not synthesize only the available prefix');
    video.currentTime = 2.2;
    dubber.syncCue(continuation, 1);
    const translated = continuation.map((cue, i) => i === 1 ? { ...cue, translation: '即使换了一行字幕，' } : cue);
    dubber.syncCue(translated, 1);
    await new Promise((r) => setImmediate(r));
    assert.equal(fetchedTexts[beforeContinuation], '只要话还没有说完，即使换了一行字幕，就接着说下去。');

    const runningAudio = dubber.currentAudio;
    video.currentTime = 6.5;
    dubber.syncCue(translated, 3);
    assert.equal(dubber.currentAudio, runningAudio, 'fit mode queues the next sentence rather than stopping current audio');
    assert.equal(runningAudio.paused, false);
    assert.equal(video.paused, false);
    runningAudio.emit('ended');
    await new Promise((r) => setImmediate(r));
    assert.equal(dubber.currentBlock.startIdx, 3, 'next sentence begins as soon as the previous audio ends');
    assert.equal(video.paused, false);

    // The browser voice resumes the same utterance after a manual pause.
    dubber.setEnabled(false, translated, 0);
    dubber.setTtsConfig({ provider: 'auto', syncMode: 'fit' });
    fakeSpeech.voices = [{ name: 'Microsoft Xiaoxiao Online (Natural)', lang: 'zh-CN' }];
    video.currentTime = 0.1;
    dubber.setEnabled(true, translated, 0);
    const utterance = dubber.currentUtterance;
    assert.ok(utterance);
    const utteranceCount = spokenUtterances.length;
    video.pause();
    assert.equal(fakeSpeech.pauseCount, 1);
    await video.play();
    assert.equal(fakeSpeech.resumeCount, 1);
    assert.equal(dubber.currentUtterance, utterance);
    assert.equal(spokenUtterances.length, utteranceCount);
    dubber.dispose();
  }
});

test('Volcengine Doubao Seed-TTS 3.0 HTTP streaming parses split JSONL chunks, sends X-Api-Key + instructions + session_id, handles errors/fallback, and sanitizes apiKey', async () => {
  const bgSrc = fs.readFileSync(path.join(root, 'background.js'), 'utf8');
  const fetchSrc = moduleSource('background.js', 'online audio fetcher');
  const normSrc = moduleSource('background.js', 'TTS settings schema');

  const calls = [];
  const chunkA = Buffer.from(new Uint8Array(110).fill(0xaa)).toString('base64');
  const chunkB = Buffer.from(new Uint8Array(120).fill(0xbb)).toString('base64');
  const wordTimes = [
    { word: '你好', startTime: 0.05, endTime: 0.4 },
    { word: '欢迎', startTime: 0.55, endTime: 0.88 },
  ];
  let mode = 'doubao3-stream';

  const makeChunkedBody = (str) => {
    // Deliberately split JSONL lines right across mid-line boundaries to test incremental TextDecoder buffering!
    const bytes = new TextEncoder().encode(str);
    const mid = Math.floor(bytes.length / 2);
    const parts = [bytes.subarray(0, mid), bytes.subarray(mid)];
    let idx = 0;
    return {
      getReader() {
        return {
          async read() {
            if (idx >= parts.length) return { value: undefined, done: true };
            return { value: parts[idx++], done: false };
          },
        };
      },
    };
  };

  const ctx = vm.createContext({
    AbortController,
    setTimeout,
    clearTimeout,
    Uint8Array,
    TextDecoder,
    crypto: { randomUUID: () => 'req-uuid-30' },
    atob: (s) => Buffer.from(s, 'base64').toString('binary'),
    btoa: (s) => Buffer.from(s, 'binary').toString('base64'),
    encodeURIComponent,
    fetch: async (url, init) => {
      calls.push({ url, init, body: init.body ? JSON.parse(init.body) : null });
      if (mode === 'doubao3-stream' || mode === 'doubao3-stream-error') {
        const end = mode === 'doubao3-stream-error'
          ? { event: 'error', error: { code: 'INCOMPLETE', message: 'stream interrupted' } }
          : { event: 'final', is_final: true, reason: 'TTS_STREAM_FINAL_REASON_CLOSED' };
        const jsonl =
          `${JSON.stringify({ event: 'ready', session_id: 'sess-001' })}\n` +
          `${JSON.stringify({ event: 'audio', audio: chunkA })}\n` +
          `${JSON.stringify({ event: 'alignment', words: wordTimes.slice(0, 1) })}\n` +
          `${JSON.stringify({ event: 'audio', audio: chunkB })}\n` +
          `${JSON.stringify({ event: 'alignment', words: wordTimes.slice(1) })}\n` +
          `${JSON.stringify(end)}\n`;
        return {
          ok: true,
          status: 200,
          headers: { get: () => 'text/plain; charset=utf-8' },
          body: makeChunkedBody(jsonl),
        };
      }
      if (mode === 'doubao3-fail-fallback') {
        if (url.includes('voice.cn-beijing.volces.com')) {
          return {
            ok: false,
            status: 401,
            text: async () => JSON.stringify({ event: 'error', error: { code: 'UNAUTHORIZED', message: 'invalid api key' } }),
            headers: { get: () => 'application/json' },
          };
        }
        return {
          ok: true,
          status: 200,
          headers: { get: () => 'audio/mpeg' },
          arrayBuffer: async () => new Uint8Array(256).fill(0xdd).buffer,
        };
      }
      throw new Error('unexpected mode');
    },
  });
  vm.runInContext([normSrc, moduleSource('background.js', 'Chinese TTS request chunks'), fetchSrc].join('\n'), ctx);

  // 1. Seed-TTS 3.0 HTTP streaming with split JSONL chunks, X-Api-Key, speed, instructions, and session_id
  mode = 'doubao3-stream';
  const res3 = await ctx.wlFetchOnlineAudio(
    '你好，欢迎体验豆包语音 3.0。',
    'zh',
    {
      provider: 'volcengine',
      endpoint: 'https://voice.cn-beijing.volces.com',
      apiKey: 'doubao3-secret-key',
      voiceId: 'multi_female_liuchangnv_v3_uranus_bigtts',
      speed: 1.2,
      instructions: '自然流畅解说',
    },
    { sessionId: 'sess-001' },
  );
  assert.equal(res3.provider, 'volcengine');
  assert.ok(res3.dataUrl.startsWith('data:audio/mpeg;base64,'));
  assert.equal(
    calls[0].url,
    'https://voice.cn-beijing.volces.com/api/v3/text-to-speech/multi_female_liuchangnv_v3_uranus_bigtts/streaming',
  );
  assert.equal(calls[0].init.headers['X-Api-Key'], 'doubao3-secret-key');
  assert.equal(calls[0].init.headers['X-Request-Id'], 'req-uuid-30');
  assert.equal(calls[0].init.cache, 'no-store');
  assert.equal(calls[0].body.model_id, 'doubao-seed-tts-3.0');
  assert.equal(calls[0].body.language_code, 'zh');
  assert.equal(calls[0].body.session_id, 'sess-001');
  assert.equal(calls[0].body.enable_subtitle, false);
  assert.equal(res3.wordTimes, undefined);
  assert.equal(calls[0].body.silence_duration, 0);
  assert.equal(calls[0].body.output_format.bit_rate, 64000);
  assert.equal(calls[0].body.voice_settings.speed, 1.2);
  assert.deepEqual(JSON.parse(JSON.stringify(calls[0].body.voice_settings.instructions)), ['自然流畅解说']);
  // Combined decoded MP3 bytes across split JSONL chunks = 110 + 120 = 230 bytes
  assert.equal(Buffer.from(res3.dataUrl.split(',')[1], 'base64').length, 230);
  const aligned = await ctx.wlFetchOnlineAudio(
    '你好，欢迎。',
    'zh',
    { provider: 'volcengine', apiKey: 'doubao3-secret-key' },
    { withAlignment: true },
  );
  assert.equal(calls.at(-1).body.enable_subtitle, true);
  assert.deepEqual(JSON.parse(JSON.stringify(aligned.wordTimes)), wordTimes);
  assert.equal(aligned.dataUrl, res3.dataUrl, 'word timings leave the audio bytes intact');
  mode = 'doubao3-stream-error';
  await assert.rejects(() => ctx.wlFetchOnlineAudio('语音不能只播一半。', 'zh',
    { provider: 'volcengine', apiKey: 'doubao3-secret-key' }, { strict: true }), /stream interrupted/);

  // 2. Strict mode surfaces parsed Doubao 3.0 JSON error; non-strict falls back cleanly to Google during playback
  mode = 'doubao3-fail-fallback';
  await assert.rejects(
    () =>
      ctx.wlFetchOnlineAudio(
        '测试错误提示',
        'zh',
        { provider: 'volcengine', apiKey: 'bad-key', voiceId: 'multi_female_tuanzi_v3_uranus_bigtts' },
        { strict: true },
      ),
    /豆包 3\.0 错误 \(UNAUTHORIZED\): invalid api key/,
  );
  const fbRes = await ctx.wlFetchOnlineAudio('直播回退测试', 'zh', {
    provider: 'volcengine',
    apiKey: 'bad-key',
    voiceId: 'multi_female_tuanzi_v3_uranus_bigtts',
  });
  assert.equal(fbRes.provider, 'google');
  const wlLongText = ['第一句话仍然完整'.repeat(14) + '。', '第二句话也全部读出'.repeat(14) + '。'];
  const wlCallStart = calls.length;
  const wlFallback = await ctx.wlFetchOnlineAudio(wlLongText.join(''), 'zh', {
    provider: 'volcengine', apiKey: 'bad-key', voiceId: 'multi_female_tuanzi_v3_uranus_bigtts',
  });
  assert.equal(wlFallback.dataUrls.length, 2);
  const wlFreeRequests = calls.slice(wlCallStart + 1);
  assert.deepEqual(wlFreeRequests.map(({ url }) => new URL(url).searchParams.get('q')), wlLongText);
  assert.ok(wlFreeRequests.every(({ init }) => init.cache === 'no-store' && init.referrerPolicy === 'no-referrer'));

  // 3. Sanitization strips apiKey and cleanly upgrades legacy openspeech endpoint
  const upgraded = ctx.wlNormalizeTts({
    provider: 'volcengine',
    endpoint: 'https://openspeech.bytedance.com/api/v3/tts/unidirectional',
    accessKey: 'migrated-key',
  });
  assert.equal(upgraded.endpoint, 'https://voice.cn-beijing.volces.com');
  assert.equal(upgraded.apiKey, 'migrated-key');
  const san = ctx.wlSanitizeTts(upgraded);
  assert.equal('apiKey' in san, false, 'sanitized tts must NEVER expose raw apiKey');
  assert.equal(san.configured, true);

  // 4. Manifest host_permissions + Options page UI presence (ONLY Doubao 3.0, zero legacy V1/2.0 clutter)
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
  assert.ok(manifest.host_permissions.includes('https://voice.cn-beijing.volces.com/*'));
  assert.ok(!manifest.host_permissions.includes('https://openspeech.bytedance.com/*'));
  const appJs = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  assert.ok(
    appJs.includes('function WlTtsSettingsCard(') &&
      appJs.includes('豆包语音合成大模型 3.0') &&
      appJs.includes('听中文时原视频音量') &&
      appJs.includes('multi_female_liuchangnv_v3_uranus_bigtts') &&
      !appJs.includes('volcano_tts') &&
      !appJs.includes('seed-tts-2.0') &&
      bgSrc.includes('case"tts:test"'),
  );
});

test('Chinese dubbing holds the voice inside breathing gaps for long on-screen silences without cutting the take', () => {
  for (const file of ['content.js', 'demo.js']) {
    const ctx = vm.createContext({
      window: {}, Date, Math, Number, String, Array, Map, Set, Promise, Float32Array, Uint8Array,
      setTimeout, clearTimeout, encodeURIComponent,
    });
    vm.runInContext([
      'TTS settings schema',
      'caption sound annotations',
      'Chinese TTS request chunks',
      'chinese dubbing v1',
    ].map((wlName) => moduleSource(file, wlName)).join('\n'), ctx);

    // 10 kHz test tone: speech 0-2.0s, breath 2.0-2.3s, speech 2.3-5.0s, breath 5.0-5.4s, speech 5.4-8.0s
    const sr = 10000;
    const pcm = new Float32Array(sr * 8);
    const wlSpeech = [[0.2, 2.0], [2.3, 5.0], [5.4, 7.8]];
    for (const [a, b] of wlSpeech) for (let i = a * sr; i < b * sr; i++) pcm[i] = 0.3;
    const bounds = ctx.wlDetectSpeechBounds(pcm, sr, 0.018);
    assert.equal(bounds.silences.length, 2, `${file}: speech gaps become candidate wait points`);
    assert.ok(Math.abs(bounds.silences[0][0] - 2.0) < 0.03 && Math.abs(bounds.silences[0][1] - 2.3) < 0.03);
    assert.ok(Math.abs(bounds.silences[1][0] - 5.0) < 0.03 && Math.abs(bounds.silences[1][1] - 5.4) < 0.03);

    // Cues: three subtitles separated by 1.0s and 1.2s of on-screen silence, plus a 0.2s gap that must not pause.
    const cues = [
      { id: 'a', start: 0, end: 2.0, translation: '第一句话说到这里。' },
      { id: 'b', start: 3.0, end: 4.0, translation: '第二句话紧接着，' },
      { id: 'c', start: 4.2, end: 6.0, translation: '第三句话继续。' },
      { id: 'd', start: 7.2, end: 9.0, translation: '最后一句话结束。' },
    ];
    const block = ctx.wlBuildDubBlock(cues, 0, { targetCues: 10, maxDurationSec: 12 });
    assert.deepEqual(
      Array.from(block.pauseGaps, (g) => [g.offsetIdx, g.from, g.to]),
      [[0, 2, 3], [2, 6, 7.2]],
      `${file}: only gaps >= 0.6s are wait candidates`,
    );

    const item = { silences: bounds.silences, spokenDuration: bounds.spokenDuration, trimStart: bounds.trimStart };
    const plan = ctx.wlBuildDubPausePlan(block, [item]);
    assert.equal(plan.length, 2, `${file}: each long gap gets one wait point`);
    assert.ok(plan[0].pos >= 2.0 && plan[0].pos <= 2.3, 'wait inside the first breath, never mid-word');
    assert.ok(plan[1].pos >= 5.0 && plan[1].pos <= 5.4, 'wait inside the second breath, never mid-word');
    assert.deepEqual(Array.from(plan, (p) => p.resumeAt), [3, 7.2]);
    assert.ok(plan[1].pos > plan[0].pos);

    // Without decoded silences (e.g. browser TTS) the plan is empty: nothing is ever cut or paused blindly.
    assert.deepEqual(Array.from(ctx.wlBuildDubPausePlan(block, [{ silences: null, spokenDuration: 8 }])), []);
    assert.deepEqual(Array.from(ctx.wlBuildDubPausePlan(ctx.wlBuildDubBlock(cues.slice(0, 1), 0), [item])), []);
  }
});

test('Chinese dubbing uses matching word times to adjust pace and wait only at the intended breath', () => {
  for (const [file, sendName] of [['content.js', 'la'], ['demo.js', 'ra']]) {
    const ctx = vm.createContext({ window: {}, setTimeout, clearTimeout, [sendName]: () => {} });
    vm.runInContext([
      'TTS settings schema',
      'caption sound annotations',
      'Chinese TTS request chunks',
      'chinese dubbing v1',
    ].map((name) => moduleSource(file, name)).join('\n'), ctx);
    const cues = [
      { id: 'first', start: 0, end: 1.8, translation: '第一段。' },
      { id: 'second', start: 2.65, end: 4.25, translation: '第二段有很多字。' },
      { id: 'third', start: 4.25, end: 6, translation: '光照变化。' },
    ];
    const block = ctx.wlBuildDubBlock(cues, 0);
    const words = [
      { word: '第一段', startTime: 0.08, endTime: 2.05 },
      { word: '第二段有很多字', startTime: 2.28, endTime: 3.82 },
      { word: '光照变化', startTime: 4.42, endTime: 5.75 },
    ];
    const item = {
      duration: 5.9, trimStart: 0.06, trimEnd: 5.8, spokenDuration: 5.74, provider: 'volcengine',
      silences: [[0.96, 1.1], [2.06, 2.29], [3.83, 4.41]],
      cueTimings: ctx.wlBuildDubCueTimings(block, words, 5.9),
    };
    assert.deepEqual(Array.from(item.cueTimings, (mark) => mark.audioStart), [0.08, 2.28, 4.42]);
    assert.equal(ctx.wlBuildDubCueTimings(block, words.slice(1), 5.9), null, 'incomplete timings fall back');
    assert.equal(ctx.wlBuildDubCueTimings(block, words, 4), null, 'timings outside the media are ignored');
    const split = ctx.wlBuildDubBlock([
      { id: 'a', start: 0, end: 1, translation: '阳' },
      { id: 'b', start: 1.8, end: 3, translation: '光。' },
    ], 0);
    const splitWords = [{ word: '阳光', startTime: 0.2, endTime: 1.1 }];
    const splitTimings = ctx.wlBuildDubCueTimings(split, splitWords, 1.2);
    assert.equal(splitTimings[1].audioStart, 0.2, 'a seek can start at the whole word');
    assert.equal(splitTimings[1].previousAudioEnd, undefined, 'the middle of a word is never a sync point');
    assert.equal(ctx.wlBuildDubPausePlan(split, [{ ...item, cueTimings: splitTimings }]).length, 0);

    const plan = ctx.wlBuildDubPausePlan(block, [item]);
    assert.equal(plan.length, 1);
    assert.ok(plan[0].pos > 2.06 && plan[0].pos < 2.28, 'ignore the earlier silence inside the first cue');
    assert.equal(plan[0].nextSpeechAt, 2.28, 'resume early enough for the rest of the breath to play');
    const video = { currentTime: 2.7, playbackRate: 1, addEventListener() {}, removeEventListener() {} };
    const dubber = ctx.wlCreateChineseDubber(video, { sendMessage: null });
    dubber.enabled = true;
    dubber.currentPlan = plan;
    let paused = false;
    dubber.currentAudio = { currentTime: 2.3, playbackRate: 1, paused: false, pause() { paused = true; } };
    const catchUp = dubber.computeRateForBlock(item, block, 3.5);
    assert.ok(catchUp > 1.05 && catchUp <= 1.22, 'speech behind the next cue speeds up gently');
    video.currentTime = 3;
    dubber.currentAudio.currentTime = 3.45;
    assert.equal(dubber.computeRateForBlock(item, block, 2.35), 0.85, 'speech ahead of the next cue slows slightly');
    dubber.ttsConfig.syncMode = 'hold';
    assert.equal(dubber.computeRateForBlock(item, block, 2.35), 1, 'hold mode preserves the chosen voice speed');
    video.currentTime = 1.6;
    dubber.currentAudio.currentTime = 2.31;
    dubber.onBarrierReached(dubber.currentAudio, item, plan[0], dubber.gen);
    assert.equal(paused, false, 'a late timer must not interrupt the next spoken word');
    dubber.dispose();
  }
});

test('rolling-context AI translation evolves bounded video summary, uses title + prev boundary lines, and salvages truncated JSON with summary', async () => {
  const specs = [
    ['background.js', 'U', 'O', 'x', 'g'],
    ['content.js', 'Pv', 'o0', '_i', 'qe'],
    ['demo.js', 'Ov', 'i0', '_i', 'Ue'],
    ['app.js', 'H1', 'kx', '_d', 'De'],
    ['popup.js', 'WS', 'dh', 'ld', 'Se'],
  ];
  for (const [file, uName, oName, xName, gName] of specs) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    const uStart = src.indexOf('/* Wordlight translation engine v2 */');
    const uEnd = src.indexOf('async function ', uStart);
    const oStart = src.indexOf(`async function ${oName}(`);
    const oEnd = src.indexOf('/* Wordlight translation engine v2 end */', oStart);

    const calls = [];
    const persistedSummaries = [];
    class FakeErr extends Error {
      constructor(msg, retryable = false) {
        super(msg);
        this.retryable = retryable;
      }
    }
    let turn = 0;
    const ctx = vm.createContext({
      [gName]: FakeErr,
      [xName]: async (settings, sys, user, maxTok) => {
        turn++;
        calls.push({ sys, user, maxTok });
        const input = JSON.parse(user);
        const tOut = {};
        for (const [k, v] of Object.entries(input)) tOut[k] = `中:${v}`;
        if (turn === 1) {
          return { s: '讲解 Transformer 注意力机制入门。术语: attention=注意力; token=词元', t: tOut };
        }
        // Simulate an overly long summary on turn 2 to verify strict <=140-char cap!
        return {
          s: '深入推导自注意力矩阵乘法与缩放点积原理。' + '补充术语与核心概念说明。'.repeat(18),
          t: tOut,
        };
      },
      setTimeout,
      Promise,
      Map,
      Set,
      Object,
      Array,
      Math,
      Number,
      String,
      JSON,
    });
    vm.runInContext(src.slice(uStart, uEnd) + '\n' + src.slice(oStart, oEnd), ctx);

    // Batch 1: 5-cue cold-start seeded with video title & channel
    const fastCues = Array.from({ length: 5 }, (_, i) => ({ id: `b1-${i}`, text: `Attention step ${i} in transformers.` }));
    const r1 = await ctx[oName](
      { model: 'deepseek-flash' },
      fastCues,
      async (_u, nextSum) => { if (nextSum) persistedSummaries.push(nextSum); },
      { videoTitle: 'Attention in transformers, visually explained', videoChannel: '3Blue1Brown', wantSummary: true },
    );
    assert.ok(calls[0].sys.includes('标题:Attention in transformers, visually explained (3Blue1Brown)'), `${file} should seed prompt with title & channel`);
    assert.ok(calls[0].sys.includes('{"s":') && calls[0].sys.indexOf('"s"') < calls[0].sys.indexOf('"t"'), `${file} should emit s before t for context-primed translation`);
    assert.equal(r1.summary, '讲解 Transformer 注意力机制入门。术语: attention=注意力; token=词元');
    assert.equal(persistedSummaries[0], r1.summary);

    // Batch 2: 40-cue batch receives Batch 1's summary + last 2 translated lines as boundary context
    const nextCues = Array.from({ length: 6 }, (_, i) => ({ id: `b2-${i}`, text: `Query and key vectors step ${i}.` }));
    const r2 = await ctx[oName](
      { model: 'deepseek-flash' },
      nextCues,
      async (_u, nextSum) => { if (nextSum) persistedSummaries.push(nextSum); },
      {
        videoTitle: 'Attention in transformers, visually explained',
        videoChannel: '3Blue1Brown',
        summary: r1.summary,
        prevContext: [
          { text: 'Attention step 3 in transformers.', translation: '中:Attention step 3 in transformers.' },
          { text: 'Attention step 4 in transformers.', translation: '中:Attention step 4 in transformers.' },
        ],
        wantSummary: true,
      },
    );
    assert.ok(calls[1].sys.includes(`已知概要:${r1.summary}`), `${file} should feed previous batch summary into next batch`);
    assert.ok(calls[1].sys.includes('前文(仅参考勿输出):Attention step 3 in transformers.=>中:Attention step 3 in transformers.'), `${file} should include boundary continuity lines`);
    assert.ok(r2.summary.length > 10 && r2.summary.length <= 140, `${file} must cap evolved summary <= 140 chars (got ${r2.summary.length})`);
    assert.deepEqual(Object.keys(JSON.parse(calls[1].user)), ['0', '1', '2', '3', '4', '5'], `${file} must keep compact integer-keyed user payload`);

    // Verify truncated JSON salvage recovers BOTH completed translations in "t" AND "s" summary (and ignores digits inside "s"!)
    const truncated = '{"s":"2026年讲解注意力机制。术语: token=词元","t":{"0":"第一句","1":"第二句","2":"截断';
    const salvaged = ctx[uName](truncated);
    assert.deepEqual(
      Array.from(salvaged, (item) => ({ id: item.id, text: item.text })),
      [{ id: '0', text: '第一句' }, { id: '1', text: '第二句' }],
    );
    assert.equal(salvaged.summary, '2026年讲解注意力机制。术语: token=词元');
  }
  // Verify background cache lookup helper C() cleanly ignores __wlSummary metadata
  const bgSrc = fs.readFileSync(path.join(root, 'background.js'), 'utf8');
  const cFnStart = bgSrc.indexOf('function C(t,e){');
  const cFnEnd = bgSrc.indexOf('var T=new Map', cFnStart);
  const bgCtx = vm.createContext({ Map, Object, String });
  vm.runInContext(
    bgSrc.slice(bgSrc.indexOf('function wlNormTrText'), bgSrc.indexOf('function wlCleanContextText')) +
      '\n' +
      bgSrc.slice(cFnStart, cFnEnd),
    bgCtx,
  );
  const picked = JSON.parse(
    JSON.stringify(
      bgCtx.C(
        [{ id: 'c0', text: 'Hello' }],
        { __wlSummary: { summary: '测试概要', updatedAt: 123 }, c0: { text: 'Hello', translation: '你好' } },
      ),
    ),
  );
  assert.deepEqual(picked, { c0: '你好' });
});

test('two-stage translation planner boots with 5 fast cues, chains sequential 40-cue rolling batches with summary, and preempts on seek', () => {
  for (const file of ['content.js', 'demo.js']) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    const ctx = vm.createContext({ Set, Array, Math, Number, String });
    vm.runInContext(moduleSource(file, 'playback translation scheduler v2'), ctx);

    const cues = Array.from({ length: 400 }, (_, i) => ({
      id: `c-${i}`,
      text: `Lecture sentence number ${i}.`,
      aiTranslation: '',
    }));
    const inFlight = new Set();

    // 1. Cold open at cue 0 -> fast 5-cue bootstrap (0..4) for ~1s first-subtitle latency!
    const p1 = ctx.wlPlanNextTranslationBatch(cues, 0, inFlight, {
      manual: false, autoTranslate: true, videoPaused: false, activeWorkers: 0, fastInFlight: false,
    });
    assert.equal(p1.mode, 'fast');
    assert.equal(p1.batch.length, 5);
    assert.equal(p1.batch[0].id, 'c-0');
    assert.equal(p1.batch[4].id, 'c-4');
    assert.equal(p1.chainNext, true);

    // 2. While fast 5-cue batch is in-flight -> wait (~1s) instead of firing a blind 40-cue batch!
    for (const c of p1.batch) inFlight.add(c.id);
    const pWait = ctx.wlPlanNextTranslationBatch(cues, 0, inFlight, {
      manual: false, autoTranslate: true, videoPaused: false, activeWorkers: 1, fastInFlight: true,
    });
    assert.equal(pWait, null, `${file} should wait for fast bootstrap summary before starting 40-cue batch`);

    // 3. Fast 5-cue batch completes -> immediately chains next 40-cue rolling batch (5..44) + collects prevContext (3..4)!
    for (const c of p1.batch) {
      inFlight.delete(c.id);
      c.aiTranslation = `译:${c.id}`;
    }
    const p2 = ctx.wlPlanNextTranslationBatch(cues, 0, inFlight, {
      manual: false, autoTranslate: true, videoPaused: false, activeWorkers: 0, fastInFlight: false, chainFromFast: true,
    });
    assert.equal(p2.mode, 'rolling');
    assert.equal(p2.batch.length, 40);
    assert.equal(p2.batch[0].id, 'c-5');
    assert.equal(p2.batch[39].id, 'c-44');

    const prevCtx = ctx.wlCollectPrevContext(cues, p2.batch);
    assert.equal(prevCtx.length, 2);
    assert.equal(prevCtx[0].text, 'Lecture sentence number 3.');
    assert.equal(prevCtx[1].translation, '译:c-4');

    // 4. While 40-cue batch (5..44) is in-flight on Slot 1:
    //    - Sequential playback at cue 2 does NOT fire a blind 2nd 40-cue batch
    for (const c of p2.batch) inFlight.add(c.id);
    const pNoBlind = ctx.wlPlanNextTranslationBatch(cues, 2, inFlight, {
      manual: false, autoTranslate: true, videoPaused: false, activeWorkers: 1, fastInFlight: false,
    });
    assert.equal(pNoBlind, null, `${file} should keep rolling 40-cue batches sequential so each sees previous summary`);

    //    - Seeking to untranslated cue 300 DOES immediately preempt on Slot 2 with a 5-cue fast batch (300..304)!
    const pSeek = ctx.wlPlanNextTranslationBatch(cues, 300, inFlight, {
      manual: false, autoTranslate: true, videoPaused: false, activeWorkers: 1, fastInFlight: false,
    });
    assert.equal(pSeek.mode, 'fast');
    assert.equal(pSeek.batch.length, 5);
    assert.equal(pSeek.batch[0].id, 'c-300');
    assert.equal(pSeek.batch[4].id, 'c-304');

    // 5. After 5..44 finishes, playback at cue 20 (covered = 25 >= 20) triggers nothing; at cue 26 (covered = 19 < 20) launches 45..84!
    for (const c of p2.batch) {
      inFlight.delete(c.id);
      c.aiTranslation = `译:${c.id}`;
    }
    assert.equal(
      ctx.wlPlanNextTranslationBatch(cues, 20, inFlight, {
        manual: false, autoTranslate: true, videoPaused: false, activeWorkers: 0, fastInFlight: false,
      }),
      null,
    );
    const p3 = ctx.wlPlanNextTranslationBatch(cues, 26, inFlight, {
      manual: false, autoTranslate: true, videoPaused: false, activeWorkers: 0, fastInFlight: false,
    });
    assert.equal(p3.mode, 'rolling');
    assert.equal(p3.batch.length, 40);
    assert.equal(p3.batch[0].id, 'c-45');
    assert.equal(p3.batch[39].id, 'c-84');

    // Verify templates persist __wlSummary and wire wlPlanNextTranslationBatch
    assert.ok(src.includes('__wlSummary') && src.includes('wlPlanNextTranslationBatch'), `${file} should persist rolling summary and use two-stage planner`);
  }
  const bgSrc = fs.readFileSync(path.join(root, 'background.js'), 'utf8');
  assert.ok(bgSrc.includes('__wlSummary'), 'background.js should persist __wlSummary in translation cache');
});

test('bridge.js survives YouTube refresh races: pre-roll ads, missing PO token, empty JSON3 shells, arraybuffer XHR, and async captions module', async () => {
  const bridgeSrc = fs.readFileSync(path.join(root, 'bridge.js'), 'utf8');

  function bootBridge({ videoId = 'VID123', fetchImpl, playerImpl, ytInitialPlayerResponse, perfEntries = [] }) {
    const posted = [];
    const msgListeners = [];
    class FakeXHR {
      constructor() {
        this.responseType = '';
        this.responseText = '';
        this.response = null;
        this.responseURL = '';
        this._listeners = new Map();
      }
      addEventListener(type, fn) {
        if (!this._listeners.has(type)) this._listeners.set(type, []);
        this._listeners.get(type).push(fn);
      }
      open(method, url) {
        this._url = url;
        this.responseURL = String(url);
      }
      triggerLoad(body, responseType = 'text', url = this._url) {
        this.responseType = responseType;
        this.responseURL = String(url);
        if (responseType === 'arraybuffer') this.response = body;
        else this.responseText = body;
        for (const fn of this._listeners.get('load') || []) fn();
      }
    }
    const win = {
      location: { href: `https://www.youtube.com/watch?v=${videoId}`, origin: 'https://www.youtube.com' },
      fetch: fetchImpl,
      XMLHttpRequest: FakeXHR,
      ytInitialPlayerResponse,
      performance: { getEntriesByType: (t) => (t === 'resource' ? perfEntries : []) },
      postMessage(data, origin) {
        posted.push({ data, origin });
      },
      addEventListener(type, fn) {
        if (type === 'message') msgListeners.push(fn);
      },
    };
    win.window = win;
    const doc = {
      title: 'Lecture Video - YouTube',
      querySelector(sel) {
        if (sel === '#movie_player') return playerImpl || null;
        return null;
      },
    };
    const ctx = vm.createContext({
      window: win,
      document: doc,
      location: win.location,
      performance: win.performance,
      XMLHttpRequest: FakeXHR,
      URL,
      TextDecoder,
      Map,
      Set,
      Array,
      Object,
      Promise,
      Number,
      String,
      Date,
      Math,
      JSON,
      setTimeout,
      clearTimeout,
    });
    vm.runInContext(bridgeSrc, ctx);
    const sendToBridge = (payload) => {
      for (const fn of msgListeners) {
        fn({ source: win, origin: win.location.origin, data: { source: 'wordlight:extension', ...payload } });
      }
    };
    return { win, posted, FakeXHR, sendToBridge };
  }

  const validJson3 = JSON.stringify({ events: [{ tStartMs: 0, dDurationMs: 2000, segs: [{ utf8: 'Hello world.' }] }] });

  // Case 1: Pre-roll ad returns mismatched videoId in #movie_player, while ytInitialPlayerResponse has real tracks,
  // AND direct baseUrl without `pot` returns empty shell `{"events":[]}` -> bridge reuses `pot` from performance entry!
  {
    const seenUrls = [];
    const env = bootBridge({
      videoId: 'REAL999',
      playerImpl: {
        classList: { contains: (c) => c === 'ad-showing' },
        getPlayerResponse: () => ({ videoDetails: { videoId: 'AD_000' }, captions: {} }),
      },
      ytInitialPlayerResponse: {
        videoDetails: { videoId: 'REAL999', title: 'Real Lecture', author: 'Prof' },
        captions: {
          playerCaptionsTracklistRenderer: {
            captionTracks: [
              { languageCode: 'en', name: { simpleText: 'English' }, baseUrl: 'https://www.youtube.com/api/timedtext?v=REAL999&lang=en' },
            ],
          },
        },
      },
      perfEntries: [
        { name: 'https://www.youtube.com/api/timedtext?v=REAL999&lang=en&tlang=zh-Hans&pot=VALID_POT_TOKEN&c=WEB' },
      ],
      fetchImpl: async (urlObj) => {
        const u = String(urlObj);
        seenUrls.push(u);
        const hasPot = u.includes('pot=VALID_POT_TOKEN');
        const body = hasPot ? validJson3 : '{"events":[]}';
        return { ok: true, url: u, clone() { return this; }, text: async () => body };
      },
    });
    env.sendToBridge({ type: 'load', language: 'en' });
    await new Promise((r) => setTimeout(r, 60));
    const capMsg = env.posted.find((m) => m.data.type === 'captions');
    assert.ok(capMsg, 'bridge should recover captions during pre-roll ad using ytInitialPlayerResponse + performance pot token');
    assert.equal(capMsg.data.language, 'en');
    assert.ok(seenUrls.some((u) => u.includes('pot=VALID_POT_TOKEN')), 'bridge should inject captured pot token into timedtext fetch');
  }

  // Case 2: Direct fetch returns empty (no pot available) -> async loadModule('captions') polls until tracklist hydrates,
  // forces track reload (clear {} -> re-select), and intercepts arraybuffer XHR timedtext response!
  {
    let moduleReady = false;
    const setOptionCalls = [];
    let currentTrack = { languageCode: 'en', vssId: '.en' };
    let env;
    env = bootBridge({
      videoId: 'ASYNC88',
      playerImpl: {
        classList: { contains: () => false },
        getPlayerResponse: () => ({
          videoDetails: { videoId: 'ASYNC88', title: 'Async Cap' },
          captions: {
            playerCaptionsTracklistRenderer: {
              captionTracks: [
                { languageCode: 'en', vssId: '.en', name: { simpleText: 'English' }, baseUrl: 'https://www.youtube.com/api/timedtext?v=ASYNC88&lang=en' },
              ],
            },
          },
        }),
        loadModule(mod) {
          if (mod === 'captions') setTimeout(() => { moduleReady = true; }, 100);
        },
        getOption(mod, key) {
          if (mod === 'captions' && key === 'tracklist') return moduleReady ? [{ languageCode: 'en', vssId: '.en', displayName: 'English' }] : [];
          if (mod === 'captions' && key === 'track') return currentTrack;
          return null;
        },
        setOption(mod, key, val) {
          if (mod === 'captions' && key === 'track') {
            setOptionCalls.push(val);
            currentTrack = val;
            if (val && val.languageCode === 'en') {
              // Simulate YouTube player issuing a PO-signed arraybuffer XHR timedtext fetch!
              setTimeout(() => {
                const xhr = new env.FakeXHR();
                xhr.open('GET', 'https://www.youtube.com/api/timedtext?v=ASYNC88&lang=en&pot=FRESH_POT&fmt=json3');
                xhr.triggerLoad(new TextEncoder().encode(validJson3).buffer, 'arraybuffer');
              }, 40);
            }
          }
        },
      },
      fetchImpl: async (u) => ({ ok: true, url: String(u), clone() { return this; }, text: async () => '' }),
    });
    env.sendToBridge({ type: 'load', language: 'en' });
    await new Promise((r) => setTimeout(r, 550));
    const capMsg = env.posted.find((m) => m.data.type === 'captions');
    assert.ok(capMsg, 'bridge should wait for async captions module, force-reselect track, and decode arraybuffer XHR');
    assert.ok(setOptionCalls.length >= 2 && Object.keys(setOptionCalls[0]).length === 0, 'should clear identical track {} before re-selecting to force a fresh fetch');
  }

  // Case 3: Unhydrated player on early refresh never falsely claims "no captions"
  {
    const env = bootBridge({
      videoId: 'HYDRATE1',
      playerImpl: null,
      ytInitialPlayerResponse: undefined,
      fetchImpl: async (u) => ({ ok: true, url: String(u), clone() { return this; }, text: async () => '' }),
    });
    env.sendToBridge({ type: 'load', language: 'en' });
    await new Promise((r) => setTimeout(r, 50));
    const waitMsg = env.posted.find((m) => m.data.type === 'waiting');
    assert.ok(waitMsg && waitMsg.data.message.includes('正在读取视频字幕'), 'unhydrated refresh should report loading instead of false no-captions');
  }

  // Case 4: When user originally had YouTube CC OFF ({}), triggerPlayerCaptions restores {} after capturing captions (#5)
  {
    let moduleReady = false;
    const setOptionCalls = [];
    let currentTrack = {};
    let env;
    env = bootBridge({
      videoId: 'RESTORECC',
      playerImpl: {
        classList: { contains: () => false },
        getPlayerResponse: () => ({
          videoDetails: { videoId: 'RESTORECC', title: 'Restore CC Test' },
          captions: {
            playerCaptionsTracklistRenderer: {
              captionTracks: [
                { languageCode: 'en', vssId: '.en', name: { simpleText: 'English' }, baseUrl: 'https://www.youtube.com/api/timedtext?v=RESTORECC&lang=en' },
              ],
            },
          },
        }),
        loadModule(mod) {
          if (mod === 'captions') setTimeout(() => { moduleReady = true; }, 40);
        },
        getOption(mod, key) {
          if (mod === 'captions' && key === 'tracklist') return moduleReady ? [{ languageCode: 'en', vssId: '.en', displayName: 'English' }] : [];
          if (mod === 'captions' && key === 'track') return currentTrack;
          return null;
        },
        setOption(mod, key, val) {
          if (mod === 'captions' && key === 'track') {
            setOptionCalls.push(val);
            currentTrack = val;
            if (val && val.languageCode === 'en') {
              setTimeout(() => {
                const xhr = new env.FakeXHR();
                xhr.open('GET', 'https://www.youtube.com/api/timedtext?v=RESTORECC&lang=en&pot=P1&fmt=json3');
                xhr.triggerLoad(new TextEncoder().encode(validJson3).buffer, 'arraybuffer');
              }, 30);
            }
          }
        },
      },
      fetchImpl: async (u) => ({ ok: true, url: String(u), clone() { return this; }, text: async () => '' }),
    });
    env.sendToBridge({ type: 'load', language: 'en' });
    await new Promise((r) => setTimeout(r, 450));
    assert.ok(env.posted.some((m) => m.data.type === 'captions'), 'bridge should still capture captions');
    assert.ok(setOptionCalls.length >= 2, 'should select track then restore original CC off state');
    assert.deepEqual(Object.keys(setOptionCalls.at(-1)), [], 'last setOption call must restore CC back to {} (OFF)');
  }
});

test('audit fixes: broker enforces strict TTS whitelist across all 5 bundles (#2, #16)', async () => {
  for (const mod of modules) {
    const src = fs.readFileSync(path.join(root, mod.file), 'utf8');
    assert.ok(src.includes('/* Wordlight settings schema */'), `${mod.file} should include shared settings schema`);
    assert.ok(src.includes('/* Wordlight storage repository v2 */'), `${mod.file} should include shared storage repository`);
    assert.ok(src.includes('/* Wordlight AI HTTP client v2 */'), `${mod.file} should include shared AI client`);
    assert.ok(src.includes('/* Wordlight broker v6 */'), `${mod.file} should include shared broker`);

    const ctx = vm.createContext({
      Promise, Error, Object, Array, Set, Map, JSON, Date,
      wlSanitizeTts: (t) => ({ ...t, configured: !!t?.apiKey }),
      [mod.pool]: new Map(),
      [mod.modelHash]: async () => 'mh',
      [mod.textHash]: async () => 'th',
      [mod.analyze]: async () => ({}),
      [mod.caller]: async () => ({}),
    });
    // Provide sanitizer and id validator symbols referenced by broker
    const brkSrc = moduleSource(mod.file, 'broker v6');
    const sanName = brkSrc.match(/return t\.secret&&r\?n:(\w+)\(n\)/)[1];
    ctx[sanName] = (s) => s;
    vm.runInContext(brkSrc, ctx);

    const savedPatches = [];
    const repo = {
      setSettings: async (patch) => { savedPatches.push(patch); return { tts: { duckVolume: 20, ...patch.tts } }; },
      clearCache: async () => 'cleared',
    };
    // Untrusted page may patch duckVolume
    const okRes = await ctx[mod.broker]({ type: 'settings:set', patch: { tts: { duckVolume: 25 } } }, repo, false);
    assert.equal(okRes.tts.duckVolume, 25);
    // Untrusted page must be rejected for endpoint / apiKey / provider / voiceId / model
    for (const badPatch of [
      { tts: { endpoint: 'https://evil.example' } },
      { tts: { apiKey: 'sk-stolen' } },
      { tts: { provider: 'volcengine' } },
      { tts: { duckVolume: 10, endpoint: 'https://evil.example' } },
      { model: { baseUrl: 'https://evil.example' } },
    ]) {
      await assert.rejects(
        () => ctx[mod.broker]({ type: 'settings:set', patch: badPatch }, repo, false),
        /扩展设置页面修改/,
        `${mod.file} broker must reject untrusted patch ${JSON.stringify(badPatch)}`,
      );
    }
    // Trusted options page may patch full tts
    const trustedRes = await ctx[mod.broker]({ type: 'settings:set', patch: { tts: { endpoint: 'https://voice.cn-beijing.volces.com', apiKey: 'k1' } } }, repo, true);
    assert.equal(trustedRes.tts.endpoint, 'https://voice.cn-beijing.volces.com');
  }
});

test('audit fixes: split-key storage repository migrates legacy cache, avoids monolithic rewrites, and clears cleanly (#13)', async () => {
  const ctx = vm.createContext({ Promise, Object, Array, Set, Map, Date, Number, Error, Math });
  vm.runInContext(moduleSource('background.js', 'TTS settings schema'), ctx);
  vm.runInContext(moduleSource('background.js', 'settings schema'), ctx);
  vm.runInContext(moduleSource('background.js', 'storage repository v2'), ctx);
  ctx.y = () => true;
  ctx.W = (a, b) => b;

  const backing = new Map();
  const writes = [];
  // Seed legacy monolithic "cache" blob
  backing.set('cache', {
    oldKey: { time: 1000, value: { c1: { text: 'Hi', translation: '嗨' } } },
  });
  const store = {
    get: async (k) => backing.get(k),
    set: async (k, v) => { writes.push(k); backing.set(k, v); },
    remove: async (k) => { backing.delete(k); },
  };
  const repo = new ctx.b(store);
  // Readable before migration
  assert.deepEqual(await repo.cached('oldKey'), { c1: { text: 'Hi', translation: '嗨' } });
  // First write triggers one-time migration and removes monolithic "cache" key
  await repo.updateCached('newKey', () => ({ c2: { text: 'Bye', translation: '再见' } }));
  assert.equal(backing.has('cache'), false, 'legacy monolithic cache blob should be removed after migration');
  assert.deepEqual(await repo.cached('oldKey'), { c1: { text: 'Hi', translation: '嗨' } });
  assert.deepEqual(await repo.cached('newKey'), { c2: { text: 'Bye', translation: '再见' } });

  // Second write to newKey must NOT rewrite oldKey!
  writes.length = 0;
  await repo.updateCached('newKey', (prev) => ({ ...prev, c3: { text: 'Ok', translation: '好' } }));
  assert.ok(writes.includes('cache:entry:newKey'));
  assert.ok(!writes.includes('cache:entry:oldKey'), 'updating one video cache must not rewrite unrelated videos');

  // clearCache removes all split keys and index
  await repo.clearCache();
  assert.equal(await repo.cached('oldKey'), undefined);
  assert.equal(await repo.cached('newKey'), undefined);
  assert.equal(backing.size, 0, 'clearCache should leave zero orphan cache keys');

  // showCaptions defaults to true and normalizes booleans cleanly (#12)
  assert.equal((await repo.settings()).showCaptions, true);
  assert.equal((await repo.setSettings({ showCaptions: false })).showCaptions, false);
});

test('audit fixes: Doubao 3.0 fallback surfaces notice, maps friendly voice names, handles unpunctuated gaps, and suspends AudioContext (#8, #15)', async () => {
  const ctx = vm.createContext({
    window: {}, Date, Math, Number, String, Array, Map, Set, Promise, Uint8Array, Float32Array,
    setTimeout, clearTimeout, encodeURIComponent, la: () => {}, btoa: (s) => Buffer.from(s, 'binary').toString('base64'),
    atob: (s) => Buffer.from(s, 'base64').toString('binary'),
    AbortController,
    crypto: { randomUUID: () => 'req-1' },
  });
  let suspendedCount = 0;
  ctx.AudioContext = class {
    state = 'running';
    suspend() { suspendedCount++; this.state = 'suspended'; return Promise.resolve(); }
    decodeAudioData() { return Promise.resolve(null); }
  };
  vm.runInContext([
    'TTS settings schema',
    'caption sound annotations',
    'Chinese TTS request chunks',
    'online audio fetcher',
    'chinese dubbing v1',
  ].map((name) => moduleSource(name === 'online audio fetcher' ? 'background.js' : 'content.js', name)).join('\n'), ctx);

  // Friendly Chinese voice name instead of raw technical ID
  assert.equal(ctx.wlDoubao3VoiceLabel('multi_female_liuchangnv_v3_uranus_bigtts'), '流畅女声 3.0');
  assert.equal(ctx.wlDoubao3VoiceLabel('multi_male_shenyeboke_v3_uranus_bigtts'), '深夜播客 3.0');

  // Fallback surfaces fallbackError when Doubao fails non-strictly
  const mp3 = new Uint8Array(256).fill(7);
  ctx.fetch = async (url) => {
    if (String(url).includes('volces.com')) {
      return { ok: false, status: 401, text: async () => '{"error":{"code":401,"message":"Invalid API key"}}' };
    }
    return { ok: true, headers: { get: () => 'audio/mpeg' }, arrayBuffer: async () => mp3.buffer };
  };
  const fallbackRes = await ctx.wlFetchOnlineAudio('测试回落语音', 'zh', {
    provider: 'volcengine', apiKey: 'bad-key', endpoint: 'https://voice.cn-beijing.volces.com',
  });
  assert.equal(fallbackRes.provider, 'google');
  assert.ok(fallbackRes.fallbackError && fallbackRes.fallbackError.includes('401'), 'fallback should carry Doubao error reason');

  // Dubber displays friendly voice name, emits one-time fallback notice, and suspends AudioContext on disable
  const notices = [];
  const video = { currentTime: 0, paused: false, playbackRate: 1, volume: 1, addEventListener() {}, removeEventListener() {} };
  const dubber = ctx.wlCreateChineseDubber(video, {
    isExtension: true,
    ttsConfig: { provider: 'volcengine', configured: true, voiceId: 'multi_female_liuchangnv_v3_uranus_bigtts' },
    sendMessage: async () => ({ dataUrl: 'data:audio/mpeg;base64,' + Buffer.from(mp3).toString('base64'), provider: 'google', fallbackError: '豆包 3.0 错误 (401)' }),
    onNotice: (msg) => notices.push(msg),
  });
  assert.equal(dubber.getEngineInfo().voiceName, '豆包 3.0 · 流畅女声 3.0');
  dubber.setEnabled(true, [{ id: 'c1', start: 0, end: 2, translation: '你好世界。' }], 0);
  await new Promise((r) => setTimeout(r, 40));
  assert.equal(notices.length, 1, 'should emit a one-time notice when Doubao falls back');
  assert.ok(notices[0].includes('豆包 3.0'));
  dubber.setEnabled(false);
  assert.ok(suspendedCount >= 1, 'disabling dubbing should suspend shared AudioContext');
  dubber.dispose();

  // Unpunctuated auto-translated cues with a >=1.4s silence gap still produce a pauseGap
  const unpunctuated = [
    { id: 'u1', start: 0, end: 2.0, translation: '第一段没有句号' },
    { id: 'u2', start: 3.8, end: 5.5, translation: '第二段停顿很久' },
  ];
  const uBlk = ctx.wlBuildDubBlock(unpunctuated, 0);
  assert.equal(uBlk.pauseGaps.length, 1, 'unpunctuated stream with >=1.4s silence gap should register a pauseGap');
});

test('audit fixes: master toggle, 60s timeout, Popup v0.3.0/#dubbing, Options preview, localhost model badge, scroll detach, and Demo CC parity (#1, #3, #4, #6, #7, #9, #10, #11, #12, #14, #15)', () => {
  const bg = fs.readFileSync(path.join(root, 'background.js'), 'utf8');
  const ct = fs.readFileSync(path.join(root, 'content.js'), 'utf8');
  const dm = fs.readFileSync(path.join(root, 'demo.js'), 'utf8');
  const ap = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  const pp = fs.readFileSync(path.join(root, 'popup.js'), 'utf8');
  const appCss = fs.readFileSync(path.join(root, 'app.css'), 'utf8');

  // #1 Master toggle gates speed-engine, td.setActive, and Qi
  assert.ok(ct.includes('enabled:!!(t.enabled&&t.speed.enabled)'), 'content.js must gate speed-engine on master enabled');
  assert.ok(ct.includes('e.setActive?.(d&&t.enabled)'), 'content.js must gate YouTube caption loading on master enabled');
  assert.ok(ct.includes('if (options.enabled === false)'), 'Qi must stop rAF/timers when disabled');
  // #3 60s non-reasoning timeout + universal SW keepalive
  assert.ok(bg.includes('const timeoutMs = isReasoning ? 120000 : 60000;'), 'AI client should allow 60s for 40-cue batches');
  assert.ok(bg.includes('chrome.runtime?.getPlatformInfo'), 'AI client should keep MV3 SW alive');
  // #4 Cold-start anchor=0 and seek recovery from transient error
  assert.ok(ct.includes('let anchor=f>=0?f:0;') && ct.includes('if(Nr){\n      if(!jumped)return;\n      oo("");'), 'autoTranslate should pre-warm at f=-1 and recover on seek');
  // #6 Popup version synced + #dubbing shortcut
  assert.ok(!pp.includes('var mh="0.2.0"'), 'popup.js must not hardcode v0.2.0');
  assert.ok(pp.includes('getManifest?.().version') && pp.includes('dd("dubbing")'), 'popup.js should read manifest version and link to #dubbing');
  // #7 Options subtitle preview matches redesigned glass card + feathered scrim veil
  assert.ok(appCss.includes('.subtitle-preview[data-background=glass] .preview-captions') && appCss.includes('.subtitle-preview[data-background=scrim]::before') && appCss.includes('#f3e3b3'), 'app.css subtitle preview should mirror redesigned glass & scrim');
  // #9 SPA title/channel prefers bridge-verified e.source
  assert.ok(ct.includes('let wlTitle=(e.source.title||document.querySelector'), 'wlLaunchBatch should prefer bridge-verified e.source.title');
  // #10 Localhost model shows connected badge
  assert.ok(ap.includes('e.model.apiKey||/localhost|127\\.0\\.0\\.1/.test(e.model.baseUrl||"")'), 'app.js model badge should mark localhost endpoints connected');
  // #11 Transcript scroll detaches on pointerDown scrollbar drag, touchMove, and user scroll
  assert.ok(ct.includes('onTouchMove:detachFollow') && ct.includes('onPointerDown:handlePointerDown') && ct.includes('onScroll:handleScroll'), 'transcript panel should detach follow mode on scrollbar drag/touch/scroll');
  // #12 Demo has showCaptions CC toggle & hide button
  assert.ok(dm.includes('caption-toggle') && dm.includes('caption-hide-button') && dm.includes('.caption-cc'), 'demo.js should have full showCaptions CC parity');
  // #14 WeakMap-memoized Vi + memoized WlTranscriptRow
  assert.ok(ct.includes('var wlViCache=new WeakMap()') && ct.includes('WlTranscriptRow'), 'content.js should stabilize cue refs and memoize transcript rows');
  // #15 Throttled 1s visibility-gated geometry polling
  assert.ok(ct.includes('!document.hidden&&Ue.current.enabled&&k()},1e3') && !ct.includes('setInterval(k,250)'), 'content.js should replace 250ms blind polling with visibility-gated 1s check');
});

test('hover-pause only activates on English caption words / hover card, while Chinese translation is click-through and unselectable', () => {
  for (const file of ['content.js', 'demo.js']) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    assert.ok(
      src.includes('.caption-stage .caption-content {\n  pointer-events: none;\n}') &&
      src.includes('.caption-stage .caption-line.original-line {\n  pointer-events: auto;') &&
      src.includes('.caption-stage .caption-line.translated-line {\n  pointer-events: none !important;\n  user-select: none !important;'),
      `${file} should make Chinese translation click-through and unselectable while keeping English line interactive`,
    );
    assert.ok(
      src.includes('.caption-anchor .word-token, .caption-anchor .hover-card'),
      `${file} hoverProbe must only activate on English word tokens or hover card, not Chinese line or empty anchor`,
    );
  }
});

test('bottom video control bar helpers, settings schema, and YouTube/Demo/Options wiring (方案 C)', () => {
  // 1. Helpers in src/player/video-control-bar.js
  const barSrc = fs.readFileSync(path.join(root, 'src/player/video-control-bar.js'), 'utf8');
  const ctx = vm.createContext({ w: {}, y: {} });
  vm.runInContext(barSrc, ctx);

  assert.equal(ctx.wlFormatMediaClock(0), '0:00');
  assert.equal(ctx.wlFormatMediaClock(-5), '0:00');
  assert.equal(ctx.wlFormatMediaClock(65.9), '1:05');
  assert.equal(ctx.wlFormatMediaClock(3661), '1:01:01');

  const sampleCues = [
    { id: 'c1', start: 1, end: 4, text: 'First line.' },
    { id: 'c2', start: 5, end: 8, text: 'Second line.' },
    { id: 'c3', start: 20, end: 24, text: 'Later line.' },
  ];
  assert.equal(ctx.wlFindCueAtTime(sampleCues, 2.5)?.id, 'c1');
  assert.equal(ctx.wlFindCueAtTime(sampleCues, 4.4)?.id, 'c2', 'short gap within 1.5s previews upcoming cue');
  assert.equal(ctx.wlFindCueAtTime(sampleCues, 14), null, 'long empty gap returns null');
  assert.equal(ctx.wlFindCueAtTime(sampleCues, 22)?.id, 'c3');

  // Chapter & quality/speed formatting helpers
  const sampleChapters = [
    { start: 0, title: 'Intro' },
    { start: 120, title: 'Deep Dive' },
    { start: 465, title: 'Economic decline in Appalachia' },
  ];
  assert.equal(ctx.wlFindChapterAtTime(sampleChapters, 0)?.title, 'Intro');
  assert.equal(ctx.wlFindChapterAtTime(sampleChapters, 150)?.title, 'Deep Dive');
  assert.equal(ctx.wlFindChapterAtTime(sampleChapters, 500)?.title, 'Economic decline in Appalachia');
  assert.equal(ctx.wlShortQualityLabel('hd1080', '1080p60 HD'), '1080p60');
  assert.equal(ctx.wlShortQualityLabel('hd2160', '2160p 4K'), '2160p');
  assert.equal(ctx.wlShortQualityLabel('hd720', ''), '720p');
  assert.equal(ctx.wlShortQualityLabel('auto', ''), '自动');
  assert.equal(ctx.wlFormatBarSpeed(1), '1.0x');
  assert.equal(ctx.wlFormatBarSpeed(1.25), '1.25x');
  assert.equal(ctx.wlFormatBarSpeed(1.5), '1.5x');

  // Bridge YouTube quality, audio track, and chapter API wiring
  const bridgeSrc = fs.readFileSync(path.join(root, 'bridge.js'), 'utf8');
  assert.ok(
    bridgeSrc.includes('getAvailableQualityData') &&
    bridgeSrc.includes('setPlaybackQualityRange') &&
    bridgeSrc.includes('getAvailableAudioTracks') &&
    bridgeSrc.includes('setAudioTrack') &&
    bridgeSrc.includes('DESCRIPTION_CHAPTERS') &&
    bridgeSrc.includes('msg.type === "set-quality"') &&
    bridgeSrc.includes('msg.type === "set-audio-track"') &&
    bridgeSrc.includes('msg.type === "player-state-get"'),
    'bridge.js should expose YouTube quality, audio track, and chapter controls',
  );

  // 2. Settings schema default & normalization for bottomControls
  const schemaSrc = fs.readFileSync(path.join(root, 'src/shared/settings-schema.js'), 'utf8')
    .replaceAll('{{DEFAULTS_VAR}}', 'DEFAULTS')
    .replaceAll('{{NORM_FN}}', 'normSettings')
    .replaceAll('{{SAN_FN}}', 'sanitizeSettings')
    .replaceAll('{{CLAMP_FN}}', 'clampNum')
    .replaceAll('{{HEX_FN}}', 'normHex')
    .replaceAll('{{FONT_FN}}', 'normFont');
  const sCtx = vm.createContext({ WL_DEFAULT_TTS: { provider: 'volcengine' }, wlNormalizeTts: (t) => t || {}, wlSanitizeTts: (t) => t || {} });
  vm.runInContext(schemaSrc, sCtx);
  assert.equal(sCtx.DEFAULTS.bottomControls, true, 'bottomControls should default to true');
  assert.equal(sCtx.normSettings({}).bottomControls, true);
  assert.equal(sCtx.normSettings({ bottomControls: false }).bottomControls, false);

  // 3. Built bundles wire WlVideoControlBar, margin reservation, YouTube native peek, Demo controls toggle, and Options switch
  for (const file of ['content.js', 'demo.js']) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    assert.ok(src.includes('function WlVideoControlBar('), `${file} should bundle WlVideoControlBar`);
    assert.ok(src.includes('.wl-video-bar {'), `${file} should bundle player-video-bar.css`);
    assert.ok(src.includes('wordlight-bottom-controls') && src.includes('wordlight-native-peek'), `${file} should toggle bottom-controls & native-peek layout classes`);
    assert.ok(src.includes('.ytp-chrome-bottom,.ytp-gradient-bottom'), `${file} should hide YouTube native bottom bar when bottom controls are active`);
    assert.ok(src.includes('bottomControls:!0') && src.includes('bottomControls:!1'), `${file} appearance popover should toggle bottomControls`);
    assert.ok(
      src.includes('wl-vb-quality-btn') &&
      src.includes('wl-vb-pop-quality') &&
      src.includes('wl-vb-pop-speed') &&
      src.includes('wl-vb-pop-chapters') &&
      src.includes('wl-vb-autoplay') &&
      src.includes('requestPictureInPicture') &&
      src.includes('ytp-miniplayer-button'),
      `${file} bottom bar should include quality, speed, chapters, autoplay, PiP, and miniplayer controls`,
    );
  }
  const dm = fs.readFileSync(path.join(root, 'demo.js'), 'utf8');
  assert.ok(dm.includes('e.video.controls=!hide'), 'demo.js should hide native video controls when bottom bar is active');
  const ap = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  assert.ok(ap.includes('底置独立播放控制栏') && ap.includes('bottomControls:d'), 'app.js Options should include bottomControls toggle');
});

test('bridge.js exposes YouTube quality switching, multi-audio track switching, and chapters (markers + description fallback)', async () => {
  const bridgeSrc = fs.readFileSync(path.join(root, 'bridge.js'), 'utf8');
  const posted = [];
  const listeners = new Map();
  let curQ = 'hd720';
  let curRange = null;
  let curAudioIdx = 0;
  const audioObjs = [
    { meta: { id: 'en-orig', name: 'English original', isDefault: true, isAutoDubbed: false } },
    { meta: { id: 'zh-dub', name: 'Chinese (auto-dubbed)', isDefault: false, isAutoDubbed: true } },
  ];
  const mockPlayer = {
    classList: { contains: () => false },
    getAvailableQualityData: () => [
      { quality: 'hd2160', qualityLabel: '2160p 4K', isPlayable: true },
      { quality: 'hd1080', qualityLabel: '1080p60 HD', isPlayable: true },
      { quality: 'hd720', qualityLabel: '720p HD', isPlayable: true },
      { quality: 'hd1080', qualityLabel: '1080p Premium', isPlayable: false },
    ],
    getPlaybackQuality: () => curQ,
    getPlaybackQualityLabel: () => ({ hd2160: '2160p 4K', hd1080: '1080p60 HD', hd720: '720p HD' }[curQ] || ''),
    setPlaybackQualityRange: (min, max) => { curRange = [min, max]; },
    setPlaybackQuality: (q) => { curQ = q === 'default' ? 'hd720' : q; },
    getAvailableAudioTracks: () => audioObjs,
    getAudioTrack: () => audioObjs[curAudioIdx],
    setAudioTrack: (t) => { const idx = audioObjs.indexOf(t); if (idx >= 0) curAudioIdx = idx; },
    getPlayerResponse: () => ({
      videoDetails: {
        videoId: 'vidQ123',
        title: 'Test Video',
        author: 'Channel',
        shortDescription: '0:00 Intro\n2:15 Core Idea\n7:45 Economic decline in Appalachia',
      },
    }),
    addEventListener() {},
  };
  const winObj = {
    location: { href: 'https://www.youtube.com/watch?v=vidQ123', origin: 'https://www.youtube.com' },
    fetch: async () => ({ ok: false, clone: () => ({ text: async () => '' }) }),
    postMessage: (data) => posted.push(data),
    addEventListener: (ev, fn) => listeners.set(ev, fn),
    ytInitialData: {
      currentVideoEndpoint: { watchEndpoint: { videoId: 'vidQ123' } },
      playerOverlays: {
        playerOverlayRenderer: {
          decoratedPlayerBarRenderer: {
            decoratedPlayerBarRenderer: {
              playerBar: {
                multiMarkersPlayerBarRenderer: {
                  markersMap: [
                    {
                      key: 'DESCRIPTION_CHAPTERS',
                      value: {
                        chapters: [
                          { chapterRenderer: { title: { simpleText: 'Intro' }, timeRangeStartMillis: '0' } },
                          { chapterRenderer: { title: { simpleText: 'Economic decline in Appalachia' }, timeRangeStartMillis: '465000' } },
                        ],
                      },
                    },
                  ],
                },
              },
            },
          },
        },
      },
    },
  };
  const ctx = vm.createContext({
    window: winObj,
    location: winObj.location,
    document: {
      title: 'Test Video - YouTube',
      querySelector: (sel) => (sel === '#movie_player' ? mockPlayer : null),
      addEventListener() {},
    },
    XMLHttpRequest: class { open() {} },
    URL,
    TextDecoder,
    performance: { getEntriesByType: () => [] },
    setTimeout,
    clearTimeout,
  });
  vm.runInContext(bridgeSrc, ctx);

  const sendExt = (data) =>
    listeners.get('message')?.({ source: winObj, origin: 'https://www.youtube.com', data: { source: 'wordlight:extension', ...data } });

  // 1. Query initial player-state
  sendExt({ type: 'player-state-get' });
  const initState = posted.filter((m) => m.type === 'player-state').at(-1);
  assert.ok(initState, 'should post player-state');
  assert.deepEqual(Array.from(initState.qualities, (q) => q.quality), ['hd2160', 'hd1080', 'hd720', 'auto']);
  assert.equal(initState.qualities[0].badge, '4K');
  assert.equal(initState.qualities[1].badge, 'HD');
  assert.equal(initState.currentQuality, 'hd720');
  assert.equal(initState.qualityAuto, true);
  assert.equal(initState.audioTracks.length, 2);
  assert.equal(initState.audioTracks[1].isAutoDubbed, true);
  assert.equal(initState.activeAudioId, 'en-orig');
  assert.equal(initState.chapters.length, 2);
  assert.equal(initState.chapters[1].start, 465);
  assert.equal(initState.chapters[1].title, 'Economic decline in Appalachia');

  // 2. Switch quality to 1080p manually, then back to auto
  sendExt({ type: 'set-quality', quality: 'hd1080' });
  assert.deepEqual(curRange, ['hd1080', 'hd1080']);
  assert.equal(curQ, 'hd1080');
  sendExt({ type: 'player-state-get' });
  const qState = posted.filter((m) => m.type === 'player-state').at(-1);
  assert.equal(qState.currentQuality, 'hd1080');
  assert.equal(qState.qualityAuto, false);

  sendExt({ type: 'set-quality', quality: 'auto' });
  assert.deepEqual(curRange, ['tiny', 'highres']);
  sendExt({ type: 'player-state-get' });
  assert.equal(posted.filter((m) => m.type === 'player-state').at(-1).qualityAuto, true);

  // 3. Switch audio track
  sendExt({ type: 'set-audio-track', index: 1 });
  assert.equal(curAudioIdx, 1);
  sendExt({ type: 'player-state-get' });
  assert.equal(posted.filter((m) => m.type === 'player-state').at(-1).activeAudioId, 'zh-dub');

  // 4. Fallback to description chapters when ytInitialData markers are absent
  winObj.ytInitialData = null;
  sendExt({ type: 'player-state-get' });
  const descChapters = posted.filter((m) => m.type === 'player-state').at(-1).chapters;
  assert.equal(descChapters.length, 3);
  assert.equal(descChapters[1].start, 135);
  assert.equal(descChapters[2].title, 'Economic decline in Appalachia');
});

test('stability guards: no autoTranslate retry storm, stable transcript memo callbacks, scroll-safe geometry, and batched cache migration', () => {
  for (const file of ['content.js', 'demo.js']) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    assert.ok(src.includes('if(hadError||gotCount===0)return;'), `${file} must stop auto-chaining on error or empty translation batch`);
    assert.ok(src.includes('wlTrSkipped'), `${file} must track skipped cues so autoTranslate never loops on untranslatable cues`);
    assert.ok(src.includes('let wlToggleCueLoop=(0,w.useCallback)'), `${file} must memoize onToggleLoop to preserve WlTranscriptRow React.memo`);
    assert.ok(src.includes('sig!==this.lastLayoutSig'), `${file} layout manager must only dispatch resize when layout dimensions actually change`);
  }
  const bg = fs.readFileSync(path.join(root, 'background.js'), 'utf8');
  assert.ok(bg.includes('async setMany(') && bg.includes('this.store.setMany(batch)'), 'background.js should batch legacy cache migration into a single storage.set');
});
