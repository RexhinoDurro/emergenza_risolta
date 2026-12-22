/* The icon sprite (2026-12-20, SEO audit): the site's Phosphor Duotone icons as one small SVG file, public/icons.svg,
   holding only the icons the site uses. It replaced the icon font (@phosphor-icons/web), whose stylesheet of 3,000 rules
   and 160 KB font held up every page before its first paint.
   The content still writes <i class="ph-duotone ph-NAME ph"></i>; this script, run after content/generate.js
   (package.json "generate"), collects the names from the pages and the code, writes the sprite, turns every <i> of
   content/pages.json into <svg class="ph-duotone ph-NAME ph" aria-hidden="true"><use href="/icons.svg?v=…#NAME"></use></svg>
   (the class names the stylesheet already styles) and writes the sprite's version to lib/icons-version.json for
   components/Icon.jsx and lib/enhance.js. It stops the build if a page asks for an icon Phosphor does not have.
   The light layer is drawn at a quarter of the colour, as the font's was. */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const SOURCE = path.join(ROOT, 'node_modules', '@phosphor-icons', 'core', 'assets', 'duotone');
const OUT = path.join(ROOT, 'public', 'icons.svg');
const VERSION = path.join(ROOT, 'lib', 'icons-version.json');

const exists = name => fs.existsSync(path.join(SOURCE, `${name}-duotone.svg`));

/* Names asked for by the pages (the generated HTML) */
const pages = JSON.parse(fs.readFileSync(path.join(ROOT, 'content', 'pages.json'), 'utf8'));
/* every string of every page: its HTML and the HTML of its versions (the landing page's ad groups) */
const strings = (value, out = []) => {
  if (typeof value === 'string') out.push(value);
  else if (value && typeof value === 'object') Object.values(value).forEach(v => strings(v, out));
  return out;
};
const html = strings([pages.pages, pages.notFound]).join('\n');
const TAG = /<i class="ph-duotone ph-([a-z0-9-]+) ph"(?: aria-hidden="true")?><\/i>/g;
const asked = new Set([...html.matchAll(TAG)].map(m => m[1]));
if (/<i class="ph-duotone/.test(html.replace(TAG, ''))) {
  console.error('icons: a page writes an icon in a form this script does not know: <i class="ph-duotone ph-NAME ph"></i> only');
  process.exit(1);
}
const missing = [...asked].filter(name => !exists(name));
if (missing.length) {
  console.error('icons: Phosphor Duotone has no icon called ' + missing.join(', '));
  process.exit(1);
}

/* …and by the code (components, scripts, content templates): any quoted word that is an icon's name. A few spare
   icons cost a few hundred bytes; a missing one would leave a hole on the page. */
const CODE = ['components', 'lib', 'app', 'content'].flatMap(dir =>
  fs.readdirSync(path.join(ROOT, dir), { recursive: true })
    .filter(f => /\.(jsx?|mjs|html)$/.test(f) && !f.includes('pages.json'))
    .map(f => path.join(ROOT, dir, f)));
const names = new Set(asked);
for (const file of CODE) {
  const text = fs.readFileSync(file, 'utf8');
  for (const m of text.matchAll(/ph-([a-z0-9]+(?:-[a-z0-9]+)*)/g)) if (exists(m[1])) names.add(m[1]);
  for (const m of text.matchAll(/(?:name|icon)[=:(]\s*\{?\s*['"`]([a-z0-9]+(?:-[a-z0-9]+)*)['"`]/g)) if (exists(m[1])) names.add(m[1]);
  for (const m of text.matchAll(/icon\(\s*\w+\s*\?\s*'([a-z0-9-]+)'\s*:\s*'([a-z0-9-]+)'/g)) [m[1], m[2]].forEach(n => exists(n) && names.add(n));
}
/* the names written as data (nav.js, trades.js and the like: icon: 'wrench') */
for (const file of CODE) {
  const text = fs.readFileSync(file, 'utf8');
  for (const m of text.matchAll(/icon:\s*['"]([a-z0-9-]+)['"]/g)) if (exists(m[1])) names.add(m[1]);
  /* the phone's bottom bar (components/BottomBar.jsx): [address, icon, name] */
  for (const m of text.matchAll(/\[\s*'\/[^']*',\s*'([a-z0-9-]+)',\s*'[^']*'\s*\]/g)) if (exists(m[1])) names.add(m[1]);
  /* the menu's entries (components/nav.js): [address, name, icon, …] */
  for (const m of text.matchAll(/\[\s*[\w`'"${}\/#.-]+,\s*'[^']*',\s*'([a-z0-9-]+)'/g)) if (exists(m[1])) names.add(m[1]);
}

const symbols = [...names].sort().map(name => {
  const svg = fs.readFileSync(path.join(SOURCE, `${name}-duotone.svg`), 'utf8');
  const inner = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/opacity="0\.2"/g, 'opacity="0.25"');
  return `<symbol id="${name}" viewBox="0 0 256 256">${inner}</symbol>`;
});
const sprite = `<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor">${symbols.join('')}</svg>\n`;
fs.writeFileSync(OUT, sprite);
const hash = crypto.createHash('sha256').update(sprite).digest('hex').slice(0, 10);
const before = fs.existsSync(VERSION) ? fs.readFileSync(VERSION, 'utf8') : '';
const after = JSON.stringify({ v: hash }) + '\n';
if (before !== after) fs.writeFileSync(VERSION, after);

/* the pages' icons, now drawn from the sprite */
const svg = name => `<svg class="ph-duotone ph-${name} ph" aria-hidden="true" focusable="false"><use href="/icons.svg?v=${hash}#${name}"></use></svg>`;
const swap = value => typeof value === 'string' ? value.replace(TAG, (_, name) => svg(name))
  : Array.isArray(value) ? value.map(swap)
  : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, swap(v)]))
  : value;
fs.writeFileSync(path.join(ROOT, 'content', 'pages.json'), JSON.stringify(swap(pages), null, 1) + '\n');
console.log(`icons: public/icons.svg, ${names.size} icons, ${Math.round(sprite.length / 1024)} KB (version ${hash})`);
