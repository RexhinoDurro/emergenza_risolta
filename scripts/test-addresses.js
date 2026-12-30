/* The address test (2026-12-19): no address of the site before this one may break.
     npm run test:addresses                                  the built site, started here twice (ad bridge off, then on)
     npm run test:addresses -- https://emergenzarisolta.eu   a site that is already running; add --bridge when ADS_LP_FORWARD is on there
   It asks for every address in the old site's sitemap, the contact card and the ozone documents, and fails on anything
   but 200 or a redirect listed below as deliberate. Then the ad bridge, the landing pages and what Google reads. */
const { spawn } = require('child_process');
const path = require('path');
const net = require('net');

const ROOT = path.join(__dirname, '..');
const ORIGIN = new URL(process.env.SITE_ORIGIN || 'https://emergenzarisolta.eu').origin;

/* The 46 addresses of the old sitemap (read 19 December 2026) */
const OLD = `/ /en /servizi /en/services /sanificazione-ozono /en/ozone-sanitization /contatti /en/contact /lavora-con-noi /en/work-with-us
/pronto-intervento /en/emergency /videoassistenza /en/video-assistance /privacy /en/privacy /cookie /en/cookies /videoassistenza/termini
/en/video-assistance/terms /news /en/news /recensioni /en/reviews /chi-siamo /en/about /servizi/idraulico /en/services/plumber
/servizi/elettricista /en/services/electrician /servizi/fabbro-serramenti /en/services/locksmith-windows-doors /servizi/spurghi
/en/services/drain-cleaning /servizi/climatizzazione /en/services/air-conditioning /servizi/carpenteria-metallica /en/services/metalwork-welding
/servizi/disinfestazione /en/services/pest-control /servizi/sgombero /en/services/property-clearance /servizi/apertura-auto
/en/services/car-unlocking /servizi/batteria-auto /en/services/car-battery`.split(/\s+/);
const FILES = ['/emergenza-risolta.vcf', '/emergenza-risolta.vcf?lang=en',
  ...['attestato-corso-ozono-iwm-2026-04-03', 'validazioni-scientifiche-ozono'].flatMap(n => [`/documenti/ozono/${n}.pdf`, `/documenti/ozono/${n}.jpg`]),
  '/robots.txt', '/sitemap.xml'];

/* Old addresses that still answer 200 but are kept out of Google until they have their content (SEO audit,
   2026-12-20; NOINDEX in content/generate.js): their forms send nothing yet. Take one out of both lists to index it again. */
const HELD = ['/news', '/en/news', '/recensioni', '/en/reviews'];

/* Deliberate redirects: [from, to]. None of the 46 is here: they all answer 200 themselves. */
const REDIRECTS = [
  ['/servizi/cambio-gomma', '/servizi'],
  ['/en/services/tyre-change', '/en/services'],
  ['/servizi/disinfestazione/derattizzazione', '/servizi/sanificazione-disinfestazione/derattizzazione'],
  /* the ozone page and "Muffe e cattivi odori", merged into the hub (to its #ozono part, which a redirect cannot show here) */
  ['/servizi/sanificazione-disinfestazione/sanificazione-ozono', '/servizi/sanificazione-disinfestazione'],
  ['/servizi/sanificazione-disinfestazione/muffe-ozono', '/servizi/sanificazione-disinfestazione'],
  ['/servizi/disinfestazione/muffe-ozono', '/servizi/sanificazione-disinfestazione']
];

const BRIDGE = Object.fromEntries(['idraulico', 'elettricista', 'fabbro-serramenti', 'spurghi', 'climatizzazione', 'carpenteria-metallica',
  'sgombero', 'apertura-auto', 'batteria-auto', 'cambio-gomma'].map(s => [s, `/lp/${s}`]).concat([['disinfestazione', '/lp/sanificazione-disinfestazione']]));
/* tyre change has no landing page any more: /lp/cambio-gomma sends its visitors on to the services */
const LANDINGS = [...new Set(Object.values(BRIDGE))].filter(p => p !== '/lp/cambio-gomma');

let failed = 0, passed = 0;
const check = (ok, what) => { if (ok) passed += 1; else { failed += 1; console.log('  FAIL  ' + what); } };

async function run(base, bridge) {
  const ask = (p, options) => fetch(base + p, { redirect: 'manual', ...options });
  const where = response => { const l = response.headers.get('location'); if (!l) return ''; const u = new URL(l, base); return u.pathname + u.search; };

  check(OLD.length === 46 && new Set(OLD).size === 46, 'the list holds 46 different addresses');
  for (const p of [...OLD, ...FILES]) {
    const r = await ask(p);
    check(r.status === 200, `${p} answers ${r.status}${where(r) ? ' → ' + where(r) : ''}`);
    if (OLD.includes(p)) {
      const html = await r.text();
      const canonical = (/<link rel="canonical" href="([^"]+)"/.exec(html) || [])[1] || '';
      check(canonical.startsWith(ORIGIN), `${p}: canonical is "${canonical}"`);
      const held = HELD.includes(p);
      check(/<meta name="robots"[^>]*noindex/.test(html) === held, held ? `${p}: must say noindex (HELD)` : `${p}: the page itself says noindex`);
      check(!html.includes('direktmarketing.dev'), `${p}: names the preview address`);
    } else if (p === '/sitemap.xml') {
      const xml = await r.text();
      const listed = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
      check(listed.length > 40 && listed.every(u => u.startsWith(ORIGIN)), 'sitemap: every address is on ' + ORIGIN);
      check(!listed.some(u => u.includes('/lp/')), 'sitemap: no landing page');
      const moved = { '/sanificazione-ozono': '/servizi/sanificazione-disinfestazione', '/en/ozone-sanitization': '/en/services/pest-control', '/servizi/disinfestazione': '/servizi/sanificazione-disinfestazione' };
      for (const o of OLD) {
        const there = listed.some(u => new URL(u).pathname === (moved[o] || o));
        check(there !== HELD.includes(o), there ? `sitemap: ${o} is listed but held out of Google` : `sitemap: ${o} is missing`);
      }
    } else if (p === '/robots.txt') {
      const text = await r.text();
      check(text.includes(`${ORIGIN}/sitemap.xml`) && !/Disallow: \S/.test(text), 'robots.txt: open, with the sitemap');
    }
  }
  for (const [from, to] of REDIRECTS) {
    const r = await ask(from);
    check(r.status === 308 && where(r) === to, `${from} answers ${r.status} → ${where(r)}, not 308 → ${to}`);
  }
  for (const p of LANDINGS) {
    const r = await ask(p);
    const html = await r.text();
    check(r.status === 200, `${p} answers ${r.status}`);
    check(/<meta name="robots"[^>]*noindex/.test(html), `${p}: must say noindex`);
  }
  const price = 'Avviamento: da 70 € + IVA (85,40 € IVA inclusa)';
  for (const p of ['/lp/batteria-auto', '/servizi/batteria-auto']) check((await (await ask(p)).text()).includes(price), `${p}: the jump-start's starting price is missing`);
  const menu = await (await ask('/')).text();
  check(!menu.includes('href="/lp/'), 'the home page or its menu links to a landing page');

  /* the ad bridge: with Google's code it answers 302 to the landing page, the query untouched; without it, nothing changes */
  for (const [slug, to] of Object.entries(BRIDGE)) {
    for (const query of ['?gclid=Test-1_a', '?utm_source=google&utm_campaign=citt%C3%A0+x&gbraid=0AAA%2Bb', '?wbraid=w1&x=1&x=2']) {
      const r = await ask(`/servizi/${slug}${query}`);
      if (bridge) check(r.status === 302 && where(r) === to + query, `bridge on: /servizi/${slug}${query} answers ${r.status} → ${where(r)}`);
      else check(slug === 'cambio-gomma' ? r.status === 308 : r.status === 200, `bridge off: /servizi/${slug}${query} answers ${r.status}`);
    }
    const plain = await ask(`/servizi/${slug}?utm_source=google`);
    check(slug === 'cambio-gomma' ? plain.status === 308 : plain.status === 200, `/servizi/${slug} without a click code answers ${plain.status}`);
  }
  const tyre = await fetch(`${base}/servizi/cambio-gomma?gclid=t1`);
  check(tyre.status === 200 && new URL(tyre.url).pathname + new URL(tyre.url).search === '/servizi?gclid=t1', `an ad click on tyre change ends at ${tyre.url}`);
}

const freePort = () => new Promise((resolve, reject) => {
  const s = net.createServer().once('error', reject);
  s.listen(0, () => { const { port } = s.address(); s.close(() => resolve(port)); });
});
async function withServer(bridge, work) {
  const port = await freePort();
  const child = spawn(process.execPath, [require.resolve('next/dist/bin/next'), 'start', '-p', String(port)], {
    cwd: ROOT, env: { ...process.env, NODE_ENV: 'production', ADS_LP_FORWARD: bridge ? 'on' : '' }, stdio: ['ignore', 'ignore', 'inherit']
  });
  try {
    const base = `http://localhost:${port}`;
    for (let i = 0; ; i += 1) {
      try { await fetch(base + '/robots.txt'); break; } catch (e) { if (i > 100 || child.exitCode !== null) throw new Error('the site did not start: run "npm run build" first'); }
      await new Promise(r => setTimeout(r, 200));
    }
    await work(base);
  } finally { child.kill(); }
}

(async () => {
  const args = process.argv.slice(2);
  const site = args.find(a => /^https?:/.test(a));
  if (site) {
    console.log(`${site}, ad bridge expected ${args.includes('--bridge') ? 'on' : 'off'}`);
    await run(site.replace(/\/$/, ''), args.includes('--bridge'));
  } else {
    for (const bridge of [false, true]) {
      console.log(`the built site, ad bridge ${bridge ? 'on' : 'off'}`);
      await withServer(bridge, base => run(base, bridge));
    }
  }
  console.log(failed ? `${failed} checks failed, ${passed} passed` : `all ${passed} checks passed`);
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e.message); process.exit(1); });
