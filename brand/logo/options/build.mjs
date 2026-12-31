// Draws the three logo options and the sheet that compares them: node build.mjs
import { writeFileSync } from 'node:fs';

const NAVY = '#1b1c57', LIGHT = '#a9acf0', INDIGO = '#5a5dc9';
const star = (R) => {
  const inner = Math.cos(Math.PI / 4) / Math.cos(Math.PI / 8);
  return 'M' + Array.from({ length: 16 }, (_, i) => {
    const a = ((i * 22.5 - 90) * Math.PI) / 180, r = i % 2 ? R * inner : R;
    return `${(32 + r * Math.cos(a)).toFixed(2)} ${(32 + r * Math.sin(a)).toFixed(2)}`;
  }).join('L') + 'Z';
};
// Cut at 45 degrees so the letter shares the star's angles.
const CUT_S = 'M43.5 19H26.5L21 24.5V26.5L26.5 32H37.5L43 37.5V39.5L37.5 45H20.5';
const CUT_S_SMALL = 'M44.5 18H25.5L20.5 23V27L25.5 32H38.5L43.5 37V41L38.5 46H19.5';
const ROUND_S = 'M44.5 22.5C42 17.5 37.5 15 32 15C24.5 15 20 18.5 20 23.5C20 29 25 30.6 32 32C39 33.4 44 35 44 40.5C44 45.5 39.5 49 32 49C26.5 49 22 46.5 19.5 41.5';

// Each mark takes its colour and the colour showing through it.
const marks = {
  'a-star-s': (c, bg, small) =>
    `<path d="${star(32)}" fill="${c}"/><path d="${small ? CUT_S_SMALL : CUT_S}" fill="none" stroke="${bg}" stroke-width="${small ? 8 : 7}"/>`,
  'b-plain-s': (c, bg, small) =>
    `<rect width="64" height="64" rx="14" fill="${c}"/><path d="${ROUND_S}" fill="none" stroke="${bg}" stroke-width="${small ? 10 : 9.5}"/>`,
  'c-star': (c, bg, small) => small
    ? `<path d="${star(32)}" fill="${c}"/><path d="${star(14)}" fill="${bg}"/>`
    : `<path d="${star(32)}" fill="${c}"/><path d="${star(23)}" fill="${bg}"/><path d="${star(17)}" fill="${c}"/><path d="${star(7.5)}" fill="${bg}"/>`,
};
const svg = (k, size, c, bg) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}">${marks[k](c, bg, size <= 32)}</svg>`;

for (const k in marks) {
  writeFileSync(`${k}.svg`, svg(k, 512, NAVY, '#ffffff'));
  writeFileSync(`${k}-small.svg`, svg(k, 32, INDIGO, '#ffffff'));
}

const info = {
  'a-star-s': ['A. Star with S', 'Your banner star, with your initial cut into it.'],
  'b-plain-s': ['B. Plain S', 'Just the letter, heavy and round.'],
  'c-star': ['C. Star only', 'The banner tile on its own.'],
};
const sizes = (k, c, bg) => [180, 64, 32, 16].map((s) => svg(k, s, c, bg)).join('');
const col = (k) => {
  const b = k === 'b-plain-s';
  return `<section>
  <h2>${info[k][0]}</h2><p>${info[k][1]}</p>
  <div class="big">${svg(k, 512, NAVY, '#fff')}</div>
  <div class="row" style="background:${NAVY}">${b ? sizes(k, '#fff', NAVY) : sizes(k, LIGHT, NAVY)}</div>
  <div class="row line" style="background:#fff">${sizes(k, NAVY, '#fff')}</div>
  <div class="row" style="background:#0d0e24">${b ? sizes(k, LIGHT, '#0d0e24') : sizes(k, LIGHT, '#0d0e24')}</div>
  <div class="head">${['Sabbir Hossen', 'সাব্বির হোসেন', 'صبير حسين'].map((n, i) =>
    `<span ${i === 2 ? 'dir="rtl"' : ''}>${svg(k, 36, b ? '#fff' : LIGHT, NAVY)}${n}</span>`).join('')}</div>
  <div class="tabs"><span class="tab">${svg(k, 16, INDIGO, '#fff')}Sabbir Hossen</span><span class="tab dark">${svg(k, 16, INDIGO, '#fff')}Sabbir Hossen</span></div>
</section>`;
};
writeFileSync('compare.html', `<!doctype html><html lang="en"><meta charset="utf-8"><title>Logo options</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@400..800&family=Anek+Latin:wght@400..800&family=Noto+Kufi+Arabic:wght@400..800&display=block">
<style>
*{box-sizing:border-box;margin:0}
body{width:1860px;padding:48px;background:#f1f2f8;color:#14153a;font:400 20px 'Anek Latin','Anek Bangla','Noto Kufi Arabic',sans-serif;display:grid;grid-template-columns:repeat(3,1fr);gap:36px}
h2{font-size:40px;font-weight:750;line-height:1.1}
section{display:grid;gap:14px}svg{flex:none;display:block}
.big{background:#fff;padding:24px;display:grid;place-items:center}
.row{display:flex;align-items:center;justify-content:space-around;padding:24px}
.head{background:${NAVY};color:#fff;font-weight:700;display:flex;justify-content:space-between;padding:20px}
.head span{display:flex;align-items:center;gap:10px;white-space:nowrap}
.tabs{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.tab{display:flex;align-items:center;gap:9px;padding:10px 14px;background:#fff;font-size:14px}.dark{background:#292a2d;color:#e8eaed}
</style>${Object.keys(marks).map(col).join('')}</html>`);
