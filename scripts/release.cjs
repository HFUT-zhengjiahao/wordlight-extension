#!/usr/bin/env node
/**
 * Wordlight One-Command Release Helper
 *
 * Usage:
 *   node scripts/release.cjs 1.0.1          # bump version, build, test, commit & tag locally
 *   node scripts/release.cjs 1.0.1 --push   # same + push main & tag to trigger GitHub Release
 */
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const ROOT = path.resolve(__dirname, "..");
const args = process.argv.slice(2);
const shouldPush = args.includes("--push");
const rawVersion = args.find(a => !a.startsWith("--"));

if (!rawVersion || !/^\d+\.\d+\.\d+$/.test(rawVersion.replace(/^v/i, ""))) {
  console.error("Usage: npm run release -- <version> [--push]   (e.g. npm run release -- 1.0.1 --push)");
  process.exit(1);
}

const version = rawVersion.replace(/^v/i, "");
const tag = `v${version}`;

function run(cmd, cmdArgs) {
  execFileSync(cmd, cmdArgs, { cwd: ROOT, stdio: "inherit" });
}

function updateJsonVersion(relPath) {
  const full = path.join(ROOT, relPath);
  const raw = fs.readFileSync(full, "utf8");
  const updated = raw.replace(/"version":\s*"[^"]+"/, `"version": "${version}"`);
  if (raw === updated && !raw.includes(`"version": "${version}"`)) {
    throw new Error(`Could not update version in ${relPath}`);
  }
  fs.writeFileSync(full, updated, "utf8");
}

updateJsonVersion("manifest.json");
updateJsonVersion("package.json");

console.log(`\nBumped manifest.json and package.json to ${version}. Running full check...`);
run("npm", ["run", "check"]);

run("git", ["add", "manifest.json", "package.json", "background.js", "content.js", "page-translate.js", "demo.js", "app.js", "popup.js", "demo.css", "app.css", "popup.css"]);
const status = execFileSync("git", ["status", "--porcelain"], { cwd: ROOT, encoding: "utf8" }).trim();
if (status) {
  run("git", ["commit", "-m", `chore(release): ${tag}`]);
}

try {
  run("git", ["tag", "-a", tag, "-m", `Wordlight ${tag}`]);
} catch {
  console.error(`Tag ${tag} already exists.`);
  process.exit(1);
}

if (shouldPush) {
  run("git", ["push", "origin", "main", "--follow-tags"]);
  console.log(`\nPushed ${tag}! GitHub Actions is now building Wordlight-${tag}.zip and publishing the Release.`);
} else {
  console.log(`\nLocal release ${tag} is ready! Run this command to publish:\n  git push origin main --follow-tags`);
}
