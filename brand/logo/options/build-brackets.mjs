// Draws the two <S> versions and the sheet that compares them: node build-brackets.mjs
import { writeFileSync } from 'node:fs';

const NAVY = '#1b1c57', LIGHT = '#a9acf0', INDIGO = '#5a5dc9', NIGHT = '#0d0e24';
const S = 'M43 18.5H28L23.5 23V27.5L28 32H36L40.5 36.5V41L36 45.5H21';
// Bars and gaps are 8 units each, so they land on whole pixels at 16 and 32px.
const S_SMALL = 'M44 16H28L24 20V28L28 32H36L40 36V44L36 48H20';
const S_ALONE = 'M48 16H24L20 20V28L24 32H40L44 36V44L40 48H16';

// 90-degree points, like the star's. t is the arm's thickness; without it the point is solid.
// The right one is written out rather than rotated, so both sides rasterise the same at 16px.
const point = (tip, h, t, x = (n) => n) => t
  ? `M${x(tip)} 32L${x(tip + h)} ${32 - h}V${32 - h + t}L${x(tip + t)} 32L${x(tip + h)} ${32 + h - t}V${32 + h}Z`
  : `M${x(tip)} 32L${x(tip + h)} ${32 - h}V${32 + h}Z`;
const pair = (...args) => (c) => `<path d="${point(...args)}${point(args[0], args[1], args[2], (n) => 64 - n)}" fill="${c}"/>`;
const kinds = {
  'd-open': (c, small) => pair(...(small ? [4, 12, 8] : [1, 15.5, 7.5]))(c),
  'e-solid': (c, small) => pair(...(small ? [4, 12] : [2, 13.5]))(c),
};
const mark = (k, s, b, small) =>
  `${k ? kinds[k](b, small) : ''}<path d="${k ? (small ? S_SMALL : S) : S_ALONE}" fill="none" stroke="${s}" stroke-width="${small ? 8 : 7}"/>`;
const wrap = (size, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}">${body}</svg>`;
const svg = (k, size, s, b) => wrap(size, mark(k, s, b, size <= 32));
const tile = (k, size) => wrap(size, `<rect width="64" height="64" rx="${size <= 32 ? 10 : 14}" fill="${NAVY}"/>` +
  (size <= 32 ? mark(k, '#fff', LIGHT, true) : `<g transform="translate(32 32) scale(.8) translate(-32 -32)">${mark(k, '#fff', LIGHT)}</g>`));

for (const k in kinds) {
  writeFileSync(`${k}.svg`, svg(k, 512, NAVY, INDIGO));
  writeFileSync(`${k}-tile.svg`, tile(k, 512));
  writeFileSync(`${k}-small.svg`, tile(k, 16));
}
writeFileSync('s-only-small.svg', tile(null, 16));

const old = (size) => `<img src="../../../public/favicon.svg" width="${size}" height="${size}" alt="">`;
const SIZES = [180, 64, 32];
const col = ([title, text, k]) => {
  const at = (size, s, b) => (k ? svg(k, size, s, b) : old(size));
  const icon = (size) => (k ? tile(k, size) : old(size));
  const row = (bg, s, b) => `<div class="row" style="background:${bg}">${SIZES.map((z) => at(z, s, b)).join('')}${icon(16)}</div>`;
  const tabs = (i) => `<span class="tab">${i}Sabbir Hossen</span><span class="tab dark">${i}Sabbir Hossen</span>`;
  return `<section><h2>${title}</h2><p>${text}</p>
  <div class="big">${at(512, NAVY, INDIGO)}</div>
  ${row(NAVY, '#fff', LIGHT)}${row('#fff', NAVY, INDIGO)}${row(NIGHT, '#fff', LIGHT)}
  <div class="row" style="background:#fff">${icon(120)}${k ? at(120, '#000', '#000') : ''}</div>
  <div class="head">${['Sabbir Hossen', 'সাব্বির হোসেন', 'صبير حسين'].map((n, i) =>
    `<span ${i === 2 ? 'dir="rtl"' : ''}>${at(36, '#fff', LIGHT)}${n}</span>`).join('')}</div>
  <div class="tabs">${tabs(icon(16))}${k ? tabs(tile(null, 16)) : ''}</div></section>`;
};
writeFileSync('compare-brackets.html', `<!doctype html><html lang="en"><meta charset="utf-8"><title>Bracket logo versions</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@400..800&family=Anek+Latin:wght@400..800&family=Noto+Kufi+Arabic:wght@400..800&display=block">
<style>
*{box-sizing:border-box;margin:0}
body{width:1860px;padding:48px;background:#f1f2f8;color:#14153a;font:400 20px 'Anek Latin','Anek Bangla','Noto Kufi Arabic',sans-serif;display:grid;grid-template-columns:repeat(3,1fr);gap:36px;align-items:start}
h2{font-size:40px;font-weight:750;line-height:1.1}
section{display:grid;gap:14px}svg,img{flex:none;display:block}
.big{background:#fff;padding:24px;display:grid;place-items:center}
.row{display:flex;align-items:center;justify-content:space-around;padding:24px}
.head{background:${NAVY};color:#fff;font-weight:700;display:flex;justify-content:space-between;padding:20px}
.head span{display:flex;align-items:center;gap:10px;white-space:nowrap}
.tabs{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.tab{display:flex;align-items:center;gap:9px;padding:10px 14px;background:#fff;font-size:14px}.dark{background:#292a2d;color:#e8eaed}
</style>${[['Current', 'What the site uses today.', null], ['1. Open brackets', 'Line brackets at the star’s angle.', 'd-open'], ['2. Solid brackets', 'The star’s own points, filled in.', 'e-solid']].map(col).join('')}</html>`);
