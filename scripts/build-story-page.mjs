// Turns docs/foundations/story.md into one self-contained page to share:  node scripts/build-story-page.mjs
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { marked } from 'marked';
const md = await readFile('docs/foundations/story.md', 'utf8');
const [head, ...parts] = md.split(/^## /m);
const intro = head.split('\n').filter((l) => l && !/^[#*]/.test(l)).join(' ');
const id = (s) => s.toLowerCase().replace(/[^a-z]+/g, '-');
const sections = parts.map((p) => {
  const title = p.slice(0, p.indexOf('\n')).trim();
  const [lead, ...subs] = p.slice(p.indexOf('\n')).split(/^### /m);
  const cards = subs.map((s) => `<article>${marked.parse('### ' + s)}</article>`).join('');
  const body = marked.parse(lead).replace('<table>', '<table class="stack">');
  return { title, html: `<section id="${id(title)}"><div class="in"><h2>${title}</h2>${body}${cards && `<div class="grid">${cards}</div>`}</div></section>` };
});
const mark = '<svg class="mark" viewBox="0 0 64 64" role="img" aria-label="Molde logo: an open mould with material inside"><rect width="64" height="64" rx="18" fill="#fff"/><path d="M16 46V29Q16 15 30 15H34Q48 15 48 29V46" fill="none" stroke="#6c55bd" stroke-width="6" stroke-linecap="round"/><rect x="25" y="22" width="14" height="27" rx="6" fill="#6c55bd"/></svg>';
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Why Molde</title>
<meta name="claude:search" content="The story of Molde, a white-label design system: why it was made and the process behind it, from benchmark and concept to tokens, components and the first real product. A one-page story to read, with a purple opening and section links.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Syne:wght@600;700&display=swap">
<style>
:root{color-scheme:light dark;--bg:light-dark(#f6eee1,#17131f);--alt:light-dark(#e8dadb,#211b2d);--card:light-dark(#fcf8f1,#2a2338);--ink:light-dark(#231c33,#f3eefb);--soft:light-dark(#51485f,#c9c0d8);--hero:light-dark(#6c55bd,#48368c);--accent:light-dark(#5a44a8,#bcaaf7)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
html{scroll-padding-top:16px}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.55 "DM Sans",system-ui,sans-serif;overflow-x:clip}
.in{max-width:1120px;margin:auto;padding:0 24px}
h1,h2,h3{font-family:Syne,"DM Sans",sans-serif;line-height:1.1;margin:0;text-wrap:balance}
header{background:var(--hero);color:#fff;padding:64px 0}
header .in{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:48px;align-items:center}
h1{font-size:clamp(40px,7vw,64px);font-weight:700}
header p{font-size:20px;max-width:34ch;margin:16px 0 0}
.mark{width:min(100%,320px);justify-self:end}
nav{display:flex;flex-wrap:wrap;gap:8px;margin-top:32px}
nav a{color:#fff;border:1px solid #ffffffa6;border-radius:999px;padding:10px 18px;text-decoration:none;font-weight:500}
nav a:hover{background:#fff;color:#4b3795}
a:focus-visible{outline:3px solid currentColor;outline-offset:3px}
section{padding:64px 0}section:nth-of-type(even){background:var(--alt)}
h2{font-size:clamp(30px,4.5vw,42px);margin-bottom:32px}
h3{font-size:21px;margin-bottom:12px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,440px),1fr));gap:24px}
article{background:var(--card);border-radius:24px;padding:28px}
p,li{max-width:68ch}p{margin:0 0 12px}ul{margin:0 0 12px;padding-left:20px}li{margin-bottom:8px}li::marker,h3{color:var(--accent)}
article>:last-child{margin-bottom:0}
table{width:100%;border-collapse:separate;border-spacing:0;background:var(--card);border-radius:24px;padding:12px 16px;margin-bottom:32px}
th,td{text-align:left;vertical-align:top;padding:14px 12px}th{color:var(--accent)}tr+tr td{border-top:1px solid var(--alt)}
@media(max-width:700px){header{padding:40px 0}header .in{grid-template-columns:1fr;gap:24px}.mark{width:112px;justify-self:start;order:-1}section{padding:48px 0}article{padding:22px}
.stack thead{display:none}.stack tr{display:grid;padding-block:10px}.stack td{border:0!important;padding:4px 8px}.stack td::before{content:attr(data-l);display:block;font-weight:700;color:var(--accent)}}
</style></head><body>
<header><div class="in"><div><h1>Why Molde</h1><p>${intro}</p><nav aria-label="Sections">${sections.map((s) => `<a href="#${id(s.title)}">${s.title}</a>`).join('')}</nav></div>${mark}</div></header>
<main>${sections.map((s) => s.html).join('\n')}</main>
<script>{for(const t of document.querySelectorAll('.stack')){const h=[...t.rows[0].cells].map(c=>c.textContent);for(const r of [...t.rows].slice(1))[...r.cells].forEach((c,i)=>c.dataset.l=h[i])}}</script>
</body></html>`;
await mkdir('build/story', { recursive: true });
await writeFile('build/story/index.html', html);
console.log('build/story/index.html');
