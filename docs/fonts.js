// Display font candidates to try on the docs site (all free for commercial use).
// Picking one here only changes this browser's preview; the system's font lives in tokens/semantic/fonts.json.
const FS = (q) => `https://api.fontshare.com/v2/css?f[]=${q}&display=swap`;
const GF = (q) => `https://fonts.googleapis.com/css2?family=${q}&display=swap`;

export const DISPLAY_FONTS = [
  { id: 'syne', name: 'Syne', family: "'Syne'", css: GF('Syne:wght@500;600;700'), source: 'Google Fonts', feel: 'Wide, artsy, editorial (current)' },
  { id: 'geist', name: 'Geist', family: "'Geist'", css: GF('Geist:wght@500;600;700'), source: 'Google Fonts', feel: 'Clean, technical, neutral (second display font, added 2026-12-09)' },
  { id: 'space-mono', name: 'Space Mono', family: "'Space Mono'", css: GF('Space+Mono:wght@400;700'), source: 'Google Fonts', feel: 'Monospaced, retro-technical, editorial (third display font, added 2026-12-10)' },
  { id: 'clash-display', name: 'Clash Display', family: "'Clash Display'", css: FS('clash-display@500,600'), source: 'Fontshare', feel: 'Geometric, tight, confident (previous)' },
  { id: 'cabinet-grotesk', name: 'Cabinet Grotesk', family: "'Cabinet Grotesk'", css: FS('cabinet-grotesk@500,700,800'), source: 'Fontshare', feel: 'Friendly grotesk with character (on your shortlist)' },
  { id: 'satoshi', name: 'Satoshi', family: "'Satoshi'", css: FS('satoshi@500,700'), source: 'Fontshare', feel: 'Clean, modern, calm' },
  { id: 'general-sans', name: 'General Sans', family: "'General Sans'", css: FS('general-sans@500,600'), source: 'Fontshare', feel: 'Neutral, crisp, a little warm' },
  { id: 'space-grotesk', name: 'Space Grotesk', family: "'Space Grotesk'", css: GF('Space+Grotesk:wght@500;600;700'), source: 'Google Fonts', feel: 'Techy, quirky details' },
  { id: 'bricolage', name: 'Bricolage Grotesque', family: "'Bricolage Grotesque'", css: GF('Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700'), source: 'Google Fonts', feel: 'Playful, ink-trap details' },
  { id: 'unbounded', name: 'Unbounded', family: "'Unbounded'", css: GF('Unbounded:wght@500;600;700'), source: 'Google Fonts', feel: 'Round, bold, futuristic' },
  { id: 'bebas-neue', name: 'Bebas Neue', family: "'Bebas Neue'", css: GF('Bebas+Neue'), source: 'Google Fonts', feel: 'Tall capitals only (on your shortlist)' },
  { id: 'fraunces', name: 'Fraunces', family: "'Fraunces'", css: GF('Fraunces:opsz,wght@9..144,600;9..144,700'), source: 'Google Fonts', feel: 'Soft, characterful serif' },
  { id: 'instrument-serif', name: 'Instrument Serif', family: "'Instrument Serif'", css: GF('Instrument+Serif'), source: 'Google Fonts', feel: 'Elegant, condensed serif (one weight)' },
  { id: 'dm-serif-display', name: 'DM Serif Display', family: "'DM Serif Display'", css: GF('DM+Serif+Display'), source: 'Google Fonts', feel: 'High-contrast classic serif (one weight)' },
];

export function loadFont(doc, font) {
  if (!doc.head.querySelector(`link[data-font="${font.id}"]`)) {
    const l = doc.createElement('link');
    l.rel = 'stylesheet'; l.href = font.css; l.dataset.font = font.id;
    doc.head.append(l);
  }
}

/** Swap the display font on a page (the docs site or a sandbox frame). */
export function applyDisplayFont(doc, id) {
  const font = DISPLAY_FONTS.find((f) => f.id === id) || DISPLAY_FONTS[0];
  loadFont(doc, font);
  doc.documentElement.style.setProperty('--font-family-display', `${font.family}, 'DM Sans', sans-serif`);
}

/* Heading weight and letter spacing, to judge fonts fairly. Rewrites the four heading roles for this preview only
   (desktop and mobile sizes stay the same). weight: '500' | '600' · spacing: 'tight' | 'relaxed' */
const ROLES = [['display', 6, 'tight'], ['heading-lg', 4, 'tight'], ['heading-md', 3, 'snug'], ['heading-sm', 2, 'snug']];
const SPACING = {
  tight: { display: '-0.03em', 'heading-lg': '-0.03em', 'heading-md': '-0.015em', 'heading-sm': '-0.015em' },
  relaxed: { display: '-0.01em', 'heading-lg': '-0.01em', 'heading-md': '0em', 'heading-sm': '0em' },
};
export function applyHeadingTuning(doc, weight = '600', spacing = 'tight') {
  const sp = SPACING[spacing] || SPACING.tight;
  const block = (scale) => ROLES.map(([r, step, lh]) =>
    `--type-${r}: ${weight} var(--font-size-${scale}-${step})/var(--line-height-${lh}) var(--font-family-display);`).join(' ');
  const css = `:root { ${block('desktop')} ${ROLES.map(([r]) => `--type-${r}-letter-spacing: ${sp[r]};`).join(' ')}
    --ds-display-weight: ${weight}; --ds-display-tracking: ${sp['heading-lg']}; }
  @media (max-width: 599px) { :root { ${block('mobile')} } }`;
  let el = doc.getElementById('ds-heading-tuning');
  if (!el) { el = doc.createElement('style'); el.id = 'ds-heading-tuning'; }
  el.textContent = css;
  doc.head.append(el); // last in the head, so it wins over tokens.css
}
