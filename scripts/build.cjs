#!/usr/bin/env node
/**
 * Wordlight Zero-Dependency Modular Build Pipeline
 *
 * Compiles single-source modules from `src/shared/`, `src/player/`, and `src/styles/`
 * into the extension JS and CSS bundles via `src/entries/*.template.*`,
 * then syntax-checks every generated JS bundle with `node --check`.
 */
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");

const TARGETS = [
  { template: "entries/background.template.js", out: "background.js", isJs: true, esm: true },
  { template: "entries/content.template.js", out: "content.js", isJs: true, esm: false },
  { template: "entries/page-translate.template.js", out: "page-translate.js", isJs: true, esm: false },
  { template: "entries/demo.template.js", out: "demo.js", isJs: true, esm: true },
  { template: "entries/app.template.js", out: "app.js", isJs: true, esm: true },
  { template: "entries/popup.template.js", out: "popup.js", isJs: true, esm: true },
  { template: "entries/demo.template.css", out: "demo.css", isJs: false },
  { template: "entries/app.template.css", out: "app.css", isJs: false },
  { template: "entries/popup.template.css", out: "popup.css", isJs: false },
];

const INCLUDE_RE = /\/\*\s*@include\s+([^\s*]+)(?:\s+(\{[\s\S]*?\}))?\s*\*\//g;

// One palette definition for page CSS, Shadow DOM, previews and translation controls.
function renderPalettes(palettes, surface) {
  const themes = Object.entries(palettes);
  if (surface === "hud") {
    return "const WL_PT_ACCENTS = " + JSON.stringify(Object.fromEntries(themes.map(([id,p]) =>
      [id, {light:"#"+p.light.accent, dark:"#"+p.dark.accent, soft:"#"+p.light.wash}]))) + ";";
  }
  if (!["wl","dm","app","pop"].includes(surface)) throw new Error("Unknown palette surface");
  const host = surface === "wl" ? ".wordlight-ui" : "html";
  const attr = (name, value) => "[data-" + name + "=" +
    (["dm","wl"].includes(surface) ? "'"+value+"'" : value) + "]";
  return themes.flatMap(([id, p]) => ["light","dark"].map(mode => {
    const colors = p[mode];
    const scope = host + (mode === "dark" ? attr("theme","dark") : "");
    const selectors = [scope + attr("palette",id)];
    if (id === "cobalt") selectors.unshift(scope);
    const vars = {...colors, "accent-ink":mode === "dark" ? "101c25" : "ffffff"};
    return selectors.join(", ") + " {\n" + Object.entries(vars)
      .map(([key,value]) => "  --"+surface+"-"+key+": #"+value+";").join("\n") + "\n}";
  })).join("\n");
}

function renderModule(relPath, bindingsJson) {
  const fullPath = path.join(SRC, relPath);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing source module: src/${relPath}`);
  }
  let code = fs.readFileSync(fullPath, "utf8").trimEnd();
  if (bindingsJson) {
    const bindings = JSON.parse(bindingsJson);
    if (relPath === "shared/palettes.json") return renderPalettes(JSON.parse(code), bindings.surface);
    for (const [key, value] of Object.entries(bindings)) {
      const token = `{{${key}}}`;
      if (!code.includes(token)) {
        throw new Error(`Unused binding {{${key}}} for src/${relPath}`);
      }
      code = code.split(token).join(String(value));
    }
  }
  const leftover = code.match(/\{\{[A-Z0-9_]+\}\}/g);
  if (leftover) {
    throw new Error(`Unresolved binding(s) ${[...new Set(leftover)].join(", ")} in src/${relPath}`);
  }
  return code;
}

function buildAll({ silent = false } = {}) {
  const t0 = Date.now();
  const stats = [];

  for (const target of TARGETS) {
    const tplPath = path.join(SRC, target.template);
    if (!fs.existsSync(tplPath)) {
      throw new Error(`Missing entry template: src/${target.template}`);
    }
    const tpl = fs.readFileSync(tplPath, "utf8");
    let includeCount = 0;
    const built = tpl.replace(INCLUDE_RE, (_, relPath, bindingsJson) => {
      includeCount++;
      return renderModule(relPath, bindingsJson);
    });

    const outPath = path.join(ROOT, target.out);
    fs.writeFileSync(outPath, built, "utf8");

    if (target.isJs) {
      execFileSync(process.execPath, ["--check", outPath], { stdio: "pipe" });
      if (target.esm) {
        execFileSync(process.execPath, ["--input-type=module", "--check"], {
          input: built,
          stdio: ["pipe", "pipe", "pipe"],
        });
      }
    }
    stats.push({
      out: target.out,
      includes: includeCount,
      kb: (Buffer.byteLength(built, "utf8") / 1024).toFixed(1),
    });
  }

  const ms = Date.now() - t0;
  if (!silent) {
    console.log(`Wordlight build complete in ${ms}ms:`);
    for (const s of stats) {
      console.log(`  ${s.out.padEnd(15)} ${String(s.kb).padStart(7)} KB  (${s.includes} shared modules)`);
    }
  }
  return { ms, stats };
}

if (require.main === module) {
  buildAll();
}

module.exports = { buildAll };
