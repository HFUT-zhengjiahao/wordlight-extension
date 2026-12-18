#!/usr/bin/env node
/**
 * Wordlight Production Extension Packager
 *
 * 1. Runs `scripts/build.cjs` to ensure all bundles are fresh from `src/`.
 * 2. Copies ONLY Chrome runtime files into `dist/` (excludes `src/`, `docs/`,
 *    `tests/`, `scripts/`, `package.json`, `.gitignore`, and markdown guides).
 * 3. Prints an accurate size breakdown of `dist/`.
 */
const fs = require("node:fs");
const path = require("node:path");
const { buildAll } = require("./build.cjs");

const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");

const RUNTIME_FILES = [
  "manifest.json",
  "LICENSE",
  "THIRD_PARTY_NOTICES.md",
  "app.html",
  "app.css",
  "app.js",
  "background.js",
  "bridge.js",
  "content.js",
  "page-translate.js",
  "demo.html",
  "demo.css",
  "demo.js",
  "demo-cues.json",
  "fonts.css",
  "popup.html",
  "popup.css",
  "popup.js",
];

const RUNTIME_DIRS = ["assets", "dictionary", "fonts", "icons", "licenses"];

function copyRecursive(src, dest) {
  const st = fs.statSync(src);
  if (st.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const ent of fs.readdirSync(src, { withFileTypes: true })) {
      if (ent.name === ".DS_Store") continue;
      copyRecursive(path.join(src, ent.name), path.join(dest, ent.name));
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

function dirSize(dir) {
  let total = 0;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    total += ent.isDirectory() ? dirSize(full) : fs.statSync(full).size;
  }
  return total;
}

function packageDist() {
  buildAll();
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });

  for (const file of RUNTIME_FILES) {
    const src = path.join(ROOT, file);
    if (!fs.existsSync(src)) throw new Error(`Missing runtime file: ${file}`);
    fs.copyFileSync(src, path.join(DIST, file));
  }

  for (const dir of RUNTIME_DIRS) {
    const src = path.join(ROOT, dir);
    if (!fs.existsSync(src)) throw new Error(`Missing runtime directory: ${dir}`);
    copyRecursive(src, path.join(DIST, dir));
  }

  const totalBytes = dirSize(DIST);
  console.log(`\nPackaged clean Chrome extension into dist/ (${(totalBytes / 1024 / 1024).toFixed(2)} MB):`);
  for (const dir of RUNTIME_DIRS) {
    const sz = dirSize(path.join(DIST, dir));
    console.log(`  dist/${dir.padEnd(12)} ${(sz / 1024).toFixed(1).padStart(8)} KB`);
  }
  const topFilesSz = RUNTIME_FILES.reduce((acc, f) => acc + fs.statSync(path.join(DIST, f)).size, 0);
  console.log(`  dist/(root files) ${(topFilesSz / 1024).toFixed(1).padStart(8)} KB`);
}

if (require.main === module) {
  packageDist();
}

module.exports = { packageDist };
