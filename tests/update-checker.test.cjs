const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function loadUpdateChecker() {
  const code = fs.readFileSync(
    path.join(__dirname, "..", "src", "shared", "update-checker.js"),
    "utf8"
  );
  const sandbox = {
    URL,
    AbortController,
    setTimeout,
    clearTimeout,
    Date,
    Math,
    Number,
    String,
    Boolean,
    Array,
    Object,
  };
  vm.createContext(sandbox);
  vm.runInContext(
    code +
      "\nthis.__exports = { wlParseSemver, wlCompareSemver, wlSummarizeReleaseNotes, wlParseGithubRelease, wlFormatUpdateState, wlCheckForUpdates, wlDismissUpdate, WL_UPDATE_CHECK_TTL_MS };",
    sandbox
  );
  return sandbox.__exports;
}

function makeMemoryStore(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    async get(k) {
      return map.get(k);
    },
    async set(k, v) {
      map.set(k, v);
    },
  };
}

test("semver parsing and comparison handles v-prefix and prereleases", () => {
  const { wlParseSemver, wlCompareSemver } = loadUpdateChecker();
  assert.deepEqual(JSON.parse(JSON.stringify(wlParseSemver("v1.2.3"))), {
    major: 1,
    minor: 2,
    patch: 3,
    prerelease: [],
  });
  assert.equal(wlCompareSemver("1.0.1", "1.0.0"), 1);
  assert.equal(wlCompareSemver("v1.2.0", "1.1.9"), 1);
  assert.equal(wlCompareSemver("1.0.0", "1.0.0"), 0);
  assert.equal(wlCompareSemver("0.9.9", "1.0.0"), -1);
  assert.equal(wlCompareSemver("1.0.0", "1.0.0-beta.1"), 1);
  assert.equal(wlCompareSemver("1.0.0-beta.2", "1.0.0-beta.1"), 1);
  assert.equal(wlParseSemver("not-a-version"), null);
});

test("release notes summarizer extracts crisp readable bullets", () => {
  const { wlSummarizeReleaseNotes } = loadUpdateChecker();
  const md = `
<!-- comment -->
## 更新内容
- **生词本全面改版**：支持自定义下拉筛选与卡片/列表切换
- 修复网页沉浸翻译在部分站点漏翻的问题 ([PR #12](https://github.com/example/pr/12))
- 优化 \`Option + S\` 单段悬停翻译响应速度
---
| Col | Val |
- 第四条更新说明
- 第五条会被截断省略
`;
  const lines = wlSummarizeReleaseNotes(md, 4);
  assert.equal(lines.length, 4);
  assert.equal(lines[0], "生词本全面改版：支持自定义下拉筛选与卡片/列表切换");
  assert.equal(lines[1], "修复网页沉浸翻译在部分站点漏翻的问题 (PR #12)");
  assert.equal(lines[2], "优化 Option + S 单段悬停翻译响应速度");
  assert.equal(lines[3], "第四条更新说明");
});

test("wlParseGithubRelease prefers Wordlight zip asset and blocks unsafe URLs", () => {
  const { wlParseGithubRelease } = loadUpdateChecker();
  const parsed = wlParseGithubRelease(
    {
      tag_name: "v1.1.0",
      name: "Wordlight v1.1.0",
      html_url: "https://github.com/HFUT-zhengjiahao/wordlight-extension/releases/tag/v1.1.0",
      published_at: "2026-12-20T00:00:00Z",
      body: "- 新增网页双语导出\n- 修复若干细节",
      assets: [
        { name: "checksums.txt", browser_download_url: "https://github.com/HFUT-zhengjiahao/wordlight-extension/releases/download/v1.1.0/checksums.txt" },
        { name: "Wordlight-v1.1.0.zip", browser_download_url: "https://github.com/HFUT-zhengjiahao/wordlight-extension/releases/download/v1.1.0/Wordlight-v1.1.0.zip" },
      ],
    },
    "1.0.0"
  );
  assert.equal(parsed.latestVersion, "1.1.0");
  assert.equal(parsed.hasUpdate, true);
  assert.equal(parsed.assetName, "Wordlight-v1.1.0.zip");
  assert.match(parsed.downloadUrl, /Wordlight-v1\.1\.0\.zip$/);

  const unsafe = wlParseGithubRelease(
    {
      tag_name: "v1.2.0",
      html_url: "javascript:alert(1)",
      assets: [{ name: "Wordlight-v1.2.0.zip", browser_download_url: "https://evil.example/a.zip" }],
    },
    "1.0.0"
  );
  assert.equal(unsafe.releaseUrl, "https://github.com/HFUT-zhengjiahao/wordlight-extension/releases/latest");
  assert.equal(unsafe.downloadUrl, "https://github.com/HFUT-zhengjiahao/wordlight-extension/releases/latest");
});

test("wlCheckForUpdates caches results, respects user dismissal, and re-notifies on newer version", async () => {
  const { wlCheckForUpdates, wlDismissUpdate, WL_UPDATE_CHECK_TTL_MS } = loadUpdateChecker();
  const store = makeMemoryStore();
  let calls = 0;
  let remoteTag = "v1.1.0";
  const fakeFetch = async () => {
    calls++;
    return {
      ok: true,
      status: 200,
      async json() {
        return {
          tag_name: remoteTag,
          name: `Wordlight ${remoteTag}`,
          html_url: `https://github.com/HFUT-zhengjiahao/wordlight-extension/releases/tag/${remoteTag}`,
          body: "- 优化翻译速度",
          assets: [],
        };
      },
    };
  };

  // 1. First check discovers v1.1.0
  const s1 = await wlCheckForUpdates({ currentVersion: "1.0.0", store, fetchImpl: fakeFetch, now: 1000 });
  assert.equal(calls, 1);
  assert.equal(s1.hasUpdate, true);
  assert.equal(s1.shouldNotify, true);

  // 2. Within TTL, uses cache without hitting network
  const s2 = await wlCheckForUpdates({ currentVersion: "1.0.0", store, fetchImpl: fakeFetch, now: 1000 + 60_000 });
  assert.equal(calls, 1);
  assert.equal(s2.fromCache, true);

  // 3. User chooses to dismiss v1.1.0 -> shouldNotify becomes false
  const s3 = await wlDismissUpdate({ currentVersion: "1.0.0", store, version: "1.1.0" });
  assert.equal(s3.hasUpdate, true);
  assert.equal(s3.dismissed, true);
  assert.equal(s3.shouldNotify, false);

  // 4. When v1.2.0 comes out after TTL -> user is notified again!
  remoteTag = "v1.2.0";
  const s4 = await wlCheckForUpdates({
    currentVersion: "1.0.0",
    store,
    fetchImpl: fakeFetch,
    now: 1000 + WL_UPDATE_CHECK_TTL_MS + 1000,
  });
  assert.equal(calls, 2);
  assert.equal(s4.latestVersion, "1.2.0");
  assert.equal(s4.dismissed, false);
  assert.equal(s4.shouldNotify, true);

  // 5. Once user upgrades to 1.2.0 -> hasUpdate & shouldNotify auto-clear
  const s5 = await wlCheckForUpdates({
    currentVersion: "1.2.0",
    store,
    fetchImpl: fakeFetch,
    now: 1000 + WL_UPDATE_CHECK_TTL_MS + 2000,
  });
  assert.equal(s5.hasUpdate, false);
  assert.equal(s5.shouldNotify, false);
});

test("update checker is properly wired in manifest, background, app, and popup bundles", () => {
  const root = path.join(__dirname, "..");
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.json"), "utf8"));
  const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
  assert.equal(manifest.version, pkg.version);
  assert.ok(manifest.host_permissions.includes("https://api.github.com/*"));
  const bg = fs.readFileSync(path.join(root, "background.js"), "utf8");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const popup = fs.readFileSync(path.join(root, "popup.js"), "utf8");
  assert.ok(bg.includes("update:status") && bg.includes("update:check") && bg.includes("update:dismiss"));
  assert.ok(app.includes("WlUpdateBanner") && app.includes("WlUpdateCard"));
  assert.ok(popup.includes("update:status") && popup.includes("update:dismiss"));
  for (const removed of ["demo.html", "demo.js", "demo.css", "demo-cues.json", "assets/demo.mp4", "dist/demo.html", "dist/demo.js", "dist/assets"]) {
    assert.equal(fs.existsSync(path.join(root, removed)), false, `${removed} should be removed`);
  }
});
