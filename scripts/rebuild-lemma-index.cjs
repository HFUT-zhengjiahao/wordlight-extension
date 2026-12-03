const fs = require('node:fs');
const path = require('node:path');
const root = process.argv[2] || path.resolve(__dirname, '..');
const folder = path.join(root, 'dictionary');
const index = JSON.parse(fs.readFileSync(path.join(folder, 'index.json'), 'utf8'));
const source = JSON.parse(fs.readFileSync(path.join(folder, 'meta.json'), 'utf8'));
const forms = new Map();
const add = (form, root) => {
  form = form.toLowerCase().replace(/’/g, "'");
  root = root.toLowerCase().replace(/’/g, "'");
  if (form === root || !Object.hasOwn(index.ranks, root)) return;
  if (!forms.has(form)) forms.set(form, new Set());
  forms.get(form).add(root);
};
for (const file of fs.readdirSync(folder).filter(name => /^[a-z]\.json$/.test(name))) {
  const entries = JSON.parse(fs.readFileSync(path.join(folder, file), 'utf8'));
  for (const [word, row] of Object.entries(entries)) {
    for (const field of row[5].split('/')) {
      const at = field.indexOf(':');
      if (at < 0) continue;
      const kind = field.slice(0, at);
      const values = field.slice(at + 1).split(',').map(value => value.trim()).filter(Boolean);
      if (kind === '0') for (const root of values) add(word, root);
      else if (['p', 'd', 'i', '3', 'r', 't', 's'].includes(kind)) for (const form of values) add(form, word);
    }
  }
}
// Supplement a few standard irregular noun forms absent from exchange data.
// These are morphology rules, not exam-frequency annotations.
for (const [form, lemma] of Object.entries({ axes: 'axis', analyses: 'analysis', bases: 'basis', crises: 'crisis', diagnoses: 'diagnosis', theses: 'thesis' })) add(form, lemma);
index.ambiguities = {};
for (const [form, roots] of [...forms].sort(([a], [b]) => a.localeCompare(b))) {
  const old = index.aliases[form];
  if (old && Object.hasOwn(index.ranks, old)) roots.add(old);
  const candidates = [...roots].sort();
  if (candidates.length > 1) index.ambiguities[form] = candidates;
  else if (!old && candidates.length === 1) index.aliases[form] = candidates[0];
}
index.source = { name: 'ECDICT', revision: source.revision, license: source.license };
index.morphologyVersion = 2;
index.morphologySource = 'ECDICT exchange + Wordlight standard irregular noun forms';
fs.writeFileSync(path.join(folder, 'index.json'), JSON.stringify(index));
console.log(`Morphology index: ${Object.keys(index.ambiguities).length} ambiguous forms; source revision ${source.revision.slice(0, 7)}`);
