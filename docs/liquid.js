// Liquid motion for the docs site: one place, so navigation, pages and panels all move the same way.
// Timing comes from the chosen motion style (--motion-morph-*): Liquid 400ms, Crisp 250ms, Playful 500ms,
// and the delay between items from --motion-stagger. Reduce motion turns all of it off.

export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Duration and easing of the current motion style */
export function timing() {
  const cs = getComputedStyle(document.documentElement);
  return {
    duration: parseFloat(cs.getPropertyValue('--motion-morph-duration')) * 1000 || 400,
    easing: cs.getPropertyValue('--easing-liquid').trim() || 'ease',
    stagger: parseFloat(cs.getPropertyValue('--motion-stagger')) * 1000 || 50,
  };
}

/** The highlight behind the current item slides to the next one, stretching across both on the way (like the Tabs component).
    container: where items live (the highlight is placed inside it); items: CSS selector; active: CSS selector of the current one. */
export function flowHighlight(container, items, active) {
  const get = () => { // the list can be filled in after this runs, which removes the highlight: make it again when it's missing
    let hl = container.querySelector(':scope > .flow-hl');
    if (!hl) {
      hl = document.createElement('span');
      hl.className = 'flow-hl'; hl.setAttribute('aria-hidden', 'true'); hl.hidden = true;
      container.prepend(hl);
    }
    return hl;
  };
  let last = null; // where it was
  return function update() {
    const hl = get(), cur = container.querySelector(active);
    if (!cur || !cur.offsetHeight || !container.offsetHeight) { hl.hidden = true; container.removeAttribute('data-flow'); last = null; return; }
    const to = { left: cur.offsetLeft, top: cur.offsetTop, width: cur.offsetWidth, height: cur.offsetHeight };
    hl.hidden = false; container.setAttribute('data-flow', '');
    hl.style.cssText = `left:${to.left}px;top:${to.top}px;width:${to.width}px;height:${to.height}px;border-radius:${getComputedStyle(cur).borderRadius}`;
    const from = last; last = to;
    if (!from || reduced() || (from.left === to.left && from.top === to.top && from.height === to.height && from.width === to.width)) return;
    const t = timing(), top = Math.min(from.top, to.top), bottom = Math.max(from.top + from.height, to.top + to.height);
    hl.getAnimations().forEach((a) => a.cancel());
    hl.animate([
      { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` },
      { left: `${to.left}px`, top: `${top}px`, width: `${to.width}px`, height: `${bottom - top}px`, offset: 0.45 }, // stretched across both
      { left: `${to.left}px`, top: `${to.top}px`, width: `${to.width}px`, height: `${to.height}px` },
    ], { duration: t.duration, easing: t.easing });
  };
}

/** Things ease in one after another: what is on screen now, in order; what is further down, as it scrolls into view. */
let seen = null;
export function reveal(els) {
  seen?.disconnect(); seen = null;
  if (reduced()) return;
  const t = timing(), kf = [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }];
  const play = (el, i) => el.animate(kf, { ...t, delay: Math.min(i, 8) * t.stagger, fill: 'backwards' });
  const below = [];
  let n = 0;
  for (const el of els) {
    if (el.getBoundingClientRect().top < innerHeight * 0.95) play(el, n++);
    else { el.style.opacity = '0'; below.push(el); }
  }
  if (!below.length) return;
  seen = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      seen.unobserve(e.target); e.target.style.opacity = '';
      play(e.target, 0);
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  below.forEach((el) => seen.observe(el));
}
