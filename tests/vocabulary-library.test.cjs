const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.resolve(__dirname, "..");

function loadHelpers() {
  const src = fs.readFileSync(path.join(ROOT, "src/shared/vocabulary-helpers.js"), "utf8");
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(src, ctx);
  return ctx;
}

function loadWordValidator() {
  const bg = fs.readFileSync(path.join(ROOT, "background.js"), "utf8");
  const match = bg.match(/function y\(t\)\{[\s\S]*?\.includes\(r\.source\.platform\)\)\}/);
  assert.ok(match, "expected word validator y(t) in background.js");
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(match[0], ctx);
  return ctx.y;
}

test("wlCleanSentence strips subtitle speaker arrows and normalizes whitespace", () => {
  const { wlCleanSentence } = loadHelpers();
  assert.equal(
    wlCleanSentence(">> What they've essentially built is a rudimentary"),
    "What they've essentially built is a rudimentary"
  );
  assert.equal(
    wlCleanSentence("  >>> — Hello\nworld   again  "),
    "Hello world again"
  );
  assert.equal(wlCleanSentence("Sheer distance matters."), "Sheer distance matters.");
  assert.equal(wlCleanSentence(""), "");
});

test("wlNormalizePhonetic strips outer slashes and brackets cleanly", () => {
  const { wlNormalizePhonetic } = loadHelpers();
  assert.equal(wlNormalizePhonetic("/ruːdɪˈmentəri/"), "ruːdɪˈmentəri");
  assert.equal(wlNormalizePhonetic(" [ʃɪə] "), "ʃɪə");
  assert.equal(wlNormalizePhonetic("'stretʃɪŋ"), "'stretʃɪŋ");
  assert.equal(wlNormalizePhonetic(" / "), "");
});

test("wlFormatDefinition prioritizes everyday POS lines over niche domain tags", () => {
  const { wlFormatDefinition } = loadHelpers();
  const mixed = wlFormatDefinition("[机] 伸展作业，锻伸作业\nv. 伸展，拉长；竭尽全力\nn. 伸展，拉伸");
  assert.equal(mixed.primary.pos, "v.");
  assert.equal(mixed.primary.isDomain, false);
  assert.equal(mixed.secondary.pos, "n.");
  assert.equal(mixed.lines[2].pos, "[机]");
  assert.equal(mixed.lines[2].isDomain, true);

  const domainOnly = wlFormatDefinition("[机] 伸展作业，锻伸作业");
  assert.equal(domainOnly.primary.pos, "[机]");
  assert.equal(domainOnly.primary.text, "伸展作业，锻伸作业");
  assert.equal(domainOnly.primary.isDomain, true);
});

test("wlSplitHighlightParts highlights exact words, inflections, and phrases without partial-word false positives", () => {
  const { wlSplitHighlightParts } = loadHelpers();

  const exact = wlSplitHighlightParts("The sheer distance is hard to imagine.", "sheer", "sheer");
  assert.deepEqual(
    Array.from(exact.filter((p) => p.hit).map((p) => p.text)),
    ["sheer"]
  );

  const inflected = wlSplitHighlightParts("Now obviously that's stretching at a full conversation.", "stretch", "stretching");
  assert.deepEqual(
    Array.from(inflected.filter((p) => p.hit).map((p) => p.text)),
    ["stretching"]
  );

  const phrase = wlSplitHighlightParts("We eventually figured out the root cause.", "figure out", "figure out");
  assert.deepEqual(
    Array.from(phrase.filter((p) => p.hit).map((p) => p.text)),
    ["figured out"]
  );

  const noPartial = wlSplitHighlightParts("We will learn about sheer scale.", "ear", "ear");
  assert.deepEqual(
    Array.from(noPartial.filter((p) => p.hit)),
    []
  );
});

test("wlFormatReviewHint accurately categorizes known, ignored, due, and scheduled words", () => {
  const { wlFormatReviewHint } = loadHelpers();
  const now = 1_700_000_000_000;

  assert.equal(wlFormatReviewHint({ status: "known" }, now).state, "known");
  assert.equal(wlFormatReviewHint({ status: "ignored" }, now).state, "ignored");

  const due = wlFormatReviewHint({ status: "learning", nextReviewAt: now - 1000 }, now);
  assert.equal(due.due, true);
  assert.equal(due.label, "待复习");

  const soon = wlFormatReviewHint({ status: "learning", nextReviewAt: now + 3 * 36e5 }, now);
  assert.equal(soon.due, false);
  assert.match(soon.label, /3 小时后复习/);

  const later = wlFormatReviewHint({ status: "learning", nextReviewAt: now + 3 * 864e5 }, now);
  assert.equal(later.due, false);
  assert.match(later.label, /3 天后复习/);
});

test("wlBuildManualWord produces schema-valid words passing storage validator", () => {
  const { wlBuildManualWord } = loadHelpers();
  const validate = loadWordValidator();
  const now = 1_700_000_000_000;

  const bare = wlBuildManualWord(
    { word: "Ubiquitous", phonetic: "/juːˈbɪkwɪtəs/", definition: "adj. 无处不在的" },
    now
  );
  assert.equal(validate(bare), true);
  assert.equal(bare.id, "ubiquitous");
  assert.equal(bare.phonetic, "juːˈbɪkwɪtəs");
  assert.equal(bare.contexts.length, 0);

  const phraseWithCtx = wlBuildManualWord(
    {
      word: "figure out",
      definition: "v. 弄明白，想出",
      sentence: "Let's figure out what went wrong.",
      translation: "咱们弄清楚哪里出了问题。",
      tags: "口语, 高频",
    },
    now
  );
  assert.equal(validate(phraseWithCtx), true);
  assert.ok(phraseWithCtx.tags.includes("短语"));
  assert.ok(phraseWithCtx.tags.includes("口语"));
  assert.equal(phraseWithCtx.contexts.length, 1);
  assert.equal(phraseWithCtx.contexts[0].source.platform, "demo");

  assert.throws(() => wlBuildManualWord({ word: "   " }, now));
});

test("wlBuildCsv exports UTF-8 BOM CSV with clean sentences and proper quoting", () => {
  const { wlBuildCsv } = loadHelpers();
  const csv = wlBuildCsv([
    {
      lemma: "rudimentary",
      phonetic: "/ruːdɪˈmentəri/",
      status: "learning",
      definition: "a. 基本的, 初步的",
      contexts: [
        {
          sentence: '>> "What they built" is rudimentary.',
          translation: "他们搭建的是初步版本。",
          source: { title: "Lightning in a Bottle" },
        },
      ],
      tags: ["科技", "高频"],
      notes: "记住 root",
      reviewCount: 2,
    },
  ]);
  assert.ok(csv.startsWith("\uFEFFWord,Phonetic,Status,"));
  assert.ok(!csv.includes(">> "));
  assert.ok(csv.includes('"""What they built"" is rudimentary."'));
  assert.ok(csv.includes('"科技, 高频"'));
});

test("built app bundles and dist stay synced with redesigned library, drawer, and review studio", () => {
  const appJs = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
  const appCss = fs.readFileSync(path.join(ROOT, "app.css"), "utf8");
  const distAppJs = fs.readFileSync(path.join(ROOT, "dist/app.js"), "utf8");
  const distAppCss = fs.readFileSync(path.join(ROOT, "dist/app.css"), "utf8");

  assert.equal(appJs, distAppJs);
  assert.equal(appCss, distAppCss);

  assert.ok(appJs.includes("wl-lib-overview"));
  assert.ok(appJs.includes("wl-drawer word-drawer"));
  assert.ok(appJs.includes("wl-review review-modal"));
  assert.ok(appJs.includes("wl-lib-add-modal"));
  assert.ok(appJs.includes("遮词自测"));
  assert.ok(appJs.includes("wordlight-vocabulary.csv"));

  assert.ok(appCss.includes(".wl-lib-grid"));
  assert.ok(appCss.includes(".wl-lib-quote-en"));
  assert.ok(appCss.includes(".wl-drawer.word-drawer"));
  assert.ok(appCss.includes(".wl-review.review-modal"));
});
