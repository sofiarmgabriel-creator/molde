// Builds the "Icon button" component set on its own page. Spec: components/icon-button/README.md
// Every combination exists (Variant × State × Size × Platform = 210), so switching any property never
// jumps to another size. Colors, sizes and radius are bound to the file's variables; the icon is an
// instance of the Icon components with an "Icon" swap property.
// Running it again replaces the old "Icon button" set, so it's safe to re-run after changes.
//
// Run it: Figma desktop → Plugins → Development → Import plugin from manifest… → pick manifest.json
// in this folder, then run "DS: Build Icon button".

const VARIANTS = ['Ghost', 'Secondary', 'Primary', 'Accent', 'Destructive'];
const STATES = ['Default', 'Hover', 'Pressed', 'Focus', 'Disabled', 'Loading', 'Selected'];
const SIZES = [['Small', 'sm'], ['Medium', 'md'], ['Large', 'lg']];
const PLATFORMS = [['Desktop', 'desktop'], ['Mobile', 'mobile']];
const ICON_PX = { sm: 16, md: 20, lg: 24 };
const BOX_PX = { desktop: { sm: 32, md: 40, lg: 48 }, mobile: { sm: 40, md: 48, lg: 56 } };
const DEFAULT_ICON = 'plus';

// Theme roles per variant (same as Button)
const COLORS = {
  Primary: { bg: 'background/primary', hover: 'background/primary-hover', pressed: 'background/primary-pressed', fg: 'text/on-primary' },
  Accent: { bg: 'background/accent', hover: 'background/accent-hover', pressed: 'background/accent-pressed', fg: 'text/on-accent' },
  Destructive: { bg: 'background/error', hover: 'background/error-hover', pressed: 'background/error-pressed', fg: 'text/on-error' },
  Secondary: { bg: null, hover: 'background/hover', pressed: 'background/pressed', fg: 'text/primary', ring: 'border/strong' },
  Ghost: { bg: null, hover: 'background/hover', pressed: 'background/pressed', fg: 'text/primary' },
};

let VARS = [];
const missing = new Set();
function v(name) {
  const found = VARS.find((x) => x.name === name) || VARS.find((x) => x.name.endsWith('/' + name));
  if (!found) missing.add(name);
  return found;
}
function paint(name) {
  const variable = v(name);
  const base = { type: 'SOLID', color: { r: 0.5, g: 0.5, b: 0.5 } };
  return variable ? figma.variables.setBoundVariableForPaint(base, 'color', variable) : base;
}
function bindNumber(node, field, name, fallback) {
  node[field] = fallback;
  const variable = v(name);
  if (variable) try { node.setBoundVariable(field, variable); } catch (e) { /* keep the number */ }
}

function look(variant, state) {
  const c = COLORS[variant];
  const clear = c.bg === null;
  if (state === 'Disabled') return { bg: clear ? null : 'background/disabled', fg: 'text/disabled', ring: variant === 'Secondary' ? 'border/subtle' : null };
  if (state === 'Selected') return { bg: 'background/primary-subtle', fg: 'text/on-primary-subtle', ring: c.ring || null };
  const bg = state === 'Hover' ? c.hover : state === 'Pressed' ? c.pressed : c.bg;
  return { bg, fg: c.fg, ring: c.ring || null };
}

async function run() {
  VARS = await figma.variables.getLocalVariablesAsync();

  // The icons: one component set per icon, "Icon/<name>", Style = Outline | Filled
  const iconPage = figma.root.children.find((p) => p.name === 'Icon');
  if (!iconPage) return figma.closePlugin('The "Icon" page was not found.');
  await iconPage.loadAsync();
  const iconSets = iconPage.findAll((n) => n.type === 'COMPONENT_SET' && n.name.startsWith('Icon/'));
  const defaultSet = iconSets.find((s) => s.name === `Icon/${DEFAULT_ICON}`);
  if (!defaultSet) return figma.closePlugin(`Icon/${DEFAULT_ICON} was not found on the Icon page.`);
  const pick = (set, style) => set.children.find((c) => c.name.includes(`Style=${style}`)) || set.children[0];

  // Page: "Icon button", next to "Button" when there is one
  let page = figma.root.children.find((p) => p.name === 'Icon button');
  if (!page) {
    page = figma.createPage();
    page.name = 'Icon button';
    const buttonPage = figma.root.children.find((p) => p.name === 'Button');
    if (buttonPage) figma.root.insertChild(figma.root.children.indexOf(buttonPage) + 1, page);
  }
  await figma.setCurrentPageAsync(page);
  page.children.filter((n) => n.type === 'COMPONENT_SET' && n.name === 'Icon button').forEach((n) => n.remove());

  const comps = [];
  for (const [platform, p] of PLATFORMS) {
    for (const [size, s] of SIZES) {
      for (const variant of VARIANTS) {
        for (const state of STATES) {
          const L = look(variant, state);
          const box = BOX_PX[p][s];
          const c = figma.createComponent();
          c.name = `Variant=${variant}, State=${state}, Size=${size}, Platform=${platform}`;
          c.layoutMode = 'HORIZONTAL';
          c.primaryAxisAlignItems = 'CENTER';
          c.counterAxisAlignItems = 'CENTER';
          c.primaryAxisSizingMode = 'FIXED';
          c.counterAxisSizingMode = 'FIXED';
          c.clipsContent = false;
          c.resize(box, box);
          bindNumber(c, 'width', `size/control/${p}/${s}`, box);
          bindNumber(c, 'height', `size/control/${p}/${s}`, box);
          for (const r of ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius']) bindNumber(c, r, 'radius/control', 16);
          c.fills = L.bg ? [paint(L.bg)] : [];
          if (L.ring) { c.strokes = [paint(L.ring)]; c.strokeWeight = 1.5; c.strokeAlign = 'INSIDE'; } else c.strokes = [];

          // Icon (filled when Selected)
          const icon = pick(defaultSet, state === 'Selected' ? 'Filled' : 'Outline').createInstance();
          icon.name = 'Icon';
          c.appendChild(icon);
          icon.resize(ICON_PX[s], ICON_PX[s]);
          bindNumber(icon, 'width', `size/icon/${s}`, ICON_PX[s]);
          bindNumber(icon, 'height', `size/icon/${s}`, ICON_PX[s]);
          icon.findAll((n) => 'fills' in n && Array.isArray(n.fills) && n.fills.length > 0).forEach((n) => { n.fills = [paint(L.fg)]; });
          if (state === 'Loading') icon.visible = false;

          if (state === 'Loading') {
            const spin = figma.createEllipse();
            spin.name = 'Spinner';
            spin.resize(ICON_PX[s], ICON_PX[s]);
            spin.arcData = { startingAngle: 0, endingAngle: Math.PI * 1.5, innerRadius: 0.8 };
            spin.fills = [paint(L.fg)];
            c.appendChild(spin);
          }
          if (state === 'Focus') {
            // 3px ring, 2px away from the edge (like the code)
            const ring = figma.createFrame();
            ring.name = 'Focus ring';
            ring.fills = [];
            c.appendChild(ring);
            ring.layoutPositioning = 'ABSOLUTE';
            ring.resize(box + 10, box + 10);
            ring.x = -5; ring.y = -5;
            ring.strokes = [paint('border/focus')];
            ring.strokeWeight = 3;
            ring.strokeAlign = 'INSIDE';
            for (const r of ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius']) bindNumber(ring, r, 'radius/control', 21);
          }
          comps.push(c);
        }
      }
    }
  }

  const set = figma.combineAsVariants(comps, page);
  set.name = 'Icon button';
  set.description = 'A button with only an icon (close, more, save). Ghost is the default. Always give it a name for screen readers in code. Selected = toggle on (filled icon + soft tint), for Ghost or Secondary. Shape follows the theme roundness. Spec: components/icon-button/README.md';

  // "Icon" swap property, offering every icon
  const iconKey = set.addComponentProperty('Icon', 'INSTANCE_SWAP', pick(defaultSet, 'Outline').id, {
    preferredValues: iconSets.map((st) => ({ type: 'COMPONENT_SET', key: st.key })),
  });
  set.children.forEach((comp) => {
    const inst = comp.findOne((n) => n.type === 'INSTANCE' && n.name === 'Icon');
    if (inst) inst.componentPropertyReferences = { mainComponent: iconKey };
  });

  // Grid: one column per State, rows = Platform × Size × Variant
  const GAP = 24, PAD = 40, CELL = 56 + GAP;
  set.children.forEach((comp, i) => {
    const col = i % STATES.length, row = Math.floor(i / STATES.length);
    comp.x = PAD + col * CELL;
    comp.y = PAD + row * CELL;
  });
  set.resizeWithoutConstraints(PAD * 2 + STATES.length * CELL - GAP, PAD * 2 + Math.ceil(set.children.length / STATES.length) * CELL - GAP);
  set.x = 0; set.y = 0;

  figma.currentPage.selection = [set];
  figma.viewport.scrollAndZoomIntoView([set]);
  const msg = `Built Icon button: ${set.children.length} variants.` + (missing.size ? ` Missing variables: ${[...missing].join(', ')}` : '');
  figma.closePlugin(msg);
}

run().catch((e) => figma.closePlugin('Something went wrong: ' + e.message));
