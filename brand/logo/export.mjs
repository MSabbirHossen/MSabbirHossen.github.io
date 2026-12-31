// Writes the site's icons and share image into public/: node export.mjs
// Needs Google Chrome, and a connection for the share image's font. Run build.mjs first.
import { execFile } from 'node:child_process';
import { copyFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const here = import.meta.dirname;
const out = join(here, '../../public');
const temp = mkdtempSync(join(tmpdir(), 'logo-'));
const run = promisify(execFile);

async function shoot(name, page, width, height, target, extra = []) {
  await run(CHROME, ['--headless=new', '--hide-scrollbars', '--default-background-color=00000000', '--allow-file-access-from-files',
    ...extra, `--window-size=${width},${height}`, `--user-data-dir=${join(temp, `profile-${name}`)}`,
    `--screenshot=${target}`, `file://${page}`], { timeout: 30000 });
}

async function icon(source, size, target) {
  const page = join(temp, `${source}-${size}.html`);
  const svg = readFileSync(join(here, source), 'utf8').replace('<svg ', `<svg width="${size}" height="${size}" style="display:block" `);
  writeFileSync(page, `<!doctype html><body style="margin:0">${svg}`);
  await shoot(`${source}-${size}`, page, size, size, target);
}

const icoSizes = [16, 32, 48];
const icoPart = (size) => join(temp, `ico-${size}.png`);
await Promise.all([
  ...icoSizes.map((size) => icon('favicon.svg', size, icoPart(size))),
  icon('app-icon.svg', 180, join(out, 'apple-touch-icon.png')),
  icon('app-icon.svg', 192, join(out, 'favicon-192x192.png')),
  icon('app-icon.svg', 512, join(out, 'favicon-512x512.png')),
  shoot('og', join(here, 'og-image.html'), 1200, 630, join(out, 'og-image.png'), ['--virtual-time-budget=5000']),
]);

copyFileSync(join(here, 'favicon.svg'), join(out, 'favicon.svg'));
copyFileSync(icoPart(32), join(out, 'favicon-32x32.png'));

// An .ico is a small directory followed by the PNG files themselves.
const images = icoSizes.map((size) => readFileSync(icoPart(size)));
const header = Buffer.alloc(6 + 16 * images.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(images.length, 4);
let offset = header.length;
images.forEach((image, i) => {
  const at = 6 + 16 * i;
  header.writeUInt8(icoSizes[i], at);
  header.writeUInt8(icoSizes[i], at + 1);
  header.writeUInt16LE(1, at + 4);
  header.writeUInt16LE(32, at + 6);
  header.writeUInt32LE(image.length, at + 8);
  header.writeUInt32LE(offset, at + 12);
  offset += image.length;
});
writeFileSync(join(out, 'favicon.ico'), Buffer.concat([header, ...images]));
rmSync(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
