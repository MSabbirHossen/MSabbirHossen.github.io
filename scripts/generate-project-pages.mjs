// Writes dist/<route>.html for the top-level pages and dist/projects/<id>.html: copies of the
// built index.html with their own share metadata, for crawlers that do not run JavaScript. GitHub
// Pages serves `/projects/<id>` from `projects/<id>.html` directly, without a trailing-slash redirect.
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { portfolioData } from '../src/data/index.js';
import { en } from '../src/i18n/locales/en/index.js';
import { interpolate } from '../src/i18n/translationUtils.js';
import { getProjectMeta } from '../src/lib/projectMeta.js';

const { personalInfo, projects } = portfolioData;
const siteUrl = personalInfo.website.replace(/\/$/, '');
const template = await readFile(resolve('dist/index.html'), 'utf-8');

const escapeHtml = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function replaceOnce(html, pattern, value, label) {
  const count = [...html.matchAll(new RegExp(pattern, 'g'))].length;
  if (count !== 1) {
    throw new Error(`Expected exactly one ${label} in dist/index.html, found ${count}`);
  }
  return html.replace(pattern, (_, before, after) => `${before}${escapeHtml(value)}${after}`);
}

function renderPage({ type, title, description, url, image }) {
  const metaTags = {
    description,
    'og:type': type,
    'og:title': title,
    'og:description': description,
    'og:url': url,
    'og:image': image,
    'twitter:title': title,
    'twitter:description': description,
    'twitter:image': image,
  };

  let html = replaceOnce(template, /(<title>)[^<]*(<\/title>)/, title, '<title>');
  html = replaceOnce(html, /(<link\s[^>]*rel="canonical"\s+href=")[^"]*(")/, url, 'canonical link');

  for (const [key, value] of Object.entries(metaTags)) {
    const pattern = new RegExp(`(<meta\\s[^>]*(?:name|property)="${key}"\\s+content=")[^"]*(")`);
    html = replaceOnce(html, pattern, value, `${key} tag`);
  }

  return html;
}

const socialImagePath = '/og-image.png';
// Fail the build rather than publish a broken share image.
await access(resolve(`dist${socialImagePath}`));

// Top-level routes and the og:type each page sets. Titles and descriptions come from the locale.
// projects.html is also needed because the dist/projects folder would otherwise make GitHub Pages
// redirect /projects.
const topLevelPages = {
  projects: 'website',
  recruiter: 'website',
  experience: 'website',
  education: 'website',
  certifications: 'website',
  developer: 'profile',
  guide: 'article',
};

for (const [route, type] of Object.entries(topLevelPages)) {
  await writeFile(
    resolve(`dist/${route}.html`),
    renderPage({
      type,
      title: interpolate(en[route].pageTitle, { name: personalInfo.name }),
      description: en[route].pageDescription,
      url: `${siteUrl}/${route}`,
      image: `${siteUrl}${socialImagePath}`,
    }),
    'utf-8'
  );
}

await mkdir(resolve('dist/projects'), { recursive: true });

for (const project of projects) {
  const meta = getProjectMeta(project, personalInfo.website);
  await access(resolve(`dist${new URL(meta.image).pathname}`));
  await writeFile(
    resolve(`dist/projects/${project.id}.html`),
    renderPage({ type: 'article', ...meta }),
    'utf-8'
  );
}

console.log(
  `Generated ${Object.keys(topLevelPages).length} top-level pages and ${projects.length} project pages`
);
