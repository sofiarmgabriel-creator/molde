// One sandbox per component: the controls people can change, and the markup they produce.
// render() returns exactly the code people copy; wrap() only adds stage context (e.g. a width) and isn't copied.
// Control types: select (options), text, boolean, icon (any icon from icons.json).

import { paginationHtml } from '/components/web/navigation/pagination.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const attr = (name, value) => (value === undefined || value === '' || value === false ? '' : value === true ? ` ${name}` : ` ${name}="${esc(value)}"`);
const icon = (name, cls = 'ds-icon', extra = '') => `<span class="${cls}" data-icon="${esc(name)}"${extra} aria-hidden="true"></span>`;
const VARIANTS = ['primary', 'accent', 'secondary', 'ghost'];
const TONE = { id: 'tone', label: 'Tone', type: 'select', options: [['', 'Default'], ['danger', 'Danger (delete, remove)']], default: '' };
const SIZES = [['sm', 'Small'], ['md', 'Medium'], ['lg', 'Large']];
const TONES = ['neutral', 'primary', 'accent', 'success', 'warning', 'error', 'info'];
const wide = (html) => `<div class="sb-wide">${html}</div>`;
// Hover and focus can't be "set" in code (they come from the mouse and keyboard), so the stage shows a sample
// by marking the first element with data-sb-state. The copied code stays clean.
const sample = (h, state) => (['hover', 'focus'].includes(state) ? h.replace(/^<(\w+)/, `<$1 data-sb-state="${state}"`) : h);
const sampleNote = (p) => (['hover', 'focus'].includes(p.state)
  ? `${p.state === 'hover' ? 'Hover' : 'Focus'} is shown as a sample. In real use it comes from the ${p.state === 'hover' ? 'mouse' : 'keyboard (Tab)'}, so the code has nothing extra.` : '');
const BUTTON_STATES = [['', 'Default'], ['hover', 'Hover'], ['pressed', 'Pressed'], ['focus', 'Focus'], ['disabled', 'Disabled'], ['loading', 'Loading']];
const CHECK_SVG = '<svg viewBox="0 0 24 24"><path class="ds-choice__check" d="M5 12.5l4.5 4.5L19 7.5"/><path class="ds-choice__dash" d="M6.5 12h11"/></svg>';

export const SANDBOXES = {
  icon: {
    controls: [
      { id: 'name', label: 'Icon', type: 'icon', default: 'heart' },
      { id: 'size', label: 'Size', type: 'select', options: [['sm', 'Small · 16'], ['md', 'Medium · 20'], ['lg', 'Large · 24'], ['xl', 'Extra large · 32']], default: 'xl' },
      { id: 'weight', label: 'Style', type: 'select', options: [['', 'From the theme'], ['outline', 'Outline'], ['filled', 'Filled']], default: '' },
      { id: 'tone', label: 'Text color around it', type: 'select', options: ['primary', 'secondary', 'success', 'error', 'info'], default: 'primary' },
    ],
    render: (p) => `<span class="ds-icon" data-icon="${p.name}"${attr('data-size', p.size === 'md' ? '' : p.size)}${attr('data-weight', p.weight)} aria-hidden="true"></span>`,
    wrap: (h, p) => `<span class="ds-text" data-tone="${p.tone}">${h}</span>`,
  },

  button: {
    controls: [
      { id: 'label', label: 'Label', type: 'text', default: 'Send money' },
      { id: 'variant', label: 'Variant', type: 'select', options: VARIANTS, default: 'primary' },
      TONE,
      { id: 'size', label: 'Size', type: 'select', options: SIZES, default: 'md' },
      { id: 'iconBefore', label: 'Icon before', type: 'icon', allowNone: true, default: '' },
      { id: 'iconAfter', label: 'Icon after', type: 'icon', allowNone: true, default: 'paper-plane-tilt' },
      { id: 'state', label: 'State', type: 'select', options: [...BUTTON_STATES, ['success', 'Success']], default: '' },
    ],
    note: (p) => [sampleNote(p), p.iconBefore && p.iconAfter ? 'A button uses one icon, not both, so only the icon before is shown.' : ''].filter(Boolean).join(' '),
    wrap: (h, p) => sample(h, p.state),
    render: (p) => `<button class="ds-button" data-variant="${p.variant}"${attr('data-tone', p.tone)}${attr('data-size', p.size === 'md' ? '' : p.size)}${attr('data-pressed', p.state === 'pressed')}${attr('aria-disabled', p.state === 'disabled' && 'true')}${attr('aria-busy', p.state === 'loading' && 'true')}${attr('data-state', p.state === 'success' && 'success')}>
  ${p.iconBefore ? icon(p.iconBefore, 'ds-icon ds-button__icon') + '\n  ' : ''}<span class="ds-button__label">${esc(p.label)}</span>${p.iconAfter && !p.iconBefore ? '\n  ' + icon(p.iconAfter, 'ds-icon ds-button__icon') : ''}
</button>`,
  },

  'icon-button': {
    controls: [
      { id: 'icon', label: 'Icon', type: 'icon', default: 'heart' },
      { id: 'label', label: 'Name for screen readers', type: 'text', default: 'Save' },
      { id: 'variant', label: 'Variant', type: 'select', options: VARIANTS, default: 'ghost' },
      TONE,
      { id: 'size', label: 'Size', type: 'select', options: SIZES, default: 'md' },
      { id: 'toggle', label: 'Toggle', type: 'select', options: [['', 'Not a toggle'], ['false', 'Toggle, off'], ['true', 'Toggle, on']], default: 'false' },
      { id: 'badge', label: 'Badge', type: 'select', options: [['', 'None'], ['dot', 'Dot (something new)'], ['3', 'Count: 3']], default: '' },
      { id: 'state', label: 'State', type: 'select', options: BUTTON_STATES, default: '' },
    ],
    note: sampleNote,
    wrap: (h, p) => sample(h, p.state),
    syncPressed: { id: 'toggle', from: (v) => String(v) },
    render: (p) => {
      const name = p.badge === '3' ? `${p.label}, 3 new` : p.label;
      const badge = p.badge ? `\n  <span class="ds-badge" data-attach data-emphasis="strong" data-tone="error" aria-hidden="true">${p.badge === '3' ? '3' : ''}</span>` : '';
      return `<button class="ds-button ds-icon-button" data-variant="${p.variant}"${attr('data-tone', p.tone)}${attr('data-size', p.size === 'md' ? '' : p.size)} aria-label="${esc(name)}" data-tooltip${attr('aria-pressed', p.toggle)}${attr('data-pressed', p.state === 'pressed')}${attr('aria-disabled', p.state === 'disabled' && 'true')}${attr('aria-busy', p.state === 'loading' && 'true')}>
  ${icon(p.icon, 'ds-icon ds-button__icon')}${badge}
</button>`;
    },
  },

  link: {
    controls: [
      { id: 'text', label: 'Link text', type: 'text', default: 'pricing guide' },
      { id: 'variant', label: 'Variant', type: 'select', options: [['inline', 'Inline (in a sentence)'], ['standalone', 'Standalone']], default: 'inline' },
      { id: 'tone', label: 'Color', type: 'select', options: [['', 'Link color'], ['inherit', 'Inherit (inside colored text)']], default: '' },
      { id: 'external', label: 'Goes to another website', type: 'boolean', default: false },
      { id: 'arrow', label: 'Arrow after (standalone)', type: 'boolean', default: true },
    ],
    render: (p) => {
      const standalone = p.variant === 'standalone';
      const trail = p.external
        ? icon('arrow-square-out', 'ds-icon ds-link__icon') + '<span class="ds-visually-hidden">(opens in a new tab)</span>'
        : standalone && p.arrow ? icon('arrow-right', 'ds-icon ds-link__icon') : '';
      const link = `<a class="ds-link"${attr('data-variant', standalone && 'standalone')}${attr('data-tone', !standalone && p.tone)} href="${p.external ? 'https://example.com' : '/pricing'}"${p.external ? ' target="_blank" rel="noopener"' : ''}>${esc(p.text)}${trail}</a>`;
      if (standalone) return link;
      return p.tone === 'inherit'
        ? `<p class="ds-text" data-tone="error">That IBAN is too short. Read the ${link} to check the format.</p>`
        : `<p class="ds-text">Read the ${link} before your first transfer.</p>`;
    },
  },

  text: {
    controls: [
      { id: 'content', label: 'Text', type: 'text', default: 'Fees were hidden until the last step, so one in three people gave up before sending. We moved the total to the first screen.' },
      { id: 'role', label: 'Role', type: 'select', options: ['body-lg', 'body-md', 'body-sm', 'label', 'caption', 'code'], default: 'body-md' },
      { id: 'tone', label: 'Tone', type: 'select', options: ['primary', 'secondary', 'disabled', 'success', 'warning', 'error', 'info'], default: 'primary' },
      { id: 'lines', label: 'Cut after', type: 'select', options: [['', 'No limit'], ['1', '1 line'], ['2', '2 lines'], ['3', '3 lines']], default: '' },
      { id: 'tabular', label: 'Same-width numbers', type: 'boolean', default: false },
      { id: 'readable', label: 'Readable width (68 characters)', type: 'boolean', default: true },
    ],
    render: (p) => `<p class="ds-text"${attr('data-role', p.role === 'body-md' ? '' : p.role)}${attr('data-tone', p.tone === 'primary' ? '' : p.tone)}${attr('data-lines', p.lines)}${attr('data-numeric', p.tabular && 'tabular')}${attr('data-measure', p.readable && 'readable')}>${esc(p.content)}</p>`,
    wrap: (h, p) => (p.lines ? `<div style="max-width:300px">${h}</div>` : h),
  },

  heading: {
    controls: [
      { id: 'text', label: 'Text', type: 'text', default: 'Redesigning how people send money abroad' },
      { id: 'level', label: 'Level (page outline)', type: 'select', options: [['1', 'h1'], ['2', 'h2'], ['3', 'h3'], ['4', 'h4'], ['5', 'h5'], ['6', 'h6']], default: '2' },
      { id: 'size', label: 'Size (the look)', type: 'select', options: [['', 'Follow the level'], ['display', 'Display'], ['lg', 'Large'], ['md', 'Medium'], ['sm', 'Small']], default: '' },
      { id: 'tone', label: 'Tone', type: 'select', options: [['', 'Primary'], ['secondary', 'Secondary']], default: '' },
    ],
    render: (p) => `<h${p.level} class="ds-heading"${attr('data-size', p.size)}${attr('data-tone', p.tone)}>${esc(p.text)}</h${p.level}>`,
  },

  input: {
    controls: [
      { id: 'label', label: 'Label', type: 'text', default: 'Amount' },
      { id: 'value', label: 'Value', type: 'text', default: '' },
      { id: 'placeholder', label: 'Placeholder', type: 'text', default: 'e.g. 250.00' },
      { id: 'size', label: 'Size', type: 'select', options: SIZES, default: 'md' },
      { id: 'leading', label: 'Leading icon', type: 'icon', allowNone: true, default: '' },
      { id: 'prefix', label: 'Prefix', type: 'text', default: '€' },
      { id: 'suffix', label: 'Suffix', type: 'text', default: '' },
      { id: 'trailing', label: 'Action at the end', type: 'select', options: [['', 'None'], ['clear', 'Clear'], ['password', 'Show password']], default: '' },
      { id: 'state', label: 'State', type: 'select', options: [['', 'Default'], ['hover', 'Hover'], ['focus', 'Focus'], ['error', 'Error'], ['disabled', 'Disabled'], ['readonly', 'Read-only']], default: '' },
      { id: 'errorMsg', label: 'Error message', type: 'text', default: 'Enter an amount of at least €1.00', when: (p) => p.state === 'error' },
      { id: 'hint', label: 'Hint below', type: 'text', default: '', when: (p) => p.state !== 'error' },
      { id: 'multiline', label: 'Textarea (several lines)', type: 'boolean', default: false },
    ],
    render: (p) => {
      const err = p.state === 'error' && p.errorMsg;
      const hint = p.state !== 'error' && p.hint;
      const describedby = err ? 'field-error' : hint ? 'field-hint' : '';
      const field = p.multiline
        ? `<textarea class="ds-input__field" id="field" rows="3"${attr('placeholder', p.placeholder)}${attr('aria-invalid', p.state === 'error' && 'true')}${attr('aria-describedby', describedby)}${attr('disabled', p.state === 'disabled')}${attr('readonly', p.state === 'readonly')}>${esc(p.value)}</textarea>`
        : `<input class="ds-input__field" id="field"${attr('value', p.value)}${attr('placeholder', p.placeholder)}${attr('aria-invalid', p.state === 'error' && 'true')}${attr('aria-describedby', describedby)}${attr('disabled', p.state === 'disabled')}${attr('readonly', p.state === 'readonly')}>`;
      const action = p.trailing === 'clear'
        ? `\n  <button class="ds-button ds-icon-button" data-variant="ghost" data-size="sm" type="button" aria-label="Clear">${icon('x', 'ds-icon ds-button__icon')}</button>`
        : p.trailing === 'password' ? `\n  <button class="ds-button ds-icon-button" data-variant="ghost" data-size="sm" type="button" aria-label="Show password" aria-pressed="false">${icon('eye', 'ds-icon ds-button__icon')}</button>` : '';
      const footer = err ? `\n  <div class="ds-field__footer"><p class="ds-field__error" id="field-error"><span class="ds-icon" data-icon="warning-circle" aria-hidden="true"></span><span class="ds-field__error-text">${esc(p.errorMsg)}</span></p></div>`
        : hint ? `\n  <div class="ds-field__footer"><p class="ds-field__hint" id="field-hint">${esc(p.hint)}</p></div>` : '';
      return `<div class="ds-field">
  <label class="ds-field__label" for="field">${esc(p.label)}</label>
  <div class="ds-input"${attr('data-size', p.size === 'md' ? '' : p.size)}${attr('data-multiline', p.multiline)}>
    ${p.leading ? icon(p.leading) + '\n    ' : ''}${p.prefix ? `<span class="ds-input__affix">${esc(p.prefix)}</span>\n    ` : ''}${field}${p.suffix ? `\n    <span class="ds-input__affix">${esc(p.suffix)}</span>` : ''}${action}
  </div>${footer}
</div>`;
    },
    note: (p) => [sampleNote(p), 'The label, hint and error message come from Form field.'].filter(Boolean).join(' '),
    wrap: (h, p) => `<div class="sb-wide" style="display:flex;flex-direction:column;gap:6px">${['hover', 'focus'].includes(p.state) ? h.replace('<div class="ds-input"', `<div data-sb-state="${p.state}" class="ds-input"`) : h}</div>`,
  },

  'form-field': {
    controls: [
      { id: 'control', label: 'Control', type: 'select', options: [['input', 'Input'], ['textarea', 'Textarea'], ['checkboxes', 'Checkbox group']], default: 'input' },
      { id: 'state', label: 'State', type: 'select', options: [['live', 'Live: type, then leave the field'], ['default', 'Default'], ['error', 'Error']], default: 'live' },
      { id: 'label', label: 'Label', type: 'text', default: 'Email' },
      { id: 'optional', label: 'Optional field', type: 'boolean', default: false },
      { id: 'hint', label: 'Hint', type: 'text', default: "We'll send your receipts here." },
      { id: 'errorMsg', label: 'Error message', type: 'text', default: 'Enter an email like name@example.com', when: (p) => p.state === 'error' },
      { id: 'counter', label: 'Character counter (140)', type: 'boolean', default: false, when: (p) => p.control !== 'checkboxes' },
    ],
    note: (p) => (p.state === 'live'
      ? (p.control === 'checkboxes' ? 'Live: press Continue without choosing to see the error; tick one and it clears.' : 'Live: type something that isn\'t an email, then press Tab. Fix it and the error clears while you type. Continue checks everything and focuses the first error.')
      : ''),
    render: (p) => {
      const live = p.state === 'live', err = p.state === 'error';
      const id = 'f1';
      const desc = [p.hint && `${id}-hint`, err && `${id}-error`].filter(Boolean).join(' ');
      const optional = p.optional ? ' <span class="ds-field__optional">(optional)</span>' : '';
      const errP = err ? `\n    <p class="ds-field__error" id="${id}-error"><span class="ds-icon" data-icon="warning-circle" aria-hidden="true"></span><span class="ds-field__error-text">${esc(p.errorMsg)}</span></p>` : '';
      const hint = p.hint ? `\n    <p class="ds-field__hint" id="${id}-hint">${esc(p.hint)}</p>` : '';
      const count = p.counter && p.control !== 'checkboxes' ? '\n    <span class="ds-field__counter" aria-hidden="true"></span>' : '';
      const footer = hint || errP || count ? `\n  <div class="ds-field__footer">${errP}${hint}${count}\n  </div>` : '';
      if (p.control === 'checkboxes') {
        const box = (l, checked) => `  <label class="ds-choice"><input class="ds-choice__input" type="checkbox" name="contact"${attr('checked', checked)}${attr('aria-invalid', err && 'true')}${attr('aria-describedby', desc)}><span class="ds-choice__control" aria-hidden="true">${CHECK_SVG}</span><span class="ds-choice__text"><span class="ds-choice__label">${l}</span></span></label>`;
        return `<fieldset class="ds-field"${attr('data-validate', live)}${attr('data-required', live && !p.optional)}${live ? ' data-error-required="Choose at least one way to contact you"' : ''}>
  <legend class="ds-field__label">${esc(p.label)}${optional}</legend>
${['Email', 'Text message', 'Push notification'].map((l) => box(l, false)).join('\n')}${footer}
</fieldset>`;
      }
      const max = p.counter ? ' maxlength="140"' : '';
      const ctl = p.control === 'textarea'
        ? `<div class="ds-input" data-multiline><textarea class="ds-input__field" id="${id}" rows="3"${max}${attr('aria-invalid', err && 'true')}${attr('aria-describedby', desc)}></textarea></div>`
        : `<div class="ds-input"><input class="ds-input__field" id="${id}" type="email" autocomplete="email"${live && !p.optional ? ' required' : ''}${max}${live ? ' data-error-required="Enter your email" data-error-type="Enter an email like name@example.com"' : ''}${attr('aria-invalid', err && 'true')}${attr('aria-describedby', desc)}${err ? ' value="ana@"' : ''}></div>`;
      return `<div class="ds-field"${attr('data-validate', live)}>
  <label class="ds-field__label" for="${id}">${esc(p.label)}${optional}</label>
  ${ctl}${footer}
</div>`;
    },
    wrap: (h, p) => (p.state === 'live'
      ? `<form class="sb-wide" data-validate onsubmit="return false" style="display:flex;flex-direction:column;gap:20px">${h}<button class="ds-button" data-variant="primary" style="align-self:flex-start"><span class="ds-button__label">Continue</span></button></form>`
      : `<div class="sb-wide">${h}</div>`),
  },

  select: {
    controls: [
      { id: 'label', label: 'Label', type: 'text', default: 'Currency' },
      { id: 'placeholder', label: 'Placeholder', type: 'text', default: 'Choose a currency' },
      { id: 'value', label: 'Chosen', type: 'select', options: [['', 'Nothing yet'], ['eur', 'Euro'], ['usd', 'US dollar'], ['gbp', 'British pound']], default: '' },
      { id: 'size', label: 'Size', type: 'select', options: SIZES, default: 'md' },
      { id: 'icons', label: 'Icons on options', type: 'boolean', default: false },
      { id: 'hints', label: 'Hints on options', type: 'boolean', default: true },
      { id: 'state', label: 'State', type: 'select', options: [['', 'Default (open it)'], ['error', 'Error'], ['disabled', 'Disabled']], default: '' },
      { id: 'errorMsg', label: 'Error message', type: 'text', default: 'Choose the currency to send', when: (p) => p.state === 'error' },
    ],
    note: () => 'Open it with a click, or Tab to it and press ↓. Arrows move, typing a letter jumps, Enter picks, Esc closes. Switch Viewport to Mobile to see the bottom sheet.',
    render: (p) => {
      const opts = [['eur', 'Euro', 'EUR', 'wallet'], ['usd', 'US dollar', 'USD', 'credit-card'], ['gbp', 'British pound', 'GBP', 'wallet'], ['jpy', 'Japanese yen', 'JPY', 'credit-card'], ['chf', 'Swiss franc', 'CHF', 'wallet'], ['brl', 'Brazilian real', 'BRL', 'credit-card']];
      const chosen = opts.find((o) => o[0] === p.value);
      const err = p.state === 'error';
      return `<div class="ds-field">
  <span class="ds-field__label" id="cur-label">${esc(p.label)}</span>
  <button class="ds-input ds-select"${attr('data-size', p.size === 'md' ? '' : p.size)} type="button" id="cur" aria-labelledby="cur-label" aria-controls="cur-list"${attr('aria-invalid', err && 'true')}${attr('aria-describedby', err && 'cur-error')}${attr('disabled', p.state === 'disabled')}>
    <span class="ds-select__value"${chosen ? '' : ' data-placeholder'}>${esc(chosen ? chosen[1] : p.placeholder)}</span>
    <span class="ds-icon ds-select__caret" data-icon="caret-down" aria-hidden="true"></span>
  </button>
  <ul class="ds-popover" id="cur-list" role="listbox" aria-labelledby="cur-label" hidden>
${opts.map(([v, l, h, ic]) => `    <li class="ds-option" role="option" data-value="${v}" aria-selected="${v === p.value}">${p.icons ? icon(ic) : ''}<span class="ds-option__label">${l}</span>${p.hints ? `<span class="ds-option__hint">${h}</span>` : ''}</li>`).join('\n')}
  </ul>${err ? `\n  <div class="ds-field__footer"><p class="ds-field__error" id="cur-error"><span class="ds-icon" data-icon="warning-circle" aria-hidden="true"></span><span class="ds-field__error-text">${esc(p.errorMsg)}</span></p></div>` : ''}
</div>`;
    },
    wrap: (h) => `<div class="sb-wide" style="min-height:400px">${h}</div>`,
  },

  menu: {
    controls: [
      { id: 'align', label: 'Menu lines up with the button\'s', type: 'select', options: [['start', 'Left edge'], ['end', 'Right edge']], default: 'start' },
      { id: 'trigger', label: 'Opens from', type: 'select', options: [['icon', 'Icon button (⋯)'], ['button', 'Button with ▾']], default: 'icon' },
      { id: 'kind', label: 'Items', type: 'select', options: [['actions', 'Actions (Edit, Share, Delete)'], ['choices', 'Choices (Sort by)']], default: 'actions' },
      { id: 'icons', label: 'Icons on items', type: 'boolean', default: true },
      { id: 'disabled', label: 'One item disabled', type: 'boolean', default: false, when: (p) => p.kind === 'actions' },
    ],
    note: () => 'Open it, then try the keyboard: ↑ ↓ move, typing a letter jumps, Enter runs the action, Esc closes and focus goes back to the button. Switch Viewport to Mobile for the action sheet.',
    render: (p) => {
      const item = (role, label, ic, extra = '') => `    <button class="ds-option" role="${role}" type="button"${extra}>${p.icons && ic ? icon(ic) : ''}<span class="ds-option__label">${label}</span>${role === 'menuitemradio' ? icon('check', 'ds-icon ds-option__check') : ''}</button>`;
      const items = p.kind === 'choices'
        ? ['    <div class="ds-popover__label" role="presentation">Sort by</div>',
          item('menuitemradio', 'Newest first', 'calendar-blank', ' aria-checked="true"'),
          item('menuitemradio', 'Oldest first', 'calendar-blank', ' aria-checked="false"'),
          item('menuitemradio', 'Amount, high to low', 'wallet', ' aria-checked="false"'),
          item('menuitemradio', 'Amount, low to high', 'wallet', ' aria-checked="false"')]
        : [item('menuitem', 'Edit', 'pencil-simple'),
          item('menuitem', 'Duplicate', 'copy'),
          item('menuitem', 'Share', 'share-network', p.disabled ? ' aria-disabled="true"' : ''),
          '    <div class="ds-popover__divider" role="separator"></div>',
          item('menuitem', 'Delete', 'trash', ' data-tone="danger"')];
      const trigger = p.trigger === 'icon'
        ? `<button class="ds-button ds-icon-button" data-variant="ghost" type="button" aria-label="${p.kind === 'choices' ? 'Sort transactions' : 'More options for Trip to Lisbon'}" aria-haspopup="menu" aria-controls="m1">${icon(p.kind === 'choices' ? 'list' : 'dots-three', 'ds-icon ds-button__icon')}</button>`
        : `<button class="ds-button" data-variant="secondary" type="button" aria-haspopup="menu" aria-controls="m1"><span class="ds-button__label">${p.kind === 'choices' ? 'Sort by' : 'Actions'}</span>${icon('caret-down', 'ds-icon ds-button__icon')}</button>`;
      return `${trigger}
<div class="ds-popover" id="m1"${attr('data-align', p.align === 'end' ? 'end' : '')} role="menu" aria-label="${p.kind === 'choices' ? 'Sort by' : 'Trip to Lisbon'}" hidden>
${items.join('\n')}
</div>`;
    },
    wrap: (h) => `<div style="min-height:340px;display:flex;align-items:flex-start;justify-content:center;padding-top:8px">${h}</div>`,
  },

  tooltip: {
    controls: [
      { id: 'kind', label: 'On', type: 'select', options: [['icon', 'An icon button (shows its name)'], ['extra', 'Anything (extra information)']], default: 'icon' },
      { id: 'text', label: 'Text', type: 'text', default: 'Share' },
    ],
    note: () => 'Point at it and wait half a second, or press Tab to reach it: keyboard focus shows it at once. Esc hides it. On phones, a long-press shows it.',
    render: (p) => (p.kind === 'icon'
      ? `<button class="ds-button ds-icon-button" data-variant="ghost" aria-label="${esc(p.text)}" data-tooltip>${icon('share-network', 'ds-icon ds-button__icon')}</button>`
      : `<button class="ds-button" data-variant="secondary" data-tooltip="${esc(p.text)}"><span class="ds-button__label">Copy IBAN</span>${icon('copy', 'ds-icon ds-button__icon')}</button>`),
    wrap: (h) => `<div style="padding-top:48px">${h}</div>`,
  },

  'summary-list': {
    controls: [
      { id: 'layout', label: 'Layout', type: 'select', options: [['', 'Side by side'], ['stacked', 'Stacked']], default: '' },
      { id: 'dividers', label: 'Dividers', type: 'boolean', default: true },
      { id: 'total', label: 'Total row', type: 'boolean', default: true },
      { id: 'action', label: '"Change" action on a row', type: 'boolean', default: false },
      { id: 'note', label: 'A long value (note)', type: 'boolean', default: false },
    ],
    render: (p) => {
      const rows = [['To', 'Ana Silva'], ['Amount', '€42.50'], ['Fee', 'Free'], ['Arrives', 'Tomorrow']];
      if (p.note) rows.push(['Note', 'Dinner on Friday at Taberna da Rua das Flores, split four ways']);
      const row = ([k, v]) => `  <div class="ds-summary__row"><dt>${k}</dt><dd>${v}${p.action && k === 'Fee' ? ' <a class="ds-link ds-summary__action" href="#">Change<span class="ds-visually-hidden"> fee</span></a>' : ''}</dd></div>`;
      return `<dl class="ds-summary"${attr('data-layout', p.layout)}${attr('data-dividers', p.dividers)}>
${rows.map(row).join('\n')}${p.total ? '\n  <div class="ds-summary__row" data-total><dt>Total</dt><dd>€42.50</dd></div>' : ''}
</dl>`;
    },
    wrap: (h) => `<div class="sb-wide" style="max-width:420px">${h}</div>`,
  },

  stat: {
    controls: [
      { id: 'label', label: 'Label', type: 'text', default: 'Total balance' },
      { id: 'value', label: 'Value', type: 'text', default: '€12,480.20' },
      { id: 'size', label: 'Size', type: 'select', options: [['sm', 'Small'], ['', 'Medium'], ['lg', 'Large'], ['display', 'Display']], default: 'display' },
      { id: 'align', label: 'Align', type: 'select', options: [['', 'Start'], ['center', 'Center']], default: '' },
      { id: 'change', label: 'Change', type: 'select', options: [['up-good', '+2.4% (good)'], ['up-bad', '+18% spending (bad)'], ['flat', 'No change'], ['', 'None']], default: 'up-good' },
      { id: 'context', label: 'Compared to', type: 'text', default: 'than last month', when: (p) => p.change },
      { id: 'count', label: 'Count to a new value (demo)', type: 'boolean', default: false },
    ],
    render: (p) => {
      const ch = { 'up-good': ['success', 'arrow-up', '2.4%'], 'up-bad': ['error', 'arrow-up', '18%'], flat: ['neutral', 'minus', '0%'] }[p.change];
      return `<div class="ds-stat"${attr('data-size', p.size)}${attr('data-align', p.align)}>
  <span class="ds-stat__label">${esc(p.label)}</span>
  <span class="ds-stat__value"${ch ? ' aria-describedby="st-change"' : ''}${p.count ? ' data-demo-count' : ''}>${esc(p.value)}</span>${ch ? `
  <span class="ds-stat__change" id="st-change">
    <span class="ds-badge" data-size="sm" data-tone="${ch[0]}">${icon(ch[1])}${ch[2]}</span>
    <span class="ds-stat__context">${esc(p.context)}</span>
  </span>` : ''}
</div>`;
    },
    note: (p) => (p.count ? 'Counts from 0 to the value every time it renders (animateStat). With Reduce motion on, it just shows the value.' : ''),
  },

  chart: {
    controls: [
      { id: 'data', label: 'Example', type: 'select', options: [['month', 'Spending by month (one series)'], ['category', 'By category (several series)'], ['merchants', 'Top merchants (ranking)']], default: 'month' },
      { id: 'orientation', label: 'Orientation', type: 'select', options: [['vertical', 'Vertical'], ['horizontal', 'Horizontal']], default: 'vertical' },
      { id: 'stack', label: 'Stacked', type: 'boolean', default: false, when: (p) => p.data === 'category' },
      { id: 'n', label: 'Number of series', type: 'select', options: [['2', '2'], ['3', '3'], ['4', '4'], ['6', '6'], ['8', '8 (folds into Other)']], default: '4', when: (p) => p.data === 'category' },
      { id: 'highlight', label: 'Highlight one bar', type: 'boolean', default: true, when: (p) => p.data !== 'category' },
    ],
    note: (p) => (p.data === 'category' ? 'Series take the theme\'s chart colors in order: its own primary and accent first, then helper hues picked to pass the colorblind test. Switch themes in the top bar to see each one. Past the theme\'s count, the rest fold into "Other".'
      : 'One series: every bar is a tint of the primary, the highlighted one is the full primary with its value in a pill. Hover or focus a bar (arrow keys move) for its value; "Table" shows every number.'),
    render: (p) => {
      const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const CATS = [['Food', [420, 460, 390, 510, 480, 530]], ['Transport', [180, 160, 210, 190, 170, 200]], ['Bills', [640, 640, 650, 660, 660, 670]], ['Fun', [240, 460, 140, 450, 340, 530]], ['Health', [60, 90, 40, 120, 80, 70]], ['Travel', [0, 820, 0, 0, 310, 0]], ['Gifts', [30, 20, 40, 60, 90, 380]], ['Pets', [45, 50, 45, 60, 45, 55]]];
      let o, title, sub;
      if (p.data === 'category') {
        const n = +p.n, cats = p.stack ? months : months.slice(3);
        o = { categories: cats, series: CATS.slice(0, n).map(([name, v]) => ({ name, values: p.stack ? v : v.slice(3) })), stack: !!p.stack };
        title = 'Spending by category'; sub = p.stack ? 'Last 6 months' : 'Last 3 months';
      } else if (p.data === 'merchants') {
        o = { categories: ['Continente', 'Uber', 'EDP', 'Netflix', 'Zara'], series: [{ name: 'Spent', values: [612, 240, 180, 95, 160] }], highlight: p.highlight ? 0 : undefined };
        title = 'Top merchants'; sub = 'This month';
      } else {
        o = { categories: months, series: [{ name: 'Spending', values: [1480, 1720, 1390, 1810, 1650, 1930] }], highlight: p.highlight ? 5 : undefined };
        title = 'Spending by month'; sub = 'Last 6 months';
      }
      o.orientation = p.orientation;
      return `<div class="ds-card" style="width:min(100%, 520px)">
  <figure class="ds-chart" id="spending" aria-labelledby="ch-t">
    <figcaption class="ds-chart__header">
      <div class="ds-chart__titles">
        <h3 class="ds-chart__title" id="ch-t">${title}</h3>
        <p class="ds-chart__subtitle">${sub}</p>
      </div>
    </figcaption>
  </figure>
</div>
<script type="module">
import { renderBarChart } from '/components/web/content/chart.js';
renderBarChart(document.getElementById('spending'), {
  ${Object.entries(o).filter(([, v]) => v !== undefined).map(([k, v]) => `${k}: ${JSON.stringify(v).replace(/"(\w+)":/g, '$1: ').replace(/,(?=\S)/g, ', ')}`).join(',\n  ')},
  format: (v) => '€' + v.toLocaleString('en'),
});
</script>`;
    },
  },
  'line-chart': {
    controls: [
      { id: 'data', label: 'Example', type: 'select', options: [['balance', 'Balance over a year (one series)'], ['category', 'Spending by category (several series)']], default: 'balance' },
      { id: 'n', label: 'Number of series', type: 'select', options: [['2', '2'], ['3', '3'], ['4', '4'], ['6', '6'], ['8', '8 (folds into Other)']], default: '3', when: (p) => p.data === 'category' },
      { id: 'gap', label: 'A missing month', type: 'boolean', default: false },
      { id: 'area', label: 'Area wash', type: 'boolean', default: true, when: (p) => p.data === 'balance' },
      { id: 'zero', label: 'Axis starts at 0', type: 'boolean', default: false },
    ],
    note: (p) => (p.data === 'category' ? 'Series take the theme\'s chart colors in order, the same as the bar chart. Up to 4 lines get their names at the line ends when they don\'t collide (desktop only); the legend is always there. Hover, tap or use the arrow keys to read every line at once.'
      : 'One series: the primary line with a soft wash, its latest value in a pill. The axis starts just below the lowest value so the change is visible; turn on "Axis starts at 0" when the size itself matters.'),
    render: (p) => {
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const CATS = [['Food', [420, 450, 390, 510, 480, 460, 530, 560, 500, 520, 490, 540]], ['Bills', [300, 300, 310, 310, 320, 320, 330, 330, 330, 340, 340, 350]], ['Transport', [120, 140, 180, 160, 150, 190, 210, 170, 160, 190, 200, 180]], ['Fun', [240, 200, 260, 220, 280, 310, 380, 420, 250, 230, 260, 450]], ['Health', [60, 90, 40, 120, 80, 70, 50, 60, 90, 110, 70, 80]], ['Travel', [0, 0, 0, 120, 0, 380, 820, 640, 0, 0, 0, 310]], ['Gifts', [30, 20, 40, 60, 90, 20, 30, 20, 40, 50, 90, 380]], ['Pets', [45, 50, 45, 60, 45, 55, 45, 50, 45, 60, 45, 55]]];
      const hole = (v) => (p.gap ? v.map((x, i) => (i === 5 ? null : x)) : v);
      let o, title, sub;
      if (p.data === 'category') {
        o = { categories: months, series: CATS.slice(0, +p.n).map(([name, v]) => ({ name, values: hole(v) })) };
        title = 'Spending by category'; sub = 'This year';
      } else {
        o = { categories: months, series: [{ name: 'Balance', values: hole([3200, 3400, 3100, 3800, 4100, 3900, 4400, 4700, 4500, 5100, 5300, 5600]) }], area: !!p.area };
        title = 'Balance'; sub = 'Last 12 months';
      }
      if (p.zero) o.zero = true;
      return `<div class="ds-card" style="width:min(100%, 560px)">
  <figure class="ds-chart" id="trend" aria-labelledby="lc-t">
    <figcaption class="ds-chart__header">
      <div class="ds-chart__titles">
        <h3 class="ds-chart__title" id="lc-t">${title}</h3>
        <p class="ds-chart__subtitle">${sub}</p>
      </div>
    </figcaption>
  </figure>
</div>
<script type="module">
import { renderLineChart } from '/components/web/content/chart.js';
renderLineChart(document.getElementById('trend'), {
  ${Object.entries(o).map(([k, v]) => `${k}: ${JSON.stringify(v).replace(/"(\w+)":/g, '$1: ').replace(/,(?=\S)/g, ', ')}`).join(',\n  ')},
  format: (v) => '€' + v.toLocaleString('en'),
});
</script>`;
    },
  },

  'empty-state': {
    controls: [
      { id: 'kind', label: 'Kind', type: 'select', options: [['first', 'First use'], ['none', 'No results'], ['error', "Couldn't load"], ['done', 'All done']], default: 'first' },
      { id: 'size', label: 'Size', type: 'select', options: [['', 'Page'], ['sm', 'Small (in a card or list)']], default: '' },
    ],
    render: (p) => {
      const k = {
        first: ['receipt', '', 'No payments yet', 'Payments you send and receive show up here.', ['primary', 'Send money', 'paper-plane-tilt']],
        none: ['magnifying-glass', 'neutral', 'Nothing matches “taxi”', 'Check the spelling, or search by amount or date.', ['secondary', 'Clear search', '']],
        error: ['wifi-slash', 'error', "Can't load your activity", "Check your connection. Your money is safe, we just can't show it right now.", ['secondary', 'Try again', '']],
        done: ['check-circle', '', "You're all caught up", 'New notifications will show up here.', null],
      }[p.kind];
      return `<div class="ds-empty"${attr('data-size', p.size)}${attr('data-tone', k[1])}>
  <span class="ds-empty__art">${icon(k[0])}</span>
  <h2 class="ds-empty__title">${esc(k[2])}</h2>
  <p class="ds-empty__text">${esc(k[3])}</p>${k[4] ? `
  <div class="ds-empty__actions"><button class="ds-button" data-variant="${k[4][0]}"${p.size ? ' data-size="sm"' : ''} type="button">${k[4][2] ? icon(k[4][2], 'ds-icon ds-button__icon') : ''}<span class="ds-button__label">${k[4][1]}</span></button></div>` : ''}
</div>`;
    },
    wrap: (h, p) => (p.size ? `<div class="ds-card" style="max-width:360px;margin:auto">${h}</div>` : h),
  },

  alert: {
    controls: [
      { id: 'tone', label: 'Tone', type: 'select', options: ['info', 'success', 'warning', 'error'], default: 'warning' },
      { id: 'title', label: 'Title', type: 'text', default: 'Your card expires soon' },
      { id: 'message', label: 'Message', type: 'text', default: 'It expires on 31 January. Update it to keep your payments going.' },
      { id: 'action', label: 'Action (button on the right)', type: 'text', default: 'Update card' },
      { id: 'more', label: 'Show more (extra info)', type: 'boolean', default: false },
      { id: 'dismiss', label: 'Can be dismissed', type: 'boolean', default: true },
      { id: 'live', label: 'Appears after something happens', type: 'boolean', default: false },
    ],
    render: (p) => {
      const ic = { info: 'info', success: 'check-circle', warning: 'warning', error: 'warning-circle' }[p.tone];
      const role = p.live ? ` role="${p.tone === 'error' || p.tone === 'warning' ? 'alert' : 'status'}"` : '';
      return `<div class="ds-alert"${attr('data-tone', p.tone === 'info' ? '' : p.tone)}${role}>
  ${icon(ic, 'ds-icon ds-alert__icon')}
  <div class="ds-alert__body">${p.title ? `\n    <p class="ds-alert__title">${esc(p.title)}</p>` : ''}
    <p class="ds-alert__message">${esc(p.message)}</p>${p.more ? `
    <button class="ds-alert__more" type="button" aria-expanded="false" aria-controls="alert-more"><span class="ds-alert__more-label">Show more</span>${icon('caret-down')}</button>` : ''}
  </div>${p.action ? `\n  <button class="ds-button ds-alert__action" data-variant="ghost" data-size="sm" type="button"><span class="ds-button__label">${esc(p.action)}</span></button>` : ''}${p.dismiss ? `\n  <button class="ds-alert__close" type="button" aria-label="Dismiss">${icon('x')}</button>` : ''}${p.more ? `\n  <div class="ds-alert__details" id="alert-more" hidden><p>Your new card arrives in 3–5 working days. The number stays the same, so subscriptions keep working.</p></div>` : ''}
</div>`;
    },
    note: (p) => (p.live ? 'Screen readers announce it when it appears (role="alert" for warnings and errors, "status" for the others).' : ''),
    wrap: (h) => `<div class="sb-wide" style="max-width:520px">${h}</div>`,
  },

  toast: {
    controls: [
      { id: 'tone', label: 'Tone', type: 'select', options: ['neutral', 'success', 'info', 'warning', 'error'], default: 'success' },
      { id: 'message', label: 'Message', type: 'text', default: '€250.00 sent to Ana Silva' },
      { id: 'icon', label: 'Icon (neutral only; tones use their own)', type: 'icon', allowNone: true, default: 'check-circle' },
      { id: 'action', label: 'Action', type: 'text', default: '' },
    ],
    note: () => 'Press the button to show it. It stays 5 seconds (8 with an action) and pauses while you point at it. Showing another one replaces it. Tones look like the Alert banner; warnings and errors are announced right away.',
    render: (p) => `import { showToast } from '/components/web/messages/toast.js';

showToast({ message: '${p.message.replace(/'/g, "\\'")}'${p.tone !== 'neutral' ? `, tone: '${p.tone}'` : p.icon ? `, icon: '${p.icon}'` : ''}${p.action ? `, action: '${p.action.replace(/'/g, "\\'")}', onAction: () => { /* … */ }` : ''} });`,
    wrap: (h, p) => `<div style="min-height:220px;display:flex;align-items:flex-start;justify-content:center;padding-top:24px"><button class="ds-button" data-variant="primary" data-demo-toast='${esc(JSON.stringify({ message: p.message, tone: p.tone !== 'neutral' ? p.tone : undefined, icon: p.tone === 'neutral' ? p.icon || undefined : undefined, action: p.action || undefined }))}'><span class="ds-button__label">Show toast</span></button></div>`,
  },

  card: {
    controls: [
      { id: 'variant', label: 'Variant', type: 'select', options: [['', 'Outlined'], ['elevated', 'Elevated'], ['filled', 'Filled'], ['highlight', 'Highlight'], ['glow', 'Glow (bold)'], ['tinted', 'Tinted (bold)'], ['inverse', 'Inverse (bold)'], ['photo', 'Photo (bold)']], default: '' },
      { id: 'tone', label: 'Color', type: 'select', options: [['', 'Primary'], ['accent', 'Accent']], default: '', when: (p) => ['glow', 'tinted', 'highlight'].includes(p.variant) },
      { id: 'title', label: 'Title', type: 'text', default: 'Trip to Lisbon' },
      { id: 'subtitle', label: 'Subtitle', type: 'text', default: '4 nights · 2 people' },
      { id: 'value', label: 'Big number', type: 'text', default: '' },
      { id: 'iconTile', label: 'Icon tile', type: 'boolean', default: false },
      { id: 'media', label: 'Image on top', type: 'boolean', default: true, when: (p) => p.variant !== 'photo' },
      { id: 'clickable', label: 'Whole card opens something', type: 'boolean', default: true },
      { id: 'menu', label: '⋯ action in the header', type: 'boolean', default: true },
      { id: 'content', label: 'Body', type: 'select', options: [['text', 'Text'], ['list', 'A list'], ['none', 'Nothing']], default: 'text' },
      { id: 'footer', label: 'Footer', type: 'select', options: [['', 'None'], ['one', 'One action'], ['two', 'Two actions'], ['info', 'Note + action']], default: '' },
      { id: 'divider', label: 'Line above the footer', type: 'boolean', default: false, when: (p) => !!p.footer },
    ],
    note: (p) => (p.clickable ? 'Hover lifts it, pressing squashes it a little, Tab shows the focus ring. The ⋯ and the buttons still work on their own.' : ''),
    render: (p) => {
      const title = p.clickable ? `<a class="ds-card__link" href="/trips/lisbon">${esc(p.title)}</a>` : esc(p.title);
      // The "photo": a soft gradient made from theme colors, standing in for a real image
      const media = p.media && p.variant !== 'photo' ? `\n  <div class="ds-card__media" style="background:linear-gradient(135deg, var(--color-background-primary-subtle), var(--color-background-accent-subtle))"></div>` : '';
      const menu = p.menu ? `\n    <button class="ds-button ds-icon-button" data-variant="ghost" data-size="sm" aria-label="More options for ${esc(p.title)}" data-tooltip>${icon('dots-three', 'ds-icon ds-button__icon')}</button>` : '';
      const body = p.content === 'text'
        ? `\n  <div class="ds-card__body"><p class="ds-text" data-role="body-sm" data-tone="secondary">Old town apartment with a river view, 10 minutes from the tram. Free cancellation until 1 March.</p></div>`
        : p.content === 'list'
          ? `\n  <ul class="ds-list" data-dividers>
    <li><div class="ds-list-item"><span class="ds-list-item__lead">${icon('calendar-blank')}</span><span class="ds-list-item__content"><span class="ds-list-item__title">12–16 March</span></span></div></li>
    <li><div class="ds-list-item"><span class="ds-list-item__lead">${icon('wallet')}</span><span class="ds-list-item__content"><span class="ds-list-item__title">€640 total</span></span><span class="ds-list-item__trail"><span class="ds-badge" data-size="sm" data-tone="success">Paid</span></span></div></li>
  </ul>` : '';
      const btn = (v, l) => `\n    <button class="ds-button" data-variant="${v}" data-size="sm"><span class="ds-button__label">${l}</span></button>`;
      const inside = { one: btn('primary', 'Check in'), two: btn('secondary', 'Directions') + btn('primary', 'Check in'), info: `\n    <span class="ds-actions__info"><strong>€640</strong> · paid</span>` + btn('primary', 'Check in') }[p.footer];
      const footer = p.footer ? `\n  <footer class="ds-card__footer"${p.divider ? ' data-divider' : ''}>${inside}\n  </footer>` : '';
      // Photo: a free Unsplash photo, linked (not saved in the project)
      const bg = p.variant === 'photo' ? `\n  <img class="ds-card__bg" alt="" src="https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=900&q=75&auto=format&fit=crop">` : '';
      const tile = p.iconTile ? `\n  <span class="ds-card__icon">${icon('wallet')}</span>` : '';
      const value = p.value ? `\n      <p class="ds-card__value">${esc(p.value)}</p>` : '';
      return `<article class="ds-card"${attr('data-variant', p.variant)}${attr('data-tone', ['glow', 'tinted', 'highlight'].includes(p.variant) ? p.tone : '')}>${bg}${media}${tile}
  <header class="ds-card__header">
    <div class="ds-card__titles">
      <h3 class="ds-card__title">${title}</h3>${value}${p.subtitle ? `\n      <p class="ds-card__subtitle">${esc(p.subtitle)}</p>` : ''}
    </div>${menu}
  </header>${body}${footer}
</article>`;
    },
    wrap: (h) => `<div style="width:100%;max-width:380px">${h}</div>`,
  },

  'list-item': {
    controls: [
      { id: 'lead', label: 'Leading', type: 'select', options: [['avatar', 'Avatar'], ['icon', 'Icon'], ['checkbox', 'Checkbox'], ['', 'Nothing']], default: 'avatar' },
      { id: 'lines', label: 'Lines', type: 'select', options: [['1', 'One'], ['2', 'Two'], ['3', 'Three (with overline)']], default: '2' },
      { id: 'trail', label: 'Trailing', type: 'select', options: [['meta', 'Amount'], ['badge', 'Badge'], ['switch', 'Switch'], ['chevron', 'Chevron (opens a page)'], ['', 'Nothing']], default: 'meta' },
      { id: 'interactive', label: 'Rows can be pressed', type: 'boolean', default: true, when: (p) => p.trail !== 'switch' && p.lead !== 'checkbox' },
      { id: 'dividers', label: 'Dividers', type: 'select', options: [['inset', 'Inset'], ['full', 'Full width'], ['', 'None']], default: 'inset' },
      { id: 'current', label: 'First row is the current page', type: 'boolean', default: false, when: (p) => p.interactive && p.trail !== 'switch' && p.lead !== 'checkbox' },
      { id: 'disabled', label: 'Last row disabled', type: 'boolean', default: false },
      { id: 'actions', label: 'Row actions', type: 'select', options: [['', 'None'], ['1', '1: Remove (icon)'], ['2', '2: Edit + Remove (icons; ⋯ on phones)'], ['3', '3+: ⋯ menu']], default: '', when: (p) => p.trail !== 'switch' && p.lead !== 'checkbox' },
      { id: 'inCard', label: 'Inside a card', type: 'boolean', default: true },
      { id: 'header', label: 'Section header', type: 'select', options: [['', 'None'], ['plain', 'Title'], ['meta', 'Title + total'], ['action', 'Title + "See all"']], default: '' },
    ],
    note: (p) => (p.trail === 'switch' || p.lead === 'checkbox' ? 'The whole row toggles the control, so the tap target is big.' : ''),
    render: (p) => {
      const rows = [['Ana Silva', 'Dinner on Friday', 'Yesterday', '−€42.50', 'success', 'Paid', 'user'], ['Café Bica', 'Card payment', 'Today', '−€3.20', 'warning', 'Pending', 'credit-card'], ['Rui Costa', 'Rent share', 'Monday', '+€450.00', 'success', 'Received', 'wallet']];
      const toggle = p.trail === 'switch' || p.lead === 'checkbox';
      const tag = toggle ? 'label' : p.interactive ? 'a' : 'div';
      const item = ([name, text, over, amount, tone, status, ic], i) => {
        const disabled = p.disabled && i === rows.length - 1;
        const lead = p.lead === 'avatar' ? `<span class="ds-list-item__lead"><span class="ds-avatar" data-name="${name}" aria-hidden="true"></span></span>`
          : p.lead === 'icon' ? `<span class="ds-list-item__lead">${icon(ic)}</span>`
            : p.lead === 'checkbox' ? `<span class="ds-list-item__lead"><span class="ds-choice"><input class="ds-choice__input" type="checkbox"${attr('disabled', disabled)}><span class="ds-choice__control" aria-hidden="true">${CHECK_SVG}</span></span></span>` : '';
        const trail = p.trail === 'meta' ? `<span class="ds-list-item__trail"><strong>${amount}</strong></span>`
          : p.trail === 'badge' ? `<span class="ds-list-item__trail"><span class="ds-badge" data-size="sm" data-tone="${tone}">${status}</span></span>`
            : p.trail === 'switch' ? `<span class="ds-list-item__trail"><span class="ds-switch"><input class="ds-switch__input" type="checkbox" role="switch"${attr('checked', i !== 1)}${attr('disabled', disabled)}><span class="ds-switch__track" aria-hidden="true"><span class="ds-switch__thumb"></span></span></span></span>`
              : p.trail === 'chevron' ? `<span class="ds-list-item__trail">${icon('caret-right', 'ds-icon ds-list-item__chevron')}</span>` : '';
        const content = `<span class="ds-list-item__content">${p.lines === '3' ? `<span class="ds-list-item__overline">${over}</span>` : ''}<span class="ds-list-item__title">${name}</span>${p.lines !== '1' ? `<span class="ds-list-item__text">${text}</span>` : ''}</span>`;
        const href = tag === 'a' ? ` href="/activity/${i + 1}"` : '';
        const ib = (ic, label, tone) => `<button class="ds-button ds-icon-button" data-variant="ghost"${tone ? ' data-tone="danger"' : ''} type="button" aria-label="${label} ${name}" data-tooltip>${icon(ic, 'ds-icon ds-button__icon')}</button>`;
        const opt = (ic, label, tone) => `<button class="ds-option" role="menuitem" type="button"${tone ? ' data-tone="danger"' : ''}>${icon(ic)}<span class="ds-option__label">${label}</span></button>`;
        const menu = (items) => `<button class="ds-button ds-icon-button ds-list-item__more" data-variant="ghost" type="button" aria-label="Options for ${name}" aria-haspopup="menu" aria-controls="ra-${i}">${icon('dots-three', 'ds-icon ds-button__icon')}</button><div class="ds-popover" id="ra-${i}" data-align="end" role="menu" aria-label="${name}" hidden>${items}</div>`;
        const acts = !p.actions || toggle ? ''
          : p.actions === '1' ? `<div class="ds-list-item__actions">${ib('trash', 'Remove', true)}</div>`
            : p.actions === '2' ? `<div class="ds-list-item__actions" data-collapse>${ib('pencil-simple', 'Edit')}${ib('trash', 'Remove', true)}${menu(opt('pencil-simple', 'Edit') + '<div class="ds-popover__divider" role="separator"></div>' + opt('trash', 'Remove', true))}</div>`
              : `<div class="ds-list-item__actions">${menu(opt('pencil-simple', 'Edit') + opt('share-network', 'Share') + opt('download-simple', 'Download receipt') + '<div class="ds-popover__divider" role="separator"></div>' + opt('trash', 'Remove', true))}</div>`;
        const shownTrail = acts ? '' : trail;
        return `  <li><${tag} class="ds-list-item"${href}${attr('data-lines', p.lines === '3' && '3')}${attr('aria-current', p.current && i === 0 && 'page')}${attr('aria-disabled', disabled && tag !== 'label' && 'true')}>${lead}${content}${shownTrail}</${tag}>${acts}</li>`;
      };
      const header = p.header ? `<div class="ds-list-header">
  <h2 class="ds-list-header__title" id="lh-today">Today</h2>${p.header === 'meta' ? '\n  <span class="ds-list-header__meta">−€45.70</span>' : ''}${p.header === 'action' ? '\n  <a class="ds-button ds-list-header__action" data-variant="ghost" data-size="sm" href="#"><span class="ds-button__label">See all</span><span class="ds-visually-hidden"> payments today</span></a>' : ''}
</div>
` : '';
      const list = `${header}<ul class="ds-list"${p.header ? ' aria-labelledby="lh-today"' : ''}${p.dividers === 'inset' ? ' data-dividers' : p.dividers === 'full' ? ' data-dividers="full"' : ''}${p.lead === 'avatar' ? '' : ' style="--list-divider-inset: 56px"'}>
${rows.map(item).join('\n')}
</ul>`;
      return p.inCard ? `<section class="ds-card"><header class="ds-card__header"><div class="ds-card__titles"><h3 class="ds-card__title">Recent activity</h3></div></header>
${list}
</section>` : list;
    },
    wrap: (h) => `<div style="width:100%;max-width:420px">${h}</div>`,
  },

  tabs: {
    controls: [
      { id: 'count', label: 'Number of tabs', type: 'select', options: ['2', '3', '4', '6'], default: '4' },
      { id: 'icons', label: 'Icons', type: 'boolean', default: false },
      { id: 'badge', label: 'Count on "Activity"', type: 'boolean', default: true },
      { id: 'fill', label: 'Fill the width', type: 'boolean', default: false },
    ],
    note: () => 'Click the tabs to see the indicator flow. Or Tab to the row and use ← → (Home / End jump). Switch Viewport to Mobile to see them scroll sideways.',
    render: (p) => {
      const all = [['overview', 'Overview', 'house'], ['activity', 'Activity', 'list'], ['cards', 'Cards', 'credit-card'], ['settings', 'Settings', 'gear'], ['statements', 'Statements', 'download-simple'], ['help', 'Help', 'question']];
      const tabs = all.slice(0, Number(p.count));
      return `<div class="ds-tabs" role="tablist" aria-label="Account"${attr('data-fill', p.fill)}>
${tabs.map(([k, l, ic], i) => `  <button class="ds-tab" role="tab" id="t-${k}" aria-controls="p-${k}" aria-selected="${i === 0}">${p.icons ? icon(ic) : ''}${l}${p.badge && k === 'activity' ? '<span class="ds-badge" data-size="sm" data-tone="primary">3</span>' : ''}</button>`).join('\n')}
</div>
${tabs.map(([k, l], i) => `<div class="ds-tabpanel" role="tabpanel" id="p-${k}" aria-labelledby="t-${k}" tabindex="0"${i ? ' hidden' : ''}><p class="ds-text" data-tone="secondary">${l} content goes here.</p></div>`).join('\n')}`;
    },
    wrap: (h) => `<div style="width:100%;max-width:560px">${h}</div>`,
  },

  'segmented-control': {
    controls: [
      { id: 'kind', label: 'Options', type: 'select', options: [['text', 'Words (Week · Month · Year)'], ['icons', 'Icons only (List · Grid)'], ['both', 'Icon and word']], default: 'text' },
      { id: 'size', label: 'Size', type: 'select', options: [['md', 'Medium'], ['sm', 'Small']], default: 'md' },
      { id: 'fill', label: 'Fill the width', type: 'boolean', default: false },
    ],
    note: () => 'Click an option to see the thumb slide and squeeze. Tab reaches the group; ← → change the option.',
    render: (p) => {
      const opts = p.kind === 'icons' ? [['list', 'List', 'list'], ['grid', 'Grid', 'dots-three']]
        : p.kind === 'both' ? [['in', 'Income', 'download-simple'], ['out', 'Spending', 'upload-simple']]
          : [['week', 'Week'], ['month', 'Month'], ['year', 'Year']];
      return `<div class="ds-segmented" role="radiogroup" aria-label="${p.kind === 'icons' ? 'View' : p.kind === 'both' ? 'Show' : 'Period'}"${attr('data-size', p.size === 'sm' && 'sm')}${attr('data-fill', p.fill)}>
${opts.map(([v, l, ic], i) => `  <label class="ds-segment"><input class="ds-segment__input" type="radio" name="seg" value="${v}"${i === (p.kind === 'text' ? 1 : 0) ? ' checked' : ''}${p.kind === 'icons' ? ` aria-label="${l}"` : ''}>${ic ? icon(ic) : ''}${p.kind === 'icons' ? '' : l}</label>`).join('\n')}
</div>`;
    },
    wrap: (h, p) => (p.fill ? wide(h) : h),
  },

  dialog: {
    controls: [
      { id: 'kind', label: 'Example', type: 'select', options: [['confirm', 'Destructive confirmation'], ['form', 'Short form'], ['info', 'Information'], ['drawer', 'Drawer (menu)'], ['fullscreen', 'Fullscreen (demo)']], default: 'confirm' },
      { id: 'icon', label: 'Icon (next to the title)', type: 'boolean', default: true, when: (p) => p.kind === 'confirm' || p.kind === 'info' },
      { id: 'desc', label: 'Description', type: 'boolean', default: true, when: (p) => p.kind !== 'drawer' && p.kind !== 'fullscreen' },
      { id: 'close', label: '✕ to close', type: 'boolean', default: true, when: (p) => p.kind !== 'drawer' && p.kind !== 'fullscreen' },
    ],
    note: (p) => (p.kind === 'confirm' ? 'Press the button to open it. Focus lands on the safe button; Esc or "Keep account" closes it; clicking the dimmed page does nothing (data-modal), because it\'s destructive. Switch Viewport to Mobile for the bottom sheet.'
      : 'Press the button to open it. Esc, the buttons, or a click on the dimmed page close it, and focus returns to the button. Mobile shows the bottom sheet.'),
    render: (p) => {
      const x = p.close ? `\n    <button class="ds-button ds-icon-button ds-dialog__close" data-variant="ghost" data-size="sm" aria-label="Close" data-dialog-close>${icon('x', 'ds-icon ds-button__icon')}</button>` : '';
      const DESC = { confirm: 'Closing can\'t be undone.', form: 'We\'ll check the IBAN before you send.', info: 'What a transfer costs, and when.' };
      const titles = (title) => p.desc ? `\n    <div class="ds-dialog__titles">\n      <h2 class="ds-dialog__title" id="d1-title">${title}</h2>\n      <p class="ds-dialog__description" id="d1-desc">${DESC[p.kind]}</p>\n    </div>` : `\n    <h2 class="ds-dialog__title" id="d1-title">${title}</h2>`;
      const described = p.desc ? ' aria-describedby="d1-desc"' : '';
      if (p.kind === 'drawer') return `<button class="ds-button ds-icon-button" data-variant="secondary" aria-label="Menu" data-dialog-open="d1">${icon('list', 'ds-icon ds-button__icon')}</button>
<dialog class="ds-dialog" data-variant="drawer" id="d1" aria-labelledby="d1-title">
  <div class="ds-dialog__header">
    <h2 class="ds-dialog__title" id="d1-title">Menu</h2>
    <button class="ds-button ds-icon-button" data-variant="ghost" data-size="sm" aria-label="Close" data-dialog-close>${icon('x', 'ds-icon ds-button__icon')}</button>
  </div>
  <div class="ds-dialog__body">
    <nav class="ds-header__nav" aria-label="Main"><a href="/" aria-current="page">Work</a><a href="/about">About</a><a href="/journal">Journal</a><a href="/contact">Contact</a></nav>
  </div>
</dialog>`;
      if (p.kind === 'fullscreen') return `<button class="ds-button" data-variant="primary" data-dialog-open="d1"><span class="ds-button__label">Open the demo</span></button>
<dialog class="ds-dialog" data-variant="fullscreen" id="d1" aria-labelledby="d1-title">
  <div class="ds-dialog__header">
    <h2 class="ds-dialog__title" id="d1-title">Product demo</h2>
    <button class="ds-button ds-icon-button" data-variant="ghost" data-size="sm" aria-label="Close" data-dialog-close>${icon('x', 'ds-icon ds-button__icon')}</button>
  </div>
  <div class="ds-dialog__body">
    <div class="ds-card" style="aspect-ratio:16/9;max-width:960px;width:100%;margin:auto;display:grid;place-items:center">The demo fills the screen here</div>
  </div>
</dialog>`;
      if (p.kind === 'form') return `<button class="ds-button" data-variant="primary" data-dialog-open="d1"><span class="ds-icon ds-button__icon" data-icon="plus" aria-hidden="true"></span><span class="ds-button__label">New recipient</span></button>
<dialog class="ds-dialog" data-size="sm" id="d1" aria-labelledby="d1-title"${described}>
  <div class="ds-dialog__header">${titles('New recipient')}${x}
  </div>
  <div class="ds-dialog__body stack-form">
    <div class="ds-field"><label class="ds-field__label" for="rn">Full name</label><div class="ds-input"><input class="ds-input__field" id="rn" autocomplete="name"></div></div>
    <div class="ds-field"><label class="ds-field__label" for="ri">IBAN</label><div class="ds-input"><input class="ds-input__field" id="ri" placeholder="PT50 0002 …"></div></div>
  </div>
  <div class="ds-dialog__footer">
    <button class="ds-button" data-variant="ghost" data-dialog-close>Cancel</button>
    <button class="ds-button" data-variant="primary" data-dialog-close="save"><span class="ds-button__label">Add recipient</span></button>
  </div>
</dialog>`;
      const confirm = p.kind === 'confirm';
      return `<button class="ds-button" data-variant="${confirm ? 'primary' : 'secondary'}"${confirm ? ' data-tone="danger"' : ''} data-dialog-open="d1"><span class="ds-button__label">${confirm ? 'Close account' : 'What are fees?'}</span></button>
<dialog class="ds-dialog" data-size="sm" id="d1" aria-labelledby="d1-title"${described}${confirm ? ' data-tone="error" data-modal' : ''}>
  <div class="ds-dialog__header">${p.icon ? `\n    <span class="ds-dialog__icon">${icon(confirm ? 'warning-circle' : 'info')}</span>` : ''}
${titles(confirm ? 'Close your account?' : 'About fees')}${x}
  </div>
  <div class="ds-dialog__body">
    <p>${confirm ? 'You still have €12,480.20. Move it to another bank first.' : 'Standard transfers are free. Instant transfers cost €1.00 and arrive in seconds. We never add hidden fees to the exchange rate.'}</p>
  </div>
  <div class="ds-dialog__footer">
    ${confirm ? `<button class="ds-button" data-variant="secondary" data-dialog-close autofocus><span class="ds-button__label">Keep account</span></button>
    <button class="ds-button" data-variant="primary" data-tone="danger" data-dialog-close="confirm"><span class="ds-button__label">Close account</span></button>`
    : '<button class="ds-button" data-variant="primary" data-dialog-close autofocus><span class="ds-button__label">Got it</span></button>'}
  </div>
</dialog>`;
    },
    wrap: (h) => `<div style="min-height:440px;display:flex;align-items:flex-start;justify-content:center;padding-top:32px"><style>.stack-form{display:flex;flex-direction:column;gap:16px}</style>${h}</div>`,
  },

  header: {
    controls: [
      { id: 'variant', label: 'Variant', type: 'select', options: [['app', 'App (back + actions)'], ['large', 'Large title'], ['site', 'Website']], default: 'app' },
      { id: 'title', label: 'Title', type: 'text', default: 'Activity' },
      { id: 'actions', label: 'Actions', type: 'select', options: ['0', '1', '2', '3'], default: '2', when: (p) => p.variant !== 'site' },
    ],
    note: (p) => (p.variant === 'large' ? 'Scroll inside the preview: the big title flows up into the bar, and a line appears under the header.' : p.variant === 'site' ? 'Switch Viewport to Mobile: the links move into a menu (a Drawer).' : 'Scroll inside the preview: the line under the header appears only once the page has scrolled.'),
    render: (p) => {
      const acts = [['magnifying-glass', 'Search'], ['download-simple', 'Download statement'], ['dots-three', 'More options']].slice(0, Number(p.actions));
      const actions = acts.length ? `\n    <div class="ds-header__actions">${acts.map(([ic, l]) => `<button class="ds-button ds-icon-button" data-variant="ghost" aria-label="${l}" data-tooltip>${icon(ic, 'ds-icon ds-button__icon')}</button>`).join('')}</div>` : '';
      if (p.variant === 'site') return `<header class="ds-header" data-variant="site">
  <div class="ds-header__bar">
    <a class="ds-header__brand" href="/">Studio Lume</a>
    <nav class="ds-header__nav" aria-label="Main"><a href="/work" aria-current="page">Work</a><a href="/about">About</a><a href="/journal">Journal</a></nav>
    <div class="ds-header__actions">
      <button class="ds-button" data-variant="primary" data-size="sm"><span class="ds-button__label">Get in touch</span></button>
      <button class="ds-button ds-icon-button ds-header__menu" data-variant="ghost" aria-label="Menu" data-dialog-open="site-menu">${icon('list', 'ds-icon ds-button__icon')}</button>
    </div>
  </div>
</header>
<dialog class="ds-dialog" data-variant="drawer" id="site-menu" aria-label="Menu">
  <div class="ds-dialog__header"><h2 class="ds-dialog__title">Menu</h2><button class="ds-button ds-icon-button" data-variant="ghost" data-size="sm" aria-label="Close" data-dialog-close>${icon('x', 'ds-icon ds-button__icon')}</button></div>
  <div class="ds-dialog__body"><nav class="ds-header__nav" aria-label="Main"><a href="/work" aria-current="page">Work</a><a href="/about">About</a><a href="/journal">Journal</a></nav></div>
</dialog>`;
      if (p.variant === 'large') return `<header class="ds-header" data-variant="large">
  <div class="ds-header__bar">
    <span class="ds-header__title" aria-hidden="true">${esc(p.title)}</span>${actions}
  </div>
</header>
<h1 class="ds-header__large">${esc(p.title)}</h1>`;
      return `<header class="ds-header">
  <div class="ds-header__bar">
    <button class="ds-button ds-icon-button" data-variant="ghost" aria-label="Back" data-tooltip>${icon('arrow-left', 'ds-icon ds-button__icon')}</button>
    <h1 class="ds-header__title">${esc(p.title)}</h1>${actions}
  </div>
</header>`;
    },
    // A scrollable mini page, so the header's scroll behaviour can be tried inside the preview
    wrap: (h) => `<div style="width:100%;align-self:stretch;margin:-40px -24px;height:420px;overflow:auto;background:var(--color-background-page)" data-scroll-container>${h}<div style="padding:16px 24px;display:flex;flex-direction:column;gap:12px">${Array.from({ length: 8 }, (_, i) => `<div class="ds-card" data-variant="filled" style="height:72px"><span class="ds-text" data-tone="secondary">Content ${i + 1}</span></div>`).join('')}</div></div>`,
  },

  'tab-bar': {
    controls: [
      { id: 'count', label: 'Sections', type: 'select', options: ['3', '4', '5'], default: '4' },
      { id: 'badge', label: 'Count on Activity', type: 'boolean', default: true },
    ],
    note: () => 'Shown here at any width (data-always); in a real page it hides from 600px up, where side navigation takes over. Press an item to see the pill grow in.',
    render: (p) => {
      const items = [['Home', 'house'], ['Activity', 'list'], ['Cards', 'credit-card'], ['Explore', 'magnifying-glass'], ['Settings', 'gear']];
      const shown = p.count === '3' ? [items[0], items[1], items[4]] : p.count === '4' ? [items[0], items[1], items[2], items[4]] : items;
      return `<nav class="ds-tabbar" aria-label="Main" data-always>
${shown.map(([l, ic], i) => `  <a class="ds-tabbar__item" href="#"${i === 0 ? ' aria-current="page"' : ''}><span class="ds-tabbar__icon">${icon(ic)}${p.badge && l === 'Activity' ? '<span class="ds-badge" data-attach data-emphasis="strong" data-tone="error" aria-hidden="true">3</span>' : ''}</span>${l}</a>`).join('\n')}
</nav>`;
    },
    wrap: (h) => `<div style="width:100%;max-width:420px;height:200px;position:relative;transform:translateZ(0);border-radius:16px;overflow:hidden;background:var(--color-background-page)">${h}</div>`,
  },

  search: {
    controls: [
      { id: 'placeholder', label: 'Placeholder', type: 'text', default: 'Search name, email or IBAN' },
      { id: 'mode', label: 'Suggestions', type: 'select', options: [['fast', 'Yes'], ['slow', 'Yes, from a slow server (shows the spinner)'], ['', 'No (filters a list on the page)']], default: 'fast' },
      { id: 'recent', label: 'Recent searches when empty', type: 'boolean', default: true, when: (p) => p.mode },
      { id: 'shortcut', label: '⌘K shortcut (desktop)', type: 'boolean', default: true },
      { id: 'size', label: 'Size', type: 'select', options: SIZES, default: 'md' },
    ],
    note: (p) => (p.mode ? 'Click in the field: recent searches show. Type "ma" to see matches with the typed part in bold, ↓ ↑ and Enter to pick, Esc to close, Esc again to clear. Try "zz" for no results.' : 'Type to see the ✕ appear; Esc clears.'),
    render: (p) => `<div class="ds-search"${attr('data-shortcut', p.shortcut)}>
  <div class="ds-input"${attr('data-size', p.size === 'md' ? '' : p.size)}>
    ${icon('magnifying-glass')}
    <input class="ds-input__field" type="search" aria-label="Search recipients" placeholder="${esc(p.placeholder)}">
  </div>
</div>`,
    wrap: (h, p) => `<div class="sb-wide" style="min-height:${p.mode ? 380 : 120}px;padding-top:8px">${p.mode ? h.replace('<div class="ds-search"', `<div class="ds-search" data-demo="${p.mode}" data-recent="${p.recent}"`) : h}</div>`,
  },

  progress: {
    controls: [
      { id: 'kind', label: 'Kind', type: 'select', options: [['bar', 'Progress bar'], ['steps', 'Steps'], ['stepsBar', 'Steps, compact']], default: 'bar' },
      { id: 'value', label: 'Value', type: 'select', options: [['15', '15%'], ['50', '50%'], ['84', '84%'], ['100', '100%'], ['ind', 'Unknown (indeterminate)']], default: '84', when: (p) => p.kind === 'bar' },
      { id: 'tone', label: 'Tone', type: 'select', options: [['', 'Primary'], ['success', 'Success'], ['warning', 'Warning'], ['error', 'Error (over budget)']], default: '', when: (p) => p.kind === 'bar' },
      { id: 'size', label: 'Thickness', type: 'select', options: [['', '4px'], ['lg', '8px']], default: '', when: (p) => p.kind === 'bar' },
      { id: 'label', label: 'Label and value', type: 'boolean', default: true, when: (p) => p.kind === 'bar' },
      { id: 'current', label: 'Current step', type: 'select', options: [['0', '1 · Recipient'], ['1', '2 · Amount'], ['2', '3 · Review'], ['3', 'All done']], default: '1', when: (p) => p.kind !== 'bar' },
    ],
    note: (p) => (p.kind === 'bar' ? 'Change the value to see the fill flow to it. "Unknown" shows the flowing drop for waits of unknown length.' : 'On phones, only the current step keeps its label (the others stay for screen readers).'),
    render: (p) => {
      if (p.kind === 'bar') {
        const ind = p.value === 'ind';
        const spent = Math.round(Number(p.value) * 5);
        return `<div class="ds-progress"${attr('data-size', p.size)}${attr('data-tone', p.tone)}${attr('data-indeterminate', ind)}>${p.label ? `
  <div class="ds-progress__head"><span class="ds-progress__label" id="pg">${ind ? 'Uploading statement' : 'Groceries'}</span>${ind ? '' : `<span class="ds-progress__value">€${spent} of €500</span>`}</div>` : ''}
  <div class="ds-progress__track" role="progressbar"${p.label ? ' aria-labelledby="pg"' : ` aria-label="${ind ? 'Loading' : 'Groceries budget'}"`}${ind ? '' : ` aria-valuenow="${p.value}" aria-valuetext="€${spent} of €500"`}>
    <span class="ds-progress__fill"${ind ? '' : ` style="--value: ${p.value}%"`}></span>
  </div>
</div>`;
      }
      const steps = ['Recipient', 'Amount', 'Review'], cur = Number(p.current);
      return `<ol class="ds-steps" aria-label="Send money"${attr('data-variant', p.kind === 'stepsBar' && 'bar')}>
${steps.map((l, i) => {
    const st = i < cur ? 'done' : i === cur ? 'current' : '';
    return `  <li class="ds-step"${attr('data-state', st)}${attr('aria-current', st === 'current' && 'step')}><span class="ds-step__marker">${st === 'done' ? icon('check') : i + 1}</span><span class="ds-step__label">${l}${st === 'done' ? '<span class="ds-visually-hidden">, completed</span>' : ''}</span></li>`;
  }).join('\n')}
</ol>`;
    },
    wrap: (h) => `<div class="sb-wide">${h}</div>`,
  },

  breadcrumb: {
    controls: [
      { id: 'depth', label: 'Levels', type: 'select', options: [['2', '2'], ['3', '3'], ['5', '5 (long)']], default: '3' },
      { id: 'collapse', label: 'Collapse long trails', type: 'boolean', default: false, when: (p) => p.depth === '5' },
    ],
    render: (p) => {
      const all = ['Help', 'Payments', 'Cards', 'Lost or stolen card', 'Freeze your card'];
      const trail = p.depth === '2' ? ['Help', 'Payments'] : p.depth === '3' ? ['Help', 'Payments', 'Refunds'] : all;
      return `<nav class="ds-breadcrumb" aria-label="Breadcrumb"${attr('data-collapse', p.depth === '5' && p.collapse)}>
  <ol>
${trail.map((t, i) => (i === trail.length - 1 ? `    <li><a aria-current="page">${t}</a></li>` : `    <li><a href="#">${t}</a></li>`)).join('\n')}
  </ol>
</nav>`;
    },
    note: () => 'Switch the viewport to Phone: only the parent shows, as a back link.',
  },

  pagination: {
    controls: [
      { id: 'page', label: 'Current page', type: 'select', options: ['1', '2', '3', '6', '11', '12'], default: '3' },
      { id: 'total', label: 'Pages', type: 'select', options: ['3', '7', '12', '40'], default: '12' },
    ],
    render: (p) => {
      const total = Number(p.total), page = Math.min(Number(p.page), total);
      return `<nav class="ds-pagination" aria-label="Pages">
  ${paginationHtml({ page, total })}
</nav>`;
    },
    note: () => 'Never more than 7 numbers. On phones it becomes "Page 3 of 12" with Previous and Next. In your page, renderPagination(nav, { page, total, onChange }) builds this for you.',
    wrap: (h) => `<div class="sb-wide">${h}</div>`,
  },

  footer: {
    controls: [
      { id: 'variant', label: 'Variant', type: 'select', options: [['', 'Full'], ['simple', 'Simple']], default: '' },
      { id: 'social', label: 'Social links', type: 'boolean', default: true },
    ],
    render: (p) => {
      const social = p.social ? `
      <div class="ds-footer__social">
        <a class="ds-button ds-icon-button" data-variant="ghost" data-size="sm" href="#" aria-label="Instagram">${icon('instagram-logo', 'ds-icon ds-button__icon')}</a>
        <a class="ds-button ds-icon-button" data-variant="ghost" data-size="sm" href="#" aria-label="LinkedIn">${icon('linkedin-logo', 'ds-icon ds-button__icon')}</a>
      </div>` : '';
      const bottom = `
    <div class="ds-footer__bottom">
      <p class="ds-footer__legal">© 2026 Studio Lume</p>
      <ul class="ds-footer__links"><li><a href="#">Privacy</a></li><li><a href="#">Terms</a></li><li><a href="#">Imprint</a></li></ul>${social}
    </div>`;
      if (p.variant === 'simple') return `<footer class="ds-footer" data-variant="simple">\n  <div class="ds-footer__inner">${bottom}\n  </div>\n</footer>`;
      const group = (h, links) => `
      <div class="ds-footer__group"><h2 class="ds-footer__heading">${h}</h2><ul>${links.map((l) => `<li><a href="#">${l}</a></li>`).join('')}</ul></div>`;
      return `<footer class="ds-footer">
  <div class="ds-footer__inner">
    <div class="ds-footer__brand"><a class="ds-footer__logo" href="#">Studio Lume</a><p class="ds-footer__tagline">Design systems for brands that move.</p></div>
    <nav class="ds-footer__nav" aria-label="Footer">${group('Work', ['Case studies', 'Services', 'Process'])}${group('Studio', ['About', 'Careers', 'Contact'])}${group('Resources', ['Journal', 'Design system', 'Press kit'])}
    </nav>${bottom}
  </div>
</footer>`;
    },
  },

  checkbox: {
    controls: [
      { id: 'label', label: 'Label', type: 'text', default: 'Save Ana as a recipient' },
      { id: 'hint', label: 'Hint', type: 'text', default: '' },
      { id: 'state', label: 'State', type: 'select', options: [['', 'Unchecked'], ['checked', 'Checked'], ['indeterminate', 'Indeterminate (some)']], default: '' },
      { id: 'error', label: 'Error', type: 'boolean', default: false },
      { id: 'disabled', label: 'Disabled', type: 'boolean', default: false },
    ],
    render: (p) => `<label class="ds-choice">
  <input class="ds-choice__input" type="checkbox"${attr('checked', p.state === 'checked')}${attr('data-indeterminate', p.state === 'indeterminate')}${attr('aria-invalid', p.error && 'true')}${attr('disabled', p.disabled)}>
  <span class="ds-choice__control" aria-hidden="true">${CHECK_SVG}</span>
  <span class="ds-choice__text"><span class="ds-choice__label">${esc(p.label)}</span>${p.hint ? `<span class="ds-choice__hint">${esc(p.hint)}</span>` : ''}</span>
</label>`,
  },

  radio: {
    controls: [
      { id: 'legend', label: 'Question', type: 'text', default: 'Speed' },
      { id: 'legendHint', label: 'Question hint', type: 'text', default: 'You can change this until the transfer is sent.' },
      { id: 'selected', label: 'Selected', type: 'select', options: [['', 'None'], ['0', 'Standard'], ['1', 'Instant'], ['2', 'Scheduled']], default: '0' },
      { id: 'hints', label: 'Hints on each option', type: 'boolean', default: true },
      { id: 'error', label: 'Error', type: 'boolean', default: false },
      { id: 'disabled', label: 'Disable "Scheduled"', type: 'boolean', default: false },
    ],
    render: (p) => {
      const opts = [['Standard', 'Arrives tomorrow · free'], ['Instant', 'Arrives in seconds · €1.00'], ['Scheduled', 'Pick a date']];
      return `<fieldset class="ds-choice-group">
  <legend class="ds-choice-group__legend">${esc(p.legend)}${p.legendHint ? `<span class="ds-choice-group__hint">${esc(p.legendHint)}</span>` : ''}</legend>
${opts.map(([l, h], i) => `  <label class="ds-choice"><input class="ds-choice__input" type="radio" name="speed"${attr('checked', p.selected === String(i))}${attr('aria-invalid', p.error && 'true')}${attr('disabled', p.disabled && i === 2)}><span class="ds-choice__control" aria-hidden="true"></span>
    <span class="ds-choice__text"><span class="ds-choice__label">${l}</span>${p.hints ? `<span class="ds-choice__hint">${h}</span>` : ''}</span></label>`).join('\n')}
</fieldset>`;
    },
  },

  switch: {
    controls: [
      { id: 'label', label: 'Label', type: 'text', default: 'Notifications' },
      { id: 'hint', label: 'Hint', type: 'text', default: '' },
      { id: 'on', label: 'On', type: 'boolean', default: true },
      { id: 'position', label: 'Label position', type: 'select', options: [['after', 'After the switch'], ['before', 'Before, across the row (settings list)']], default: 'after' },
      { id: 'disabled', label: 'Disabled', type: 'boolean', default: false },
    ],
    render: (p) => `<label class="ds-switch"${attr('data-label', p.position === 'before' && 'start')}>
  <input class="ds-switch__input" type="checkbox" role="switch"${attr('checked', p.on)}${attr('disabled', p.disabled)}>
  <span class="ds-switch__track" aria-hidden="true"><span class="ds-switch__thumb"></span></span>
  <span class="ds-switch__text"><span class="ds-switch__label">${esc(p.label)}</span>${p.hint ? `<span class="ds-switch__hint">${esc(p.hint)}</span>` : ''}</span>
</label>`,
    wrap: (h, p) => (p.position === 'before' ? wide(h) : h),
  },

  badge: {
    controls: [
      { id: 'text', label: 'Text', type: 'text', default: 'Paid' },
      { id: 'tone', label: 'Tone', type: 'select', options: TONES, default: 'success' },
      { id: 'emphasis', label: 'Emphasis', type: 'select', options: [['', 'Subtle'], ['strong', 'Strong']], default: '' },
      { id: 'size', label: 'Size', type: 'select', options: [['', 'Medium'], ['sm', 'Small']], default: '' },
      { id: 'deco', label: 'Before the text', type: 'select', options: [['', 'Nothing'], ['dot', 'Dot'], ['icon', 'Icon']], default: 'icon' },
      { id: 'icon', label: 'Icon', type: 'icon', default: 'check', when: (p) => p.deco === 'icon' },
    ],
    render: (p) => `<span class="ds-badge"${attr('data-tone', p.tone === 'neutral' ? '' : p.tone)}${attr('data-emphasis', p.emphasis)}${attr('data-size', p.size)}>${p.deco === 'dot' ? '<span class="ds-badge__dot"></span>' : p.deco === 'icon' ? icon(p.icon) : ''}${esc(p.text)}</span>`,
  },

  tag: {
    controls: [
      { id: 'label', label: 'Label', type: 'text', default: 'Travel' },
      { id: 'kind', label: 'Kind', type: 'select', options: [['filter', 'Filter (press it)'], ['removable', 'Removable'], ['static', 'Static']], default: 'filter' },
      { id: 'icon', label: 'Leading icon', type: 'icon', allowNone: true, default: 'star' },
      { id: 'selected', label: 'Selected', type: 'boolean', default: false, when: (p) => p.kind === 'filter' },
      { id: 'disabled', label: 'Disabled', type: 'boolean', default: false, when: (p) => p.kind === 'filter' },
    ],
    syncPressed: { id: 'selected', from: (v) => v },
    note: (p) => (p.kind === 'filter' ? 'Press the tag in the preview to select it. When selected, a check replaces the leading icon, so "selected" never relies on color alone.' : ''),
    render: (p) => {
      const lead = p.icon ? icon(p.icon) : '';
      if (p.kind === 'filter') return `<button class="ds-tag" type="button" aria-pressed="${p.selected}"${attr('disabled', p.disabled)}>${icon('check', 'ds-icon ds-tag__check')}${lead}${esc(p.label)}</button>`;
      if (p.kind === 'removable') return `<span class="ds-tag">${lead}${esc(p.label)}<button class="ds-tag__remove" type="button" aria-label="Remove ${esc(p.label)}">${icon('x')}</button></span>`;
      return `<span class="ds-tag">${lead}${esc(p.label)}</span>`;
    },
  },

  avatar: {
    controls: [
      { id: 'name', label: 'Name', type: 'text', default: 'Ana Silva' },
      { id: 'size', label: 'Size', type: 'select', options: [['xs', 'XS · 24'], ['sm', 'S · 32'], ['md', 'M · 40'], ['lg', 'L · 56'], ['xl', 'XL · 80']], default: 'lg' },
      { id: 'content', label: 'Shows', type: 'select', options: [['initials', 'Initials'], ['icon', 'Icon (no name)'], ['broken', 'A photo that fails to load']], default: 'initials' },
      { id: 'shape', label: 'Organization (square)', type: 'boolean', default: false },
      { id: 'status', label: 'Status', type: 'select', options: [['', 'None'], ['online', 'Online'], ['busy', 'Busy'], ['away', 'Away'], ['offline', 'Offline']], default: '' },
      { id: 'group', label: 'Show as a group of 7', type: 'boolean', default: false },
    ],
    render: (p) => {
      const size = p.size === 'md' ? '' : p.size;
      if (p.group) {
        const names = ['Ana Silva', 'Rui Costa', 'Marta Lopes', 'Jo Kim'];
        return `<span class="ds-avatar-group" role="img" aria-label="${names.map((n) => n.split(' ')[0]).join(', ')} and 3 more">
${names.map((n) => `  <span class="ds-avatar"${attr('data-size', size)} data-name="${n}"></span>`).join('\n')}
  <span class="ds-avatar"${attr('data-size', size)} data-more>+3</span>
</span>`;
      }
      const status = p.status ? `<span class="ds-avatar__status" data-status="${p.status}"></span>` : '';
      const label = [p.content === 'icon' ? 'Unknown person' : p.name, p.status].filter(Boolean).join(', ');
      if (p.content === 'icon') return `<span class="ds-avatar"${attr('data-size', size)}${attr('data-shape', p.shape && 'square')} role="img" aria-label="${esc(label)}">${icon('user')}${status}</span>`;
      if (p.content === 'broken') return `<span class="ds-avatar"${attr('data-size', size)}${attr('data-shape', p.shape && 'square')} data-name="${esc(p.name)}"><img src="/missing-photo.jpg" alt="${esc(label)}">${status}</span>`;
      return `<span class="ds-avatar"${attr('data-size', size)}${attr('data-shape', p.shape && 'square')} data-name="${esc(p.name)}" role="img" aria-label="${esc(label)}">${status}</span>`;
    },
  },

  divider: {
    controls: [
      { id: 'kind', label: 'Kind', type: 'select', options: [['', 'Horizontal'], ['strong', 'Strong'], ['inset', 'Inset (in a list)'], ['vertical', 'Vertical'], ['label', 'With a label']], default: '' },
      { id: 'label', label: 'Label', type: 'text', default: 'or' },
    ],
    render: (p) => (p.kind === 'label' ? `<div class="ds-divider-label">${esc(p.label)}</div>`
      : `<div class="ds-divider"${attr('data-strong', p.kind === 'strong')}${attr('data-inset', p.kind === 'inset')}${attr('data-orientation', p.kind === 'vertical' && 'vertical')} aria-hidden="true"></div>`),
    wrap: (h, p) => (p.kind === 'vertical'
      ? `<div style="display:flex;gap:12px;align-items:center;height:32px"><span class="ds-text" data-role="body-sm">Edit</span>${h}<span class="ds-text" data-role="body-sm">Share</span>${h}<span class="ds-text" data-role="body-sm">Delete</span></div>`
      : wide(`<div style="display:flex;flex-direction:column;gap:16px"><span class="ds-text" data-role="body-sm">Above</span>${h}<span class="ds-text" data-role="body-sm">Below</span></div>`)),
  },

  spinner: {
    controls: [
      { id: 'size', label: 'Size', type: 'select', options: [['sm', 'Small · 16'], ['md', 'Medium · 20'], ['lg', 'Large · 24'], ['xl', 'Extra large · 32']], default: 'lg' },
      { id: 'tone', label: 'Text color around it', type: 'select', options: ['primary', 'secondary', 'info', 'success'], default: 'secondary' },
      { id: 'label', label: 'Announced as', type: 'text', default: 'Loading' },
    ],
    render: (p) => `<span class="ds-spinner"${attr('data-size', p.size === 'md' ? '' : p.size)} role="status" aria-label="${esc(p.label)}"></span>`,
    wrap: (h, p) => `<span class="ds-text" data-tone="${p.tone}">${h}</span>`,
  },

  skeleton: {
    controls: [
      { id: 'pattern', label: 'Pattern', type: 'select', options: [['row', 'List row'], ['lines', 'Paragraph'], ['card', 'Card with image']], default: 'row' },
      { id: 'lines', label: 'Text lines', type: 'select', options: ['2', '3', '4'], default: '3' },
    ],
    render: (p) => {
      const lines = Array.from({ length: Number(p.lines) }, () => '    <span class="ds-skeleton"></span>').join('\n');
      if (p.pattern === 'row') return `<div aria-busy="true" aria-label="Loading transactions" style="display:flex;gap:12px;align-items:center">
  <span class="ds-skeleton" data-shape="circle" aria-hidden="true"></span>
  <span class="ds-skeleton-lines" aria-hidden="true">
    <span class="ds-skeleton" style="width:60%"></span>
    <span class="ds-skeleton ds-text" data-role="body-sm" style="width:40%"></span>
  </span>
</div>`;
      if (p.pattern === 'card') return `<div aria-busy="true" aria-label="Loading case study" style="display:flex;flex-direction:column;gap:16px">
  <span class="ds-skeleton" data-shape="rect" style="aspect-ratio:16/9" aria-hidden="true"></span>
  <span class="ds-skeleton-lines" aria-hidden="true">
${lines}
  </span>
</div>`;
      return `<div aria-busy="true" aria-label="Loading">
  <span class="ds-skeleton-lines" aria-hidden="true">
${lines}
  </span>
</div>`;
    },
    wrap: wide,
  },
};
