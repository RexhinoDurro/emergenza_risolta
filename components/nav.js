/* The links of the header and the footer, in one place. */
export const TEL_HREF = 'tel:+390280889678';
export const TEL_SHOWN = '02 8088 9678';

export const URGENT = [
  ['/servizi/idraulico', 'Idraulico'],
  ['/servizi/elettricista', 'Elettricista'],
  ['/servizi/fabbro-serramenti', 'Fabbro e serramenti'],
  ['/servizi/spurghi', 'Spurghi'],
  ['/servizi/sanificazione-disinfestazione', 'Sanificazione e disinfestazione'],
  ['/servizi/climatizzazione', 'Climatizzazione'],
  ['/servizi/carpenteria-metallica', 'Carpenteria metallica'],
  ['/servizi/sgombero', 'Sgombero']
];
/* Sanificazione e disinfestazione (2026-12-19): the hub and the pest-control pages under it (content/generate.js, GROUP).
   The names are those of content/disinfestazione.js. Ozone, the main service, is part of the hub since 22 December 2026
   (#ozono), and comes first. */
const G = '/servizi/sanificazione-disinfestazione';
export const GROUP = [
  [`${G}#ozono`, 'Sanificazione a ozono'],
  [`${G}/derattizzazione`, 'Derattizzazione'],
  [`${G}/blatte-scarafaggi`, 'Blatte e scarafaggi'],
  [`${G}/formiche-insetti-striscianti`, 'Formiche e insetti striscianti'],
  [`${G}/insetti-volanti`, 'Zanzare, mosche e insetti volanti'],
  [`${G}/vespe-calabroni`, 'Vespe e calabroni'],
  [`${G}/cimici-dei-letti`, 'Cimici dei letti'],
  [`${G}/pulci-zecche-acari`, 'Pulci, zecche e acari'],
  [`${G}/tarli-derrate`, 'Tarli e infestanti delle derrate']
];
export const MAIN = [
  ['/pronto-intervento', 'Pronto intervento'],
  ['/prezzi', 'Prezzi'],
  ['/zone-servite', 'Zone servite'],
  ['/chi-siamo', 'Chi siamo'],
  ['/contatti', 'Contatti']
];

/* The phone menu starts from what has happened, not from the name of a trade.
   Ozone first and set apart, the main service (the client, 22 December 2026): [address, name, icon, 'main', line]. */
export const MENU = [
  ['Cosa è successo?', [
    [G, 'Sanificazione a ozono', 'wind', 'main', 'Muffa e cattivi odori. Anche vespe, topi e insetti'],
    ['/servizi/idraulico', 'Perde acqua', 'drop'],
    ['/servizi/fabbro-serramenti', 'Chiuso fuori casa', 'key'],
    ['/servizi/elettricista', 'Salta la corrente', 'lightning'],
    ['/servizi/spurghi', 'WC o scarico intasato', 'toilet'],
    ['/servizi/sgombero', 'Casa o cantina da svuotare', 'package'],
    ['/servizi/apertura-auto', 'Chiavi chiuse in macchina', 'car'],
    ['/servizi/batteria-auto', 'L’auto non parte', 'car-battery'],
    ['/pronto-intervento', 'Cosa fare subito, mentre aspetti', 'first-aid']
  ]],
  /* folded: one line in the menu until it is opened, so the ten pages do not push everything else down */
  ['Sanificazione e disinfestazione', [[G, 'Tutti i servizi'], ...GROUP], 'fold'],
  ['Servizi', [
    ['/servizi', 'Tutti gli otto mestieri'],
    ['/videoassistenza', 'Videoassistenza']
  ]],
  ['Emergenza Risolta', MAIN.slice(1)]
];

/* The footer lists the trades in its own order. */
const byHref = Object.fromEntries(URGENT);
/* the address of a trade by its slug (the dashboard's): disinfestazione is the hub */
export const tradeHref = slug => (slug === 'disinfestazione' ? G : `/servizi/${slug}`);
export const FOOTER = [
  ['Servizi', [...['idraulico', 'elettricista', 'fabbro-serramenti', 'spurghi', 'climatizzazione', 'carpenteria-metallica', 'disinfestazione', 'sgombero'].map(s => [tradeHref(s), byHref[tradeHref(s)]]), ['/servizi/apertura-auto', 'Apertura auto'], ['/servizi/batteria-auto', 'Batteria auto'], ['/videoassistenza', 'Videoassistenza']], 'wide'],
  /* the ozone page is in this group, so it is listed once (2026-12-20: the "Su appuntamento" column repeated it) */
  ['Sanificazione e disinfestazione', GROUP],
  ['Aiuto', [
    ['/pronto-intervento', 'Pronto intervento: cosa fare subito'],
    ['/guide', 'Guide: cosa fare se…'],
    ['/prezzi', 'Prezzi'],
    ['/zone-servite', 'Zone servite'],
    ['/contatti', 'Contatti']
  ]],
  ['Azienda', [
    ['/chi-siamo', 'Chi siamo'],
    ['/lavora-con-noi', 'Lavora con noi'],
    ['/news', 'News'],
    ['/blog', 'Blog'],
    ['/recensioni', 'Recensioni']
  ]],
  ['Legale', [
    ['/privacy', 'Privacy'],
    ['/cookie', 'Cookie'],
    ['/videoassistenza/termini', 'Termini videoassistenza'],
    ['/accessibilita', 'Accessibilità'],
    ['/cookie#preferenze', 'Preferenze cookie']
  ]]
];

/* ---------- English (2026-12-09): the same links for the /en/ pages ---------- */
export const URGENT_EN = [
  ['/en/services/plumber', 'Plumber'],
  ['/en/services/electrician', 'Electrician'],
  ['/en/services/locksmith-windows-doors', 'Locksmith, windows and doors'],
  ['/en/services/drain-cleaning', 'Drain cleaning'],
  ['/en/services/pest-control', 'Pest control'],
  ['/en/services/air-conditioning', 'Air conditioning'],
  ['/en/services/metalwork-welding', 'Metalwork'],
  ['/en/services/property-clearance', 'Property clearance']
];
export const BOOKED_EN = [
  ['/en/services/pest-control#ozono', 'Ozone sanitising'],
  ['/en/video-assistance', 'Video assistance']
];
export const MENU_EN = [
  ['What happened?', [
    ['/en/services/pest-control', 'Ozone sanitising', 'wind', 'main', 'Mould and bad smells. Also wasps, rats and insects'],
    ['/en/services/plumber', 'Water leaking', 'drop'],
    ['/en/services/locksmith-windows-doors', 'Locked out', 'key'],
    ['/en/services/electrician', 'Power keeps tripping', 'lightning'],
    ['/en/services/drain-cleaning', 'Toilet or drain blocked', 'toilet'],
    ['/en/services/property-clearance', 'House or cellar to clear', 'package'],
    ['/en/services/car-unlocking', 'Keys locked in the car', 'car'],
    ['/en/services/car-battery', 'Car won’t start', 'car-battery'],
    ['/en/emergency', 'What to do now, while you wait', 'first-aid']
  ]],
  ['Services', [
    ['/en/services', 'All eight trades'],
    ...BOOKED_EN
  ]],
  ['Emergenza Risolta', [
    ['/en/prices', 'Prices'],
    ['/en/areas-served', 'Areas served'],
    ['/en/about', 'About us'],
    ['/en/contact', 'Contact']
  ]]
];
export const FOOTER_EN = [
  ['Services', [...URGENT_EN, ['/en/services/car-unlocking', 'Car unlocking'], ['/en/services/car-battery', 'Car battery']], 'wide'],
  ['By appointment', BOOKED_EN],
  ['Help', [
    ['/en/emergency', 'Emergency: what to do now'],
    ['/en/prices', 'Prices'],
    ['/en/areas-served', 'Areas served'],
    ['/en/contact', 'Contact']
  ]],
  ['Company', [
    ['/en/about', 'About us'],
    ['/en/work-with-us', 'Work with us'],
    ['/en/news', 'News'],
    ['/blog', 'Blog (Italian)'],
    ['/en/reviews', 'Reviews']
  ]],
  ['Legal', [
    ['/en/privacy', 'Privacy'],
    ['/en/cookies', 'Cookies'],
    ['/en/video-assistance/terms', 'Video assistance terms'],
    ['/en/accessibility', 'Accessibility'],
    ['/en/cookies#preferenze', 'Cookie preferences']
  ]]
];
