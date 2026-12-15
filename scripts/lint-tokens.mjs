// Checks that components only use THEME roles, never raw values or primitives.
// Run: npm run lint:tokens        (exits with an error if it finds a problem)
//
// In design terms: a component that says "#725AC1" or "violet 600" breaks white-labelling,
// because switching theme can't reach it. It must say "background/primary" instead.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOTS = ['components'];
const EXT = /\.(css|scss|js|jsx|ts|tsx|html)$/;
const palettes = Object.keys(JSON.parse(readFileSync('tokens/source/palettes.json', 'utf8')).palettes);

const RULES = [
  { name: 'raw color', re: /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(|\boklch\(/g,
    fix: 'use a theme color role, e.g. var(--color-background-primary)' },
  { name: 'primitive color', re: new RegExp(`--color-(${[...palettes, 'feedback', 'white', 'dataviz'].join('|')})-`, 'g'),
    fix: 'use the role it plays (background/text/border), not the palette color' },
  { name: 'primitive spacing/radius', re: /var\(--(space|radius)-\d+\)/g,
    fix: 'use a role, e.g. var(--space-inset-md) or var(--radius-card)' },
];

function files(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : EXT.test(f) ? [p] : [];
  });
}

const all = ROOTS.flatMap(files);
const problems = [];
for (const file of all) {
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    if (line.includes('lint-tokens-ignore')) return;
    for (const r of RULES) for (const m of line.matchAll(r.re)) problems.push(`${file}:${i + 1}  ${r.name} "${m[0]}" → ${r.fix}`);
  });
}

if (problems.length) {
  console.error(problems.join('\n') + `\n\n✗ ${problems.length} problem(s) in ${all.length} file(s).`);
  process.exit(1);
}
console.log(`✓ ${all.length} component file(s) checked, only theme roles used.`);
