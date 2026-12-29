/* The English pages (2026-12-09), at the same addresses the original site used (/en/...).
   They are made from the Italian pages content/generate.js has just written, one text at a time:
   content/en/strings.json pairs every Italian text of those pages with its English. Nothing is
   translated by a machine at visit time.

   node content/en/build.js --extract   lists the Italian texts that have no English yet (content/en/todo.json)
   (called by generate.js)               adds the English pages to content/pages.json

   What is translated: text between tags, and the alt, aria-label, placeholder, title and data-error attributes.
   What is not: values sent to the dashboard (value="", data-service) stay Italian, so the office reads them as always;
   a dropdown option without a value gets its Italian text as value. */
const fs = require('fs');
const path = require('path');

/* Italian address -> English address, as on the original site. */
const EN = {
  '': 'en',
  'servizi': 'en/services',
  'servizi/idraulico': 'en/services/plumber',
  'servizi/elettricista': 'en/services/electrician',
  'servizi/fabbro-serramenti': 'en/services/locksmith-windows-doors',
  'servizi/spurghi': 'en/services/drain-cleaning',
  'servizi/climatizzazione': 'en/services/air-conditioning',
  'servizi/carpenteria-metallica': 'en/services/metalwork-welding',
  'servizi/sanificazione-disinfestazione': 'en/services/pest-control',
  'servizi/sgombero': 'en/services/property-clearance',
  'servizi/apertura-auto': 'en/services/car-unlocking',
  'servizi/batteria-auto': 'en/services/car-battery',
  'servizi/serrande-negozi': 'en/services/shop-shutters',
  'servizi/pulizia-fognature': 'en/services/sewer-cleaning',
  'pronto-intervento': 'en/emergency',
  'videoassistenza': 'en/video-assistance',
  'videoassistenza/termini': 'en/video-assistance/terms',
  'contatti': 'en/contact',
  'lavora-con-noi': 'en/work-with-us',
  'chi-siamo': 'en/about',
  'news': 'en/news',
  'recensioni': 'en/reviews',
  'privacy': 'en/privacy',
  'cookie': 'en/cookies',
  'prezzi': 'en/prices',
  'zone-servite': 'en/areas-served',
  'accessibilita': 'en/accessibility'
};

const ATTRS = ['alt', 'aria-label', 'placeholder', 'title', 'data-error'];
const LETTER = /[A-Za-zÀ-ÿ]/;
const SUFFIX = ' | Emergenza Risolta';
/* the name only when the title still fits 60 characters, as content/generate.js does */
const named = title => ((title + SUFFIX).length <= 60 ? title + SUFFIX : title);

/* Splits HTML into tags and text, leaving script and style bodies alone. */
function tokens(html) {
  const out = [];
  const re = /<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]+>|[^<]+/g;
  let m;
  while ((m = re.exec(html))) out.push(m[0]);
  return out;
}
const isTag = t => t.startsWith('<');

/* Every Italian text of one page, in order. */
function texts(page) {
  const list = [page.title.replace(SUFFIX, ''), page.desc];
  for (const t of tokens(page.html)) {
    if (isTag(t)) {
      if (t.startsWith('<script') || t.startsWith('<style') || t.startsWith('<!--')) continue;
      for (const a of ATTRS) {
        const m = t.match(new RegExp(`\\s${a}="([^"]*)"`));
        if (m && LETTER.test(m[1])) list.push(m[1]);
      }
    } else {
      const s = t.trim();
      if (s && LETTER.test(s)) list.push(s);
    }
  }
  return list;
}

/* Italian address in a link -> English, when there is an English page. Anchors are kept. */
function relinkEn(url) {
  const m = url.match(/^\/([^#?]*?)\/?([#?].*)?$/);
  if (!m) return url;
  const slug = m[1];
  return slug in EN ? '/' + EN[slug] + (m[2] || '') : url;
}

/* The WhatsApp message a page pre-fills, in English. */
function waEn(url, dict) {
  return url.replace(/([?&]text=)([^"&]*)/, (all, k, v) => {
    const it = decodeURIComponent(v);
    return dict[it] ? k + encodeURIComponent(dict[it]) : all;
  });
}

function translateHtml(html, dict, missing) {
  const tr = s => {
    if (dict[s] !== undefined) return dict[s];
    missing.add(s);
    return s;
  };
  return tokens(html).map(t => {
    if (isTag(t)) {
      if (t.startsWith('<script') || t.startsWith('<style') || t.startsWith('<!--')) return t;
      let tag = t;
      for (const a of ATTRS) {
        tag = tag.replace(new RegExp(`(\\s${a}=")([^"]*)(")`), (all, b, v, c) => (LETTER.test(v) ? b + tr(v) + c : all));
      }
      tag = tag.replace(/(\shref=")([^"]+)(")/, (all, b, u, c) => {
        if (u.startsWith('/')) return b + relinkEn(u) + c;
        if (u.includes('wa.me/')) return b + waEn(u.replace(/&amp;/g, '&'), dict).replace(/&/g, '&amp;') + c;
        return all;
      });
      return tag;
    }
    const s = t.trim();
    if (!s || !LETTER.test(s)) return t;
    const lead = t.match(/^\s*/)[0], trail = t.match(/\s*$/)[0];
    return lead + tr(s) + trail;
  }).join('');
}

/* <option>Idraulico</option> on an English page: the visitor reads English, the dashboard still gets "Idraulico". */
function keepOptionValues(itHtml, enHtml) {
  const it = [...itHtml.matchAll(/<option(?![^>]*\svalue=)([^>]*)>([^<]*)<\/option>/g)].map(m => m[2]);
  let i = 0;
  return enHtml.replace(/<option(?![^>]*\svalue=)([^>]*)>([^<]*)<\/option>/g, (all, attrs, text) => {
    const value = it[i++];
    return value === undefined ? all : `<option${attrs} value="${value.replace(/"/g, '&quot;')}">${text}</option>`;
  });
}

/* Questions and answers of an English page, for Google (FAQPage), read from its own text. */
function faqLd(html) {
  const plain = s => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const items = [...html.matchAll(/<details[^>]*>\s*<summary>([\s\S]*?)<\/summary>\s*<div class="a">([\s\S]*?)<\/div>\s*<\/details>/g)]
    .map(m => ({ '@type': 'Question', name: plain(m[1]), acceptedAnswer: { '@type': 'Answer', text: plain(m[2]) } }))
    .filter(q => q.name && q.acceptedAnswer.text);
  return items.length ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items } : null;
}

function englishPages(pages, origin) {
  const dict = JSON.parse(fs.readFileSync(path.join(__dirname, 'strings.json'), 'utf8'));
  const missing = new Set();
  const tr = s => (dict[s] !== undefined ? dict[s] : (missing.add(s), s));
  const out = [];
  for (const [itSlug, enSlug] of Object.entries(EN)) {
    const it = pages.find(p => p.slug === itSlug);
    if (!it) continue;
    const html = keepOptionValues(it.html, translateHtml(it.html, dict, missing));
    const page = {
      slug: enSlug,
      lang: 'en',
      alt: itSlug,
      title: named(tr(it.title.replace(SUFFIX, ''))),
      desc: tr(it.desc),
      wa: waEn(it.wa, dict),
      noindex: it.noindex,
      html
    };
    if (it.ld && !Array.isArray(it.ld)) page.ld = { ...it.ld, url: `${origin}/en`, availableLanguage: ['Italian', 'English'] };
    if (Array.isArray(it.ld)) {
      const name = tr(it.title.replace(SUFFIX, ''));
      const faq = faqLd(html);
      page.ld = it.ld.map(item => {
        if (item['@type'] === 'Service') return { ...item, name, url: `${origin}/${enSlug}`, description: page.desc };
        if (item['@type'] === 'BreadcrumbList') {
          const trail = [['Home', `${origin}/en`], ['Services', `${origin}/en/services`], [name, `${origin}/${enSlug}`]];
          return { ...item, itemListElement: trail.map(([n, url], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: url })) };
        }
        if (item['@type'] === 'FAQPage') return faq;
        return item;
      }).filter(Boolean);
    }
    out.push(page);
  }
  return { out, missing: [...missing] };
}

/* For the Italian pages: the address of their English twin. */
function enTwin(itSlug) {
  return itSlug in EN ? EN[itSlug] : null;
}

module.exports = { EN, englishPages, enTwin, texts };

if (require.main === module && process.argv.includes('--extract')) {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'pages.json'), 'utf8'));
  const file = path.join(__dirname, 'strings.json');
  const dict = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  const seen = new Set(), todo = [];
  for (const itSlug of Object.keys(EN)) {
    const page = data.pages.find(p => p.slug === itSlug);
    if (!page) continue;
    for (const s of texts(page)) if (!seen.has(s)) { seen.add(s); if (dict[s] === undefined) todo.push(s); }
  }
  fs.writeFileSync(path.join(__dirname, 'todo.json'), JSON.stringify(todo, null, 1));
  console.log(`${seen.size} texts, ${todo.length} without English (content/en/todo.json)`);
}
