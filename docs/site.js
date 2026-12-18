// The docs site: navigation, pages with Material-style tabs, theme settings and sandboxes.
// Content comes from the Markdown docs (components/<name>/README.md and docs/styles/*.md), so there's one source.
import { marked } from '/node_modules/marked/lib/marked.esm.js';
import { FOUNDATIONS, STYLES, COMPONENT_GROUPS, PLANNED, TAB_OF_HEADING, SCENARIOS, MOTION } from './registry.js';
import { SANDBOXES } from './sandboxes.js';
import { renderSpecimens } from './specimens.js';
import { enhanceAll } from '/components/web/button/button.js';
import { enhanceSearch } from '/components/web/forms/search.js';
import { enhanceSegmented } from '/components/web/navigation/segmented.js';
import { DISPLAY_FONTS, applyDisplayFont, applyHeadingTuning } from './fonts.js';
import { reduced, timing, flowHighlight, reveal } from './liquid.js';

const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const main = $('#main');
const drawer = $('#drawer');
const scrim = $('#scrim');

/* ---------- Theme settings (shared by the site and every sandbox) ---------- */
const DEFAULTS = { theme: 'solar', mode: 'light', roundness: 'round', motion: 'liquid', iconStyle: 'outline', surface: 'theme', displayFont: 'syne', headingWeight: '600', headingSpacing: 'tight' };
const store = {
  get: (k) => { try { return localStorage.getItem(`ds-${k}`); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(`ds-${k}`, v); } catch { /* private mode */ } },
};
const settings = {};
const form = $('#settings');
form.elements.displayFont.innerHTML = DISPLAY_FONTS.map((f) => `<option value="${f.id}">${f.name}</option>`).join('');
for (const k of Object.keys(DEFAULTS)) {
  settings[k] = store.get(k) || DEFAULTS[k];
  if (k === 'motion' && !['liquid', 'crisp', 'playful'].includes(settings[k])) settings[k] = DEFAULTS[k]; // saved names from before the three styles
  if (k === 'surface' && settings[k] === 'flat') settings[k] = 'theme'; // "Flat (default)" is the same look as a saved "flat"
  form.elements[k].value = settings[k];
}
function applySettings() {
  Object.assign(document.documentElement.dataset, settings);
  applyDisplayFont(document, settings.displayFont);
  applyHeadingTuning(document, settings.headingWeight, settings.headingSpacing);
  const dark = settings.mode === 'dark';
  document.querySelectorAll('iframe[data-sandbox]').forEach((f) => f.contentWindow?.postMessage({ type: 'theme', settings }, location.origin));
}
const onSetting = (e) => { settings[e.target.name] = e.target.value; store.set(e.target.name, e.target.value); applySettings(); };
form.addEventListener('change', onSetting);
$('#modeToggle').addEventListener('change', onSetting); // in the panel's header, outside the form, so its events don't reach it
applySettings();
window.dsSetSetting = (k, v) => { if (k === 'surface' && v === 'flat') v = 'theme'; /* Flat is the default entry in the list */ settings[k] = v; store.set(k, v); form.elements[k].value = v; applySettings(); };
window.dsSetDisplayFont = (id) => window.dsSetSetting('displayFont', id);
window.dsSettings = settings;
// Some browsers put a dropdown's old value back after a reload or when coming back to the tab; the saved or default value wins
addEventListener('pageshow', () => { for (const k of Object.keys(DEFAULTS)) form.elements[k].value = settings[k]; });
// Choices are remembered on this browser; this puts every setting back to its default
$('#resetSettings').addEventListener('click', () => {
  for (const k of Object.keys(DEFAULTS)) { window.dsSetSetting(k, DEFAULTS[k]); try { localStorage.removeItem(`ds-${k}`); } catch { /* private mode */ } }
});

/* ---------- Navigation: Material 3 rail + drawer ---------- */
// The rail holds the sections (Home, Styles, Components…). Hovering or pressing one slides out the
// drawer with its pages. Parents (groups) have a caret; their pages are indented under them.
const link = (href, text, cls = '') => `<a class="drawer-item ${cls}" href="${href}">${esc(text)}</a>`;
function buildNav() {
  // Foundations: one alphabetical list, like Apple's. Motion keeps its pages nested under it.
  const found = [...FOUNDATIONS.filter((f) => f.id !== 'page-building').map((f) => ({ t: f.title, href: `#/foundations/${f.id}` })),
    ...STYLES.map((x) => ({ t: x.title, href: `#/styles/${x.id}` })), { t: MOTION.title, href: '#/motion/overview', kids: true }]
    .sort((x, y) => x.t.localeCompare(y.t));
  $('[data-panel="foundations"]', drawer).innerHTML = `<p class="drawer-title">Foundations</p>
    ${found.map((f) => link(f.href, f.t) + (f.kids ? MOTION.pages.slice(1).map((p) => link(`#/motion/${slug(p)}`, p, 'drawer-child')).join('') : '')).join('')}`;
  $('[data-panel="components"]', drawer).innerHTML = `<p class="drawer-title">Components</p>
    <div class="ds-search drawer-search"><div class="ds-input" data-size="sm"><span class="ds-icon" data-icon="magnifying-glass" aria-hidden="true"></span><input class="ds-input__field" type="search" id="compSearch" aria-label="Search components" placeholder="Search components" autocomplete="off"></div></div>
    <p class="ds-text drawer-empty" data-role="body-sm" data-tone="secondary" role="status"></p>
    ${COMPONENT_GROUPS.map((g, i) => `<div class="drawer-group">
      <button type="button" class="drawer-item drawer-parent" aria-expanded="true" aria-controls="grp-${i}">${esc(g.title)}<span class="ds-icon" data-icon="caret-down" aria-hidden="true"></span></button>
      <div class="drawer-children" id="grp-${i}">${g.items.map((c) => link(`#/components/${c.id}`, c.title, 'drawer-child')).join('')}${
        (PLANNED[g.title] || []).map((p) => `<span class="drawer-item drawer-child planned">${esc(p)}<small>soon</small></span>`).join('')}</div>
    </div>`).join('')}`;
  $('[data-panel="patterns"]', drawer).innerHTML = `<p class="drawer-title">Patterns</p>
    ${link('#/scenarios', 'Overview')}${link('#/foundations/page-building', 'Building pages')}${[...SCENARIOS].sort((x, y) => x.title.localeCompare(y.title)).map((s) => link(`#/scenarios/${s.id}`, s.title)).join('')}`;
  drawer.querySelectorAll('.drawer-parent').forEach((b) => b.addEventListener('click', () => setGroup(b, b.getAttribute('aria-expanded') !== 'true')));
  enhanceSearch(drawer);
  const input = $('#compSearch');
  input.addEventListener('input', () => filterComponents(input.value.trim().toLowerCase()));
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || !input.value.trim()) return;
    e.preventDefault();
    const first = $('[data-panel="components"] .drawer-group:not([hidden]) a:not([hidden])', drawer);
    if (first) first.click();
  });
}
// Type to filter the component list: matches the component name or its group
function filterComponents(q) {
  const box = $('[data-panel="components"]', drawer);
  let found = 0;
  box.querySelectorAll('.drawer-group').forEach((g) => {
    const btn = $('.drawer-parent', g);
    const inGroup = btn.textContent.trim().toLowerCase().includes(q);
    let shown = 0;
    g.querySelectorAll('.drawer-child').forEach((c) => {
      c.hidden = !(inGroup || c.textContent.toLowerCase().includes(q));
      if (!c.hidden) shown++;
    });
    g.hidden = !shown;
    if (q) setGroup(btn, true);
    found += shown;
  });
  $('.drawer-empty', box).textContent = q && !found ? `No component called "${q}".` : '';
}
function setGroup(btn, open) {
  btn.setAttribute('aria-expanded', String(open));
  $(`#${btn.getAttribute('aria-controls')}`).hidden = !open;
}

const firstPage = (section) => ({
  foundations: () => '#/foundations/accessibility',
  components: () => `#/components/${COMPONENT_GROUPS[0].items[0].id}`,
  patterns: () => '#/scenarios',
})[section]();

// Desktop and tablet: the drawer is docked and always visible; the rail picks which list it shows.
// Phones: the rail is a bottom bar and the drawer a sheet that opens when you tap a section.
const docked = () => matchMedia('(min-width: 600px)').matches;
let panel = 'components';
let sheetOpen = false;
// The highlight on the rail and in each page list slides to the new item
const railFlow = flowHighlight($('.rail'), '.rail-item', '.rail-item[data-active]');
const panelFlows = [...drawer.querySelectorAll('.drawer-panel')].map((el) => flowHighlight(el, 'a.drawer-item', 'a.drawer-item[aria-current="page"]'));
let current = 'home'; // the section of the page being shown
function showPanel(p) {
  panel = p;
  drawer.querySelectorAll('.drawer-panel').forEach((el) => { el.hidden = el.dataset.panel !== p; });
  document.querySelectorAll('.rail-item[data-rail]').forEach((r) => r.toggleAttribute('data-active', r.dataset.rail === p));
  document.body.toggleAttribute('data-no-drawer', p === 'home');
  railFlow();
  document.querySelectorAll('.rail-item[aria-expanded]').forEach((r) => r.setAttribute('aria-expanded', String(r.dataset.rail === p && (docked() || sheetOpen))));
}
function openSheet(p) { sheetOpen = true; drawer.dataset.open = 'true'; scrim.hidden = false; showPanel(p); $(`[data-panel="${p}"] a, [data-panel="${p}"] select`, drawer)?.focus(); }
function closeSheet() { if (!sheetOpen) return; sheetOpen = false; drawer.dataset.open = 'false'; scrim.hidden = true; showPanel(current); }
document.querySelectorAll('.rail-item[aria-expanded]').forEach((r) => r.addEventListener('click', () => {
  const p = r.dataset.rail;
  if (!docked() && sheetOpen && panel === p) return closeSheet();
  // a section opens on its first page; on phones, tapping the section you're in keeps your page and shows its list
  if (docked() || current !== p) location.hash = firstPage(p);
  if (docked()) showPanel(p); else openSheet(p);
}));
scrim.addEventListener('click', closeSheet);
// Home is a link: if the address is already Home (you only opened another section's list), nothing
// routes, so put the navigation back here
$('.rail-item[data-rail="home"]').addEventListener('click', () => { closeSheet(); markNav('#/'); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheetOpen) { closeSheet(); $(`.rail-item[data-rail="${panel}"]`)?.focus(); } });
drawer.addEventListener('click', (e) => { if (e.target.closest('a.drawer-item')) closeSheet(); });
matchMedia('(min-width: 600px)').addEventListener('change', () => { closeSheet(); showPanel(panel); });

function markNav(base) {
  const section = base === '#/' ? 'home' : base.split('/')[1];
  const page = base.split('/')[2];
  current = section === 'components' ? 'components' : section === 'scenarios' || page === 'page-building' ? 'patterns'
    : ['foundations', 'styles', 'motion'].includes(section) ? 'foundations' : 'home';
  showPanel(current);
  drawer.querySelectorAll('a.drawer-item').forEach((a) => {
    if (a.getAttribute('href') === base) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  drawer.querySelectorAll('.drawer-group').forEach((g) => g.toggleAttribute('data-current', !!g.querySelector('[aria-current="page"]')));
  panelFlows.forEach((f) => f());
}

/* ---------- Markdown ---------- */
const cache = new Map();
async function loadMd(url) {
  if (!cache.has(url)) cache.set(url, fetch(url).then((r) => (r.ok ? r.text() : `# Not found\n\n${url}`)));
  return cache.get(url);
}
function parseDoc(md) {
  const lines = md.replace(/\r/g, '').split('\n');
  let title = '', meta = '';
  const intro = [];
  const sections = [];
  let cur = null;
  for (const line of lines) {
    if (!title && line.startsWith('# ')) { title = line.slice(2).trim(); continue; }
    if (!meta && !cur && /^\*[^*].*\*$/.test(line.trim()) && intro.join('').trim() === '') { meta = line.trim().slice(1, -1); continue; }
    if (line.startsWith('## ')) { cur = { title: line.slice(3).trim(), body: [] }; sections.push(cur); continue; }
    (cur ? cur.body : intro).push(line);
  }
  const introText = intro.join('\n').trim();
  const [lead, ...rest] = introText.split(/\n\s*\n/);
  return { title, meta, lead: lead || '', intro: rest.join('\n\n'), sections: sections.map((s) => ({ ...s, body: s.body.join('\n').trim() })) };
}
function toHtml(md, baseUrl) {
  const box = document.createElement('div');
  box.innerHTML = marked.parse(md);
  box.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href');
    if (/^(https?:|#|mailto:)/.test(href)) { if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; } return; }
    const abs = new URL(href, location.origin + baseUrl).pathname;
    const comp = abs.match(/\/components\/([^/]+)\/README\.md$/); // no ^: the site can live under a sub-path (GitHub Pages)
    if (comp) a.setAttribute('href', `#/components/${comp[1]}`);
    else { a.setAttribute('href', abs); a.target = '_blank'; a.rel = 'noopener'; }
  });
  box.querySelectorAll('table').forEach((t) => { const w = document.createElement('div'); w.className = 'table-wrap'; t.replaceWith(w); w.append(t); });
  return box.innerHTML;
}
const metaChips = (meta) => meta
  ? `<div class="meta">${meta.split(' · ').filter((m) => !/^status:/i.test(m)).map((m) => `<span class="ds-badge" data-size="sm">${marked.parseInline(m).replace(/<\/?strong>/g, '')}</span>`).join('')}</div>` : '';

/* ---------- Router ---------- */
window.addEventListener('hashchange', route);
async function route() {
  const [, section = '', id = '', tab = ''] = location.hash.slice(1).split('/');
  if (section === 'foundations') {
    const item = FOUNDATIONS.find((f) => f.id === id) || FOUNDATIONS[0];
    markNav(`#/foundations/${item.id}`); return renderStyle(item, tab, 'foundations');
  }
  if (section === 'styles') {
    const item = STYLES.find((s) => s.id === id);
    if (item) { markNav(`#/styles/${id}`); return renderStyle(item, tab); }
  }
  if (section === 'components') {
    for (const g of COMPONENT_GROUPS) {
      const item = g.items.find((c) => c.id === id);
      if (item) { markNav(`#/components/${id}`); return renderComponent(item, g.title, tab); }
    }
  }
  if (section === 'motion') {
    // these used to be pages of their own; they're tabs of Overview now
    if (id !== 'overview' && MOTION.overviewTabs.some((t) => slug(t) === id)) return location.replace(`#/motion/overview/${id}`);
    if (id === 'explore') return location.replace('#/motion/overview');
    const page = MOTION.pages.some((p) => slug(p) === id) ? id : slug(MOTION.pages[0]);
    markNav(`#/motion/${page}`); return renderStyle(MOTION, page, 'motion', tab);
  }
  // old addresses, from when Motion lived under Styles
  if (section === 'styles' && (id === 'motion' || id === 'motion-library')) return location.replace('#/motion');
  if (section === 'scenarios') {
    const item = SCENARIOS.find((s) => s.id === id);
    if (item) { markNav(`#/scenarios/${id}`); return renderScenario(item, tab); }
    markNav('#/scenarios'); return renderScenarios();
  }
  // no overview pages: a section opens on its first page
  if (section === 'styles') return location.replace(`#/styles/${STYLES[0].id}`);
  if (section === 'components') return location.replace(`#/components/${COMPONENT_GROUPS[0].items[0].id}`);
  markNav('#/');
  renderLanding();
}

function shell({ crumb, title, lead, meta, tabs, current, base }) {
  return `<article class="page">
    <header class="page-head hero">
      <span class="crumb">${esc(crumb)}</span>
      <h1 class="ds-heading" data-size="lg" tabindex="-1">${esc(title)}</h1>
      ${lead ? `<p class="ds-text" data-role="body-lg" data-tone="secondary" data-measure="readable">${marked.parseInline(lead)}</p>` : ''}
      ${metaChips(meta)}
    </header>
    ${tabs.length ? `<nav class="tabs" aria-label="${esc(title)} sections">${tabs.map(([k, label]) =>
      `<a href="${base}/${k}" ${k === current ? 'aria-current="page"' : ''}>${esc(label)}</a>`).join('')}</nav>` : ''}
    <div id="tab"></div>
  </article>`;
}
/* Tabs flow like the Tabs component: the highlight stretches from the old tab to the new one and the content eases in.
   Duration and easing come from the chosen motion style (--motion-morph-*): Liquid 400ms, Crisp 250ms, Playful 500ms. */
let lastTabs = null; // where the highlight was, so the next page can start from there
function flowTabs() {
  const nav = $('nav.tabs', main), cur = nav && $('a[aria-current="page"]', nav);
  if (!cur) { lastTabs = null; return false; }
  const key = nav.getAttribute('aria-label'), to = { left: cur.offsetLeft, width: cur.offsetWidth };
  const from = lastTabs && lastTabs.key === key ? lastTabs : null; // same row of tabs, a different tab
  lastTabs = { key, ...to, id: cur.getAttribute('href') };
  const ind = document.createElement('span');
  ind.className = 'tabs__flow'; ind.setAttribute('aria-hidden', 'true');
  ind.style.cssText = `left:${to.left}px;width:${to.width}px`;
  nav.prepend(ind); nav.dataset.flow = '';
  if (!from || from.id === lastTabs.id) return !!from; // same tab again, or a different page's tabs
  if (reduced()) return true;
  const { duration, easing } = timing(), t = { duration, easing };
  const l = Math.min(from.left, to.left), r = Math.max(from.left + from.width, to.left + to.width);
  ind.animate([
    { left: `${from.left}px`, width: `${from.width}px` },
    { left: `${l}px`, width: `${r - l}px`, offset: 0.45 }, // stretched across both tabs
    { left: `${to.left}px`, width: `${to.width}px` },
  ], t);
  $('#tab', main)?.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], t);
  return true;
}
function afterRender() {
  const sameTabs = flowTabs(); // switching tabs on the same page: the tabs and the content below move as one
  if (!sameTabs) reveal(main.querySelectorAll('.page-head > *, #tab .doc > *, #tab > section, #tab > .overview-example'));
  window.scrollTo(0, 0);
  if (!sheetOpen) $('.page-head h1', main)?.focus({ preventScroll: true }); // the open list on phones keeps focus
}

/* The Overview of every component starts with the component itself, live, in its default look (the Sandbox is where you change it) */
async function addExample(out, item) {
  const sb = SANDBOXES[item.sandbox];
  if (!sb) return;
  await iconsReady;
  const state = Object.fromEntries(sb.controls.map((c) => [c.id, c.default]));
  const wrap = document.createElement('section');
  wrap.className = 'overview-example';
  wrap.innerHTML = `<div class="sb-canvas" data-viewport="desktop"><iframe data-sandbox src="/docs/frame.html" title="${esc(item.title)} example"></iframe></div>
    <a class="ds-link" href="#/components/${item.id}/sandbox">Try it in the Sandbox</a>`;
  out.prepend(wrap);
  const frame = $('iframe', wrap);
  frame.addEventListener('load', () => {
    const html = sb.render(state).trim();
    frame.contentWindow?.postMessage({ type: 'render', html: sb.wrap ? sb.wrap(html, state) : html, settings, bg: 'page' }, location.origin);
  });
}

/* ---------- Component pages: Overview · Specs · Guidelines · Accessibility · Sandbox ---------- */
async function renderComponent(item, group, tab) {
  const doc = parseDoc(await loadMd(item.md));
  const buckets = { overview: [], specs: [], guidelines: [], accessibility: [], hidden: [] };
  for (const s of doc.sections) {
    const hit = TAB_OF_HEADING.find(([re]) => re.test(s.title));
    buckets[hit ? hit[1] : 'specs'].push(s);
  }
  const tabs = [['overview', 'Overview'], ['specs', 'Specs'], ['guidelines', 'Guidelines'], ['accessibility', 'Accessibility']];
  if (SANDBOXES[item.sandbox]) tabs.push(['sandbox', 'Sandbox']);
  const current = tabs.some(([k]) => k === tab) ? tab : 'overview';
  const base = `#/components/${item.id}`;
  main.innerHTML = shell({ crumb: `Components · ${group}`, title: item.title, lead: doc.lead, meta: doc.meta, tabs, current, base });
  const out = $('#tab', main);
  const sec = (list) => list.map((s) => `## ${s.title}\n\n${s.body}`).join('\n\n');
  if (current === 'sandbox') renderSandbox(out, item);
  else {
    let md = current === 'overview' ? [doc.intro, sec(buckets.overview)].filter(Boolean).join('\n\n') : sec(buckets[current]);
    let html = md.trim() ? toHtml(md, item.md) : `<p class="empty">Nothing specific here yet. The other tabs and the sandbox cover it.</p>`;
    if (current === 'accessibility') html = `<div class="ds-alert" style="margin-bottom:24px"><span class="ds-icon ds-alert__icon" data-icon="info" aria-hidden="true"></span><div class="ds-alert__body"><p class="ds-alert__message">The system targets <strong>WCAG 2.2 AA</strong>. What's built in and what's your job, for every criterion: <a class="ds-link" data-tone="inherit" href="#/foundations/accessibility/checklist">Foundations → Accessibility</a>.</p></div></div>` + html;
    out.innerHTML = `<div class="doc">${html}</div>`;
    if (current === 'overview') await addExample(out, item);
  }
  afterRender();
}

/* ---------- Long pages: more sections than tabs can hold (the Tabs rule is 2–6) ---------- */
const MAX_TABS = 6;
function renderLong(item, doc, section, target) {
  const base = `#/${section}/${item.id}`;
  main.innerHTML = shell({ crumb: item.id === 'page-building' ? 'Patterns' : 'Foundations', title: item.title, lead: doc.lead, meta: doc.meta, tabs: [], current: '', base });
  const out = $('#tab', main);
  out.innerHTML = `<nav class="toc" aria-labelledby="toc-t"><p class="ds-text" data-role="label" id="toc-t">On this page</p>
      <ol>${doc.sections.map((s) => `<li><a class="ds-link" href="${base}/${slug(s.title)}" data-jump="${slug(s.title)}">${esc(s.title)}</a></li>`).join('')}</ol></nav>
    <div class="doc">${toHtml([doc.intro, ...doc.sections.map((s) => `## ${s.title}\n\n${s.body}`)].filter(Boolean).join('\n\n'), item.md)}</div>`;
  const heads = [...out.querySelectorAll('.doc h2')];
  heads.forEach((h) => { h.id = slug(h.textContent); h.tabIndex = -1; });
  renderSpecimens(out);
  const jump = (id) => { const h = heads.find((x) => x.id === id); if (h) { h.scrollIntoView(); h.focus({ preventScroll: true }); } };
  $('.toc', out).addEventListener('click', (e) => {
    const a = e.target.closest('[data-jump]'); if (!a) return;
    e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); jump(a.dataset.jump);
  });
  afterRender();
  jump(target);
}

/* ---------- Style pages: one tab per "##" section, plus Sandbox / Explore when there is one ---------- */
async function renderStyle(item, tab, section = 'styles', subTab = '') {
  const doc = parseDoc(await loadMd(item.md));
  const tabs = doc.sections.map((s) => [slug(s.title), s.title]);
  if (item.sandbox && SANDBOXES[item.sandbox]) tabs.push(['sandbox', 'Sandbox']);
  if (item.explore) tabs.push(['explore', 'Explore']);
  const current = tabs.some(([k]) => k === tab) ? tab : tabs[0]?.[0];
  let key = current; // the "##" section on screen
  if (section === 'motion') {
    // Motion's pages are picked in the menu; only Overview has tabs
    const overview = current === 'overview';
    const subs = MOTION.overviewTabs.map((t) => [slug(t), t]);
    if (overview) key = subs.some(([k]) => k === subTab) ? subTab : 'overview';
    const title = overview ? item.title : tabs.find(([k]) => k === current)[1];
    main.innerHTML = shell({ crumb: 'Foundations · Motion', title, lead: overview ? doc.lead : '', meta: overview ? doc.meta : '', tabs: overview ? subs : [], current: key, base: '#/motion/overview' });
  } else if (tabs.length > MAX_TABS) {
    return renderLong(item, doc, section, tab);
  } else {
    main.innerHTML = shell({ crumb: item.id === 'page-building' ? 'Patterns' : 'Foundations', title: item.title, lead: doc.lead, meta: doc.meta, tabs: tabs.length > 1 ? tabs : [], current, base: `#/${section}/${item.id}` });
  }
  const out = $('#tab', main);
  if (current === 'sandbox') renderSandbox(out, item);
  else if (current === 'explore') {
    out.innerHTML = `<div class="explore"><p class="ds-text" data-tone="secondary">The full interactive page. <a class="ds-link" href="${item.explore}" target="_blank" rel="noopener">Open it in a new tab</a>.</p><iframe src="${item.explore}" title="${esc(item.title)}: explore"></iframe></div>`;
  } else {
    const s = doc.sections.find((x) => slug(x.title) === key);
    const md = [key === tabs[0][0] ? doc.intro : '', s?.body || ''].filter(Boolean).join('\n\n');
    out.innerHTML = `<div class="doc">${toHtml(md, item.md)}</div>`;
    renderSpecimens(out);
  }
  afterRender();
}

// Pick exactly one view option: a Segmented control (Tags are for filters you turn on and off)
const choice = (name, label, opts, value) => `<div class="grp"><span aria-hidden="true">${label}</span><div class="ds-segmented" role="radiogroup" aria-label="${label}" data-size="sm">${opts.map(([v, l]) =>
  `<label class="ds-segment"><input class="ds-segment__input" type="radio" name="${name}" value="${v}" ${v === value ? 'checked' : ''}>${l}</label>`).join('')}</div></div>`;

/* ---------- Patterns (scenarios): an Overview that says what they're for, then Preview (desktop / phone) · About ---------- */
async function renderScenarios() {
  const url = '/docs/scenarios/overview.md';
  const doc = parseDoc(await loadMd(url));
  const card = (s) => `<a class="card" href="#/scenarios/${s.id}"><span class="ds-text" data-role="label">${esc(s.title)}</span><span class="ds-text" data-role="caption" data-tone="secondary">${esc(s.sub)}</span></a>`;
  const groups = [['App screens and flows', (s) => !/^(landing|layout-)/.test(s.id)], ['Web pages and storytelling', (s) => /^(landing|layout-)/.test(s.id)]];
  main.innerHTML = shell({ crumb: 'Patterns', title: doc.title, lead: doc.lead, meta: '', tabs: [], current: '', base: '#/scenarios' });
  $('#tab', main).innerHTML = `<div class="doc">${toHtml(doc.sections.map((s) => `## ${s.title}\n\n${s.body}`).join('\n\n'), url)}</div>
    ${groups.map(([title, test]) => `<h2 class="ds-heading section-title" data-size="sm">${title}</h2><div class="cards">${SCENARIOS.filter(test).map(card).join('')}</div>`).join('')}`;
  afterRender();
}
const scenarioView = { viewport: 'desktop' };
async function renderScenario(item, tab) {
  const doc = parseDoc(await loadMd(item.md));
  const tabs = [['preview', 'Preview'], ['notes', 'About']];
  const current = tab === 'notes' ? 'notes' : 'preview';
  main.innerHTML = shell({ crumb: `Patterns · ${doc.meta}`, title: item.title, lead: doc.lead, meta: '', tabs, current, base: `#/scenarios/${item.id}` });
  const out = $('#tab', main);
  if (current === 'notes') {
    const notes = doc.sections.find((s) => /about/i.test(s.title));
    out.innerHTML = `<div class="doc">${toHtml(notes?.body || '', item.md)}</div>`;
  } else {
    out.innerHTML = `<div class="sb-stage">
      <div class="sb-toolbar">
        ${choice('sc-viewport', 'Viewport', [['desktop', 'Desktop'], ['mobile', 'Phone']], scenarioView.viewport)}
        <a class="ds-link open" data-variant="standalone" href="${item.page}" target="_blank" rel="noopener">Open full size<span class="ds-icon ds-link__icon" data-icon="arrow-square-out" aria-hidden="true"></span><span class="ds-visually-hidden">(opens in a new tab)</span></a>
      </div>
      <div class="sb-canvas" data-viewport="${scenarioView.viewport}" data-desktop-width="1200" data-min-scale="0.3"${item.screen ? ' data-screen' : ''}><iframe data-sandbox src="${item.page}" title="${esc(item.title)} preview"></iframe></div>
      <p class="ds-text" data-role="body-sm" data-tone="secondary">Everything in it works: ${item.screen ? 'scroll inside it' : 'type, press, switch tabs'}. The Style Controller changes it too.</p>
    </div>`;
    const frame = $('iframe', out);
    frame.addEventListener('load', () => frame.contentWindow?.postMessage({ type: 'theme', settings }, location.origin));
    enhanceSegmented(out);
    $('.sb-toolbar', out).addEventListener('change', (e) => {
      scenarioView.viewport = e.target.value;
      $('.sb-canvas', out).dataset.viewport = scenarioView.viewport;
      fitFrame(frame);
    });
  }
  afterRender();
}

/* ---------- Home ---------- */
function renderLanding() {
  main.innerHTML = `<article class="page landing">
    <button class="molde-replay" type="button" aria-label="Replay the logo animation"><span class="molde-mark" aria-hidden="true"></span></button>
    <h1 class="ds-heading landing-title molde-word" data-size="lg" tabindex="-1">Molde</h1>
    <p class="ds-heading" data-size="sm">One mould, every need</p>
    <p class="ds-text" data-role="body-lg" data-tone="secondary" data-measure="readable">A white-label design system for web and app. The structure, behaviour and accessibility stay the same; each theme changes the color, shape, motion, icons and surface.</p>
  </article>`;
  const mark = $('.molde-mark', main);
  $('.molde-replay', main).addEventListener('click', () => castLogo(mark));
  castLogo(mark);
  afterRender();
}

// The logo's story: the tile lands, the mould fills, then the same mould is cast in a few brands
// and settles on yours. It runs once, under 5 seconds; press the logo to see it again.
const CASTS = [['sunset-heat', '50%'], ['indigo-olive', '18%'], ['solar', '42%'], ['bluechip', '24%']];
let castTimers = [];
function castLogo(mark) {
  castTimers.forEach(clearTimeout); castTimers = [];
  const wear = (theme, radius) => {
    if (theme) Object.assign(mark.dataset, { theme, mode: settings.mode });
    else { delete mark.dataset.theme; delete mark.dataset.mode; }
    mark.style.borderRadius = radius;
  };
  wear();
  mark.removeAttribute('data-live'); void mark.offsetWidth; mark.setAttribute('data-live', '');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  [...CASTS, []].forEach(([theme, radius = ''], i) => castTimers.push(setTimeout(() => {
    wear(theme, radius);
    mark.animate([{ scale: '1' }, { scale: '1.14 .88' }, { scale: '.95 1.07' }, { scale: '1' }], { duration: 450, easing: 'ease-out' });
  }, 1800 + i * 600)));
}
/* ---------- Sandbox ---------- */
const sandboxState = {};
let ICONS = [];
const iconsReady = fetch('/components/icon/icons.json').then((r) => r.json()).then((d) => { ICONS = d.icons; });

async function renderSandbox(out, item) {
  await iconsReady;
  const sb = SANDBOXES[item.sandbox];
  const state = (sandboxState[item.sandbox] ??= Object.fromEntries(sb.controls.map((c) => [c.id, c.default])));
  const view = (sandboxState[`${item.sandbox}:view`] ??= { viewport: 'desktop', bg: 'page' });

  out.innerHTML = `<div class="sb">
    <div class="sb-stage">
      <div class="sb-toolbar">
        ${choice('sb-viewport', 'Viewport', [['desktop', 'Desktop'], ['mobile', 'Phone']], view.viewport)}
        ${choice('sb-bg', 'Background', [['page', 'Page'], ['surface', 'Card']], view.bg)}
        ${item.preview ? `<a class="ds-link open" data-variant="standalone" href="${item.preview}" target="_blank" rel="noopener">Full preview page<span class="ds-icon ds-link__icon" data-icon="arrow-square-out" aria-hidden="true"></span><span class="ds-visually-hidden">(opens in a new tab)</span></a>` : ''}
      </div>
      <div class="sb-canvas" data-viewport="${view.viewport}"><iframe data-sandbox src="/docs/frame.html" title="${esc(item.title)} sandbox preview"></iframe></div>
    </div>
    <form class="sb-controls" aria-label="${esc(item.title)} controls"><h2>Controls</h2>${sb.controls.map((c) => `<div data-ctl="${c.id}">${control(c, state[c.id])}</div>`).join('')}
      <button class="ds-button" data-variant="ghost" data-size="sm" type="button" id="sbReset"><span class="ds-icon ds-button__icon" data-icon="arrow-counter-clockwise" aria-hidden="true"></span><span class="ds-button__label">Reset</span></button></form>
    <div class="sb-code"><div class="sb-code-head"><span class="ds-text" data-role="label">Code</span>
      <button class="ds-button" data-variant="secondary" data-size="sm" type="button" id="sbCopy"><span class="ds-icon ds-button__icon" data-icon="copy" aria-hidden="true"></span><span class="ds-button__label">Copy</span></button></div>
      <p class="ds-text sb-note" data-role="body-sm" data-tone="secondary" id="sbNote" hidden></p>
      <pre><code id="sbCode"></code></pre></div>
  </div>`;
  enhanceAll(out);

  const frame = $('iframe', out);
  const canvas = $('.sb-canvas', out);
  // Controls that only apply in some cases (e.g. Badge's icon when "Before the text" is Icon) hide otherwise
  const updateWhen = () => sb.controls.forEach((c) => { if (c.when) out.querySelector(`[data-ctl="${c.id}"]`).hidden = !c.when(state); });
  const send = () => {
    updateWhen();
    const html = sb.render(state).trim();
    $('#sbCode', out).textContent = html;
    const note = sb.note?.(state) || '';
    $('#sbNote', out).textContent = note;
    $('#sbNote', out).hidden = !note;
    frame.contentWindow?.postMessage({ type: 'render', html: sb.wrap ? sb.wrap(html, state) : html, settings, bg: view.bg }, location.origin);
  };
  frame.addEventListener('load', send);
  // Pressing a toggle in the preview (a filter tag, a toggle icon button) updates its control, so code and controls agree
  const onPressed = (e) => {
    if (e.source !== frame.contentWindow || e.data?.type !== 'pressed' || !sb.syncPressed) return;
    if (!out.isConnected) return window.removeEventListener('message', onPressed);
    const { id, from } = sb.syncPressed;
    state[id] = from(e.data.value);
    const el = out.querySelector(`[name="${id}"]`);
    if (el) { if (el.type === 'checkbox') el.checked = state[id]; else el.value = state[id]; }
    send();
  };
  window.addEventListener('message', onPressed);
  $('form', out).addEventListener('input', (e) => {
    const c = sb.controls.find((x) => x.id === e.target.name); if (!c) return;
    state[c.id] = c.type === 'boolean' ? e.target.checked : e.target.value;
    send();
  });
  out.querySelectorAll('[data-icon-picker]').forEach((el) => iconPicker(el, (v) => { state[el.dataset.iconPicker] = v; send(); }));
  $('#sbReset', out).addEventListener('click', () => { delete sandboxState[item.sandbox]; renderSandbox(out, item); });
  $('#sbCopy', out).addEventListener('click', async (e) => {
    const btn = e.currentTarget; const label = $('.ds-button__label', btn);
    try { await navigator.clipboard.writeText($('#sbCode', out).textContent); label.textContent = 'Copied'; } catch { label.textContent = 'Select and copy'; }
    setTimeout(() => { label.textContent = 'Copy'; }, 1500);
  });
  enhanceSegmented(out);
  $('.sb-toolbar', out).addEventListener('change', (e) => {
    const name = e.target.name.slice(3); // sb-viewport, sb-bg
    view[name] = e.target.value;
    if (name === 'viewport') { canvas.dataset.viewport = view.viewport; fitFrame(frame); }
    send();
  });
}

function control(c, value) {
  const id = `ctl-${c.id}`;
  if (c.type === 'boolean') {
    return `<label class="ds-switch" data-label="start"><input class="ds-switch__input" type="checkbox" role="switch" name="${c.id}" ${value ? 'checked' : ''}>
      <span class="ds-switch__track" aria-hidden="true"><span class="ds-switch__thumb"></span></span><span class="ds-switch__text"><span class="ds-switch__label">${esc(c.label)}</span></span></label>`;
  }
  if (c.type === 'icon') {
    // A combobox: type to filter, see each icon next to its name, arrows + Enter to pick
    return `<div class="ctl"><span><label for="${id}">${esc(c.label)}</label></span>
      <div class="icon-picker" data-icon-picker="${c.id}" data-allow-none="${!!c.allowNone}">
        <div class="ds-input" data-size="sm">
          <span class="ds-icon picker-preview" data-icon="${esc(value || 'magnifying-glass')}" data-none="${!value}" aria-hidden="true"></span>
          <input class="ds-input__field" id="${id}" value="${esc(value)}" placeholder="${c.allowNone ? 'None · type to search' : 'Type to search'}"
            role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="${id}-list" autocomplete="off" spellcheck="false">
          ${c.allowNone ? `<button class="ds-button ds-icon-button picker-clear" data-variant="ghost" data-size="sm" type="button" aria-label="No icon" ${value ? '' : 'hidden'}><span class="ds-icon ds-button__icon" data-icon="x" aria-hidden="true"></span></button>` : ''}
        </div>
        <ul class="picker-list" id="${id}-list" role="listbox" aria-label="${esc(c.label)}" hidden></ul>
      </div></div>`;
  }
  let field;
  if (c.type === 'text') field = `<input class="ds-input__field" id="${id}" name="${c.id}" value="${esc(value)}">`;
  else {
    const opts = c.type === 'icon' ? [...(c.allowNone ? [['', 'None']] : []), ...ICONS.map((n) => [n, n])] : c.options.map((o) => (Array.isArray(o) ? o : [o, o]));
    field = `<select class="ds-input__field" id="${id}" name="${c.id}">${opts.map(([v, l]) => `<option value="${esc(v)}" ${v === value ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
  }
  return `<div class="ctl"><span><label for="${id}">${esc(c.label)}</label></span><div class="ds-input" data-size="sm">${field}</div></div>`;
}

/* Icon picker: a combobox with a live preview and type-to-filter suggestions (each with its icon) */
function iconPicker(root, commit) {
  const input = $('input', root), list = $('.picker-list', root), preview = $('.picker-preview', root), clear = $('.picker-clear', root);
  const allowNone = root.dataset.allowNone === 'true';
  let matches = [], active = -1, committed = input.value;
  const valid = (v) => ICONS.includes(v) || (allowNone && v === '');
  const show = (v) => { preview.dataset.icon = v || 'magnifying-glass'; preview.dataset.none = String(!v); if (clear) clear.hidden = !v; };
  const highlight = () => {
    list.querySelectorAll('[data-name]').forEach((li, i) => li.setAttribute('aria-selected', String(i === active)));
    const li = list.querySelector(`[data-index="${active}"]`);
    if (li) { input.setAttribute('aria-activedescendant', li.id); li.scrollIntoView({ block: 'nearest' }); } else input.removeAttribute('aria-activedescendant');
  };
  const open = () => {
    const q = input.value.trim().toLowerCase();
    matches = ICONS.filter((n) => n.includes(q)).sort((a, b) => Number(b.startsWith(q)) - Number(a.startsWith(q)));
    active = q ? 0 : matches.indexOf(committed);
    list.innerHTML = matches.length
      ? matches.map((n, i) => `<li role="option" id="${list.id}-${i}" data-index="${i}" data-name="${n}" aria-selected="false"><span class="ds-icon" data-icon="${n}" aria-hidden="true"></span>${n}</li>`).join('')
      : `<li class="picker-empty">No icon called “${esc(q)}”. <a class="ds-link" href="#/styles/icons/adding-icons">How to add one</a></li>`;
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    highlight();
  };
  const close = () => { list.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); };
  const choose = (n) => { committed = n; input.value = n; show(n); close(); commit(n); };

  input.addEventListener('focus', open);
  input.addEventListener('input', () => {
    const v = input.value.trim();
    show(ICONS.includes(v) ? v : committed);
    if (valid(v) && v !== committed) { committed = v; commit(v); }
    open();
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (list.hidden) return open();
      active = Math.max(0, Math.min(matches.length - 1, active + (e.key === 'ArrowDown' ? 1 : -1)));
      highlight();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (!list.hidden && matches[active]) choose(matches[active]);
    } else if (e.key === 'Escape' && !list.hidden) {
      e.stopPropagation(); close(); input.value = committed; show(committed);
    }
  });
  input.addEventListener('blur', () => setTimeout(() => {
    close();
    if (!valid(input.value.trim())) { input.value = committed; show(committed); }
  }, 150));
  list.addEventListener('mousedown', (e) => { const li = e.target.closest('[data-name]'); if (li) { e.preventDefault(); choose(li.dataset.name); } });
  clear?.addEventListener('click', () => { choose(''); input.focus(); });
}

/* Iframes report their height so sandboxes never scroll inside */
// "Desktop" always renders at desktop width (at least 720px), scaled down when the window is narrower,
// so components never switch to their phone layout just because the docs window is small.
const DESKTOP_MIN = 720;
function fitFrame(f) {
  const canvas = f.closest('.sb-canvas');
  // "screen" pages size sections by the screen height (scroll stories): they get a fixed screen and scroll inside,
  // because a frame that grows with them would make them grow forever
  const h = canvas.hasAttribute('data-screen') ? (canvas.dataset.viewport === 'desktop' ? 750 : 780) : Number(f.dataset.h || 160);
  const avail = canvas.clientWidth - 16;
  const desk = Number(canvas.dataset.desktopWidth || DESKTOP_MIN);
  // never below 65% for components (scenarios: 30%), so things stay readable; past that the preview scrolls sideways
  const min = Number(canvas.dataset.minScale || 0.65);
  const scale = canvas.dataset.viewport === 'desktop' && avail < desk ? Math.max(min, avail / desk) : 1;
  f.style.width = scale < 1 ? `${desk}px` : (canvas.dataset.viewport === 'desktop' && canvas.dataset.desktopWidth ? '100%' : '');
  f.style.height = `${h}px`;
  f.style.transform = scale < 1 ? `scale(${scale})` : '';
  f.style.transformOrigin = 'top left';
  f.style.marginBottom = scale < 1 ? `${h * (scale - 1)}px` : '';
  canvas.style.justifyContent = scale < 1 ? 'flex-start' : '';
}
window.addEventListener('message', (e) => {
  if (e.origin !== location.origin || e.data?.type !== 'height') return;
  document.querySelectorAll('iframe[data-sandbox]').forEach((f) => { if (f.contentWindow === e.source) { f.dataset.h = Math.max(160, e.data.h); fitFrame(f); } });
});
window.addEventListener('resize', () => document.querySelectorAll('iframe[data-sandbox]').forEach(fitFrame));

buildNav();
route();
