// Source of the logo. Writes the master SVGs and the proof sheet: node build.mjs
import { writeFileSync } from 'node:fs';

process.chdir(import.meta.dirname);

const NAVY = '#1b1c57', LIGHT = '#a9acf0', INDIGO = '#5a5dc9', NIGHT = '#0d0e24';

// Drawn on a 64 grid. Every angle is 90 or 45 degrees, like the banner star.
const FULL = {
  s: 'M44 15H26.5L20 21.5V29L26.5 35.5H34.5L37 38V39.5L34.5 42H20V49H37.5L44 42.5V35L37.5 28.5H29.5L27 26V24.5L29.5 22H44Z',
  brackets: 'M2.5 32L16.5 18V25L9.5 32L16.5 39V46ZM61.5 32L47.5 18V25L54.5 32L47.5 39V46Z',
};
// Under 48px wide: heavier strokes and wider gaps.
const SMALL = {
  s: 'M44 12H26L20 18V30L26 36H36V44H20V52H38L44 46V34L38 28H28V20H44Z',
  brackets: 'M3 32L16 19V27L11 32L16 37V45ZM61 32L48 19V27L53 32L48 37V45Z',
};
// Browser tab: the S alone, on whole pixels at 16px.
const TAB = 'M48 12H22L16 18V30L22 36H40V44H16V52H42L48 46V34L42 28H24V20H48Z';

const file = (viewBox, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${body}</svg>\n`;
const draw = (m, s, b) => `<path fill="${b}" d="${m.brackets}"/><path fill="${s}" d="${m.s}"/>`;
const BOX = '2.5 15 59 34', SMALL_BOX = '3 12 58 40';
const tab = (bg) => `<rect width="64" height="64" rx="12" fill="${bg}"/><path fill="#fff" d="${TAB}"/>`;
const app = (rx) => `<rect width="64" height="64" rx="${rx}" fill="${NAVY}"/><g transform="translate(4.8 4.8) scale(.85)">${draw(FULL, '#fff', LIGHT)}</g>`;

const masters = {
  'mark.svg': file(BOX, draw(FULL, NAVY, INDIGO)),
  'mark-on-navy.svg': file(BOX, draw(FULL, '#fff', LIGHT)),
  'mark-mono.svg': file(BOX, `<path d="${FULL.brackets}${FULL.s}"/>`),
  'mark-small.svg': file(SMALL_BOX, draw(SMALL, NAVY, INDIGO)),
  'mark-small-on-navy.svg': file(SMALL_BOX, draw(SMALL, '#fff', LIGHT)),
  'app-icon.svg': file('0 0 64 64', app(0)), // Square: phones round the corners themselves.
  'favicon.svg': file('0 0 64 64', tab(INDIGO)),
};
for (const [name, body] of Object.entries(masters)) writeFileSync(name, body);

const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
  .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((t, v, i) => t + v * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return ((x + 0.05) / (y + 0.05)).toFixed(1); };
console.log({ 'S on tab tile': ratio('#ffffff', INDIGO), 'indigo tile on dark tab': ratio(INDIGO, '#292a2d'), 'navy tile on dark tab': ratio(NAVY, '#292a2d'),
  'indigo tile on white tab': ratio(INDIGO, '#ffffff'), 'brackets on navy': ratio(LIGHT, NAVY), 'brackets on white': ratio(INDIGO, '#ffffff') });

const img = (f, h) => `<img src="${f}" height="${h}" alt="">`;
const box = (bg, body, label) => `<div><small>${label}</small><div class="box" style="background:${bg}">${body}</div></div>`;
const row = (big, small) => [96, 48, 34].map((h) => img(big, h)).join('') + [22, 16].map((h) => img(small, h)).join('');
const names = [['Sabbir Hossen', 'ltr'], ['সাব্বির হোসেন', 'ltr'], ['صبير حسين', 'rtl']]
  .map(([n, d]) => `<span class="name" dir="${d}">${img('mark-on-navy.svg', 24)}${n}</span>`).join('');
const tabs = (f) => ['', 'dark'].map((c) => `<span class="tab ${c}">${img(f, 16)}Sabbir Hossen</span>`).join('');
writeFileSync('proof.html', `<!doctype html><html lang="en"><meta charset="utf-8"><title>Refined logo</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@400..800&family=Anek+Latin:wght@400..800&family=Noto+Kufi+Arabic:wght@400..800&display=block">
<style>
*{box-sizing:border-box;margin:0}
body{width:1500px;padding:48px;background:#f1f2f8;color:#14153a;font:400 20px 'Anek Latin','Anek Bangla','Noto Kufi Arabic',sans-serif;display:grid;grid-template-columns:1fr 1fr;gap:28px}
h1{grid-column:1/-1;font-size:48px;font-weight:750;line-height:1.1}
small{font-size:20px;display:block;margin-bottom:8px}img{display:block;flex:none}
.box{height:170px;display:flex;align-items:center;justify-content:space-evenly;padding:20px}
.tall .box{height:400px}.tall{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:28px}
.name{display:flex;align-items:center;gap:12px;color:#fff;font-weight:700}
.tab{display:flex;align-items:center;gap:9px;padding:10px 40px 10px 14px;background:#fff;font-size:14px}.dark{background:#292a2d;color:#e8eaed}
.round{border-radius:22%}
</style><h1>&lt;S&gt; refined</h1>
<div class="tall">${box('#fff', '<img src="options/d-open.svg" width="560" alt="">', 'Draft')}${box('#fff', '<img src="mark.svg" width="516" alt="">', 'Refined')}</div>
${box(NAVY, row('mark-on-navy.svg', 'mark-small-on-navy.svg'), 'On navy')}${box('#fff', row('mark.svg', 'mark-small.svg'), 'On white')}
${box(NIGHT, row('mark-on-navy.svg', 'mark-small-on-navy.svg'), 'Dark theme')}${box('#fff', '<img class="round" src="app-icon.svg" height="120" alt="">' + img('mark-mono.svg', 60), 'Phone icon and one colour')}
${box(NAVY, names, 'Beside the name')}${box('#d9dbe6', tabs('favicon.svg'), 'Browser tabs')}</html>`);
