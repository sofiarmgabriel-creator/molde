// Live specimens for the style pages. A Markdown doc asks for one with <div data-specimen="name"></div>.
// They read the current theme's CSS variables, so they change with the theme settings.

const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
let roles = null;

const SPECIMENS = {
  motions(el) {
    // [name, what it signals, in-animation, out-animation]
    const MOVES = [
      ['Toast', 'Rises and settles, then leaves slowly so you can read it. <b>Signals:</b> something just happened.', ['ds-toast-in', '400', 'liquid'], ['ds-toast-out', '700', 'exit']],
      ['Dialog', 'Rises from the center with a soft landing and leaves quickly. <b>Signals:</b> stop, a decision is needed.', ['ds-dialog-in', '250', 'liquid'], ['ds-dialog-out', '150', 'exit']],
      ['Drawer', 'Slides in from the edge. <b>Signals:</b> there is more here, and the page is still behind it.', ['ds-drawer-in', '300', 'liquid'], ['ds-drawer-out', '200', 'exit']],
      ['Bottom sheet', 'Rises from the bottom of the screen. <b>Signals:</b> a task on top of this page (phones).', ['ds-sheet-up', '300', 'liquid'], ['ds-sheet-down', '200', 'exit']],
      ['Menu', 'Opens right where you pressed. <b>Signals:</b> choices for this thing.', ['ds-popover-in', '200', 'liquid']],
      ['Tooltip', 'Fades in quickly, with no fuss. <b>Signals:</b> a hint, not an event.', ['ds-tooltip-in', '150', 'enter']],
      ['Alert', 'Slides in at its place in the page. <b>Signals:</b> read this before going on.', ['ds-alert-in', '250', 'liquid']],
      ['Field error', 'Appears under its field. <b>Signals:</b> this field needs a fix.', ['ds-field-in', '150', 'enter']],
      ['Empty state', 'Rises softly into place. <b>Signals:</b> nothing here yet, and what to do next.', ['ds-empty-in', '300', 'liquid']],
      ['Action bar', 'Rises from the bottom when you select things. <b>Signals:</b> actions for your selection.', ['ds-actions-up', '300', 'liquid']],
    ];
    const PRESS = [
      ['Button', 'The button squashes like a drop under your finger, then springs back. <b>Signals:</b> "it responded to you".', '<button class="ds-button" type="button"><span class="ds-button__label">Press me</span></button>'],
      ['Switch', 'The thumb stretches toward where it is going. <b>Signals:</b> the change is happening.', '<label class="ds-switch"><input class="ds-switch__input" type="checkbox" role="switch" aria-label="Try the switch"><span class="ds-switch__track" aria-hidden="true"><span class="ds-switch__thumb"></span></span></label>'],
      ['Checkbox', 'The check draws itself in. <b>Signals:</b> your choice was registered.', '<label class="ds-choice"><input class="ds-choice__input" type="checkbox" aria-label="Try the checkbox"><span class="ds-choice__control" aria-hidden="true"><svg viewBox="0 0 24 24"><path class="ds-choice__check" d="M5 12.5l4.5 4.5L19 7.5"/><path class="ds-choice__dash" d="M6.5 12h11"/></svg></span></label>'],
      ['Radio', 'The dot flows in from the edge to the center. <b>Signals:</b> this option replaced the other.', '<label class="ds-choice"><input class="ds-choice__input" type="radio" name="motion-demo" aria-label="Option one"><span class="ds-choice__control" aria-hidden="true"></span></label><label class="ds-choice"><input class="ds-choice__input" type="radio" name="motion-demo" aria-label="Option two"><span class="ds-choice__control" aria-hidden="true"></span></label>'],
      ['Tag', 'The tag squashes and a check appears. <b>Signals:</b> the filter is on.', '<button class="ds-tag" type="button" aria-pressed="false"><span class="ds-icon ds-tag__check" data-icon="check" aria-hidden="true"></span>Filter</button>'],
    ];
    const LOAD = [
      ['Spinner', 'A steady spin. <b>Signals:</b> working, wait a moment.', 'spin · 700ms linear', '<span class="ds-spinner" aria-hidden="true"></span>'],
      ['Skeleton', 'A soft light sweeps over the shapes of what is coming. <b>Signals:</b> content is on its way, and where it will land.', 'sweep · 1.6s liquid', '<span class="ds-skeleton" style="width:120px" aria-hidden="true"></span>'],
      ['Progress', 'A bar flows along when the length is unknown. <b>Signals:</b> still working, no end in sight.', 'flow · 1.6s liquid', '<div class="ds-progress" data-indeterminate style="width:140px"><div class="ds-progress__track" role="progressbar" aria-label="Loading"><span class="ds-progress__fill"></span></div></div>'],
      ['Button loading', 'The button keeps its size and swaps its label for a spinner. <b>Signals:</b> sent, don\'t press again.', 'spin · 700ms linear', '<button class="ds-button" type="button" aria-busy="true"><span class="ds-spinner ds-button__spinner" data-size="sm" aria-hidden="true"></span><span class="ds-button__label">Sending</span></button>'],
      ['Chart draw', 'The line draws itself from left to right. <b>Signals:</b> the data is arriving.', 'draw · 1000ms liquid', '<svg class="mo-el" data-play="ds-chart-draw" data-d="1000" data-e="liquid" width="140" height="48" viewBox="0 0 140 48" aria-hidden="true"><path d="M2 40C24 38 30 12 52 18S84 42 104 26 128 6 138 8" fill="none" stroke="var(--color-background-primary)" stroke-width="3" stroke-linecap="round"/></svg>', true],
      ['Logo pour', 'The mark pours in like liquid. <b>Signals:</b> a brand moment.', 'pour · 900ms liquid', '<span class="molde-mark" style="--s:56px" aria-hidden="true"></span>', true],
    ];
    // The same card as the demos: title and how to use it, a stage, controls, what it signals, and its timing
    const card = (name, how, desc, stage, actions = '', meta = '') => `<div class="mo-card"><div class="mo-top"><h3>${name}</h3><span class="mo-how">${how}</span></div>
      <div class="mo-stage">${stage}</div>${actions}<p class="mo-desc">${desc}</p>${meta ? `<span class="ds-text" data-role="caption" data-tone="secondary">${meta}</span>` : ''}</div>`;
    const btn = (label, what) => `<button class="ds-button" data-variant="secondary" data-size="sm" type="button" data-run="${what}"><span class="ds-button__label">${label}</span></button>`;
    const group = el.dataset.group;
    let html;
    if (group === 'press') html = PRESS.map(([n, desc, demo]) => card(n, 'Press', desc, demo)).join('');
    else if (group === 'load') html = LOAD.map(([n, desc, meta, demo, replay]) => card(n, replay ? 'Replay' : 'Watch', desc, demo, replay ? `<div class="mo-actions">${btn('Replay', 'replay')}</div>` : '', meta)).join('');
    else html = MOVES.map(([n, desc, [k, d, e], out]) => card(n, out ? 'Play in · out' : 'Play', desc,
      `<div class="mo-el mo-chip" data-in="${k} ${d} ${e}"${out ? ` data-out="${out.join(' ')}"` : ''}>${n}</div>`,
      `<div class="mo-actions">${btn('Play in', 'in')}${out ? btn('Play out', 'out') : ''}</div>`, `in ${d}ms ${e}${out ? ` · out ${out[1]}ms ${out[2]}` : ''}`)).join('');
    el.innerHTML = `<div class="mo-grid">${html}</div>`;

    const play = (node, name, d, e, back) => {
      node.style.animation = 'none';
      void node.getBoundingClientRect(); // restart even if it's the same animation
      node.style.animation = `${name} var(--duration-${d}) var(--easing-${e}) both`;
      if (back) node.addEventListener('animationend', () => setTimeout(() => { node.style.animation = ''; }, 500), { once: true });
    };
    el.addEventListener('click', (ev) => {
      const tag = ev.target.closest('.ds-tag');
      if (tag) tag.setAttribute('aria-pressed', String(tag.getAttribute('aria-pressed') !== 'true'));
      const b = ev.target.closest('[data-run]');
      if (!b) return;
      const stage = b.closest('.mo-card').querySelector('.mo-stage');
      if (b.dataset.run === 'replay') {
        const node = stage.firstElementChild;
        if (node.dataset.play) play(node, node.dataset.play, node.dataset.d, node.dataset.e);
        else node.replaceWith(node.cloneNode(true));
        return;
      }
      const node = stage.firstElementChild;
      const [name, d, e] = node.dataset[b.dataset.run].split(' ');
      play(node, name, d, e, b.dataset.run === 'out');
    });
  },

  // Live demos from the motion study (docs/motion-demos.html), a few at a time: data-ids="m4,m5"
  'motion-demos'(el) {
    const f = document.createElement('iframe');
    f.src = `/docs/motion-demos.html?ids=${el.dataset.ids}`;
    f.title = 'Motion demos';
    f.className = 'mo-demos';
    f.style.cssText = 'width:100%;border:0;display:block;min-height:240px';
    el.replaceChildren(f);
    window.addEventListener('message', (e) => {
      if (e.origin === location.origin && e.data?.type === 'motion-demos-height' && e.data.ids === el.dataset.ids) f.style.height = `${e.data.height}px`;
    });
  },

  'molde-mark'(el) {
    el.innerHTML = `<div class="molde-lockup"><span class="molde-mark" style="--s:112px;--k:2" aria-hidden="true"></span><span class="molde-word">Molde</span></div>`;
  },

  'molde-casts'(el) {
    const casts = [['bluechip', 'soft', 'Private bank'], ['sunset-heat', 'pill', 'Night out'], ['indigo-olive', 'sharp', 'Magazine'], ['solar', 'round', 'Wellness']];
    const fill = () => {
      const mode = document.documentElement.dataset.mode || 'light';
      el.innerHTML = `<div class="molde-casts">${casts.map(([theme, round, name]) =>
        `<div class="molde-cast" data-theme="${theme}" data-mode="${mode}" data-roundness="${round}">
          <span class="molde-mark" style="--s:48px" aria-hidden="true"></span>
          <span class="ds-text" data-role="label">${name}</span>
          <span class="ds-text" data-role="caption" data-tone="secondary">${theme.replace('-', ' ')} · ${round}</span>
          <button class="ds-button" data-size="sm" type="button"><span class="ds-button__label">Continue</span></button>
        </div>`).join('')}</div>`;
    };
    fill();
    watch(el, fill);
  },

  async 'color-roles'(el) {
    roles ??= await fetch('/tokens/semantic/roles.json').then((r) => r.json());
    const group = el.dataset.group;
    const names = Object.keys(roles.color[group]).filter((k) => !k.startsWith('_'));
    el.innerHTML = `<div class="swatches">${names.map((n) => {
      const v = `--color-${group}-${n}`;
      return `<div class="swatch"><i style="background:var(${v})"></i><div><b>${group}/${n}</b><span data-v="${v}"></span></div></div>`;
    }).join('')}</div>`;
    const fill = () => el.querySelectorAll('[data-v]').forEach((s) => { s.textContent = css(s.dataset.v).toUpperCase(); });
    requestAnimationFrame(fill);
    watch(el, fill);
  },

  'type-scale'(el) {
    const rolesList = [['display', 'Display', 'Liquid'], ['heading-lg', 'Heading large', 'Total balance'], ['heading-md', 'Heading medium', 'Recent activity'],
      ['heading-sm', 'Heading small', 'Card details'], ['heading-xs', 'Heading extra small', 'A title in a narrow card'], ['body-lg', 'Body large', 'An intro that sets the scene.'], ['body-md', 'Body medium', 'Almost all reading text.'],
      ['body-sm', 'Body small', 'Secondary details and table cells.'], ['label', 'Label', 'Account holder'], ['caption', 'Caption', 'Updated 2 minutes ago'], ['code', 'Code', 'PT50 0002 0123']];
    el.innerHTML = rolesList.map(([r, name, sample]) =>
      `<div class="scale-row"><small>${name}<br><span data-r="${r}"></span></small><div style="font:var(--type-${r});letter-spacing:var(--type-${r}-letter-spacing);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${sample}</div></div>`).join('');
    const fill = () => el.querySelectorAll('[data-r]').forEach((s) => {
      const box = s.closest('.scale-row').lastElementChild;
      const cs = getComputedStyle(box);
      s.textContent = `${cs.fontSize} / ${cs.fontWeight}`;
    });
    requestAnimationFrame(fill);
    watch(el, fill);
  },

  spacing(el) {
    // Three sections, each step drawn as the real space: padding around a block, a gap between blocks above each other, a gap between blocks side by side
    const KINDS = [
      ['inset', 'Inset', 'Padding inside a container, from its edge to its content.', ['xs', 'sm', 'md', 'lg', 'xl'],
        (t) => `<div class="sp-box sp-inset" style="padding:var(${t})"><i></i></div>`],
      ['stack', 'Stack', 'Space between things stacked on top of each other.', ['xs', 'sm', 'md', 'lg', 'xl'],
        (t) => `<div class="sp-box sp-stack" style="gap:var(${t})"><i></i><i></i></div>`],
      ['inline', 'Inline', 'Space between things side by side, like an icon and its label.', ['xs', 'sm', 'md', 'lg', 'xl'],
        (t) => `<div class="sp-box sp-inline" style="gap:var(${t})"><i></i><i></i></div>`],
    ];
    el.innerHTML = KINDS.map(([kind, title, what, steps, draw]) => `<section class="sp-kind"><h3>${title}</h3><p>${what}</p>
      <div class="sp-tiles">${steps.map((st) => { const t = `--space-${kind}-${st}`; return `<figure class="sp-tile"><div class="sp-stage" aria-hidden="true">${draw(t)}</div>
        <figcaption><code>${kind}/${st}</code><span data-v="${t}"></span></figcaption></figure>`; }).join('')}</div></section>`).join('');
    const fill = () => el.querySelectorAll('[data-v]').forEach((n) => { n.textContent = css(n.dataset.v); });
    requestAnimationFrame(fill);
    watch(el, fill);
  },


  shape(el) {
    const fill = () => {
      el.innerHTML = `<div class="shapes">${['small', 'control', 'card', 'sheet'].map((r) =>
        `<div><i style="border-radius:var(--radius-${r})"></i>radius/${r} · ${css(`--radius-${r}`)}</div>`).join('')}</div>`;
    };
    fill();
    watch(el, fill);
  },

  elevation(el) {
    el.innerHTML = `<div class="levels">${[0, 1, 2, 3, 4, 5].filter((n) => css(`--shadow-${n}`) !== '' || n === 0).map((n) =>
      `<div><i style="box-shadow:var(--shadow-${n})"></i>Level ${n}</div>`).join('')}</div>`;
  },

  // Every palette's own status colors next to its main and accent colors, in the current mode,
  // with the old shared set on top for comparison.
  async 'status-palettes'(el) {
    const prim = await fetch('/tokens/primitives/color.json').then((r) => r.json());
    const PALETTES = [['solar', 'Solar (default)'], ['blue-orange', 'Blue & orange'], ['bluechip', 'Bluechip'], ['electric-blue', 'Electric blue'], ['ember', 'Ember'], ['indigo-olive', 'Indigo & olive'], ['neon-night', 'Neon night'], ['sunset-heat', 'Sunset heat'], ['violet-dusk', 'Violet dusk']];
    const JOBS = [['success', 'Paid', 'check-circle'], ['warning', 'Due soon', 'warning'], ['error', 'Failed', 'warning-circle'], ['info', 'New', 'info']];
    const fb = prim.color.feedback, base = fb.$extensions.roles;
    const chip = (bg, fg, text, icon) => `<span class="st-chip" style="background:${bg};color:${fg}"><span class="ds-icon" data-icon="${icon}" aria-hidden="true"></span>${text}</span>`;
    const fill = () => {
      const mode = document.documentElement.dataset.mode || 'light';
      const dark = mode === 'dark';
      const old = JOBS.map(([j, t, i]) => { const s = fb[base[j]]; return `<div class="st-pair">${chip(s[dark ? '400' : '600'].$value, dark ? '#000' : '#fff', t, i)}${chip(s[dark ? '900' : '100'].$value, s[dark ? '300' : '700'].$value, t, i)}</div>`; }).join('');
      el.innerHTML = `<div class="st-table" role="table" aria-label="Status colors per palette">
        <div class="st-row st-head" role="row"><span role="columnheader">Palette</span>${JOBS.map(([j]) => `<span role="columnheader">${j[0].toUpperCase() + j.slice(1)}</span>`).join('')}</div>
        <div class="st-row st-old" role="row"><span role="rowheader"><b>Before</b><small>shared by all</small></span>${old.replace(/<div class="st-pair">/g, '<div class="st-pair" role="cell">')}</div>
        ${PALETTES.map(([id, name]) => `<div class="st-row" role="row" data-theme="${id}" data-mode="${mode}">
          <span role="rowheader"><b>${name}</b><span class="st-brand"><i style="background:var(--color-background-primary)" title="Primary"></i><i style="background:var(--color-background-accent)" title="Accent"></i></span></span>
          ${JOBS.map(([j, t, i]) => `<div class="st-pair" role="cell">${chip(`var(--color-background-${j})`, `var(--color-text-on-${j})`, t, i)}${chip(`var(--color-background-${j}-subtle)`, `var(--color-text-${j})`, t, i)}</div>`).join('')}
        </div>`).join('')}</div>`;
    };
    fill();
    watch(el, fill);
  },

  // Five side-by-side areas, each with its own data-surface, showing the same card and menu.
  surfaces(el) {
    const NAMES = [['flat', 'Flat (default)'], ['clay', 'Clay'], ['glass', 'Glass'], ['skeuo', 'Skeuo'], ['soft', 'Soft']];
    el.innerHTML = `<div class="surface-grid">${NAMES.map(([id, name]) => `<div class="surface-demo" data-surface="${id}">
        <article class="ds-card"><h3 class="ds-card__title">${name}</h3><p class="ds-card__subtitle">€1,240.50 · Card on the page</p></article>
        <div class="ds-popover surface-menu" role="presentation"><span>Raised: menus, dialogs</span></div>
        <button class="ds-button" data-variant="secondary" data-size="sm" type="button" data-use-surface="${id}"><span class="ds-button__label">Use on the site</span></button>
      </div>`).join('')}</div>`;
    const mark = () => el.querySelectorAll('[data-use-surface]').forEach((b) => {
      const cur = document.documentElement.dataset.surface;
      const on = cur === b.dataset.useSurface || (cur === 'theme' && getComputedStyle(document.documentElement).getPropertyValue('--surface-style').trim() === b.dataset.useSurface);
      b.dataset.variant = on ? 'primary' : 'secondary';
      b.querySelector('.ds-button__label').textContent = on ? 'Using it now' : 'Use on the site';
    });
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-use-surface]'); if (b) { window.dsSetSetting?.('surface', b.dataset.useSurface); mark(); } });
    mark();
    watch(el, mark);
  },

  async 'display-fonts'(el) {
    const { DISPLAY_FONTS, loadFont } = await import('./fonts.js');
    DISPLAY_FONTS.forEach((f) => loadFont(document, f));
    const seg = (k, opts) => `<div class="grp" role="group" aria-label="${k === 'headingWeight' ? 'Weight' : 'Letter spacing'}"><span>${k === 'headingWeight' ? 'Weight' : 'Letter spacing'}</span>${opts.map(([v, l]) =>
      `<button class="ds-tag" type="button" data-set="${k}" data-val="${v}" aria-pressed="${(window.dsSettings?.[k]) === v}">${l}</button>`).join('')}</div>`;
    el.innerHTML = `<div class="font-tools sb-toolbar">${seg('headingWeight', [['500', 'Medium'], ['600', 'Semibold']])}${seg('headingSpacing', [['tight', 'Tight'], ['relaxed', 'Relaxed']])}</div><div class="font-grid">${DISPLAY_FONTS.map((f) => `<div class="font-card">
        <div class="font-sample" style="font-family:${f.family.replace(/"/g, '&quot;')}, 'DM Sans', sans-serif">Total balance</div>
        <div class="font-sample sm" style="font-family:${f.family.replace(/"/g, '&quot;')}, 'DM Sans', sans-serif">Redesigning how people send money</div>
        <div class="font-meta"><b>${f.name}</b><span>${f.feel} · ${f.source}</span></div>
        <button class="ds-button" data-variant="secondary" data-size="sm" type="button" data-try="${f.id}"><span class="ds-button__label">Try on the site</span></button>
      </div>`).join('')}</div>`;
    const mark = () => el.querySelectorAll('[data-try]').forEach((b) => {
      const on = document.documentElement.dataset.displayFont === b.dataset.try;
      b.dataset.variant = on ? 'primary' : 'secondary';
      b.querySelector('.ds-button__label').textContent = on ? 'Using it now' : 'Try on the site';
    });
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-try]'); if (b) { window.dsSetDisplayFont?.(b.dataset.try); mark(); }
      const t = e.target.closest('[data-set]');
      if (t) {
        window.dsSetSetting?.(t.dataset.set, t.dataset.val);
        el.querySelectorAll(`[data-set="${t.dataset.set}"]`).forEach((x) => x.setAttribute('aria-pressed', String(x === t)));
      }
    });
    mark();
  },

  async icons(el) {
    const { icons } = await fetch('/components/icon/icons.json').then((r) => r.json());
    el.innerHTML = `<p class="ds-text" data-role="body-sm" data-tone="secondary">${icons.length} icons. Press one to copy its name.</p>
      <div class="icon-grid">${icons.map((n) => `<button type="button" data-name="${n}"><span class="ds-icon" data-icon="${n}" data-size="lg" aria-hidden="true"></span>${n}</button>`).join('')}</div>`;
    el.addEventListener('click', async (e) => {
      const b = e.target.closest('[data-name]'); if (!b) return;
      try { await navigator.clipboard.writeText(b.dataset.name); } catch { /* not allowed */ }
      const old = b.lastChild.textContent; b.lastChild.textContent = 'Copied'; setTimeout(() => { b.lastChild.textContent = old; }, 1000);
    });
  },

  motion(el) {
    const jobs = ['move', 'feedback', 'celebrate'];
    const fill = () => {
      el.innerHTML = `<div class="table-wrap"><table><thead><tr><th>Job</th><th>Spring (stiffness · damping · mass)</th></tr></thead><tbody>${jobs.map((j) =>
        `<tr><td>${j}</td><td>${['stiffness', 'damping', 'mass'].map((k) => css(`--motion-${j}-${k}`) || '—').join(' · ')}</td></tr>`).join('')}</tbody></table></div>
        <p class="ds-text" data-role="body-sm" data-tone="secondary">Press and hold to feel the current personality:</p>
        <button class="ds-button" data-variant="primary"><span class="ds-button__label">Press me</span></button>`;
      import('/components/web/button/button.js').then((m) => m.enhanceAll(el));
    };
    fill();
    watch(el, fill);
  },
};

// Re-run when the theme settings change
function watch(el, fn) {
  const obs = new MutationObserver(() => { if (!el.isConnected) return obs.disconnect(); requestAnimationFrame(fn); });
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-mode', 'data-roundness', 'data-motion', 'data-surface'] });
}

export function renderSpecimens(root) {
  root.querySelectorAll('[data-specimen]').forEach((el) => {
    el.classList.add('specimen');
    SPECIMENS[el.dataset.specimen]?.(el);
  });
}
