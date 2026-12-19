/* Photos and films, taken from the live site (emergenzarisolta.eu) on 6 December 2026.
   Files: site/assets/photos/*.webp (resized to 1400px wide at most), site/assets/video/*.mp4.
   Names ending in "-ai" are images the live site itself labels "immagine generata con IA":
   the label stays visible under each of them. Names starting with "real-" are photographs. */

const DIMS = {
  'cambio-gomma-poster-it': [1080, 1080], 'careers-hero-portrait-v4-ai': [1280, 1600], 'careers-hero-v4-ai': [1400, 788],
  'carpenteria-metallica-poster-it': [1080, 1080], 'climatizzazione-poster-it': [1080, 1080], 'contatti-hero-v4-ai': [1400, 934],
  'disinfestazione-poster-it': [1080, 1080], 'elettricista-poster-it': [1080, 1080], 'fabbro-serramenti-poster-it': [1080, 1080],
  'home-area-v2-ai': [1400, 934], 'home-night-portrait-v4-ai': [1080, 1350], 'home-night-v4-ai': [1400, 600],
  'idraulico-poster-it': [1080, 1080], 'ozono-macchina-ai': [1400, 934], 'ozono-macchina-lato-ai': [1400, 934],
  'ozono-pannello-ai': [1400, 934], 'ozono-sicurezza-ai': [1400, 934], 'real-elettricista-quadro': [1199, 1600],
  'real-fabbro-cilindro': [1199, 1600], 'real-fabbro-persiana': [1199, 1600], 'real-fabbro-telaio': [1200, 1600],
  'real-idraulico-borsa': [1200, 1600], 'real-idraulico-cassetta': [1199, 1600], 'real-idraulico-radiatore': [1199, 1600],
  'real-idraulico-scaldabagno': [1200, 1600], 'real-idraulico-sifone': [1200, 1600], 'real-ozono-finestra': [1199, 1600],
  'real-ozono-generatore': [1200, 1600], 'real-spurghi-cucina': [1199, 1600], 'real-spurghi-videoispezione': [1199, 1600],
  'reviews-hero-portrait-v4-ai': [1280, 1600], 'reviews-hero-v4-ai': [1400, 788], 'servizi-hero-ai': [1400, 934],
  'sgombero-poster-it': [1080, 1080], 'spurghi-poster-it': [1080, 1080], 'svc-cambio-gomma-lavoro-1-v4-ai': [1400, 934],
  'svc-cambio-gomma-lavoro-2-ai': [1400, 934], 'svc-cambio-gomma-v5-ai': [1400, 934], 'svc-carpenteria-metallica-lavoro-1-v4-ai': [1400, 934],
  'svc-carpenteria-metallica-lavoro-2-ai': [1400, 934], 'svc-carpenteria-metallica-v4-ai': [1400, 934], 'svc-climatizzazione-lavoro-1-v4-ai': [1400, 934],
  'svc-climatizzazione-lavoro-2-ai': [1400, 934], 'svc-climatizzazione-v4-ai': [1400, 934], 'svc-disinfestazione-lavoro-2-ai': [1400, 934],
  'svc-elettricista-lavoro-1-v5-ai': [1400, 934], 'svc-elettricista-lavoro-2-ai': [1400, 934], 'svc-sgombero-lavoro-1-v4-ai': [1400, 934],
  'svc-sgombero-lavoro-2-ai': [1400, 934], 'svc-sgombero-v4-ai': [1400, 934], 'svc-spurghi-lavoro-2-ai': [1400, 934],
  'video-hero-portrait-v5-ai': [1280, 1600], 'video-hero-v4-ai': [1400, 788], 'video-poster': [1280, 720]
};

/* Alt texts as written on the live site. */
const ALT = {
  'real-idraulico-sifone': 'Un idraulico di Emergenza Risolta smonta il sifone sotto un lavabo, con gli attrezzi pronti sul radiatore',
  'real-elettricista-quadro': 'Un elettricista con la torcia frontale lavora al quadro elettrico nell’ingresso di casa',
  'real-fabbro-cilindro': 'Un fabbro di Emergenza Risolta lavora sul cilindro della serratura di una porta blindata',
  'real-spurghi-cucina': 'Un tecnico, chinato sotto il lavello della cucina, lavora allo scarico con la sua attrezzatura accanto',
  'svc-climatizzazione-v4-ai': 'Un tecnico pulisce il filtro di un condizionatore',
  'svc-carpenteria-metallica-v4-ai': 'Un fabbro salda una sbarra nuova su una ringhiera',
  'svc-cambio-gomma-v5-ai': 'Un tecnico monta la ruota di scorta su un’auto a bordo strada',
  'real-ozono-generatore': 'Un tecnico in tuta protettiva, mascherina e guanti accende il generatore di ozono sul tappeto del soggiorno',
  'svc-sgombero-v4-ai': 'Due tecnici portano giù per le scale un armadio imballato',
  'real-idraulico-borsa': 'Un tecnico di Emergenza Risolta apre la borsa degli attrezzi davanti a un lavabo',
  'home-area-v2-ai': 'Il cortile di una casa di ringhiera a Milano',
  'home-night-portrait-v4-ai': 'Di notte, un tecnico lavora alla serratura di una porta sul pianerottolo',
  'home-night-v4-ai': 'Di notte, un tecnico lavora alla serratura di una porta sul pianerottolo',
  'servizi-hero-ai': 'Gli attrezzi dei nove mestieri in ordine su un telo grigio: chiave per tubi, tester, cilindri delle serrature, sonda per scarichi, manometri, maschera da saldatore, chiave a croce, nebulizzatore e coperta da trasloco',
  'ozono-macchina-ai': 'Il generatore di ozono Ozocid 400 visto di tre quarti: cassa in acciaio blu, maniglia in acciaio, pannello timer, spie e marchio CE',
  'real-idraulico-cassetta': 'Un idraulico di Emergenza Risolta, con il logo sulla felpa, lavora con il cacciavite sulla cassetta di scarico a incasso, dietro la placca del WC',
  'real-ozono-finestra': 'Un tecnico in tuta protettiva bianca, mascherina e guanti tratta una stanza con il generatore di ozono',
  'ozono-pannello-ai': 'Mano guantata sui tasti del pannello di controllo del generatore di ozono',
  'ozono-sicurezza-ai': 'Il tecnico accosta la porta della stanza vuota in cui lavora il generatore di ozono; sulla maniglia, un cartello giallo di avvertimento',
  'ozono-macchina-lato-ai': 'Il generatore di ozono Ozocid 400 sul parquet di un appartamento, con la griglia di aerazione e l’attacco del tubo',
  'video-hero-portrait-v5-ai': 'Una tecnica in divisa nera, accanto al furgone, guida un cliente in videochiamata dallo smartphone',
  'video-hero-v4-ai': 'Una tecnica in divisa nera, accanto al furgone, guida un cliente in videochiamata dallo smartphone',
  'contatti-hero-v4-ai': 'Un tecnico telefona davanti al portone di un palazzo a Milano, all’ora blu',
  'real-fabbro-telaio': 'Un fabbro con la torcia frontale regola il telaio di una porta blindata',
  'careers-hero-portrait-v4-ai': 'Tre tecnici in divisa nera sotto un arco, nel cortile di una casa di ringhiera a Milano',
  'careers-hero-v4-ai': 'Tre tecnici in divisa nera sotto un arco, nel cortile di una casa di ringhiera a Milano',
  'real-idraulico-radiatore': 'Un tecnico di Emergenza Risolta, di spalle con il logo sulla felpa, controlla un radiatore con la termocamera',
  'real-idraulico-scaldabagno': 'Un tecnico di Emergenza Risolta lavora sotto lo scaldabagno della cucina',
  'svc-elettricista-lavoro-1-v5-ai': 'Un elettricista misura con un tester i fili dietro un interruttore smontato',
  'svc-elettricista-lavoro-2-ai': 'Un quadro elettrico aperto con gli interruttori in fila e i fili ben sistemati',
  'real-fabbro-persiana': 'Un tecnico sulla scala regola una persiana in legno sotto un portico milanese',
  'real-spurghi-videoispezione': 'Un tecnico di Emergenza Risolta guarda nello scarico di un bidet con una telecamera di ispezione',
  'svc-spurghi-lavoro-2-ai': 'Un chiusino aperto in un cortile milanese con l’acqua che scorre libera',
  'svc-climatizzazione-lavoro-1-v4-ai': 'Un tecnico legge un manometro collegato all’unità esterna di un condizionatore, su un balcone',
  'svc-climatizzazione-lavoro-2-ai': 'Un manometro collegato alle valvole dell’unità esterna di un condizionatore',
  'svc-carpenteria-metallica-lavoro-1-v4-ai': 'Un fabbro leviga una saldatura su un telaio di ferro con la smerigliatrice',
  'svc-carpenteria-metallica-lavoro-2-ai': 'Un cancello in ferro battuto nero appena installato nell’arco di un cortile milanese',
  'svc-cambio-gomma-lavoro-1-v4-ai': 'Un tecnico allenta un dado della ruota con la chiave a croce, a bordo strada',
  'svc-cambio-gomma-lavoro-2-ai': 'Chiave a croce, cric e cunei appoggiati su un telo sul selciato',
  'svc-disinfestazione-lavoro-2-ai': 'Una fila di piccole postazioni di controllo nere lungo il muro di una cantina pulita',
  'svc-sgombero-lavoro-1-v4-ai': 'Due tecnici in un solaio smontano un letto e portano via gli scatoloni',
  'svc-sgombero-lavoro-2-ai': 'Una stanza vuota e pulita dopo lo sgombero, con il parquet a spina di pesce'
};

/* The first photo of each trade page on the live site. */
const HERO = {
  idraulico: 'real-idraulico-sifone', elettricista: 'real-elettricista-quadro', 'fabbro-serramenti': 'real-fabbro-cilindro',
  spurghi: 'real-spurghi-cucina', climatizzazione: 'svc-climatizzazione-v4-ai', 'carpenteria-metallica': 'svc-carpenteria-metallica-v4-ai',
  'cambio-gomma': 'svc-cambio-gomma-v5-ai', disinfestazione: 'real-ozono-generatore', sgombero: 'svc-sgombero-v4-ai'
};
/* The two photos of "Il lavoro", in the order of the captions in original.js. */
const SHOTS = {
  idraulico: ['real-idraulico-cassetta', 'real-idraulico-scaldabagno'],
  elettricista: ['svc-elettricista-lavoro-1-v5-ai', 'svc-elettricista-lavoro-2-ai'],
  'fabbro-serramenti': ['real-fabbro-telaio', 'real-fabbro-persiana'],
  spurghi: ['real-spurghi-videoispezione', 'svc-spurghi-lavoro-2-ai'],
  climatizzazione: ['svc-climatizzazione-lavoro-1-v4-ai', 'svc-climatizzazione-lavoro-2-ai'],
  'carpenteria-metallica': ['svc-carpenteria-metallica-lavoro-1-v4-ai', 'svc-carpenteria-metallica-lavoro-2-ai'],
  'cambio-gomma': ['svc-cambio-gomma-lavoro-1-v4-ai', 'svc-cambio-gomma-lavoro-2-ai'],
  disinfestazione: ['real-ozono-finestra', 'svc-disinfestazione-lavoro-2-ai'],
  sgombero: ['svc-sgombero-lavoro-1-v4-ai', 'svc-sgombero-lavoro-2-ai']
};

/* The nine disinfestation services (2026-12-17). Until their photos exist (prompts in the project files,
   disinfestazione-image-prompts/), the card photo and the two photos of "Il lavoro" are frames of the
   service's own film (the treatment and the result). Swap in svc-<slug>-1-ai (card) and -4-ai / -5-ai (work) when they arrive. */
const DIS_SUBS = ['derattizzazione', 'blatte-scarafaggi', 'formiche-insetti-striscianti', 'insetti-volanti', 'vespe-calabroni',
  'cimici-dei-letti', 'pulci-zecche-acari', 'tarli-derrate', 'muffe-ozono'];
for (const s of DIS_SUBS) {
  DIMS[`${s}-hero-poster-it`] = [960, 720];
  DIMS[`${s}-poster-it`] = [1280, 720];
  DIMS[`${s}-film-1`] = [1280, 720];
  DIMS[`${s}-film-2`] = [1280, 720];
  HERO[s] = `${s}-hero-poster-it`;
  SHOTS[s] = [`${s}-film-1`, `${s}-film-2`];
}

const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const isAI = n => /-ai$/.test(n);

/* Media remade in "Media Production/": sizes, alt texts, captions and film settings written by
   tools/ingest-media.js. The file does not exist until the first new photo or film is placed. */
const OVR = { dims: {}, alt: {}, caption: {}, films: {}, focus: {}, wide: {} };
try { Object.assign(OVR, require('./media-overrides.json')); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; }
for (const k of ['dims', 'alt', 'caption', 'films', 'focus', 'wide']) OVR[k] = OVR[k] || {};
Object.assign(DIMS, OVR.dims);
Object.assign(ALT, OVR.alt);
/* A slot that has its own picture in the asset manifest shows it once the file is in the site
   (put there by Media Production/tools/ingest-media.js); until then it keeps the photo it had. */
const pick = (n, fallback) => DIMS[n] && require('fs').existsSync(require('path').join(__dirname, '..', 'public', 'assets', 'photos', n + '.webp')) ? n : fallback;
/* No AI line under pictures any more: the client asked for it to go (2026-12-09). */
const AI_NOTE = '';

/* The smaller copies made by scripts/photo-sizes.js, when they exist: the browser picks the one it needs.
   A first-screen photo fills about half a wide screen; a card about a third. */
const PHOTOS = require('path').join(__dirname, '..', 'public', 'assets', 'photos');
const srcset = (n, w, eager) => {
  const fs = require('fs');
  const sizes = [640, 1024].filter(size => fs.existsSync(require('path').join(PHOTOS, `w${size}`, n + '.webp')));
  if (!sizes.length) return '';
  const list = [...sizes.map(size => `/assets/photos/w${size}/${n}.webp ${size}w`), `/assets/photos/${n}.webp ${w}w`].join(', ');
  const slot = eager ? '(min-width: 900px) 50vw, 100vw' : '(min-width: 1000px) 33vw, (min-width: 600px) 50vw, 100vw';
  return ` srcset="${list}" sizes="${slot}"`;
};

const img = (n, { cls = '', eager = false, alt } = {}) => {
  if (!DIMS[n]) throw new Error('unknown photo: ' + n);
  const [w, h] = DIMS[n];
  return `<img${cls ? ` class="${cls}"` : ''} src="assets/photos/${n}.webp"${srcset(n, w, eager)} alt="${esc(alt !== undefined ? alt : ALT[n] || '')}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${OVR.focus[n] ? ` style="object-position:${OVR.focus[n]}"` : ''}>`;
};

/* cls: "crop" = 4:3, "tall" = portrait on wide screens, "wide" = banner, "hero-photo" */
const photo = (n, caption = '', cls = '', eager = false) => {
  const cap = (caption || OVR.caption[n] || '') + (isAI(n) ? AI_NOTE : '');
  /* a first-screen photo whose subject runs across the whole width stays landscape on wide screens */
  if (OVR.wide[n] && /hero-photo/.test(cls)) cls += ' wide-subject';
  return `<figure class="pic${cls ? ' ' + cls : ''}">
          ${img(n, { eager })}
          ${cap ? `<figcaption>${cap}</figcaption>` : ''}
        </figure>`;
};

/* The live site's films are silent animations. No autoplay: the visitor starts them (website rules: no
   autoplay, no video weighing on the first screen). preload="none": only the poster loads with the page.
   A film remade with a voice (listed in media-overrides.json) is not muted, carries Italian captions,
   and takes its size, label and description from there.
   The "Guarda il filmato" button and tapping the poster are enhancements (lib/enhance.js); without script the controls work.
   `cls` places it: " hero-photo hero-film" in a page's first screen, " first-photo hero-film" on the home page. */
const film = (file, poster, label, desc, w = 1080, h = 1080, cls = '') => {
  const o = OVR.films[file] || {};
  const name = esc(o.label || label);
  return `<figure class="film${o.sound ? ' voiced' : ''}${cls}">
          <div class="film-frame">
            <video controls${o.sound ? '' : ' muted'} playsinline preload="none" poster="assets/photos/${poster}.webp" width="${o.w || w}" height="${o.h || h}" aria-label="${name}">
              <source src="assets/video/${file}.mp4" type="video/mp4">${o.captions ? `
              <track kind="captions" src="assets/video/${file}.vtt" srclang="it" label="Italiano" default>` : ''}
            </video>
          </div>
          <figcaption class="film-caption">
            <button class="film-play" type="button" aria-label="Guarda il filmato: ${name.replace(/^Filmato: /, '')}"><i class="ph-duotone ph-play ph" aria-hidden="true"></i>Guarda il filmato</button>
            <details class="film-desc"><summary>Descrizione del filmato</summary><p>${o.desc || desc}</p></details></figcaption>
        </figure>`;
};
/* A trade's film in the first screen of its page: the trade film's 3D scenes without its words (the page's own
   headline stands beside it), 4:3 with the object on the right, no frame: the stylesheet bleeds it to the edge of
   the screen and fades it into the black where the words are (.hero-blend). Made by Media Production/tools/hero-clips.sh.
   Client decision, December 2026: it starts by itself and loops, silent, with no button. It is decoration beside the
   words, so it is hidden from screen readers; a tap pauses it, and it stays on its poster for a visitor who asked
   for less motion (lib/enhance.js).
   On a phone (under 720 px) the same place shows `film`, the trade's film with its words, between the headline and
   the buttons (client decision, the same month); what it says the page says in text around it. */
const heroFilm = (slug, film = `${slug}-it`, poster = `${slug}-poster-it`) => `<div class="hero-blend" aria-hidden="true">
          <div class="film-frame" style="--poster:url('/assets/photos/${slug}-hero-poster-it.webp');--poster-phone:url('/assets/photos/${poster}.webp')">
            <picture class="hero-still"><source media="(max-width: 719px)" srcset="/assets/photos/${poster}.webp"><img src="/assets/photos/${slug}-hero-poster-it.webp" alt="" width="960" height="720" fetchpriority="high" decoding="async"></picture>
            <video muted loop playsinline preload="none" tabindex="-1" width="960" height="720" data-autoplay>
              <source media="(max-width: 719px)" src="assets/video/${film}.mp4" type="video/mp4">
              <source src="assets/video/${slug}-hero-it.mp4" type="video/mp4">
            </video>
          </div>
        </div>`;

/* A link with a photo above its name: the list of trades on the home page, "other trades" on trade pages. */
const tile = (href, n, title, sub = '') => `<li><a class="tile" href="${href}"><span class="shot">${img(n, { alt: '' })}</span><span class="what">${title}</span>${sub ? `<span class="who">${sub}</span>` : ''}</a></li>`;
/* A service card (2026-12-09): the photo with the trade's icon on it (and the AI line when the picture is
   generated), the name, one line of what it fixes, and one action at the bottom. Urgent trades call;
   booked services ask on WhatsApp, never "call now" (website rules: a booked service is never an emergency).
   The card's upper part opens the service page. */
const TEL = 'tel:+390280889678';
const card = ({ href, n, title, sub = '', icon = '', booked = false, wa = '', pos = '', more = 'Vedi il servizio' }) => {
  /* no photo (the "Non sai chi serve?" card): a dark frame with the icon large, so the grid keeps its rhythm */
  if (!n) {
    return `<li class="svc-card svc-card-ask"><a class="svc-main" href="${href}"><span class="shot shot-blank"><span class="ic" aria-hidden="true"><i class="ph-duotone ph-${icon} ph"></i></span></span><span class="what">${title}</span>${sub ? `<span class="who">${sub}</span>` : ''}<span class="more">${more}<i class="ph-duotone ph-caret-right ph" aria-hidden="true"></i></span></a><a class="svc-act svc-act-wa" href="${wa}"><i class="ph-duotone ph-whatsapp-logo ph" aria-hidden="true"></i>Scrivici<span class="vh"> su WhatsApp</span></a></li>`;
  }
  let pic = img(n, { alt: '' });
  if (pos && !/ style="/.test(pic)) pic = pic.replace('<img ', `<img style="object-position:${pos}" `);
  const action = booked
    ? `<a class="svc-act svc-act-wa" href="${wa}"><i class="ph-duotone ph-whatsapp-logo ph" aria-hidden="true"></i>Scrivici<span class="vh"> su WhatsApp per ${title}</span></a>`
    : `<a class="svc-act" href="${TEL}"><i class="ph-duotone ph-phone ph" aria-hidden="true"></i>Chiama<span class="vh"> per ${title}, 02 8088 9678</span></a>`;
  /* the photo stays clean; the trade's icon stands next to its name (2026-12-09, third pass) */
  return `<li class="svc-card"><a class="svc-main" href="${href}"><span class="shot">${pic}</span><span class="svc-head">${icon ? `<span class="ic" aria-hidden="true"><i class="ph-duotone ph-${icon} ph"></i></span>` : ''}<span class="what">${title}</span></span>${sub ? `<span class="who">${sub}</span>` : ''}</a><span class="svc-foot">${action}<a class="more" href="${href}">${more}<i class="ph-duotone ph-caret-right ph" aria-hidden="true"></i><span class="vh">: ${title}</span></a></span></li>`;
};
const EXTRA_TILES = [['sanificazione-ozono/', 'ozono-macchina-ai', 'Sanificazione a ozono', 'Odori, muffe, ambienti e veicoli'], ['videoassistenza/', 'video-hero-v4-ai', 'Videoassistenza', 'Un tecnico guarda il guasto con te']];

/* One icon per trade, all in the same colour (website rules: never a different colour per service). */
const TRADE_ICON = {
  idraulico: 'drop', elettricista: 'lightning', 'fabbro-serramenti': 'key', spurghi: 'toilet', 'cambio-gomma': 'tire',
  disinfestazione: 'bug', derattizzazione: 'bug', 'blatte-scarafaggi': 'bug', 'formiche-insetti-striscianti': 'bug', 'insetti-volanti': 'bug',
  'vespe-calabroni': 'bug', 'cimici-dei-letti': 'bug', 'pulci-zecche-acari': 'bug', 'tarli-derrate': 'bug', 'muffe-ozono': 'wind', climatizzazione: 'snowflake', 'carpenteria-metallica': 'hammer', sgombero: 'package'
};
const ic = name => `<span class="ic" aria-hidden="true"><i class="ph-duotone ph-${name} ph"></i></span>`;

module.exports = { DIMS, ALT, HERO, SHOTS, EXTRA_TILES, TRADE_ICON, ic, img, photo, film, heroFilm, tile, card, isAI, pick, srcset };
