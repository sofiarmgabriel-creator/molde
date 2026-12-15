// Fills in every missing Button variant, so changing State never jumps to another Size or Platform.
// Why it was needed: states (Hover, Pressed…) only existed for Desktop / Medium. Picking Hover on a
// Small button had no exact match, so Figma fell back to the closest one: Medium.
//
// How it works: for each missing combination it copies the variant with the same look and state
// (Desktop / Medium), then gives it the size of the matching Default variant: height, padding,
// radius, text style and icon size, keeping every variable binding. Existing variants are not touched,
// so running it twice is safe. Finally it lays the set out as a grid: one column per State.
//
// Run it: Figma desktop → Plugins → Development → Import plugin from manifest… → pick manifest.json
// in this folder, then open the Button page and run "DS: Fill Button variants".

const SIZE_KEYS = ['minHeight', 'maxHeight', 'minWidth', 'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom',
  'itemSpacing', 'topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius', 'height'];
const TEXT_KEYS = ['fontSize', 'lineHeight', 'letterSpacing', 'fontFamily', 'fontWeight', 'fontStyle'];

async function findButtonSet() {
  const byId = await figma.getNodeByIdAsync('182:118');
  if (byId && byId.type === 'COMPONENT_SET') return byId;
  for (const page of figma.root.children) {
    await page.loadAsync();
    const found = page.findOne((n) => n.type === 'COMPONENT_SET' && n.name === 'Button');
    if (found) return found;
  }
  return null;
}

const key = (props, axes) => axes.map((a) => `${a}=${props[a]}`).join(', ');

function pathMap(root) {
  const map = new Map();
  const walk = (node, path) => {
    map.set(path, node);
    if ('children' in node) node.children.forEach((c) => walk(c, `${path}/${c.name}`));
  };
  walk(root, '');
  return map;
}

async function applySize(from, to) {
  // Frame-level sizing: same values and same variable bindings as the size source
  to.resize(from.width, from.height); // resize first: it resets the sizing modes
  to.primaryAxisSizingMode = from.primaryAxisSizingMode;
  to.counterAxisSizingMode = from.counterAxisSizingMode;
  for (const k of SIZE_KEYS) {
    if (!(k in from) || k === 'height') continue;
    try { to[k] = from[k]; } catch (e) { /* not settable here */ }
  }
  const bv = from.boundVariables || {};
  for (const k of SIZE_KEYS) {
    const b = bv[k];
    if (b && b.id) {
      const v = await figma.variables.getVariableByIdAsync(b.id);
      if (v) try { to.setBoundVariable(k, v); } catch (e) { /* skip */ }
    }
  }
  // Children: match by layer path, copy text style and icon size
  const src = pathMap(from);
  const dst = pathMap(to);
  for (const [path, node] of dst) {
    if (!path) continue;
    const s = src.get(path);
    if (!s || s.type !== node.type) continue;
    if (node.type === 'TEXT') {
      await figma.loadFontAsync(node.fontName);
      if (typeof s.textStyleId === 'string' && s.textStyleId) {
        const style = await figma.getStyleByIdAsync(s.textStyleId);
        if (style) await figma.loadFontAsync(style.fontName);
        await node.setTextStyleIdAsync(s.textStyleId);
      } else {
        await figma.loadFontAsync(s.fontName);
        node.fontName = s.fontName;
        node.fontSize = s.fontSize;
        node.lineHeight = s.lineHeight;
        node.letterSpacing = s.letterSpacing;
      }
      const tb = s.boundVariables || {};
      for (const k of TEXT_KEYS) {
        const b = Array.isArray(tb[k]) ? tb[k][0] : tb[k];
        if (b && b.id) {
          const v = await figma.variables.getVariableByIdAsync(b.id);
          if (v) try { node.setBoundVariable(k, v); } catch (e) { /* skip */ }
        }
      }
    } else if (node.type === 'INSTANCE' || node.type === 'FRAME' || node.type === 'ELLIPSE' || node.type === 'VECTOR') {
      if (Math.abs(node.width - s.width) > 0.01 || Math.abs(node.height - s.height) > 0.01) {
        try { node.resize(s.width, s.height); } catch (e) { /* hug-sized, leave it */ }
      }
    }
  }
}

async function run() {
  const set = await findButtonSet();
  if (!set) return figma.closePlugin('Button component set not found.');
  let page = set.parent;
  while (page.type !== 'PAGE') page = page.parent;
  await figma.setCurrentPageAsync(page);

  const defs = set.componentPropertyDefinitions;
  const axes = Object.keys(defs).filter((k) => defs[k].type === 'VARIANT');
  const find = (re) => axes.find((a) => re.test(a));
  const STATE = find(/state/i), SIZE = find(/size/i), PLATFORM = find(/platform/i);
  if (!STATE || !SIZE) return figma.closePlugin('Could not find the State and Size properties.');
  const looks = axes.filter((a) => a !== STATE && a !== SIZE && a !== PLATFORM);
  const opts = (a) => (a ? defs[a].variantOptions : [undefined]);
  const DEFAULT_STATE = opts(STATE).find((o) => /default/i.test(o)) || opts(STATE)[0];
  const BASE_SIZE = opts(SIZE).find((o) => /medium|md/i.test(o)) || opts(SIZE)[0];
  const BASE_PLATFORM = PLATFORM ? (opts(PLATFORM).find((o) => /desktop/i.test(o)) || opts(PLATFORM)[0]) : undefined;

  const have = new Map(set.children.map((c) => [key(c.variantProperties, axes), c]));
  const lookCombos = looks.reduce((acc, a) => acc.flatMap((p) => opts(a).map((o) => ({ ...p, [a]: o }))), [{}]);

  let added = 0;
  const skipped = [];
  for (const look of lookCombos) {
    for (const platform of opts(PLATFORM)) {
      for (const size of opts(SIZE)) {
        for (const state of opts(STATE)) {
          const want = { ...look, [STATE]: state, [SIZE]: size };
          if (PLATFORM) want[PLATFORM] = platform;
          const name = key(want, axes);
          if (have.has(name)) continue;
          const stateSrc = have.get(key({ ...want, [SIZE]: BASE_SIZE, ...(PLATFORM ? { [PLATFORM]: BASE_PLATFORM } : {}) }, axes));
          const sizeSrc = have.get(key({ ...want, [STATE]: DEFAULT_STATE }, axes));
          if (!stateSrc || !sizeSrc) { skipped.push(name); continue; }
          const clone = stateSrc.clone();
          set.appendChild(clone);
          clone.name = name;
          await applySize(sizeSrc, clone);
          have.set(name, clone);
          added++;
        }
      }
    }
  }

  // Lay out as a grid: rows = Platform × Size × look, columns = State
  if (set.layoutMode === 'NONE') {
    const GAP = 24, PAD = 40;
    const cols = opts(STATE);
    const rows = [];
    for (const platform of opts(PLATFORM)) for (const size of opts(SIZE)) for (const look of lookCombos) rows.push({ ...look, [SIZE]: size, ...(PLATFORM ? { [PLATFORM]: platform } : {}) });
    const colW = cols.map((s) => Math.max(0, ...set.children.filter((c) => c.variantProperties[STATE] === s).map((c) => c.width)));
    let y = PAD;
    for (const r of rows) {
      let x = PAD, rowH = 0;
      cols.forEach((s, i) => {
        const c = have.get(key({ ...r, [STATE]: s }, axes));
        if (c) { c.x = x; c.y = y; rowH = Math.max(rowH, c.height); }
        x += colW[i] + GAP;
      });
      if (rowH) y += rowH + GAP;
    }
    set.resizeWithoutConstraints(PAD + colW.reduce((a, b) => a + b + GAP, 0) - GAP + PAD, y - GAP + PAD);
  }

  figma.currentPage.selection = [set];
  figma.viewport.scrollAndZoomIntoView([set]);
  const msg = `Added ${added} Button variants (now ${set.children.length}).` + (skipped.length ? ` Skipped ${skipped.length}: no source to copy.` : '');
  figma.closePlugin(msg);
}

run().catch((e) => figma.closePlugin('Something went wrong: ' + e.message));
