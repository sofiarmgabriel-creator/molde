// Copies the built design system into the portfolio site, so the site always uses the latest version.
// Run it after `npm run build`:  npm run sync:portfolio
// What lands in the portfolio:  ds/tokens.css, ds/icons.css and ds/web/ (all components, CSS and JS).
// The portfolio loads ds/tokens.css, ds/icons.css, ds/web/ds.css and the module ds/web/ds.js.
import { cp, rm, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SITE = join(ROOT, '..', 'Web-site', 'portfolio-site');
const OUT = join(SITE, 'ds');

await rm(OUT, { recursive: true, force: true }); // start clean, so deleted components don't linger
await mkdir(OUT, { recursive: true });
await cp(join(ROOT, 'build/web/tokens.css'), join(OUT, 'tokens.css'));
await cp(join(ROOT, 'build/web/icons.css'), join(OUT, 'icons.css'));
await cp(join(ROOT, 'components/web'), join(OUT, 'web'), {
  recursive: true,
  filter: (src) => !src.endsWith('.DS_Store'),
});
console.log(`Design system copied to ${OUT}`);
