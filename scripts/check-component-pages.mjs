// Checks that every component page follows components/TEMPLATE.md: an Overview ("When to use"), an Accessibility
// section, and no internal build notes. Run: npm run lint:docs
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { COMPONENT_GROUPS } from '../docs/registry.js';

const problems = [];
const ids = COMPONENT_GROUPS.flatMap((g) => g.items.filter((i) => i.md).map((i) => i.id));
for (const id of ids) {
  const path = `components/${id}/README.md`;
  if (!existsSync(path)) { problems.push(`${id}: no README`); continue; }
  const headings = readFileSync(path, 'utf8').split('\n').filter((l) => l.startsWith('## ')).map((l) => l.slice(3).trim());
  if (!headings.some((h) => /^when to use/i.test(h))) problems.push(`${id}: missing "## When to use" (the Overview tab)`);
  if (!headings.some((h) => /^accessibility/i.test(h))) problems.push(`${id}: missing "## Accessibility"`);
  if (!headings.some((h) => /^(usage|content|rules|guidelines)/i.test(h))) problems.push(`${id}: no Guidelines section (Usage, Content or Rules)`);
  headings.filter((h) => /^(files|definition of done)/i.test(h)).forEach((h) => problems.push(`${id}: "${h}" belongs in components/STATUS.md`));
}
if (problems.length) { console.error(problems.map((p) => `✗ ${p}`).join('\n')); process.exit(1); }
console.log(`✓ ${ids.length} component pages follow the structure.`);
