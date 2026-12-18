// Moves the internal build notes ("Files" and "Definition of Done") out of every component page, so the docs only
// show what people using the design system need. The notes are kept, in one place: components/STATUS.md.
// Safe to run again: pages that no longer have those sections are left alone.
// Run: node scripts/restructure-components.mjs
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';

const SKIP = new Set(['native', 'utilities']);
const INTERNAL = /^(files|definition of done)/i;
const notes = [];

for (const id of readdirSync('components').filter((d) => existsSync(`components/${d}/README.md`) && !SKIP.has(d)).sort()) {
  const path = `components/${id}/README.md`;
  const lines = readFileSync(path, 'utf8').split('\n');
  const kept = [], moved = [];
  let into = null;
  for (const line of lines) {
    if (line.startsWith('## ')) into = INTERNAL.test(line.slice(3).trim()) ? moved : kept;
    (into ?? kept).push(line);
  }
  if (!moved.length) continue;
  writeFileSync(path, kept.join('\n').replace(/\n+$/, '\n'));
  notes.push(`## ${id}\n\n${moved.join('\n').replace(/^## /gm, '### ').trim()}\n`);
}

if (notes.length) {
  const head = `# Component build status\n\nInternal notes for whoever builds Molde: where each component's code lives and what is left to finish. They used to sit at the end of every component page in the docs; they are kept here so nothing is lost, and the docs only show what people who use the system need.\n\n`;
  const old = existsSync('components/STATUS.md') ? readFileSync('components/STATUS.md', 'utf8').replace(head, '') : '';
  writeFileSync('components/STATUS.md', head + old + notes.join('\n'));
}
console.log(`Moved the build notes of ${notes.length} component pages to components/STATUS.md`);
