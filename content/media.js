/* Photos and films, taken from the live site (emergenzarisolta.eu) on 6 December 2026.
   Files: site/assets/photos/*.webp (resized to 1400px wide at most), site/assets/video/*.mp4.
   Names ending in "-ai" are images the live site itself labels "immagine generata con IA":
   the label stays visible under each of them. Names starting with "real-" are photographs. */

const DIMS = {
  'careers-hero-portrait-v4-ai': [1280, 1600], 'careers-hero-v4-ai': [1400, 788],
  'carpenteria-metallica-poster-it': [1080, 1080], 'climatizzazione-poster-it': [1080, 1080], 'contatti-hero-v4-ai': [1400, 934],
  'disinfestazione-poster-it': [1080, 1080], 'elettricista-poster-it': [1080, 1080], 'fabbro-serramenti-poster-it': [1080, 1080],
  'home-area-v2-ai': [1400, 934], 'home-night-portrait-v4-ai': [1080, 1350], 'home-night-v4-ai': [1400, 600],
  'idraulico-poster-it': [1080, 1080], 'ozono-macchina-ai': [1400, 934], 'ozono-macchina-lato-ai': [1400, 934],
  'ozono-pannello-ai': [1400, 934], 'ozono-sicurezza-ai': [1400, 934], 'real-elettricista-quadro': [1199, 1600],
  'real-fabbro-cilindro': [1199, 1600], 'real-fabbro-persiana': [1199, 1600], 'real-fabbro-telaio': [1200, 1600],
  'real-idraulico-borsa': [1200, 1600], 'real-idraulico-cassetta': [1199, 1600], 'real-idraulico-radiatore': [1199, 1600],
  'real-idraulico-scaldabagno': [1200, 1600], 'real-idraulico-sifone': [1200, 1600], 'real-ozono-finestra': [1199, 1600],
  'real-ozono-generatore': [1200, 1600], 'real-spurghi-cucina': [1199, 1600], 'real-spurghi-videoispezione': [1199, 1600],
  'reviews-hero-portrait-v4-ai': [1280, 1600], 'reviews-hero-v4-ai': [1400, 788], 'servizi-hero-ai': [1400, 934], 'svc-apertura-auto-v1-ai': [435, 544],
  'svc-batteria-auto-ai': [1400, 934], 'svc-batteria-auto-lavoro-1-ai': [1400, 933], 'svc-batteria-auto-lavoro-2-ai': [1400, 933],
  'sgombero-poster-it': [1080, 1080], 'spurghi-poster-it': [1080, 1080],
  'svc-carpenteria-metallica-lavoro-1-v4-ai': [1400, 934],
  'svc-carpenteria-metallica-lavoro-2-ai': [1400, 934], 'svc-carpenteria-metallica-v4-ai': [1400, 934], 'svc-climatizzazione-lavoro-1-v4-ai': [1400, 934],
  'svc-climatizzazione-lavoro-2-ai': [1400, 934], 'svc-climatizzazione-v4-ai': [1400, 934], 'svc-disinfestazione-lavoro-2-ai': [1400, 934],
  /* licensed photographs, not generated (Pexels licence, free for business use): carpet pexels.com/photo/14675105,
     cropped below another company's logo; wood pexels.com/photo/5974367 and /5974333 */
  'svc-pulci-zecche-acari-4': [1400, 936], 'svc-pulci-zecche-acari-5': [860, 645], 'svc-tarli-derrate-4': [1400, 933], 'svc-tarli-derrate-5': [1000, 666],
  /* close-ups of the same jobs, for "Il lavoro" */
  'svc-cimici-dei-letti-5-ai': [668, 501], 'svc-vespe-calabroni-5-ai': [520, 390], 'svc-blatte-scarafaggi-5-ai': [460, 345],
  /* remade on 20 December 2026 with the two technicians of the brief (Media Production, "Media Plan 2026-12-20"):
     -4-ai the first screen, -5-ai "Il lavoro", -6-ai the safety photo in "Mentre aspetti" */
  'svc-derattizzazione-4-ai': [1400, 939], 'svc-derattizzazione-5-ai': [1400, 939], 'svc-derattizzazione-6-ai': [1400, 939],
  'svc-blatte-scarafaggi-4-ai': [1400, 939], 'svc-formiche-insetti-striscianti-4-ai': [1400, 939], 'svc-formiche-insetti-striscianti-5-ai': [1400, 939],
  'svc-insetti-volanti-4-ai': [1400, 939], 'svc-insetti-volanti-5-ai': [1400, 939], 'svc-vespe-calabroni-4-ai': [1400, 939],
  'svc-vespe-calabroni-6-ai': [1400, 939], 'svc-cimici-dei-letti-4-ai': [1400, 939], 'svc-pulci-zecche-acari-4-ai': [1400, 939],
  'svc-tarli-derrate-4-ai': [1400, 788], 'svc-tarli-derrate-5-ai': [1400, 939], 'svc-muffe-ozono-4-ai': [1400, 939],
  'ozono-sopralluogo-ai': [1400, 939], 'ozono-prepara-ai': [1400, 939], 'ozono-avvio-ai': [1400, 939], 'ozono-attesa-ai': [1400, 939],
  'ozono-ufficio-ai': [1400, 939], 'ozono-auto-ai': [1400, 939], 'prezzi-hero-ai': [1400, 939], 'team-porta-notte-ai': [1400, 939],
  'team-squadra-ai': [1400, 939],
  'svc-elettricista-lavoro-1-v5-ai': [1400, 934], 'svc-elettricista-lavoro-2-ai': [1400, 934], 'svc-sgombero-lavoro-1-v4-ai': [1400, 934],
  'svc-sgombero-lavoro-2-ai': [1400, 934], 'svc-sgombero-v4-ai': [1400, 934], 'svc-spurghi-lavoro-2-ai': [1400, 934],
  /* 29 December 2026: shop shutters, sewer cleaning, and the change of the car battery */
  'svc-serrande-negozi-ai': [1400, 788], 'svc-serrande-negozi-lavoro-1-ai': [1400, 933], 'svc-serrande-negozi-lavoro-2-ai': [1400, 933],
  'svc-pulizia-fognature-ai': [1400, 788], 'svc-pulizia-fognature-lavoro-1-ai': [1400, 933], 'svc-pulizia-fognature-lavoro-2-ai': [1400, 933],
  'svc-batteria-auto-cambio-1-ai': [1400, 933], 'svc-batteria-auto-cambio-2-ai': [1400, 933],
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
  'real-ozono-generatore': 'Un tecnico in tuta protettiva, mascherina e guanti accende il generatore di ozono sul tappeto del soggiorno',
  'svc-sgombero-v4-ai': 'Due tecnici portano giù per le scale un armadio imballato',
  'real-idraulico-borsa': 'Un tecnico di Emergenza Risolta apre la borsa degli attrezzi davanti a un lavabo',
  'home-area-v2-ai': 'Il cortile di una casa di ringhiera a Milano',
  'home-night-portrait-v4-ai': 'Di notte, un tecnico lavora alla serratura di una porta sul pianerottolo',
  'home-night-v4-ai': 'Di notte, un tecnico lavora alla serratura di una porta sul pianerottolo',
  'svc-apertura-auto-v1-ai': 'Un tecnico di Emergenza Risolta accanto a un’auto ferma in strada',
  'svc-batteria-auto-ai': 'Un tecnico di Emergenza Risolta collega l’avviatore alla batteria di un’auto ferma in strada, accanto al proprietario',
  'svc-batteria-auto-lavoro-1-ai': 'Primo piano delle pinze rossa e nera dell’avviatore sui poli della batteria',
  'svc-batteria-auto-lavoro-2-ai': 'Un tecnico controlla la batteria con uno strumento e mostra il risultato alla proprietaria dell’auto',
  'svc-serrande-negozi-ai': 'Un tecnico di Emergenza Risolta, di spalle, controlla la serranda di un negozio ferma a metà, in una strada di Milano',
  'svc-serrande-negozi-lavoro-1-ai': 'Primo piano delle mani in guanti neri che stringono con la chiave la molla sul rullo di una serranda',
  'svc-serrande-negozi-lavoro-2-ai': 'Una mano in guanto nero gira la chiave nella serratura a terra di una serranda chiusa',
  'svc-pulizia-fognature-ai': 'Un tecnico di Emergenza Risolta, in ginocchio in un cortile milanese, cala il tubo ad alta pressione in un tombino aperto',
  'svc-pulizia-fognature-lavoro-1-ai': 'Primo piano dei guanti verdi che guidano il tubo ad alta pressione nello scarico di un pozzetto in cantina',
  'svc-pulizia-fognature-lavoro-2-ai': 'Un pozzetto aperto e pulito in cantina, con l’acqua che scorre libera',
  'svc-batteria-auto-cambio-1-ai': 'Un tecnico di Emergenza Risolta, di spalle, toglie la batteria vecchia dal vano motore; quella nuova è pronta sul marciapiede',
  'svc-batteria-auto-cambio-2-ai': 'Primo piano di una mano in guanto nero che stringe il morsetto sulla batteria nuova',
  'servizi-hero-ai': 'Gli attrezzi dei mestieri in ordine su un telo grigio: chiave per tubi, tester, cilindri delle serrature, sonda per scarichi, manometri, maschera da saldatore, chiave a bussola, nebulizzatore e coperta da trasloco',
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
  'svc-cimici-dei-letti-5-ai': 'Primo piano del vapore secco sulla cucitura di un materasso',
  'svc-vespe-calabroni-5-ai': 'Primo piano della lancia sul nido di vespe sotto la gronda',
  'svc-blatte-scarafaggi-5-ai': 'Primo piano del gel messo nella cerniera di un mobile da cucina',
  'svc-pulci-zecche-acari-4': 'Un tecnico in tuta monouso e guanti tratta un tappeto in un salotto vuoto',
  'svc-pulci-zecche-acari-5': 'Primo piano del trattamento di un tappeto, con guanti e copriscarpe',
  'svc-tarli-derrate-4': 'Una persona in maglia nera stende un prodotto con il pennello su una trave di legno',
  'svc-tarli-derrate-5': 'Primo piano delle mani che trattano il legno con un pennello',
  /* the pictures remade on 20 December 2026 */
  'svc-derattizzazione-4-ai': 'Un tecnico di Emergenza Risolta, in ginocchio nel corridoio di una cantina, apre con la chiave una postazione per topi',
  'svc-derattizzazione-5-ai': 'Mani in guanti blu chiudono a chiave una postazione nera contro il muro',
  'svc-derattizzazione-6-ai': 'Una postazione chiusa a chiave contro il muro di un cortile, accanto a un pallone',
  'svc-blatte-scarafaggi-4-ai': 'Un tecnico di Emergenza Risolta, in ginocchio in cucina, mette una postazione sotto il lavello',
  'svc-formiche-insetti-striscianti-4-ai': 'Un tecnico di Emergenza Risolta controlla con la torcia la fessura della porta del balcone',
  'svc-formiche-insetti-striscianti-5-ai': 'Una mano in guanto blu mette un’esca chiusa nell’angolo della porta',
  'svc-insetti-volanti-4-ai': 'Un tecnico di Emergenza Risolta con la maschera tratta una siepe nel cortile di un condominio',
  'svc-insetti-volanti-5-ai': 'Una mano in guanto blu svuota l’acqua ferma da un sottovaso sul balcone',
  'svc-vespe-calabroni-4-ai': 'Un tecnico in tuta protettiva bianca con il logo Emergenza Risolta raggiunge con un’asta un nido di vespe sotto un balcone',
  'svc-vespe-calabroni-6-ai': 'Una nonna e un bambino guardano da dentro casa il tecnico in tuta protettiva che lavora nel cortile',
  'svc-cimici-dei-letti-4-ai': 'Un tecnico di Emergenza Risolta controlla con la torcia la cucitura di un materasso',
  'svc-pulci-zecche-acari-4-ai': 'Un tecnico di Emergenza Risolta tratta il prato del giardino; il cane aspetta dietro la porta a vetri',
  'svc-tarli-derrate-4-ai': 'Un tecnico di Emergenza Risolta controlla con la torcia una trave del sottotetto',
  'svc-tarli-derrate-5-ai': 'Una mano in guanto blu inietta il trattamento nei fori di una trave',
  'svc-muffe-ozono-4-ai': 'Un tecnico misura l’umidità sulla muffa del soffitto di un bagno e la mostra al proprietario',
  'ozono-sopralluogo-ai': 'Il tecnico, sulla porta del soggiorno, indica alla cliente la stanza da trattare',
  'ozono-prepara-ai': 'Il tecnico di Emergenza Risolta, di spalle, prepara la stanza alla finestra',
  'ozono-avvio-ai': 'Il tecnico imposta il pannello del generatore di ozono in una stanza vuota',
  'ozono-attesa-ai': 'Il tecnico e la cliente aspettano sul pianerottolo, con la porta chiusa',
  'ozono-ufficio-ai': 'Il tecnico di Emergenza Risolta accende il generatore di ozono in un ufficio vuoto',
  'ozono-auto-ai': 'Il tecnico di Emergenza Risolta mette il generatore di ozono in un’auto, a Milano',
  'prezzi-hero-ai': 'Al tavolo della cucina, il tecnico parla del prezzo con il cliente prima di iniziare',
  'team-porta-notte-ai': 'Di notte, un tecnico di Emergenza Risolta con la borsa degli attrezzi davanti a una porta sul pianerottolo',
  'team-squadra-ai': 'Due tecnici di Emergenza Risolta in un cortile di Milano preparano la borsa degli attrezzi',
  'svc-disinfestazione-lavoro-2-ai': 'Una fila di piccole postazioni di controllo nere lungo il muro di una cantina pulita',
  'svc-sgombero-lavoro-1-v4-ai': 'Due tecnici in un solaio smontano un letto e portano via gli scatoloni',
  'svc-sgombero-lavoro-2-ai': 'Una stanza vuota e pulita dopo lo sgombero, con il parquet a spina di pesce'
};

/* The first photo of each trade page on the live site. */
const HERO = {
  idraulico: 'real-idraulico-sifone', elettricista: 'real-elettricista-quadro', 'fabbro-serramenti': 'real-fabbro-cilindro',
  spurghi: 'real-spurghi-cucina', climatizzazione: 'svc-climatizzazione-v4-ai', 'carpenteria-metallica': 'svc-carpenteria-metallica-v4-ai',
  disinfestazione: 'real-ozono-generatore', sgombero: 'svc-sgombero-v4-ai', 'batteria-auto': 'svc-batteria-auto-ai',
  'serrande-negozi': 'svc-serrande-negozi-ai', 'pulizia-fognature': 'svc-pulizia-fognature-ai'
};
/* The two photos of "Il lavoro", in the order of the captions in original.js. */
const SHOTS = {
  idraulico: ['real-idraulico-cassetta', 'real-idraulico-scaldabagno'],
  elettricista: ['svc-elettricista-lavoro-1-v5-ai', 'svc-elettricista-lavoro-2-ai'],
  'fabbro-serramenti': ['real-fabbro-telaio', 'real-fabbro-persiana'],
  spurghi: ['real-spurghi-videoispezione', 'svc-spurghi-lavoro-2-ai'],
  climatizzazione: ['svc-climatizzazione-lavoro-1-v4-ai', 'svc-climatizzazione-lavoro-2-ai'],
  'carpenteria-metallica': ['svc-carpenteria-metallica-lavoro-1-v4-ai', 'svc-carpenteria-metallica-lavoro-2-ai'],
  disinfestazione: ['real-ozono-finestra', 'svc-disinfestazione-lavoro-2-ai'],
  sgombero: ['svc-sgombero-lavoro-1-v4-ai', 'svc-sgombero-lavoro-2-ai'],
  'batteria-auto': ['svc-batteria-auto-lavoro-1-ai', 'svc-batteria-auto-lavoro-2-ai'],
  'serrande-negozi': ['svc-serrande-negozi-lavoro-1-ai', 'svc-serrande-negozi-lavoro-2-ai'],
  'pulizia-fognature': ['svc-pulizia-fognature-lavoro-1-ai', 'svc-pulizia-fognature-lavoro-2-ai']
};

/* The nine disinfestation services: photographs of that very job, never a frame of a 3D film (2026-12-19).
   First screen: svc-<slug>-4-ai; "Il lavoro": svc-<slug>-5-ai. They show up by themselves once the file is in
   public/assets/photos and its size and alt text are above. A service without its photo shows none. */
const DIS_SUBS = ['derattizzazione', 'blatte-scarafaggi', 'formiche-insetti-striscianti', 'insetti-volanti', 'vespe-calabroni',
  'cimici-dei-letti', 'pulci-zecche-acari', 'tarli-derrate', 'muffe-ozono'];

const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const isAI = n => /-ai$/.test(n);

/* Media remade in "Media Production/": sizes, alt texts, captions and film settings written by
   tools/ingest-media.js. The file does not exist until the first new photo or film is placed. */
const OVR = { dims: {}, alt: {}, caption: {}, films: {}, focus: {}, wide: {} };
try { Object.assign(OVR, require('./media-overrides.json')); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; }
for (const k of ['dims', 'alt', 'caption', 'films', 'focus', 'wide']) OVR[k] = OVR[k] || {};
/* The first-screen photos remade on 20 December 2026 are landscape scenes: they stay 3:2 on wide screens. */
for (const n of ['prezzi-hero-ai', 'team-porta-notte-ai', 'team-squadra-ai']) OVR.wide[n] = OVR.wide[n] ?? true;
/* the technician stays in view when the wide first-screen photo is cut square under "Il lavoro" (29 December 2026) */
Object.assign(OVR.focus, { 'svc-serrande-negozi-ai': '72% 50%', 'svc-pulizia-fognature-ai': '88% 50%', ...OVR.focus });
Object.assign(DIMS, OVR.dims);
Object.assign(ALT, OVR.alt);
/* A slot that has its own picture in the asset manifest shows it once the file is in the site
   (put there by Media Production/tools/ingest-media.js); until then it keeps the photo it had. */
const pick = (n, fallback) => DIMS[n] && require('fs').existsSync(require('path').join(__dirname, '..', 'public', 'assets', 'photos', n + '.webp')) ? n : fallback;
for (const slug of DIS_SUBS) HERO[slug] = pick(`svc-${slug}-4-ai`, pick(`svc-${slug}-4`, null));
HERO.derattizzazione = HERO.derattizzazione || 'svc-disinfestazione-lavoro-2-ai';
HERO['muffe-ozono'] = HERO['muffe-ozono'] || 'real-ozono-generatore';
/* No AI line under pictures any more: the client asked for it to go (2026-12-09). */
const AI_NOTE = '';

/* The smaller copies made by scripts/photo-sizes.js, when they exist: the browser picks the one it needs.
   A first-screen photo fills about half a wide screen; a card about a third.
   SLOTS (2026-12-22): how wide the small ones really are, so a phone does not fetch a full-screen photo for them. */
const PHOTOS = require('path').join(__dirname, '..', 'public', 'assets', 'photos');
const { SIZES } = require('./photo-widths.js');
const SLOTS = {
  thumb: '88px',
  card: '(min-width: 900px) 260px, 50vw', /* .svc-cards: four in a row, two on a phone */
  tile: '(min-width: 900px) 260px, (min-width: 600px) 33vw, 50vw' /* .tiles */
};
const srcset = (n, w, eager, slotName) => {
  const fs = require('fs');
  const sizes = SIZES.filter(size => fs.existsSync(require('path').join(PHOTOS, `w${size}`, n + '.webp')));
  if (!sizes.length) return '';
  /* a picture in a small slot never needs the big copies: 88 px three times over is 264, half a phone 645 (speed, 2026-12-27) */
  const most = { thumb: 320, card: 800, tile: 800 }[slotName];
  if (most && sizes.includes(most)) return ` srcset="${sizes.filter(size => size <= most).map(size => `/assets/photos/w${size}/${n}.webp ${size}w`).join(', ')}" sizes="${SLOTS[slotName]}"`;
  /* a 1200 px original is hardly sharper than its 1024 px copy and weighs twice as much: phones get the copy */
  const full = sizes.includes(1024) && w <= 1280 ? [] : [`/assets/photos/${n}.webp ${w}w`];
  const list = [...sizes.map(size => `/assets/photos/w${size}/${n}.webp ${size}w`), ...full].join(', ');
  const slot = SLOTS[slotName] || (eager ? '(min-width: 900px) 50vw, 100vw' : '(min-width: 1000px) 33vw, (min-width: 600px) 50vw, 100vw');
  return ` srcset="${list}" sizes="${slot}"`;
};

const img = (n, { cls = '', eager = false, alt, slot = cls } = {}) => {
  if (!DIMS[n]) throw new Error('unknown photo: ' + n);
  const [w, h] = DIMS[n];
  return `<img${cls ? ` class="${cls}"` : ''} src="assets/photos/${n}.webp"${srcset(n, w, eager, slot)} alt="${esc(alt !== undefined ? alt : ALT[n] || '')}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${OVR.focus[n] ? ` style="object-position:${OVR.focus[n]}"` : ''}>`;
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
/* Speed (2026-12-22): a phone gets a copy 960 px wide, a third to a half of the weight, when public/assets/video/phone/
   has it. After changing a film, make its copy again:
   ffmpeg -i <film>.mp4 -an -vf scale=960:-2:flags=lanczos -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -movflags +faststart phone/<film>.mp4 */
const phoneFilm = file => require('fs').existsSync(require('path').join(LOOPS, 'phone', `${file}.mp4`)) ? `phone/${file}` : file;
const heroFilm = (slug, film = `${slug}-it`, poster = `${slug}-poster-it`, alt = '') => `<div class="hero-blend" aria-hidden="true">
          <div class="film-frame" style="--poster:url('/assets/photos/${slug}-hero-poster-it.webp');--poster-phone:url('/assets/photos/${poster}.webp')">
            <picture class="hero-still"><source media="(max-width: 719px)" srcset="/assets/photos/${poster}.webp"><img src="/assets/photos/${slug}-hero-poster-it.webp" alt="${esc(alt)}" width="960" height="720" fetchpriority="high" decoding="async"></picture>
            <video muted loop playsinline preload="none" tabindex="-1" width="960" height="720" data-autoplay>
              <source media="(max-width: 719px)" src="assets/video/${phoneFilm(film)}.mp4" type="video/mp4">
              <source src="assets/video/${slug}-hero-it.mp4" type="video/mp4">
            </video>
          </div>
        </div>`;

/* The photo in the first screen of the Sanificazione e disinfestazione pages, in the place of the film: the job itself,
   done by a technician (Rexhino, 19 December 2026: the 3D films stay on the home page and on the other trades).
   SHOT_FOCUS: the point to keep in view, [wide screens, phones]. */
const SHOT_FOCUS = {
  'real-ozono-generatore': ['50% 35%', '50% 38%'], 'svc-vespe-calabroni-4-ai': ['50% 30%', '50% 30%'],
  'svc-pulci-zecche-acari-4': ['62% 50%', '60% 50%'], 'svc-tarli-derrate-4': ['55% 50%', '50% 60%'],
  /* the pictures of 20 December 2026: the technician's back with the logo stays in view */
  'svc-derattizzazione-4-ai': ['45% 50%', '45% 45%'], 'svc-blatte-scarafaggi-4-ai': ['60% 50%', '60% 55%'],
  'svc-formiche-insetti-striscianti-4-ai': ['65% 40%', '60% 35%'], 'svc-insetti-volanti-4-ai': ['40% 40%', '40% 40%'],
  'svc-cimici-dei-letti-4-ai': ['35% 45%', '35% 40%'], 'svc-pulci-zecche-acari-4-ai': ['45% 50%', '40% 45%'],
  'svc-tarli-derrate-4-ai': ['60% 50%', '60% 50%'], 'svc-muffe-ozono-4-ai': ['50% 35%', '45% 35%'],
  'svc-serrande-negozi-ai': ['68% 50%', '66% 50%'], 'svc-pulizia-fognature-ai': ['78% 50%', '74% 50%']
};
/* A service whose first-screen photo also has its film (public/assets/video/<slug>-shot-loop.mp4, Media Production,
   20 December 2026): the same scene, a few seconds of the technician at work, played forward then back so it loops
   without a jump. Silent, no controls, hidden from screen readers like the trade films; it starts by itself once
   the page has loaded and stays on the photo for a visitor who asked for less motion or to save data (lib/enhance.js).
   The photo is its poster and stays under it, so nothing moves before the film is ready. */
const LOOPS = require('path').join(__dirname, '..', 'public', 'assets', 'video');
const heroShot = slug => {
  const n = HERO[slug];
  if (!n) return '';
  const [wide, phone] = SHOT_FOCUS[n] || ['50% 50%', '50% 50%'];
  const loop = require('fs').existsSync(require('path').join(LOOPS, `${slug}-shot-loop.mp4`))
    ? `\n          <video muted loop playsinline preload="none" tabindex="-1" aria-hidden="true" width="1280" height="720" poster="/assets/photos/${n}.webp" data-autoplay>${phoneFilm(`${slug}-shot-loop`) === `${slug}-shot-loop` ? '' : `<source media="(max-width: 719px)" src="/assets/video/phone/${slug}-shot-loop.mp4" type="video/mp4">`}<source src="/assets/video/${slug}-shot-loop.mp4" type="video/mp4"></video>`
    : '';
  return `<div class="hero-shot" style="--focus:${wide};--focus-phone:${phone}">${img(n, { eager: true }).replace(/ style="[^"]*"/, '')}${loop}</div>`;
};

/* A link with a photo above its name: the list of trades on the home page, "other trades" on trade pages. */
const tile = (href, n, title, sub = '') => `<li><a class="tile" href="${href}"><span class="shot">${img(n, { alt: '', slot: 'tile' })}</span><span class="what">${title}</span>${sub ? `<span class="who">${sub}</span>` : ''}</a></li>`;
/* A service card (2026-12-09): the photo with the trade's icon on it (and the AI line when the picture is
   generated), the name, one line of what it fixes, and one action at the bottom. Urgent trades call;
   booked services ask on WhatsApp, never "call now" (website rules: a booked service is never an emergency).
   The card's upper part opens the service page. */
const TEL = 'tel:+390280889678';
const card = ({ href, n, title, sub = '', icon = '', booked = false, wa = '', pos = '', more = 'Vedi il servizio', alt = '' }) => {
  /* no photo (the "Non sai chi serve?" card): a dark frame with the icon large, so the grid keeps its rhythm */
  if (!n) {
    return `<li class="svc-card svc-card-ask"><a class="svc-main" href="${href}"><span class="shot shot-blank"><span class="ic" aria-hidden="true"><i class="ph-duotone ph-${icon} ph"></i></span></span><span class="what">${title}</span>${sub ? `<span class="who">${sub}</span>` : ''}<span class="more">${more}<i class="ph-duotone ph-caret-right ph" aria-hidden="true"></i></span></a><a class="svc-act svc-act-wa" href="${wa}"><i class="ph-duotone ph-whatsapp-logo ph" aria-hidden="true"></i>Scrivici<span class="vh"> su WhatsApp</span></a></li>`;
  }
  let pic = img(n, { alt, slot: 'card' }); /* the home page describes its photos (2026-12-24) */
  if (pos && !/ style="/.test(pic)) pic = pic.replace('<img ', `<img style="object-position:${pos}" `);
  const action = booked
    ? `<a class="svc-act svc-act-wa" href="${wa}"><i class="ph-duotone ph-whatsapp-logo ph" aria-hidden="true"></i>Scrivici<span class="vh"> su WhatsApp per ${title}</span></a>`
    : `<a class="svc-act" href="${TEL}"><i class="ph-duotone ph-phone ph" aria-hidden="true"></i>Chiama<span class="vh"> per ${title}, 02 8088 9678</span></a>`;
  /* the photo stays clean; the trade's icon stands next to its name (2026-12-09, third pass) */
  return `<li class="svc-card"><a class="svc-main" href="${href}"><span class="shot">${pic}</span><span class="svc-head">${icon ? `<span class="ic" aria-hidden="true"><i class="ph-duotone ph-${icon} ph"></i></span>` : ''}<span class="what">${title}</span></span>${sub ? `<span class="who">${sub}</span>` : ''}</a><span class="svc-foot">${action}<a class="more" href="${href}">${more}<i class="ph-duotone ph-caret-right ph" aria-hidden="true"></i><span class="vh">: ${title}</span></a></span></li>`;
};
const EXTRA_TILES = [['sanificazione-ozono/', 'ozono-macchina-ai', 'Sanificazione a ozono', 'Case, uffici e veicoli, su appuntamento'], ['videoassistenza/', 'video-hero-v4-ai', 'Videoassistenza', 'Un tecnico guarda il guasto con te']];

/* One icon per trade, all in the same colour (website rules: never a different colour per service). */
const TRADE_ICON = {
  idraulico: 'drop', elettricista: 'lightning', 'fabbro-serramenti': 'key', spurghi: 'toilet',
  disinfestazione: 'bug', derattizzazione: 'topo', 'blatte-scarafaggi': 'blatta', 'formiche-insetti-striscianti': 'formica', 'insetti-volanti': 'zanzara',
  'vespe-calabroni': 'vespa', 'cimici-dei-letti': 'bed', 'pulci-zecche-acari': 'paw-print', 'tarli-derrate': 'grains', 'muffe-ozono': 'wall', climatizzazione: 'snowflake', 'carpenteria-metallica': 'hammer', sgombero: 'package', 'batteria-auto': 'car-battery',
  'serrande-negozi': 'storefront', 'pulizia-fognature': 'waves'
};
/* The animals Phosphor does not have (its "mouse" is a computer's), drawn in its Duotone style: a 256 grid, 16 px
   round strokes, the body filled at a quarter of the same colour (2026-12-19). */
const ANIMALS = {
  topo: [`M76 196c-14-54 24-96 76-96 40 0 68 32 88 68 8 14 2 28-14 28z`,
    `<path d="M76 196c-14-54 24-96 76-96 40 0 68 32 88 68 8 14 2 28-14 28z"/><path d="M80 196H56a36 36 0 0 1-36-36c0-28 32-32 32-56a24 24 0 0 0-24-24"/><circle cx="160" cy="88" r="28"/><circle cx="196" cy="152" r="10" class="dot"/><path d="M116 196v20M180 196v20"/>`],
  blatta: [`M128 84c-34 0-48 30-48 68s18 80 48 80 48-42 48-80-14-68-48-68z`,
    `<path d="M128 84c-34 0-48 30-48 68s18 80 48 80 48-42 48-80-14-68-48-68z"/><path d="M128 84v148M100 84a28 28 0 0 1 56 0M112 60C108 40 92 24 68 24M144 60c4-20 20-36 44-36M84 116L44 92M80 156H32M86 196l-38 28M172 116l40-24M176 156h48M170 196l38 28"/>`],
  formica: [`M128 148c-24 0-36 20-36 42s14 42 36 42 36-20 36-42-12-42-36-42z`,
    `<circle cx="128" cy="60" r="24"/><ellipse cx="128" cy="116" rx="16" ry="32"/><path d="M128 148c-24 0-36 20-36 42s14 42 36 42 36-20 36-42-12-42-36-42z"/><path d="M114 38L92 16M142 38l22-22M112 108L68 92 48 60M112 120H60l-32 20M114 134l-42 22-20 44M144 108l44-16 20-32M144 120h52l32 20M142 134l42 22 20 44"/>`],
  zanzara: [`M116 104C76 96 36 132 28 176c40 8 76-20 88-64zM140 104c40-8 80 28 88 72-40 8-76-20-88-64z`,
    `<circle cx="128" cy="72" r="14"/><path d="M128 58V16M128 92v140"/><path d="M116 104C76 96 36 132 28 176c40 8 76-20 88-64zM140 104c40-8 80 28 88 72-40 8-76-20-88-64z"/><path d="M114 84L72 68 52 24M142 84l42-16 20-44"/>`],
  vespa: [`M100 128h56c10 40-6 76-28 108-22-32-38-68-28-108z`,
    `<circle cx="128" cy="52" r="20"/><path d="M108 100a20 20 0 0 1 40 0v28h-40z"/><path d="M100 128h56c10 40-6 76-28 108-22-32-38-68-28-108zM97 160h62M106 192h44"/><path d="M106 100C68 60 24 72 20 100c-4 30 48 36 84 18M150 100c38-40 82-28 86 0 4 30-48 36-84 18M116 34l-16-18M140 34l16-18"/>`]
};
const ic = name => ANIMALS[name]
  ? `<span class="ic ic-pest" aria-hidden="true"><svg class="ph" viewBox="0 0 256 256" focusable="false"><path class="tint" d="${ANIMALS[name][0]}"/>${ANIMALS[name][1]}</svg></span>`
  : `<span class="ic" aria-hidden="true"><i class="ph-duotone ph-${name} ph"></i></span>`;

module.exports = { DIMS, ALT, HERO, SHOTS, EXTRA_TILES, TRADE_ICON, ic, img, photo, film, heroFilm, heroShot, SHOT_FOCUS, tile, card, isAI, pick, srcset };
