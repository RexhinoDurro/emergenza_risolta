/* The links of the header and the footer, in one place. */
export const TEL_HREF = 'tel:+390280889678';
export const TEL_SHOWN = '02 8088 9678';

export const URGENT = [
  ['/servizi/idraulico', 'Idraulico'],
  ['/servizi/elettricista', 'Elettricista'],
  ['/servizi/fabbro-serramenti', 'Fabbro e serramenti'],
  ['/servizi/spurghi', 'Spurghi'],
  ['/servizi/cambio-gomma', 'Cambio gomma'],
  ['/servizi/disinfestazione', 'Disinfestazione'],
  ['/servizi/climatizzazione', 'Climatizzazione'],
  ['/servizi/carpenteria-metallica', 'Carpenteria metallica'],
  ['/servizi/sgombero', 'Sgombero']
];
export const BOOKED = [
  ['/sanificazione-ozono', 'Sanificazione a ozono'],
  ['/videoassistenza', 'Videoassistenza']
];
export const MAIN = [
  ['/pronto-intervento', 'Pronto intervento'],
  ['/prezzi', 'Prezzi'],
  ['/zone-servite', 'Zone servite'],
  ['/chi-siamo', 'Chi siamo'],
  ['/contatti', 'Contatti']
];

/* The phone menu starts from what has happened, not from the name of a trade. */
export const MENU = [
  ['Cosa è successo?', [
    ['/servizi/idraulico', 'Perde acqua', 'drop'],
    ['/servizi/fabbro-serramenti', 'Chiuso fuori casa', 'key'],
    ['/servizi/elettricista', 'Salta la corrente', 'lightning'],
    ['/servizi/spurghi', 'WC o scarico intasato', 'toilet'],
    ['/servizi/cambio-gomma', 'Gomma forata', 'tire'],
    ['/servizi/disinfestazione', 'Vespe, topi, insetti', 'bug'],
    ['/pronto-intervento', 'Cosa fare subito, mentre aspetti', 'first-aid']
  ]],
  ['Servizi', [
    ['/servizi', 'Tutti e nove i mestieri'],
    ...BOOKED
  ]],
  ['Emergenza Risolta', MAIN.slice(1)]
];

/* The footer lists the trades in its own order. */
const byHref = Object.fromEntries(URGENT);
export const FOOTER = [
  ['Servizi', ['idraulico', 'elettricista', 'fabbro-serramenti', 'spurghi', 'climatizzazione', 'carpenteria-metallica', 'cambio-gomma', 'disinfestazione', 'sgombero'].map(s => [`/servizi/${s}`, byHref[`/servizi/${s}`]]), 'wide'],
  ['Su appuntamento', BOOKED],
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
