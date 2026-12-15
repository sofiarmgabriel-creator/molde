// Shared by every reference scenario: loads the design system's behavior, follows the docs' theme settings
// (or the ones saved in this browser when opened on its own), and tells the docs how tall the page is.
export * from '/components/web/ds.js';
import { applyDisplayFont, applyHeadingTuning } from '/docs/fonts.js';

const KEYS = ['theme', 'mode', 'roundness', 'motion', 'iconStyle', 'surface', 'displayFont', 'headingWeight', 'headingSpacing'];
function apply(s) {
  Object.assign(document.documentElement.dataset, s);
  applyDisplayFont(document, s.displayFont || 'syne');
  applyHeadingTuning(document, s.headingWeight || '600', s.headingSpacing || 'tight');
}
const saved = {};
for (const k of KEYS) { try { const v = localStorage.getItem(`ds-${k}`); if (v) saved[k] = v; } catch { /* private mode */ } }
apply(saved);
window.addEventListener('message', (e) => { if (e.origin === location.origin && e.data?.settings) apply(e.data.settings); });

if (parent !== window) {
  const report = () => parent.postMessage({ type: 'height', h: Math.ceil(document.body.getBoundingClientRect().height) }, location.origin);
  new ResizeObserver(report).observe(document.body);
  // links inside scenarios don't leave the preview
  document.addEventListener('click', (e) => { const a = e.target.closest('a[href]'); if (a && !a.hasAttribute('data-real')) e.preventDefault(); });
}
