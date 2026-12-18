// Builds the docs as a static website for GitHub Pages:  npm run build:pages  (writes _site/)
// GitHub serves this repo at /molde/, not at the root, so every root path the docs use ("/tokens/…", "/docs/…")
// gets the /molde prefix in the copy. The source files stay as they are, so `npm run serve` keeps working.
// BASE=/other node scripts/build-pages.mjs  changes the prefix (BASE= with nothing for a custom domain).
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
// --portfolio writes the docs into the portfolio site instead (…/portfolio-site/molde), so they are published with it.
// Only what the docs load goes there: no plans, research or scripts.
const PORTFOLIO = process.argv.includes('--portfolio');
const OUT = PORTFOLIO ? join(ROOT, '..', 'Web-site', 'portfolio-site', 'molde') : join(ROOT, '_site');
const ONLY = new Set(['docs', 'tokens', 'components', 'build', 'index.html']);
const BASE = process.env.BASE ?? '/molde';
const SKIP = new Set(['.git', '.github', '.claude', 'node_modules', '_site', '.DS_Store', 'figma-plugins']);
const TEXT = new Set(['.html', '.js', '.mjs', '.css', '.md', '.svg']);
const DIRS = 'tokens|components|docs|build|node_modules|research|concept|scripts';
// a root path starts right after a quote, a bracket or url( … and is one of the repo's own folders
const ROOT_PATH = new RegExp(`(["'\`(=])/(${DIRS})(?=[/'"\`)?#]|$)`, 'g');

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });
for (const name of await readdir(ROOT)) if (!SKIP.has(name) && (!PORTFOLIO || ONLY.has(name))) await cp(join(ROOT, name), join(OUT, name), { recursive: true });
// the docs read markdown with the "marked" package: ship only the file they load
await cp(join(ROOT, 'node_modules/marked/lib'), join(OUT, 'node_modules/marked/lib'), { recursive: true });

let changed = 0;
const walk = async (dir) => {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { await walk(p); continue; }
    if (!TEXT.has(extname(e.name)) || p.includes('node_modules')) continue;
    const src = await readFile(p, 'utf8');
    const out = src.replace(ROOT_PATH, (m, pre, dir) => `${pre}${BASE}/${dir}`);
    if (out !== src) { await writeFile(p, out); changed++; }
  }
};
if (BASE) await walk(OUT);
await writeFile(join(OUT, '.nojekyll'), ''); // serve files as they are (no Jekyll processing)
console.log(`Docs written to ${PORTFOLIO ? 'portfolio-site/molde' : '_site'}/ (base "${BASE || '/'}", ${changed} file(s) re-pathed)`);
