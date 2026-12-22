/* Versions on the addresses of our pictures and films (speed, 2026-12-22): /assets/photos/x.webp?v=1a2b3c4d, where the
   version is made from the file itself. Browsers and Cloudflare may then keep the file for a year (next.config.mjs),
   and a changed file gets a new address by itself, so nobody ever sees the old one.
   Runs last in "npm run generate": it rewrites the HTML of content/pages.json, and writes lib/asset-versions.json for
   the components (lib/asset.js). Structured data and link previews keep the plain addresses. */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const PAGES = path.join(ROOT, 'content', 'pages.json');
const OUT = path.join(ROOT, 'lib', 'asset-versions.json');

const known = new Map();
function version(file) {
  if (!known.has(file)) {
    const full = path.join(ROOT, 'public', file);
    known.set(file, fs.existsSync(full) ? crypto.createHash('sha256').update(fs.readFileSync(full)).digest('hex').slice(0, 8) : '');
  }
  return known.get(file);
}

const ASSET = /\/assets\/(?:photos|video|maps|brand)\/[\w./-]+?\.(?:webp|avif|jpe?g|png|svg|mp4|webm|vtt)(?![\w?])/g;
const stamp = html => html.replace(ASSET, file => (version(file) ? `${file}?v=${version(file)}` : file));
/* only the pages' HTML ("html", at any depth: a landing page keeps one for each version) */
const walk = (value, key) =>
  typeof value === 'string' ? (key === 'html' ? stamp(value) : value)
    : Array.isArray(value) ? value.map(item => walk(item, ''))
      : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, walk(v, k)]))
        : value;

fs.writeFileSync(PAGES, JSON.stringify(walk(JSON.parse(fs.readFileSync(PAGES, 'utf8')), ''), null, 1) + '\n');
const inPages = [...known.values()].filter(Boolean).length;

/* the files the components name themselves */
const used = {};
for (const name of fs.readdirSync(path.join(ROOT, 'components')).filter(f => f.endsWith('.jsx'))) {
  for (const [file] of fs.readFileSync(path.join(ROOT, 'components', name), 'utf8').matchAll(ASSET)) {
    if (!version(file)) { console.error(`asset versions: ${name} names ${file}, which is not in public/`); process.exit(1); }
    used[file] = version(file);
  }
}
fs.writeFileSync(OUT, JSON.stringify(used, null, 1) + '\n');
console.log(`asset versions: ${inPages} files in the pages, ${Object.keys(used).length} in the components`);
