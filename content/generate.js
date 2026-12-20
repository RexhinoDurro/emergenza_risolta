/* Emergenza Risolta: the pages' content.
   Run:  node content/generate.js   (npm run dev and npm run build do it first)

   Writes content/pages.json: for every page its address, title, description, WhatsApp link and the HTML of its
   <main>. app/ turns each entry into a route; the header, the footer and the bottom bar are React components in
   components/. The home page's <main> is written by hand in content/home.html; every other page is made here
   from content/trades.js, extra.js, original.js, legal.js and the photo map in media.js.

   Links are written without a leading slash ("prezzi/", "assets/photos/x.webp") and made root-absolute here. */
const fs = require('fs');
const path = require('path');
const TRADES = require('./trades.js');
/* The nine disinfestation services (2026-12-17), pages under servizi/sanificazione-disinfestazione/ (GROUP) */
const SUBS = require('./disinfestazione.js');
const M = require('./media.js');
const P = require('./pictos.js');
const T = TRADES.T;
const PUBLIC = path.join(__dirname, '..', 'public');

const WA_BASE = 'https://wa.me/390280889678?text=';
const WA_HOME = WA_BASE + encodeURIComponent('Ciao, ho bisogno di un intervento. Zona: … Problema: …').replace(/'/g, '%27');
const waUrl = text => WA_BASE + encodeURIComponent(text);

/* Sanificazione e disinfestazione (2026-12-19): the ozone page and the nine pest-control pages hang from one hub,
   servizi/sanificazione-disinfestazione/. Links still written to the old addresses are moved here, in one place;
   next.config.mjs sends visitors of the old addresses to the new ones. */
const GROUP = 'servizi/sanificazione-disinfestazione';
const OZONE = `${GROUP}/sanificazione-ozono`;
const moved = p => p.replace(/^servizi\/disinfestazione(?=\/|$)/, GROUP).replace(/^sanificazione-ozono(?=\/|$)/, OZONE);

/* "servizi/idraulico/" becomes "/servizi/idraulico", "contatti/#richiesta" becomes "/contatti#richiesta", "" becomes "/" */
const clean = u => {
  const [p0, hash] = u.split('#');
  const p = moved(p0);
  return '/' + p.replace(/(^|\/)index\.html$/, '$1').replace(/\/$/, '') + (hash !== undefined ? '#' + hash : '');
};
const relink = html => html.replace(/(href|src|poster)="(?!https?:|tel:|mailto:|#|\/)([^"]*)"/g, (m, a, u) => `${a}="${clean(u)}"`);

/* The site's own public address, for canonical links, the sitemap, link previews and the data for Google (2026-12-19):
   the variable SITE_ORIGIN, read when the site is built (from the host or a .env file). */
require('@next/env').loadEnvConfig(path.join(__dirname, '..'), process.env.npm_lifecycle_event === 'predev');
const ORIGIN = new URL(process.env.SITE_ORIGIN || 'https://emergenzarisolta.eu').origin;
/* Public pages are for Google (2026-12-19, launch preparation), except these, kept out until they have their content
   (SEO audit, 2026-12-20): the accessibility statement still has "…" in place of its facts, and the news and review
   forms send nothing yet. Their English twins follow (content/en/build.js copies the flag). Take a page out of this
   set when it is finished. */
const NOINDEX = new Set(['accessibilita', 'news', 'recensioni']);
/* The business, described once (SEO audit, 2026-12-20): its "@id" ties every page's data to it, so a service page's
   provider and a post's publisher are the same business as the home page's, with its logo. Only facts the site already
   states: no reviews, no ratings, no coordinates, no social profiles (there are none yet). */
const BUSINESS_ID = `${ORIGIN}/#business`;
const LOGO = { '@type': 'ImageObject', url: `${ORIGIN}/assets/brand/logo-badge.png`, width: 320, height: 320 };
const PROVIDER = { '@type': ['HomeAndConstructionBusiness', 'EmergencyService'], '@id': BUSINESS_ID, name: 'Emergenza Risolta', telephone: '+390280889678', url: `${ORIGIN}/` };
/* the call-out fee of the fee table below (feeTable): € 61,00 by day to € 122,00 at night, VAT included */
const CALL_OUT = { '@type': 'Offer', priceSpecification: { '@type': 'PriceSpecification', minPrice: 61, maxPrice: 122, priceCurrency: 'EUR', valueAddedTaxIncluded: true } };
const LD = {
  '@context': 'https://schema.org', '@type': ['HomeAndConstructionBusiness', 'EmergencyService'], '@id': BUSINESS_ID,
  name: 'Emergenza Risolta', legalName: 'EMERGENZA RISOLTA SRL', url: `${ORIGIN}/`,
  logo: LOGO, image: `${ORIGIN}/assets/brand/og-share.jpg`,
  telephone: '+390280889678', email: 'info@emergenzarisolta.eu', vatID: 'IT14625640967',
  address: { '@type': 'PostalAddress', streetAddress: 'Via Gaetano Negri 8', postalCode: '20123', addressLocality: 'Milano', addressRegion: 'MI', addressCountry: 'IT' },
  areaServed: { '@type': 'AdministrativeArea', name: 'Città metropolitana di Milano' },
  openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' }
};
const COMUNI = require('./comuni.json');

/* {SERVICE_CARDS}: the eight trades of the home page, as cards (photo, icon and name, line, Chiama, Vedi il servizio).
   Ozone and video assistance have their own sections (2026-12-09). Eight cards: 4 × 2 on wide screens, 2 × 4 on phones. */
const HOME_CARDS = [
  { href: 'servizi/idraulico/', n: 'real-idraulico-sifone', title: 'Idraulico', sub: 'Perdite, tubi rotti, scarichi intasati', icon: 'drop' },
  { href: 'servizi/elettricista/', n: 'real-elettricista-quadro', title: 'Elettricista', sub: 'Manca la corrente, salta il salvavita, cortocircuiti', icon: 'lightning' },
  { href: 'servizi/fabbro-serramenti/', n: 'real-fabbro-cilindro', title: 'Fabbro e serramenti', sub: 'Chiuso fuori, serrature e serrande bloccate', icon: 'key' },
  { href: 'servizi/spurghi/', n: 'real-spurghi-cucina', title: 'Spurghi', sub: 'Fosse piene, scarichi lenti, cattivo odore dai pozzetti', icon: 'toilet' },
  { href: 'servizi/sgombero/', n: 'svc-sgombero-v4-ai', title: 'Sgombero', sub: 'Case, cantine, uffici: sopralluogo e preventivo', icon: 'package', pos: '50% 50%' },
  { href: 'servizi/disinfestazione/', n: 'real-ozono-generatore', title: 'Sanificazione e disinfestazione', sub: 'Vespe, topi, blatte, muffe e cattivi odori', icon: 'bug' },
  { href: 'servizi/climatizzazione/', n: 'svc-climatizzazione-v4-ai', title: 'Climatizzazione', sub: 'Non raffredda, perde acqua, ricarica gas, installazione', icon: 'snowflake', pos: '100% 50%' },
  { href: 'servizi/carpenteria-metallica/', n: 'svc-carpenteria-metallica-v4-ai', title: 'Carpenteria metallica', sub: 'Cancelli, inferriate, ringhiere, saldature', icon: 'hammer' },
];

const pages = [];
let notFound = null;
pages.push({
  slug: '',
  title: "Pronto intervento a Milano, 24 ore su 24: otto mestieri, un numero | Emergenza Risolta",
  desc: "Idraulico, elettricista, fabbro, spurghi e altri quattro mestieri a Milano e provincia, giorno e notte. Uscita da € 61,00 IVA inclusa.",
  wa: WA_HOME, noindex: false, ld: LD,
  /* {HERO_FILM}: the brand film in the first screen of content/home.html */
  html: relink(fs.readFileSync(path.join(__dirname, 'home.html'), 'utf8').replace(
    '{HERO_FILM}', M.heroFilm('home', 'emergenza-risolta-16x9-it', 'video-poster')
  ).replace('{SERVICE_CARDS}', HOME_CARDS.map(c => '        ' + M.card(c)).join('\n'))
    /* the photos written by hand in home.html get their smaller copies too (scripts/photo-sizes.js) */
    .replace(/<img src="assets\/photos\/([\w-]+)\.webp"([^>]*?) width="(\d+)"/g, (all, n, rest, w) => `<img src="assets/photos/${n}.webp"${M.srcset(n, Number(w), false)}${rest} width="${w}"`))
});
/* The site's name closes a page's title only when the whole title still fits the 60 characters Google shows
   (SEO audit, 2026-12-20); a longer title keeps its own words whole instead. content/en/build.js does the same. */
const named = title => (`${title} | Emergenza Risolta`.length <= 60 ? `${title} | Emergenza Risolta` : title);
function page({ dir, file = 'index.html', title, desc, wa, main, ld }) {
  const waPage = wa ? waUrl(wa) : WA_HOME;
  /* the closing band, "Come funziona", is on every page: components/HowItWorks.jsx, in the shell (2026-12-09) */
  const entry = { slug: dir, title: named(title), desc, wa: waPage, noindex: NOINDEX.has(dir), html: relink(main.split('{P}').join('').split('{WA}').join(waPage)).trim(), ...(ld ? { ld } : {}) };
  if (file === 'index.html') pages.push(entry); else notFound = { ...entry, slug: '404', noindex: true };
}

/* ---------- components (IDs from website-building/_shared/master-concepts.md) ---------- */
const icon = n => `<i class="ph-duotone ph-${n} ph" aria-hidden="true"></i>`;
const callBtn = (xl) => `<a class="btn btn-call${xl ? ' btn-xl' : ''}" href="tel:+390280889678">${icon('phone')}<span class="verb">Chiama</span> <span class="num">02 8088 9678</span></a>`; /* A1 */
const waBtn = (label = 'Scrivi su WhatsApp') => `<a class="btn btn-wa" href="{WA}">${icon('whatsapp-logo')}${label}</a>`; /* A2: one label on every page of the site (2026-12-20); the ad pages keep theirs */
const reqBtn = (label, service) => `<a class="btn btn-ink" href="contatti/#richiesta" data-service="${service}">${label}</a>`; /* A5 */
const feeNow = (extra) => `<p class="fee-now">
        <span class="amount" data-fee-now>Uscita da € 61,00 IVA inclusa</span>
        <span><span data-fee-when>Il costo cambia con l’orario.</span> ${extra}</span>
        <a href="prezzi/">Tutte le fasce orarie</a>
      </p>`;
const crumbs = trail => `<nav class="breadcrumb wrap" aria-label="Percorso">
    <ol>
${trail.map(([label, href], i) => `      <li${i === trail.length - 2 ? ' class="parent"' : ''}>${href !== undefined ? `<a href="${href}">${label}</a>` : `<span aria-current="page">${label}</span>`}</li>`).join('\n')}
    </ol>
  </nav>`;
/* The tag above the heading on every page whose first button is the call: the phone is answered day and night. */
/* The last section of the pages that sell the service: the night photo behind the words, call and WhatsApp. */
/* `media`: ready-made markup for the right column instead of a photo (a trade's film). `shot`: the same place, with a photo of the job. */
const hero =({ h1, lead, actions, fee, photo, media, shot }) => `<section class="page-hero dark on-black${shot ? ' with-shot' : media ? ' with-film' : ''}" aria-labelledby="h-hero">
    <div class="wrap${photo || media ? ' hero-grid' : ''}">
      ${photo || media ? '<div>' : ''}
      <h1 id="h-hero">${h1}</h1>
      ${lead ? `<p class="lead">${lead}</p>` : ''}
      ${actions ? `<div class="actions" data-first-actions>\n        ${actions}\n      </div>` : ''}
      ${fee || ''}
      ${photo ? `</div>\n      ${M.photo(photo, '', 'hero-photo', true)}` : media ? `</div>\n      ${media}` : ''}
    </div>
  </section>`;
const section = (id, h2, inner, cls = '') => `<section class="section ${cls}" id="${id}" aria-labelledby="h-${id}">
    <div class="wrap">
      <h2 id="h-${id}">${h2}</h2>
      ${inner}
    </div>
  </section>`;
const warning = html => `<div class="warning" role="note"><span class="mark" aria-hidden="true">!</span><p>${html}</p></div>`; /* S1 */
const feeTable = () => `<table class="fees">
            <caption>Diritto di chiamata a Milano e provincia, IVA al 22%.</caption>
            <thead><tr><th scope="col">Fascia</th><th scope="col" class="num col-net">IVA esclusa</th><th scope="col" class="num">IVA inclusa</th></tr></thead>
            <tbody>
              <tr data-slot="day"><th scope="row">Giorno <span class="tag-now"><span>Adesso</span></span><span class="hours">dalle 8:00 alle 19:00</span></th><td class="num net">€ 50,00</td><td class="num gross">€ 61,00</td></tr>
              <tr data-slot="evening"><th scope="row">Sera <span class="tag-now"><span>Adesso</span></span><span class="hours">dalle 19:00 a mezzanotte</span></th><td class="num net">€ 80,00</td><td class="num gross">€ 97,60</td></tr>
              <tr data-slot="night"><th scope="row">Notte <span class="tag-now"><span>Adesso</span></span><span class="hours">da mezzanotte alle 8:00</span></th><td class="num net">€ 100,00</td><td class="num gross">€ 122,00</td></tr>
            </tbody>
          </table>`; /* P1 */
const covers = () => `<div class="covers">
        <div><h3>Compreso nell’uscita</h3><ul><li>L’arrivo del tecnico, a Milano e in provincia.</li><li>${T('Il sopralluogo e il prezzo del lavoro.')}</li></ul></div>
        <div><h3>Si paga a parte</h3><ul><li>Il lavoro, al prezzo che hai approvato prima.</li><li>${T('I pezzi di ricambio, indicati nel prezzo.')}</li></ul></div>
        <div><h3>Non paghi mai</h3><ul><li>Lavori che non hai approvato.</li><li>${T('Supplementi che non ti abbiamo detto prima.')}</li></ul></div>
      </div>`; /* P2 */
const band = (id, h2, inner) => `<section class="band" id="${id}" aria-labelledby="h-${id}">
    <div class="wrap">
      <h2 id="h-${id}">${h2}</h2>
      ${inner}
    </div>
  </section>`;
const PRICE_A = 'L’uscita ha un prezzo fisso secondo l’orario: <span class="fig">€ 61,00</span> di giorno, <span class="fig">€ 97,60</span> la sera, <span class="fig">€ 122,00</span> la notte, IVA inclusa. Il prezzo del lavoro te lo dice il tecnico sul posto, prima di iniziare. Decidi tu se procedere.';
const ZONE_A = 'A Milano e in tutti i 133 comuni della provincia. <a href="zone-servite/">Controlla il tuo comune</a>.';
const faq = items => `<div class="faq">
${items.map(([q, a, open]) => `        <details${open ? ' open' : ''}>
          <summary>${q} ${icon('caret-down')}</summary>
          <div class="a"><p>${a === 'PRICE' ? PRICE_A : a === 'ZONE' ? ZONE_A : a}</p></div>
        </details>`).join('\n')}
      </div>`; /* S3 */
const photoMissing = (label, caption) => `<figure>
          <div class="photo-missing"><strong>Foto vera da inserire: ${label}</strong><span>Nessuna immagine generata. Formato 4:3.</span></div>
          <figcaption>${caption}</figcaption>
        </figure>`;
const townSearch = () => `<div class="where-grid">
        <form class="field js-only" data-town-form>
          <label for="town">Controlla il tuo comune</label>
          <span class="hint" id="town-hint">Per Milano città scrivi Milano.</span>
          <div class="input-row">
            <input class="input" id="town" name="comune" type="text" list="comuni" autocomplete="address-level2" aria-describedby="town-hint" placeholder="Es. Segrate">
            <button class="btn btn-ink" type="submit">Controlla</button>
          </div>
          <datalist id="comuni"></datalist>
        </form>
        <p class="answer" data-town-answer role="status" aria-live="polite"></p>
      </div>`; /* S2 */
const facts = () => `<dl class="facts">
        <div><dt>Ragione sociale</dt><dd>EMERGENZA RISOLTA SRL</dd></div>
        <div><dt>Sede legale</dt><dd>Via Gaetano Negri 8, 20123 Milano (MI)</dd></div>
        <div><dt>P.IVA e C.F.</dt><dd>14625640967</dd></div>
        <div><dt>Numero REA</dt><dd>MI-2796707</dd></div>
        <div><dt>Registro Imprese</dt><dd>Milano Monza Brianza Lodi</dd></div>
        <div><dt>PEC</dt><dd>emergenzarisoltasrl@pec.it</dd></div>
        <div><dt>Email</dt><dd>info@emergenzarisolta.eu</dd></div>
      </dl>`; /* P4 */
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const bySlug = Object.fromEntries(TRADES.concat(SUBS).map(t => [t.slug, t]));
/* A trade's address: the nine trades under servizi/; the pest-control services under the hub (see GROUP) */
const tradePath = t => moved(t.parent ? `servizi/${t.parent}/${t.slug}` : `servizi/${t.slug}`);
const tradeRowPic = t => `<li><a class="has-thumb" href="${tradePath(t)}/">${M.img(M.HERO[t.slug], { cls: 'thumb', alt: '' })}<span class="what">${t.short || t.name}</span><span class="who">${t.typical}</span>${icon('caret-right')}</a></li>`;
/* The hub's ten services, in this order: the nine pest-control pages, then the ozone page (on appointment). */
/* The services of the hub with their own photos, not icons (20 December 2026). */
const GROUP_ROWS = SUBS.filter(s => !s.merged).map(tradeRowPic).concat(`<li><a class="has-thumb" href="${OZONE}/">${M.img(M.pick('ozono-avvio-ai', 'real-ozono-generatore'), { cls: 'thumb', alt: '' })}<span class="what">Sanificazione a ozono</span><span class="who">Muffa e cattivi odori. Case, uffici e veicoli</span>${icon('caret-right')}</a></li>`);
const X = require('./extra.js')({ section, band, faq, feeTable, townSearch, callBtn, T, TRADES });
const O = require('./original.js')({ M, section, band, faq, feeTable, callBtn, waBtn, warning, T, facts, TRADES });

/* The hub and the nine pest pages have their own, shorter structure (2026-12-19): content/pest-page.js */
const PEST = require('./pest-page.js')({ M, P, hero, section, band, warning, faq, feeTable, callBtn, waBtn, feeNow, icon, waUrl, tradePath, bySlug, groupRows: GROUP_ROWS });

/* ---------- trade pages (Landing) ---------- */
for (const t of TRADES.concat(SUBS.filter(s => !s.merged))) {
  const tp = tradePath(t);
  const parent = t.parent ? bySlug[t.parent] : null;
  const isPest = t.slug === 'disinfestazione' || !!t.parent;
  const steps = t.planned
    ? [['Chiami o scrivi.', 'Ci dici quanti locali sono e a che piano, e mandi qualche foto.'], ['Facciamo il sopralluogo.', 'Vediamo gli ambienti e cosa c’è da portare via.'], ['Ti diamo il preventivo.', 'Prima di iniziare.'], ['Decidi tu.', 'Senza il tuo sì non si inizia.'], ['Lavoro fatto, fattura.', 'Sempre.']]
    : [['Chiami o scrivi.', 'Ci dici dove sei e cosa vedi.'], ['Ti diciamo chi arriva e quando.', `${cap(t.role)} parte già preparat${t.role === 'la squadra' ? 'a' : 'o'} per il tuo problema.`], ['Il tecnico guarda il problema e ti dice il prezzo.', 'Prima di iniziare.'], ['Decidi tu.', 'Senza il tuo sì non si inizia.'], ['Lavoro fatto, fattura.', 'Sempre.']];
  /* What Google reads on a service page (2026-12-09, as the old site had): the service, the path to it, and its questions. */
  const plain = text => String(text === 'PRICE' ? PRICE_A : text === 'ZONE' ? ZONE_A : text).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const tradeLd = [
    {
      '@context': 'https://schema.org', '@type': 'Service', name: `${t.name} a Milano`, serviceType: t.name,
      url: `${ORIGIN}/${tp}`, description: t.desc, provider: PROVIDER,
      areaServed: { '@type': 'AdministrativeArea', name: 'Città metropolitana di Milano' },
      /* the planned trades (clearance) are quoted after a visit: no fixed call-out to state */
      ...(t.planned ? {} : { offers: CALL_OUT })
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [['Home', ORIGIN], ['Servizi', `${ORIGIN}/servizi`], ...(parent ? [[parent.name, `${ORIGIN}/${tradePath(parent)}`]] : []), [t.name, `${ORIGIN}/${tp}`]]
        .map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item }))
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: (isPest ? PEST.questions(t) : O.tradeFaq(t)).map(([q, a]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) } }))
    }
  ];
  page({
    dir: tp, title: t.title, wa: t.wa, ld: tradeLd,
    desc: `${t.desc} Uscita da € 61,00 IVA inclusa.`,
    main: isPest ? `
  ${crumbs([['Home', ''], ['Servizi', 'servizi/'], ...(parent ? [[parent.name, `servizi/${parent.slug}/`]] : []), [t.name]])}

  ${PEST.main(t)}` : `
  ${crumbs([['Home', ''], ['Servizi', 'servizi/'], [t.name]])}

  <!-- 1. Hero -->
  ${hero({ h1: t.h1, lead: t.lead, actions: `${callBtn(true)}\n        ${waBtn()}`, fee: feeNow('Vale per Milano e tutta la provincia.'), media: M.heroFilm(t.slug) })}

  <!-- 2. Safety steps (S4 + S1) -->
  ${section('now', t.nowTitle, `<ol class="step-cards">
${t.steps.map((s, i) => `        <li><span class="step-pic">${P.picto((t.pictos || P.STEP_PICTOS[t.slug] || [])[i] || 'chiami-scrivi')}</span><span class="step-no" aria-hidden="true">${i + 1}</span><p>${s}</p></li>`).join('\n')}
      </ol>
      ${t.warning ? warning(t.warning) : ''}`)}

  ${X.tradeUrgent(t)}

  <!-- 3. Problems we fix (N2) -->
  ${section('fix', 'Dicci cosa vedi: arriviamo con quello che serve.', `<div class="rows two" style="margin-top: var(--s5)">
${t.rows.map(([a, b]) => `        <div class="row"><span class="what">${a}</span><span class="tell">${b}</span></div>`).join('\n')}
      </div>
      <p class="booked">Non trovi il tuo problema? Chiama, o <a href="{WA}">scrivici su WhatsApp</a>: ti diciamo noi chi serve.${t.extraLink ? ` Vedi anche: <a href="${t.extraLink[0]}">${t.extraLink[1]}</a>.` : ''}</p>`)}

  <!-- 4. What you pay (P1 + P2): the one band -->
  ${band('prezzi', t.priceH2, `<div class="price-grid">
        <div>
          ${feeTable()}
        </div>
        <div class="agreement">
          <p class="lead">Non diamo prezzi del lavoro al telefono: ogni caso è diverso. Il tecnico viene a vedere, ti dice quanto costa, e decidi tu.</p>
          <div class="actions">${callBtn()}</div>
        </div>
      </div>
      ${covers()}`)}

  <!-- 5. How it goes (P3) -->
  ${section('how', 'Dalla chiamata alla fattura, in cinque passi.', `<ol class="flow">
${steps.map(([a, b], i) => `        <li><span class="flow-pic">${P.picto((t.planned ? P.FLOW_PICTOS_PLANNED : P.FLOW_PICTOS)[i])}</span><div><strong>${a}</strong> ${b}</div></li>`).join('\n')}
      </ol>`)}

  <!-- 6. Who comes (P5) -->
  ${section('who', 'Chi suona al tuo citofono.', `<div class="who-grid">
        ${M.photo('real-idraulico-borsa', 'Un tecnico di Emergenza Risolta, con la sua borsa degli attrezzi.', 'crop tall')}
        <div class="stack">
          <p class="lead">Al telefono ti diciamo chi mandiamo e quando arriva. ${cap(t.role)} si presenta con la divisa nera e il logo Emergenza Risolta.</p>
          <p>${T('Ha con sé un tesserino con nome e foto.')}</p>
          ${t.cert ? `<p>${t.cert}</p>` : ''}
        </div>
      </div>`)}

  <!-- 6b. The work in photos and what we do: after price, steps and who comes (the order of the rules) -->
  ${O.tradeWork(t)}

  ${X.coverage()}

  <!-- 6c. Guides and articles about this trade, when there are any (components/BlogStrip.jsx) -->
  <!--BLOG_STRIP:${t.slug}-->

  <!-- 7. Questions (S3) -->
  ${section('faq', t.faqTitle, faq(O.tradeFaq(t)))}

  <!-- 8. Related trades (N6) -->
  <section class="section" aria-labelledby="h-related">
    <div class="wrap">
      <h2 id="h-related" class="vh">Altri mestieri</h2>
      <p class="group-title">Serve un altro mestiere?</p>
      <ul class="svc-cards">
${t.related.map(s => '        ' + M.card({ href: `${tradePath(bySlug[s])}/`, n: M.HERO[s], title: bySlug[s].name, sub: bySlug[s].typical, icon: M.TRADE_ICON[s] || '', booked: !!bySlug[s].bookable, wa: waUrl(`Ciao, vorrei informazioni su: ${bySlug[s].name}. Zona: …`) })).join('\n')}
      </ul>
      <p class="booked"><a href="servizi/">Tutti i servizi</a></p>
    </div>
  </section>`
  });
}

/* ---------- hub (Router) ---------- */
const urgent = TRADES.filter(t => !t.bookable), bookable = TRADES.filter(t => t.bookable);
/* The original site has two pages here and both are kept at their addresses:
   /servizi (the list of trades) and /pronto-intervento (what to do right now). */
page({
  dir: 'servizi', title: 'Servizi di pronto intervento a Milano: otto mestieri, un numero',
  desc: 'Idraulico, elettricista, fabbro, spurghi, disinfestazione, climatizzazione, carpenteria metallica e sgombero a Milano e provincia. Un numero solo, 24 ore su 24.',
  main: `
  ${crumbs([['Home', ''], ['Servizi']])}

  ${hero({ photo: 'servizi-hero-ai', h1: 'Servizi di pronto intervento a Milano: otto mestieri, un numero.', lead: 'Scegli il mestiere, oppure chiama e dicci cosa è successo: il tecnico giusto lo troviamo noi.', actions: `${callBtn(true)}\n        ${waBtn()}`, fee: feeNow('Il prezzo del lavoro lo senti sul posto, prima di iniziare.') })}

  <section class="section" id="mestieri" aria-labelledby="h-urgent">
    <div class="wrap">
      <h2 id="h-urgent" class="group-title">Urgenze, giorno e notte</h2>
      <ul class="rows two">
${urgent.map(t => '        ' + tradeRowPic(t)).join('\n')}
      </ul>
      <p class="booked">Non sai quale serve? Chiama, o <a href="{WA}">manda una foto su WhatsApp</a>: scegliere sbagliato non costa niente.</p>
      ${warning('Odore di gas o di bruciato? Esci, non toccare gli interruttori e chiama il <a href="tel:112">112</a>.')}

      <h2 class="group-title">Urgenti o su appuntamento</h2>
      <ul class="rows two">
${bookable.map(t => '        ' + tradeRowPic(t)).join('\n')}
      </ul>

      <h2 class="group-title">Solo su appuntamento</h2>
      <ul class="rows two">
        <li><a class="has-thumb" href="sanificazione-ozono/">${M.img('real-ozono-generatore', { cls: 'thumb', alt: '' })}<span class="what">Sanificazione a ozono</span><span class="who">Case, uffici e veicoli, su appuntamento</span>${icon('caret-right')}</a></li>
        <li><a class="has-thumb" href="videoassistenza/">${M.img('video-hero-v4-ai', { cls: 'thumb', alt: '' })}<span class="what">Videoassistenza</span><span class="who">Un tecnico guarda il guasto con te, in videochiamata</span>${icon('caret-right')}</a></li>
      </ul>
    </div>
  </section>

  ${O.ozonePromo()}

  ${section('emergenza', 'È un’emergenza? Chiama adesso.', `<div class="prose" style="margin-top: var(--s4)">
        <p>Risponde una persona, anche di notte. Mentre aspetti il tecnico, guarda <a href="pronto-intervento/">cosa fare subito</a> per acqua, corrente, porte, scarichi e vespe.</p>
      </div>
      <div class="actions" style="margin-top: var(--s5)">${callBtn()}</div>`)}

  ${O.callSteps('Come funziona: tre passi, sempre gli stessi.')}

  ${X.hubExtra()}

  ${O.hours()}`
});

page({
  dir: 'pronto-intervento', title: 'Un’emergenza a Milano? Ecco cosa fare subito',
  desc: 'Perdita d’acqua, blackout, porta bloccata, scarico intasato, vespe: cosa fare mentre aspetti il tecnico. Pronto intervento a Milano e provincia, 24 ore su 24.',
  main: `
  ${crumbs([['Home', ''], ['Pronto intervento']])}

  ${hero({ photo: M.pick('team-porta-notte-ai', 'home-night-portrait-v4-ai'), h1: 'Un’emergenza? Ecco cosa fare subito.', lead: 'Acqua, corrente, porte, scarichi, vespe: trova il tuo problema e guarda cosa fare mentre aspetti.', actions: `${callBtn(true)}\n        ${waBtn()}`, fee: feeNow('Il prezzo del lavoro lo senti sul posto, prima di iniziare.') })}

  ${O.emergencyGuide()}

  ${O.callSteps('Cosa succede quando chiami: tre passi, sempre gli stessi.')}

  ${X.hubExtra()}

  ${O.planned()}

  ${O.hours()}

  <section class="section" aria-labelledby="h-related">
    <div class="wrap">
      <h2 id="h-related" class="vh">Altre pagine</h2>
      <p class="small">Il tuo problema non è qui?</p>
      <p class="related">
        <a href="servizi/">Tutti i servizi</a>
        <a href="prezzi/">Quanto costa l’uscita</a>
        <a href="contatti/">Contatti</a>
      </p>
    </div>
  </section>`
});

/* ---------- prices (Document) ---------- */
page({
  dir: 'prezzi', title: 'Prezzi: uscita a prezzo fisso, da € 61,00 IVA inclusa',
  desc: 'Diritto di chiamata a Milano e provincia: € 61,00 di giorno, € 97,60 la sera, € 122,00 la notte, IVA inclusa. Il prezzo del lavoro lo approvi tu, prima di iniziare.',
  main: `
  ${crumbs([['Home', ''], ['Prezzi']])}

  ${hero({ photo: M.pick('prezzi-hero-ai', 'real-idraulico-borsa'), h1: 'Uscita a prezzo fisso. Il lavoro lo approvi tu, prima.', lead: 'L’uscita costa uguale in tutta Milano e in tutta la provincia. Cambia solo con l’orario.' })}

  ${band('fasce', 'Quanto costa l’uscita, secondo l’orario.', `<div class="price-grid">
        <div>
          ${feeTable()}
          <p class="fees-note">Il diritto di chiamata copre l’arrivo del tecnico. Non è il prezzo del lavoro.</p>
        </div>
        <div class="agreement">
          <p class="lead fig" data-fee-now>Uscita da € 61,00 IVA inclusa</p>
          <p class="small" style="margin-top: var(--s2)">Calcolata sull’ora di adesso a Milano.</p>
          <div class="actions">${callBtn()}</div>
        </div>
      </div>
      ${covers()}`)}

  ${section('no', 'Se il prezzo del lavoro non ti va bene, non si inizia.', `<div class="prose" style="margin-top: var(--s4)">
        <p>Non diamo prezzi del lavoro al telefono: ogni guasto è diverso. Il tecnico viene a vedere, ti dice quanto costa e aspetta la tua risposta.</p>
        <p>${T('Se dici di no paghi solo l’uscita, e ricevi la fattura anche per quella.')}</p>
        <p>${T('Se il lavoro si fa, l’uscita si aggiunge al prezzo del lavoro.')}</p>
      </div>`)}

  ${section('example', 'Un esempio: un tubo che perde alle 21:30.', `<div class="prose" style="margin-top: var(--s4)">
        <p>Chiami alle <span class="fig">21:30</span>. L’uscita è in fascia serale: <span class="fig">€ 97,60</span> IVA inclusa. L’idraulico arriva, guarda il tubo, ti dice quanto costa ripararlo e inizia solo se dici di sì.</p>
      </div>`)}

  ${section('pay', 'La fattura arriva sempre.', `<ul class="plain">
        <li><strong>Fattura</strong> A lavoro finito, a privati, aziende e condomini.</li>
        <li><strong>Pagamento</strong> ${T('Carta, bancomat o bonifico.')}</li>
        <li><strong>Videoassistenza</strong> Il costo te lo diciamo quando ti richiamiamo, prima della videochiamata.</li>
      </ul>
      <div class="actions" style="margin-top: var(--s5)">${callBtn()}${waBtn()}</div>`)}

  ${X.prezziExtra()}`
});

/* ---------- area (Document) ---------- */
let lastLetter = '';
const comuniList = COMUNI.map(c => {
  const L = c[0]; let out = '';
  if (L !== lastLetter) { out += `        <li class="letter" aria-hidden="true">${L}</li>\n`; lastLetter = L; }
  return out + `        <li>${c}</li>`;
}).join('\n');
page({
  dir: 'zone-servite', title: 'Zone servite: Milano e tutti i 133 comuni della provincia',
  desc: 'Pronto intervento a Milano e in tutti i 133 comuni della provincia, 24 ore su 24. Controlla il tuo comune.',
  main: `
  ${crumbs([['Home', ''], ['Zone servite']])}

  ${hero({ h1: 'Veniamo a Milano e in tutti i 133 comuni della provincia.', lead: 'L’uscita costa uguale ovunque: cambia solo con l’orario.' })}

  <section class="section where-page" aria-label="Cerca il tuo comune">
    <div class="wrap">
      ${townSearch()}
      ${M.photo('home-area-v2-ai', '', 'wide', true)}
    </div>
  </section>

  ${section('list', 'Tutti i comuni, in ordine alfabetico.', `<ul class="comuni">
${comuniList}
      </ul>`)}

  ${X.zoneBand()}

  ${section('out', 'Sei fuori provincia? Chiamaci lo stesso.', `<div class="prose" style="margin-top: var(--s4)">
        <p>Ti diciamo subito se arriviamo. Se non arriviamo te lo diciamo al telefono, senza farti aspettare.</p>
      </div>
      <div class="actions" style="margin-top: var(--s5)">${callBtn()}${waBtn()}</div>`)}

  ${X.zoneExtra()}`
});

/* ---------- company (Document) ---------- */
page({
  dir: 'chi-siamo', title: 'Chi siamo: un’impresa sola per otto mestieri, a Milano e provincia',
  desc: 'Emergenza Risolta: un’unica impresa per otto mestieri del pronto intervento a Milano e provincia. Ragione sociale, partita IVA, sede.',
  main: `
  ${crumbs([['Home', ''], ['Chi siamo']])}

  ${hero({ photo: 'real-idraulico-radiatore', h1: 'Un’impresa sola per otto mestieri, a Milano e provincia.', lead: 'Un’unica impresa per otto mestieri del pronto intervento: un numero da chiamare, a Milano e provincia.' })}

  ${O.chiSiamoWhy()}

  ${section('people', 'Chi risponde e chi arriva.', `<div class="who-grid">
        ${M.photo(M.pick('team-squadra-ai', 'careers-hero-v4-ai'), 'I tecnici si presentano in divisa nera, con il logo Emergenza Risolta.', 'crop')}
        <div class="stack">
          <p class="lead">${T('Siamo nuovi: l’azienda è nata nel … . Non abbiamo ancora recensioni da mostrarti, e non ne inventiamo.')}</p>
          <p>${T('Due righe del titolare, con nome e cognome: perché ha aperto l’azienda.')}</p>
          <p>I tecnici si presentano con la divisa nera e il logo Emergenza Risolta: chi apre la porta sa subito chi sono.</p>
          <p>${T('Come scegliamo i tecnici: dipendenti o collaboratori, assicurazione, abilitazioni.')}</p>
        </div>
      </div>`)}

  ${O.chiSiamoFilm()}

  ${section('facts', 'I dati con cui puoi controllarci.', facts())}

  ${X.chiSiamoExtra()}

  <section class="section" aria-labelledby="h-jobs">
    <div class="wrap">
      <h2 id="h-jobs" class="vh">Lavora con noi</h2>
      <p class="measure">Sei un tecnico? <a href="lavora-con-noi/">Cerchiamo idraulici, elettricisti, fabbri e altri mestieri</a>.</p>
    </div>
  </section>`
});

/* ---------- forms ---------- */
const privacyCheck = id => `<div class="check">
          <input type="checkbox" id="${id}-privacy" name="privacy" required data-error="Conferma di aver letto l’informativa privacy">
          <label for="${id}-privacy">Ho letto l’<a href="privacy/">informativa privacy</a></label>
        </div>
        <p class="field-error" style="display:none"></p>`;
/* The forms that become a job in the dashboard's queue (lib/enhance.js sends them when
   NEXT_PUBLIC_REQUESTS_URL is set). The others are not connected yet and say so. A connected form has no such notice
   in its HTML at all, so Google and a visitor without JavaScript never read it (SEO audit, 2026-12-20). */
const REQUEST_FORMS = { 'richiesta-form': 'richiesta', 'video-form': 'videoassistenza', 'candidatura-form': 'candidatura' };
const formShell = (id, inner, btn, done) => `<div class="error-summary" data-error-summary tabindex="-1" role="alert" hidden>
        <h3>Controlla questi campi</h3>
        <ul></ul>
      </div>
      <form class="form" id="${id}" method="post" data-validate novalidate${REQUEST_FORMS[id] ? ` data-request="${REQUEST_FORMS[id]}"` : ''}>
        ${inner}${REQUEST_FORMS[id] ? `
        <div class="hp" aria-hidden="true"><label>Sito web <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>` : ''}
        ${REQUEST_FORMS[id] && process.env.NEXT_PUBLIC_REQUESTS_URL ? '' : `<p class="small" data-not-connected>${T('Modulo non ancora collegato: in questa bozza non invia nulla.')}</p>`}
        <div><button class="btn btn-ink" type="submit">${btn}</button></div>
        <p class="form-fail" data-form-fail role="alert" hidden></p>
      </form>
      <p class="form-done" data-form-done tabindex="-1" role="status" hidden>${done}</p>`;
const fText = (id, label, { hint, required, error, type = 'text', auto, opt } = {}) => `<div class="field">
          <label for="${id}">${label}${opt ? ' <span class="optional">(facoltativo)</span>' : ''}</label>
          ${hint ? `<span class="hint" id="${id}-hint">${hint}</span>` : ''}
          <input class="input" id="${id}" name="${id}" type="${type}"${auto ? ` autocomplete="${auto}"` : ''}${hint ? ` aria-describedby="${id}-hint"` : ''}${required ? ` required data-error="${error}"` : ''}>
          ${required ? `<span class="field-error">${error}</span>` : ''}
        </div>`;
const serviceOptions = ['Idraulico', 'Elettricista', 'Fabbro e serramenti', 'Spurghi', 'Climatizzazione', 'Carpenteria metallica', 'Disinfestazione', 'Sgombero', 'Sanificazione a ozono', 'Videoassistenza', 'Non so / altro'];
O.useForms({ fText, formShell, privacyCheck });

/* ---------- contact (Document + F1) ---------- */
page({
  dir: 'contatti', title: 'Contatti: chiama o scrivi allo stesso numero, 02 8088 9678',
  desc: 'Per un’urgenza chiama il 02 8088 9678, 24 ore su 24. Per mandare una foto scrivi su WhatsApp allo stesso numero. Per un lavoro senza urgenza lascia una richiesta.',
  main: `
  ${crumbs([['Home', ''], ['Contatti']])}

  ${hero({ h1: 'Chiama o scrivi allo stesso numero, a qualsiasi ora.', actions: `${callBtn(true)}\n        ${waBtn()}` })}

  <!-- The form first: whoever opens Contatti came to leave a request (asked 2026-12-06) -->
  ${section('richiesta', 'Lascia il numero: ti richiamiamo noi.', `<p class="measure" style="margin-top: var(--s3)">Per un lavoro che può aspettare. Se è un’emergenza in corso, chiama: è il modo più veloce.</p>
      ${formShell('richiesta-form', `${fText('nome', 'Nome', { required: true, error: 'Scrivi il tuo nome', auto: 'name' })}
        ${fText('telefono', 'Telefono', { required: true, error: 'Scrivi il numero a cui richiamarti', type: 'tel', auto: 'tel', hint: 'Ti richiamiamo a questo numero.' })}
        ${fText('comune', 'Comune o zona', { opt: true, auto: 'address-level2', hint: 'Ad esempio Milano, zona Navigli.' })}
        <div class="field">
          <label for="servizio">Di cosa hai bisogno <span class="optional">(facoltativo)</span></label>
          <select class="select" id="servizio" name="servizio">
            <option value="">Scegli</option>
${serviceOptions.map(o => `            <option>${o}</option>`).join('\n')}
          </select>
        </div>
        <div class="field">
          <label for="quando">Quando possiamo richiamarti <span class="optional">(facoltativo)</span></label>
          <select class="select" id="quando" name="quando">
            <option>Appena possibile</option><option>Mattina</option><option>Pomeriggio</option><option>Sera</option>
          </select>
        </div>
        <div class="field">
          <label for="problema">Cosa è successo <span class="optional">(facoltativo)</span></label>
          <span class="hint" id="problema-hint">Il problema in poche parole, e da quando.</span>
          <textarea class="textarea" id="problema" name="problema" aria-describedby="problema-hint"></textarea>
        </div>
        <div class="field">
          <label for="foto">Foto del problema <span class="optional">(facoltativo)</span></label>
          <span class="hint" id="foto-hint">Fino a 5 file: JPG, PNG o WEBP, massimo 3 MB ciascuno.</span>
          <input class="file" id="foto" name="foto" type="file" accept="image/*" multiple aria-describedby="foto-hint">
        </div>
        ${privacyCheck('richiesta')}`, 'Richiedi una chiamata', `${T('Richiesta inviata. Ti richiamiamo entro … .')} Se è urgente chiama ora il <a class="fig" href="tel:+390280889678">02 8088 9678</a>.`)}`)}

  <section class="section" aria-labelledby="h-when">
    <div class="wrap">
      <h2 id="h-when" class="vh">Quando chiamare e quando scrivere</h2>
      <div class="split" style="margin-top:0">
        <div>
          <h3>Chiama se è urgente</h3>
          <ul>
            <li>Acqua che esce, corrente saltata, chiuso fuori casa.</li>
            <li>Rispondiamo 24 ore su 24, tutti i giorni.</li>
            <li>Dicci dove sei, cosa è successo e da quando.</li>
          </ul>
        </div>
        <div>
          <h3>Scrivi su WhatsApp se puoi aspettare</h3>
          <ul>
            <li>Non puoi parlare, o non sai se è urgente.</li>
            <li>Vuoi mandare una foto del guasto.</li>
            <li>Vuoi fissare un lavoro su appuntamento.</li>
          </ul>
        </div>
      </div>
      ${warning('Odore di gas o di bruciato? Esci, non toccare gli interruttori e chiama il <a href="tel:112">112</a>.')}
    </div>
  </section>

  ${X.contattiTell()}


  ${section('other', 'Email, PEC e sede.', `<dl class="contact-lines">
        <div><dt>Email</dt><dd><a href="mailto:info@emergenzarisolta.eu">info@emergenzarisolta.eu</a></dd></div>
        <div><dt>PEC</dt><dd><a href="mailto:emergenzarisoltasrl@pec.it">emergenzarisoltasrl@pec.it</a></dd></div>
        <div><dt>Sede legale</dt><dd>Via Gaetano Negri 8, 20123 Milano (MI)</dd></div>
        <div><dt>Rubrica</dt><dd><a href="emergenza-risolta.vcf">Salva il nostro numero in rubrica</a></dd></div>
        <div><dt>Prezzi</dt><dd><a href="prezzi/">Quanto costa l’uscita</a></dd></div>
      </dl>`)}

  ${O.contattiAfter()}

  ${X.contattiExtra()}`
});
fs.writeFileSync(path.join(PUBLIC, 'emergenza-risolta.vcf'), ['BEGIN:VCARD', 'VERSION:3.0', 'FN:Emergenza Risolta', 'ORG:EMERGENZA RISOLTA SRL', 'TEL;TYPE=WORK,VOICE:+390280889678', 'EMAIL:info@emergenzarisolta.eu', 'ADR;TYPE=WORK:;;Via Gaetano Negri 8;Milano;MI;20123;Italia', `URL:${ORIGIN}/`, 'NOTE:Pronto intervento 24 ore su 24 a Milano e provincia. Stesso numero su WhatsApp.', 'END:VCARD', ''].join('\r\n'));

/* ---------- booked services (Request) ---------- */
/* The ozone page (moved under the hub on 2026-12-19, GROUP). Ordered by what a visitor asks, in turn:
   is it for my problem, how does it go and must I leave, what does it cost and how do I book, where is it used,
   who does it and with what, questions; last, the way to pest control for insects and rodents.
   The client's brief of 17 December holds here too: ozone is not offered against rodents, insects or mites,
   no "99%", no "senza residui", no re-entry times (content/disinfestazione.js). */
page({
  dir: OZONE, title: 'Sanificazione a ozono, muffe e odori a Milano',
  desc: 'Sanificazione a ozono contro muffe e cattivi odori a Milano e provincia, per case, uffici, locali e veicoli. Prima la causa, poi l’ozono. Generatore Ozocid 400 e tecnico formato IWM.',
  /* the service and the path to it, as the other service pages have (SEO audit, 2026-12-20); booked, so no fixed price */
  ld: [
    { '@context': 'https://schema.org', '@type': 'Service', name: 'Sanificazione a ozono a Milano', serviceType: 'Sanificazione a ozono', url: `${ORIGIN}/${OZONE}`,
      description: 'Sanificazione a ozono e trattamento odori a Milano e provincia per case, uffici, locali e veicoli.', provider: PROVIDER,
      areaServed: { '@type': 'AdministrativeArea', name: 'Città metropolitana di Milano' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [['Home', ORIGIN], ['Servizi', `${ORIGIN}/servizi`], ['Sanificazione e disinfestazione', `${ORIGIN}/${GROUP}`], ['Sanificazione a ozono', `${ORIGIN}/${OZONE}`]]
        .map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) }
  ],
  wa: 'Ciao, vorrei una sanificazione a ozono. Zona: … Ambiente o veicolo: …',
  main: `
  ${crumbs([['Home', ''], ['Servizi', 'servizi/'], ['Sanificazione e disinfestazione', `${GROUP}/`], ['Sanificazione a ozono']])}

  ${hero({ photo: 'real-ozono-finestra', h1: 'Sanificazione a ozono a Milano, su appuntamento.', lead: 'Contro cattivi odori, muffe e contaminazione microbica, in case, uffici, locali e veicoli. Senza l’applicazione abituale di pesticidi chimici convenzionali.', actions: `${reqBtn('Richiedi la sanificazione', 'Sanificazione a ozono')}\n        ${waBtn()}` })}

  <!-- 2. What do you need: the cases of the former "Muffe e cattivi odori" page (merged here on 20 December 2026) -->
  ${PEST.ozone.cases()}

  <!-- 3. Is it for me, and when is it not; and mould, cause first -->
  ${O.ozonoForYou()}

  ${PEST.ozone.mould()}

  <!-- 3. How it goes: nobody stays inside -->
  ${section('how', 'Come si svolge, in quattro passi.', `<ol class="steps-long">
        <li><div><strong>Ambienti liberi.</strong> Durante la generazione di ozono non restano dentro persone, animali o piante.</div></li>
        <li><div><strong>Generatore in funzione.</strong> Il tecnico posiziona il generatore, imposta il timer e chiude l’ambiente.</div></li>
        <li><div><strong>Controllo dell’ozono.</strong> A fine trattamento controlliamo la concentrazione di ozono nell’ambiente.</div></li>
        <li><div><strong>Rientro.</strong> Si arieggia, e quando il tecnico ha verificato la sicurezza torni a usare gli ambienti.</div></li>
      </ol>
      ${warning('Durante il trattamento nessuno resta dentro: né persone, né animali, né piante.')}
      <div class="pair pair-phone">
        ${M.photo(M.pick('ozono-sopralluogo-ai', 'ozono-pannello-ai'), 'Prima vediamo gli ambienti: prezzo e durata li sai prima.', 'crop')}
        ${M.photo(M.pick('ozono-prepara-ai', 'ozono-sicurezza-ai'), 'Prima di iniziare: fuori persone, animali e piante.', 'crop')}
      </div>
      ${M.pick('ozono-avvio-ai', '') && M.pick('ozono-attesa-ai', '') ? `<div class="pair pair-phone">
        ${M.photo('ozono-avvio-ai', 'Il tecnico imposta il timer e chiude l’ambiente.', 'crop')}
        ${M.photo('ozono-attesa-ai', 'Durante il trattamento la stanza resta chiusa e vuota.', 'crop')}
      </div>` : ''}`)}

  <!-- 4. Price and booking: the one band -->
  ${band('prezzo', 'Prezzo e appuntamento.', `<div class="agreement">
        <p class="lead" style="margin-top: var(--s4)">${T('Prezzo e durata: te li diciamo prima, dopo aver visto le foto o fatto un sopralluogo.')}</p>
        <div class="actions">${reqBtn('Richiedi la sanificazione', 'Sanificazione a ozono')}
        ${waBtn()}</div>
      </div>`)}

  <!-- 5. Where it is used -->
  <section class="section" id="dove" aria-labelledby="h-dove">
    <div class="wrap">
      <h2 id="h-dove">Dove si usa: ambienti, veicoli, tessuti.</h2>
      <div class="covers">
        <div><h3>Ambienti</h3><ul><li>Case, appartamenti, uffici e negozi</li><li>Ristoranti, bar, hotel e B&amp;B</li><li>Scuole, palestre, studi medici</li><li>Magazzini, cantine e garage</li></ul></div>
        <div><h3>Veicoli</h3><ul><li>Auto, taxi e NCC</li><li>Furgoni, camion, camper</li><li>Ambulanze e auto mediche</li><li>Autobus e minibus</li></ul></div>
        <div><h3>Tessuti e oggetti</h3><ul><li>Divani, materassi, tappeti e tende</li><li>Vestiti, scarpe, caschi</li><li>Frigoriferi, forni e cappe</li><li>Climatizzatori e canalizzazioni</li></ul></div>
      </div>
      ${M.pick('ozono-ufficio-ai', '') && M.pick('ozono-auto-ai', '') ? `<div class="pair pair-phone">
        ${M.photo('ozono-ufficio-ai', 'Uffici e negozi.', 'crop')}
        ${M.photo('ozono-auto-ai', 'Auto, taxi e NCC.', 'crop')}
      </div>` : ''}
    </div>
  </section>

  <!-- 6. The machine, who uses it, the documents -->
  ${O.ozonoProof()}

  <!-- 7. Questions -->
  ${section('faq', 'Domande sulla sanificazione a ozono', faq([
    ['Devo uscire durante il trattamento?', 'Sì. Durante la generazione di ozono nelle aree trattate non devono esserci persone, animali domestici né piante.', true],
    ['Dopo quanto tempo posso rientrare?', 'Quando il tecnico ha controllato la concentrazione di ozono e verificato la sicurezza.'],
    ['Cosa fare contro l’odore di fumo in casa?', 'Il trattamento con ozono interviene sugli odori persistenti negli ambienti interni, come quelli di fumo, cucina e animali domestici.'],
    ['L’ozono elimina la muffa per sempre?', 'Non necessariamente. La muffa visibile va rimossa con metodi adeguati, e bisogna risolvere la causa dell’umidità per ridurre il rischio che torni.'],
    ['Quanto dura il trattamento?', 'Dipende da dimensioni, ventilazione, problema e tipo di intervento. Il rientro viene deciso dopo le verifiche di sicurezza.'],
    ['E per insetti e roditori?', 'Per cimici dei letti, blatte, vespe, topi, pulci, zecche, acari e tarme serve la disinfestazione, con il trattamento adatto a ciascuna infestazione. Trovi il tuo caso qui sotto.']
  ]))}

  <!-- 8. Insects or rodents: the pest-control pages of the same hub -->
  ${section('disinfestazione', 'Insetti o topi? Serve la disinfestazione.', `<p class="measure" style="margin-top: var(--s3)">Per ogni tipo di infestazione usiamo il trattamento professionale adatto.</p>
      <ul class="rows two" style="margin-top: var(--s5)">
${SUBS.filter(s => !s.merged).map(s => '        ' + tradeRowPic(s)).join('\n')}
      </ul>
      <p class="booked"><a href="${GROUP}/">Tutti i servizi di sanificazione e disinfestazione</a> · <a href="servizi/">Tutti i servizi</a></p>`)}`
});

page({
  dir: 'videoassistenza', title: 'Videoassistenza: un tecnico guarda il guasto con te',
  desc: 'Videoassistenza Emergenza Risolta: per un problema piccolo o per far vedere il guasto prima di un intervento. Mandi la richiesta, ti richiamiamo e fissiamo la videochiamata.',
  wa: 'Ciao, vorrei una videoassistenza. Problema: … Quando posso: …',
  main: `
  ${crumbs([['Home', ''], ['Servizi', 'servizi/'], ['Videoassistenza']])}

  ${hero({ photo: 'video-hero-v4-ai', h1: 'Videoassistenza: un tecnico guarda il guasto con te, in videochiamata.', lead: 'Per un problema piccolo, o per farci vedere il guasto prima di un intervento. Sul sito mandi solo la richiesta: non si paga e non si prenota nulla online.', actions: `<a class="btn btn-ink" href="#richiesta">Richiedi la videoassistenza</a>` })}

  <section class="section" aria-labelledby="h-when">
    <div class="wrap">
      <h2 id="h-when" class="vh">Quando è utile e quando no</h2>
      <div class="split" style="margin-top:0">
        <div>
          <h3>È utile per</h3>
          <ul><li>Un problema piccolo che puoi sistemare tu, con qualche indicazione.</li><li>Capire cosa serve prima di un intervento.</li><li>Far vedere un guasto difficile da spiegare a parole.</li></ul>
        </div>
        <div>
          <h3>Non usarla per</h3>
          <ul><li>Un’emergenza in corso, come acqua che esce o chiuso fuori casa: chiama.</li><li>Lavori su gas, impianti elettrici sotto tensione o strutture: li fa solo un tecnico sul posto.</li></ul>
        </div>
      </div>
      ${warning('Odore di gas? Esci di casa e chiama il <a href="tel:112">112</a>.')}
    </div>
  </section>

  ${section('how', 'Come funziona, in tre passi.', `<ol class="steps-long">
        <li><div><strong>Mandi la richiesta.</strong> Descrivi il problema, aggiungi qualche foto e dicci quando puoi.</div></li>
        <li><div><strong>Ti richiamiamo.</strong> Fissiamo insieme giorno, ora e app della videochiamata, e ti diciamo prima se ha un costo e quanto.</div></li>
        <li><div><strong>La videochiamata.</strong> Un tecnico guarda il problema con te e ti dice cosa fare. Se serve un intervento sul posto, lo organizziamo.</div></li>
      </ol>
      <div class="actions" style="margin-top: var(--s6)"><a class="btn btn-ink" href="#richiesta">Richiedi la videoassistenza</a></div>
      <p class="small" style="margin-top: var(--s3)"><a href="videoassistenza/termini/">Termini della videoassistenza</a></p>`)}

  ${X.videoReady()}

  ${O.videoForm()}

  ${section('faq', 'Domande sulla videoassistenza', faq([
    ['Quanto costa la videoassistenza?', 'Te lo diciamo quando ti richiamiamo, prima della videochiamata.', true],
    ['Quale app serve per la videochiamata?', 'Te lo diciamo quando ti richiamiamo.'],
    ['In quali orari è disponibile?', 'Indicaci nella richiesta quando puoi: ti richiamiamo per fissare l’orario.'],
    ['Si paga o si prenota sul sito?', 'No. Sul sito mandi solo la richiesta: non si paga e non si prenota nulla online.']
  ]))}

  ${X.videoExtra()}`
});

/* ---------- careers (Request) ---------- */
const roles = ['Idraulico', 'Elettricista', 'Fabbro', 'Tecnico spurghi', 'Tecnico climatizzazione', 'Saldatore o carpentiere metallico', 'Disinfestatore', 'Operatore sgomberi', 'Altre figure tecniche'];
page({
  dir: 'lavora-con-noi', title: 'Lavora con noi: cerchiamo tecnici a Milano',
  desc: 'Cerchiamo idraulici, elettricisti, fabbri e altri tecnici per il pronto intervento a Milano e provincia. Candidati in pochi minuti.',
  wa: 'Ciao, vorrei candidarmi come tecnico. Mestiere: … Zona: …',
  main: `
  ${crumbs([['Home', ''], ['Chi siamo', 'chi-siamo/'], ['Lavora con noi']])}

  ${hero({ photo: M.pick('team-squadra-ai', 'careers-hero-portrait-v4-ai'), h1: 'Cerchiamo tecnici per il pronto intervento a Milano.', lead: 'Idraulici, elettricisti, fabbri e altri sei mestieri. Bastano nome e telefono: se il profilo fa per noi, ti chiamiamo per conoscerci.', actions: `<a class="btn btn-ink" href="#candidatura">Candidati</a>` })}

  ${O.lavoraRoles()}

  ${section('offer', 'Come si lavora con noi.', `<ul class="plain">
        <li><strong>Turni 24 ore su 24</strong> Il pronto intervento non chiude mai: si lavora a turni, di giorno e di notte, festivi compresi.</li>
        <li><strong>Le chiamate le gestiamo noi</strong> I clienti chiamano l’azienda: capiamo il problema e passiamo l’intervento al tecnico giusto.</li>
        <li><strong>Milano e provincia</strong> Gli interventi sono a Milano e nei comuni della provincia.</li>
        <li><strong>La divisa dell’azienda</strong> Ti presenti dal cliente con la divisa nera e il logo Emergenza Risolta.</li>
      </ul>`)}

  ${X.lavoraHow()}

  ${section('candidatura', 'Candidati.', formShell('candidatura-form', `<fieldset>
          <legend>Che mestiere fai?</legend>
          <span class="hint">Puoi sceglierne più di uno.</span>
${roles.map((r, i) => `          <div class="check"><input type="checkbox" id="m${i}" name="mestiere" value="${r}"><label for="m${i}">${r}</label></div>`).join('\n')}
        </fieldset>
        ${fText('nome', 'Nome e cognome', { required: true, error: 'Scrivi nome e cognome', auto: 'name' })}
        ${fText('telefono', 'Telefono', { required: true, error: 'Scrivi il numero a cui chiamarti', type: 'tel', auto: 'tel' })}
        ${fText('email', 'Email', { opt: true, type: 'email', auto: 'email' })}
        ${fText('zona', 'Dove abiti o lavori', { opt: true, hint: 'Comune o zona.' })}
        <div class="field">
          <label for="esperienza">Anni di esperienza <span class="optional">(facoltativo)</span></label>
          <select class="select" id="esperienza" name="esperienza"><option value="">Scegli</option><option>Meno di 2</option><option>Da 2 a 5</option><option>Da 6 a 10</option><option>Più di 10</option></select>
        </div>
        <fieldset>
          <legend>Sei disponibile anche <span class="optional">(facoltativo)</span></legend>
          <div class="check"><input type="checkbox" id="d-notte" name="disponibile" value="notte"><label for="d-notte">Di notte</label></div>
          <div class="check"><input type="checkbox" id="d-festivi" name="disponibile" value="festivi"><label for="d-festivi">Nei fine settimana e nei festivi</label></div>
        </fieldset>
        <div class="field">
          <label for="racconta">Raccontaci di te <span class="optional">(facoltativo)</span></label>
          <span class="hint" id="racconta-hint">Esperienze, lavori fatti, patenti o abilitazioni che hai.</span>
          <textarea class="textarea" id="racconta" name="racconta" aria-describedby="racconta-hint"></textarea>
        </div>
        <div class="field">
          <label for="cv">Curriculum <span class="optional">(facoltativo)</span></label>
          <span class="hint" id="cv-hint">PDF, DOC o DOCX, massimo 2 MB. Niente documenti d’identità o dati sulla salute.</span>
          <input class="file" id="cv" name="cv" type="file" accept=".pdf,.doc,.docx" aria-describedby="cv-hint">
        </div>
        ${O.lavoraFiles()}${privacyCheck('candidatura')}`, 'Invia la candidatura', 'Candidatura inviata. Se il profilo fa per noi, ti chiamiamo per conoscerci.'))}

  ${O.lavoraAfter()}`
});

/* ---------- pages the original site has: News, Recensioni ---------- */
page({ dir: 'news', title: 'News, offerte e video', desc: 'Novità dell’azienda, offerte con la loro scadenza, video dei lavori e foto prima e dopo.', main: O.newsMain(crumbs, hero) });
page({ dir: 'recensioni', title: 'Recensioni', desc: 'Hai lavorato con Emergenza Risolta? Racconta com’è andata: le recensioni le scrivono i clienti e le pubblichiamo dopo un controllo.', main: O.recensioniMain(crumbs, hero) });

/* ---------- legal (Document shells: the text comes from the lawyer, not from us) ---------- */
const LEGAL = require('./legal.js')({ T, facts });
const legal = (dir, title, summary, heads, extra = '') => page({
  dir, title, desc: summary,
  main: `
  ${crumbs([['Home', ''], [title]])}

  ${hero({ h1: title, lead: summary })}

  <section class="section legal-body" aria-label="${title}">
    <div class="wrap prose">
${LEGAL[dir] ? '      ' + LEGAL[dir] : `      <p class="small">${T('Ultimo aggiornamento: …')}</p>
      <p>${T('Testo da scrivere e far validare.')}</p>
${heads.map(h => `      <h2>${h}</h2>\n      <p class="small">…</p>`).join('\n')}
      ${extra}`}
    </div>
  </section>`
});
legal('privacy', 'Informativa privacy', 'Usiamo i tuoi dati solo per risponderti e organizzare l’intervento. Non li usiamo per pubblicità e non li vendiamo a nessuno.', ['Chi è il titolare del trattamento', 'Quali dati trattiamo', 'Perché li trattiamo e su quale base giuridica', 'Sei obbligato a darci i dati?', 'Per quanto tempo li conserviamo', 'Chi tratta i dati per nostro conto', 'Trasferimenti fuori dall’Unione europea', 'I tuoi diritti', 'Cookie', 'Modifiche a questa informativa']);
legal('cookie', 'Cookie policy', 'I cookie pubblicitari di Google si attivano solo se accetti. Puoi cambiare idea quando vuoi.', ['Cosa sono i cookie', 'Cookie tecnici (sempre attivi)', 'Cookie statistici (solo se accetti)', 'Cookie di profilazione e pubblicità', 'Servizi di altri', 'Come cambiare la tua scelta', 'Titolare e diritti'], '<h2 id="preferenze">Preferenze cookie</h2>\n      <p class="small">…</p>');
legal('videoassistenza/termini', 'Termini della videoassistenza', 'La videoassistenza è una videochiamata con un tecnico. Il costo te lo diciamo prima; sul sito non si paga nulla.', ['Che cos’è la videoassistenza', 'Come si richiede', 'Prezzo e pagamento', 'Cosa non si può fare a distanza', 'Responsabilità', 'Se il problema non si risolve a distanza', 'Diritto di recesso', 'Privacy', 'Chi offre il servizio', 'Legge applicabile']);
legal('accessibilita', 'Accessibilità', 'Vogliamo che il sito si usi con una mano sola, con la tastiera e con uno screen reader. Se qualcosa non funziona, scrivici.', ['Stato di conformità', 'Cosa abbiamo verificato', 'Come segnalare un problema', 'Data della dichiarazione']);

/* ---------- 404 (U3): shown by app/not-found.jsx ---------- */
page({
  dir: '', file: '404.html', title: 'Pagina non trovata',
  desc: 'Pagina non trovata. Se hai un’emergenza chiama il 02 8088 9678.',
  main: `
  ${hero({ h1: 'Pagina non trovata.', lead: 'L’indirizzo non esiste o è stato spostato. Se hai un’emergenza non serve cercare: chiama.', actions: `${callBtn(true)}\n        ${waBtn()}` })}

  <section class="section" aria-labelledby="h-all">
    <div class="wrap">
      <h2 id="h-all" class="group-title">Gli otto mestieri</h2>
      <ul class="rows two">
${TRADES.map(t => '        ' + tradeRowPic(t)).join('\n')}
      </ul>
      <p class="booked"><a href="">Torna alla home</a></p>
    </div>
  </section>`
});

let AUTO_PAGE;
/* ---------- Apertura auto (2026-12-09): the original site's tenth service page, at its own address.
   Its facts are the original site's: no forced entry, documents checked before the car is handed back,
   a new key from the dealer, the roadside service on motorways and ring roads. Not one of the eight trades. ---------- */
{
  const AUTO = {
    name: 'Apertura auto',
    desc: 'Chiavi chiuse in macchina, perse o nel bagagliaio? Apriamo l’auto senza forzarla, a Milano e provincia, giorno e notte.',
    rows: [
      ['Ho chiuso le chiavi in macchina', 'Dicci dove si trova l’auto, che modello è e se dentro c’è qualcuno.'],
      ['Ho perso le chiavi della macchina', 'Dicci dove sei e se i documenti dell’auto sono rimasti dentro.'],
      ['Chiavi chiuse nel bagagliaio', 'Dicci che auto è e se le portiere sono chiuse.']
    ],
    faq: [
      ['Quanto costa aprire un’auto?', 'PRICE', true],
      ['Rompete il vetro o forzate la portiera?', 'No. Apriamo l’auto con tecniche non distruttive, senza forzarla.'],
      ['Dovete vedere i documenti?', 'Sì. Prima di riconsegnarti l’auto controlliamo i documenti: l’auto la riprende solo chi ne ha diritto.'],
      ['Fate anche una chiave nuova?', 'No. Per una chiave nuova serve il concessionario.'],
      ['Venite anche in autostrada o in tangenziale?', 'No: in autostrada e in tangenziale chiama il soccorso stradale.'],
      ['In quali zone lavorate?', 'ZONE']
    ]
  };
  const plain = text => String(text === 'PRICE' ? PRICE_A : text === 'ZONE' ? ZONE_A : text).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const wa = 'Ciao, ho chiuso le chiavi in macchina. Dove sono: … Auto: …';
  AUTO_PAGE = { ...AUTO, wa }; /* the car's landing page reads its words (content/landing.js) */
  page({
    dir: 'servizi/apertura-auto', title: 'Apertura auto a Milano, 24 ore su 24', wa,
    desc: `${AUTO.desc} Uscita da € 61,00 IVA inclusa.`,
    ld: [
      { '@context': 'https://schema.org', '@type': 'Service', name: 'Apertura auto a Milano', serviceType: AUTO.name, url: `${ORIGIN}/servizi/apertura-auto`, description: AUTO.desc,
        provider: PROVIDER, offers: CALL_OUT,
        areaServed: { '@type': 'AdministrativeArea', name: 'Città metropolitana di Milano' } },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [['Home', ORIGIN], ['Servizi', `${ORIGIN}/servizi`], [AUTO.name, `${ORIGIN}/servizi/apertura-auto`]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
      { '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: AUTO.faq.map(([q, a]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) }
    ],
    main: `
  ${crumbs([['Home', ''], ['Servizi', 'servizi/'], [AUTO.name]])}

  ${hero({ h1: 'Apertura auto a Milano, giorno e notte.', lead: 'Chiavi chiuse in macchina, perse o nel bagagliaio? Ti raggiungiamo dove si trova l’auto, in strada, nei parcheggi e nei garage, e la apriamo senza forzarla. Il prezzo del lavoro lo senti sul posto, prima di iniziare.', actions: `${callBtn(true)}\n        ${waBtn()}`, fee: feeNow('Vale per Milano e tutta la provincia.'), media: `<figure class="hero-photo">${M.img('svc-apertura-auto-v1-ai', { eager: true })}</figure>` })}

  ${section('now', 'Mentre aspetti, tre cose.', `<ol class="step-cards">
        <li><span class="step-pic">${P.picto('chiami-scrivi')}</span><span class="step-no" aria-hidden="true">1</span><p>Non rompere il vetro e non forzare la portiera: il danno costa più dell’apertura.</p></li>
        <li><span class="step-pic">${P.picto('chi-mandiamo')}</span><span class="step-no" aria-hidden="true">2</span><p>Tieni pronto un documento d’identità: prima di riconsegnarti l’auto controlliamo i documenti.</p></li>
        <li><span class="step-pic">${P.picto('risolto')}</span><span class="step-no" aria-hidden="true">3</span><p>Mandaci su WhatsApp la posizione e il modello dell’auto.</p></li>
      </ol>
      ${warning('Bambino o animale chiuso in auto, soprattutto al caldo? Chiama subito il <a href="tel:112">112</a>.')}`)}

  ${section('fix', 'Dicci cosa è successo: arriviamo con quello che serve.', `<div class="rows two" style="margin-top: var(--s5)">
${AUTO.rows.map(([a, b]) => `        <div class="row"><span class="what">${a}</span><span class="tell">${b}</span></div>`).join('\n')}
      </div>
      <p class="booked">Apriamo l’auto senza forzarla. Per una chiave nuova serve il concessionario; in autostrada e in tangenziale chiama il soccorso stradale.</p>`)}

  ${band('prezzi', 'Per l’apertura auto paghi l’uscita, da € 61 a € 122. Il lavoro lo approvi prima.', `<div class="price-grid">
        <div>
          ${feeTable()}
        </div>
        <div class="agreement">
          <p class="lead">Non diamo prezzi del lavoro al telefono: ogni caso è diverso. Il tecnico viene a vedere, ti dice quanto costa, e decidi tu.</p>
          <div class="actions">${callBtn()}</div>
        </div>
      </div>
      ${covers()}`)}

  ${X.coverage()}

  ${section('faq', 'Domande sull’apertura auto', faq(AUTO.faq))}
`
  });
}

/* ---------- Batteria auto (2026-12-19, launch preparation): the original site's page, at its own address, built as the
   trade pages are. Its words and its fixed price are in content/batteria.js. Not one of the eight trades. ---------- */
{
  const B = require('./batteria.js');
  const plain = text => String(text === 'ZONE' ? ZONE_A : text).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const url = `${ORIGIN}/servizi/${B.slug}`;
  page({
    dir: `servizi/${B.slug}`, title: B.title, wa: B.wa, desc: B.desc,
    ld: [
      { '@context': 'https://schema.org', '@type': 'Service', name: 'Batteria auto scarica a Milano', serviceType: B.name, url, description: B.desc,
        provider: PROVIDER, /* the fixed price of a jump start, call-out included (content/batteria.js) */
        offers: { '@type': 'Offer', price: 85.4, priceCurrency: 'EUR', priceSpecification: { '@type': 'PriceSpecification', price: 85.4, priceCurrency: 'EUR', valueAddedTaxIncluded: true } },
        areaServed: { '@type': 'AdministrativeArea', name: 'Città metropolitana di Milano' } },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [['Home', ORIGIN], ['Servizi', `${ORIGIN}/servizi`], [B.name, url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
      { '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: B.faq.map(([q, a]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) }
    ],
    main: `
  ${crumbs([['Home', ''], ['Servizi', 'servizi/'], [B.name]])}

  ${hero({ h1: B.h1, lead: B.lead, actions: `${callBtn(true)}\n        ${waBtn()}`, fee: `<p class="fee-now">
        <span class="amount">${B.PRICE}</span>
        <span>${B.included}</span>
      </p>`, photo: M.HERO[B.slug] })}

  ${section('now', B.nowTitle, `<ol class="step-cards">
${B.steps.map((s, i) => `        <li><span class="step-pic">${P.picto(B.pictos[i])}</span><span class="step-no" aria-hidden="true">${i + 1}</span><p>${s}</p></li>`).join('\n')}
      </ol>
      ${warning(B.warning)}`)}

  ${section('fix', 'Dicci cosa succede: arriviamo con quello che serve.', `<div class="rows two" style="margin-top: var(--s5)">
${B.rows.map(([a, b]) => `        <div class="row"><span class="what">${a}</span><span class="tell">${b}</span></div>`).join('\n')}
      </div>
      <p class="booked">Chiavi chiuse in macchina o perse? Vedi <a href="servizi/apertura-auto/">Apertura auto</a>.</p>`)}

  ${band('prezzi', B.priceH2, `<div class="price-grid">
        <div>
          ${B.table()}
        </div>
        <div class="agreement">
          <p class="lead">Il prezzo dell’avviamento lo sai prima di chiamare. Se la batteria è da cambiare, il tecnico la controlla, ti dice quanto costa, e decidi tu.</p>
          <div class="actions">${callBtn()}</div>
        </div>
      </div>
      <div class="covers">
${B.know.map(([a, b]) => `        <div><h3>${a}</h3><ul><li>${b}</li></ul></div>`).join('\n')}
      </div>`)}

  ${section('how', 'Dalla chiamata alla fattura, in cinque passi.', `<ol class="flow">
${B.flow.map(([a, b], i) => `        <li><span class="flow-pic">${P.picto(P.FLOW_PICTOS[i])}</span><div><strong>${a}</strong> ${b}</div></li>`).join('\n')}
      </ol>`)}

  ${O.tradeWork({ slug: B.slug })}

  ${X.coverage('Il prezzo dell’avviamento vale a Milano e in tutta la provincia.')}

  ${section('faq', 'Domande sulla batteria dell’auto', faq(B.faq))}
`
  });
}

/* ---------- the English pages (2026-12-09), at the original site's /en/ addresses: content/en/build.js ----------
   Each Italian page with an English twin says where it is (alt), and the other way round. */
const EnglishPages = require('./en/build.js');
const english = EnglishPages.englishPages(pages, ORIGIN);
for (const page of pages) { const twin = EnglishPages.enTwin(page.slug); if (twin) page.alt = twin; }
pages.push(...english.out);
if (english.missing.length) console.warn(`content/en: ${english.missing.length} Italian texts without English (node content/en/build.js --extract)`);

/* ---------- the Google Ads landing pages (2026-12-19), /lp/<service>: content/landing.js ----------
   After the English pages: they have no English twin. Hidden from Google and from the menu. */
pages.push(...require('./landing.js')({ faq, M, P, T, TRADES, SUBS, AUTO: AUTO_PAGE, feeTable, warning, privacyCheck, fText, waUrl })
  .map(p => ({ ...p, html: relink(p.html), ...(p.variants ? { variants: Object.fromEntries(Object.entries(p.variants).map(([k, v]) => [k, { ...v, html: relink(v.html) }])) } : {}) })));

/* ---------- draft markers (2026-12-20) ----------
   T() wraps what the client has not confirmed. Those words never reach the public site: unless SHOW_DRAFTS=on
   (a review build), every marked span is taken out, with any paragraph, list item or question left empty by it. */
const SHOW_DRAFTS = process.env.SHOW_DRAFTS === 'on';
function publish(html) {
  if (SHOW_DRAFTS || !html) return html;
  let out = html.replace(/\s*<span class="todo">[^<]*<\/span>/g, '');
  for (let i = 0; i < 3; i++) out = out
    .replace(/<(p|li|dd)\b[^>]*>\s*<\/\1>\s*/g, '')
    .replace(/<div class="a"( lang="\w+")?>\s*<\/div>/g, '')
    .replace(/<details\b[^>]*>\s*<summary\b[^>]*>[\s\S]*?<\/summary>\s*<\/details>\s*/g, '')
    .replace(/<(ul|ol)\b[^>]*>\s*<\/\1>\s*/g, '');
  if (/class="todo"/.test(out)) throw new Error('a draft marker survived: ' + out.match(/.{60}class="todo".{60}/)[0]);
  return out;
}
const published = p => ({ ...p, html: publish(p.html),
  ...(p.variants ? { variants: Object.fromEntries(Object.entries(p.variants).map(([k, v]) => [k, { ...v, html: publish(v.html) }])) } : {}) });
pages.splice(0, pages.length, ...pages.map(published));
if (notFound) notFound = published(notFound);

/* ---------- hand the pages to Next (app/ reads this file; the sitemap and robots.txt are app/sitemap.js and app/robots.js) ---------- */
fs.writeFileSync(path.join(__dirname, 'pages.json'), JSON.stringify({ origin: ORIGIN, pages, notFound }, null, 1) + '\n');
console.log('content/pages.json: ' + pages.length + ' pages and the not-found page');
