/* Instruction drawings (2026-12-09): one set of line pictures for the steps a visitor follows while waiting,
   and for "Come funziona". One style for all: a 120 × 120 grid, 3 px strokes with round ends in the text colour
   (currentColor, so the same drawing works on white and on black), one accent colour per picture, and a red
   "no" sign for what must not be done. Drawn by hand as SVG: no clip art, no generated images.
   Used by content/generate.js (service pages) and by the components (Come funziona, guide cards). */

/* stroke attributes: ink(w) for lines, inkF(w) for a shape that has its own fill */
const inkF = (w = 3) => `stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const ink = (w = 3) => `${inkF(w)} fill="none"`;
const BLUE = '#1A73E8', BLUE_T = '#D2E3FC', AMBER = '#E8A100', AMBER_T = '#FEEFC3', GREEN = '#188038', GREEN_T = '#CEEAD6', RED = '#C5221F', GREY_T = '#E8EAED', WA = '#25D366';

/* the red "no" sign, bottom right */
const NO = `<g><circle cx="92" cy="90" r="18" fill="#fff" stroke="${RED}" stroke-width="5"/><path d="M79.3 102.7 104.7 77.3" stroke="${RED}" stroke-width="5" stroke-linecap="round"/></g>`;
/* a green tick in a circle, bottom right */
const OK = `<g><circle cx="92" cy="90" r="18" fill="${GREEN}"/><path d="M83 90.5 89.5 97 101.5 84" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>`;
const drop = (x, y, s = 1, fill = BLUE) => `<path d="M${x} ${y - 9 * s}c0 0-${6 * s} ${7 * s}-${6 * s} ${11 * s}a${6 * s} ${6 * s} 0 0 0 ${12 * s} 0c0-${4 * s}-${6 * s}-${11 * s}-${6 * s}-${11 * s}z" fill="${fill}"/>`;
/* a phone, as in several steps */
const phone = (x = 34, y = 18, w = 44, h = 80) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" ${ink()}/><path d="M${x + w / 2 - 6} ${y + h - 8}h12" ${ink()}/>`;

const PICTOS = {
  /* ---- water ---- */
  'valvola': `<path d="M10 64h34M76 64h34M10 76h34M76 76h34" ${ink()}/><rect x="44" y="56" width="32" height="28" rx="4" fill="${BLUE_T}" ${inkF()}/><path d="M60 56V40" ${ink()}/><path d="M42 34l36 10" ${ink(5)}/><path d="M84 22a26 26 0 0 1 8 18" ${ink()}/><path d="M86 38l6 4 4-7" ${ink()}/>${drop(26, 96, 0.8)}`,
  'quadro-bagnato': `<rect x="20" y="30" width="58" height="72" rx="4" ${ink()}/><path d="M30 48h38M30 64h38M30 80h38" ${ink()}/><path d="M34 42v12M44 42v12M54 42v12M34 58v12M44 58v12M54 58v12" ${ink(2.5)}/>${drop(36, 18, 0.7)}${drop(56, 12, 0.7)}${drop(70, 22, 0.6)}${NO}`,
  'scarico-no': `<path d="M14 58h76c0 18-12 30-38 30S14 76 14 58z" ${ink()}/><path d="M44 88v12h16V88" ${ink()}/><path d="M30 58V36a10 10 0 0 1 20 0v4" ${ink()}/>${drop(50, 50, 0.7)}${NO}`,
  /* ---- power ---- */
  'presa-no': `<rect x="12" y="22" width="64" height="64" rx="14" ${ink()}/><rect x="22" y="40" width="44" height="28" rx="14" ${ink(2.5)}/><circle cx="32" cy="54" r="3.5" fill="currentColor"/><circle cx="44" cy="54" r="3.5" fill="currentColor"/><circle cx="56" cy="54" r="3.5" fill="currentColor"/><path d="M76 70c8 2 12 8 12 16" ${ink()}/><path d="M86 86l-6 6M88 86l2 8M88 86l8 2" ${ink(2.5)}/><path d="M34 100l8-12 2 8 8-12" fill="none" stroke="${AMBER}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${NO}`,
  'interruttore-giu': `<rect x="26" y="18" width="48" height="84" rx="6" ${ink()}/><rect x="38" y="34" width="24" height="52" rx="4" fill="${AMBER_T}" ${inkF()}/><rect x="42" y="60" width="16" height="22" rx="3" fill="currentColor"/><path d="M92 40v34" ${ink()}/><path d="M84 66l8 9 8-9" ${ink()}/><path d="M86 18c-4 6 4 8 0 14M98 14c-4 6 4 8 0 14" fill="none" stroke="#9AA0A6" stroke-width="3" stroke-linecap="round"/>`,
  /* ---- locks ---- */
  'porta-no': `<rect x="20" y="12" width="56" height="96" rx="4" ${ink()}/><circle cx="64" cy="62" r="4" fill="currentColor"/><rect x="58" y="72" width="12" height="16" rx="2" ${ink()}/><path d="M80 36a22 22 0 0 1 0 30" ${ink()}/><path d="M78 62l3 6 6-3" ${ink()}/>${NO}`,
  'foto-whatsapp': `${phone(18, 14, 50, 88)}<rect x="26" y="26" width="34" height="54" rx="2" fill="${GREY_T}"/><circle cx="43" cy="53" r="8" ${ink()}/><path d="M35 41h6l2-4h8" ${ink(2.5)}/><path d="M78 30h28a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H92l-10 9v-9h-4a6 6 0 0 1-6-6V36a6 6 0 0 1 6-6z" fill="${WA}"/><path d="M84 45l5 5 9-9" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  'foto-stanze': `${phone(18, 14, 50, 88)}<rect x="26" y="26" width="34" height="54" rx="2" fill="${GREY_T}"/><path d="M28 72l10-14 8 9 5-6 8 11" ${ink(2.5)}/><circle cx="50" cy="38" r="4" fill="${AMBER}"/><path d="M78 30h28a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H92l-10 9v-9h-4a6 6 0 0 1-6-6V36a6 6 0 0 1 6-6z" fill="${WA}"/><path d="M84 45l5 5 9-9" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  /* ---- drains ---- */
  'wc-no': `<path d="M26 22h22v34H26z" ${ink()}/><path d="M18 56h52c0 16-10 26-26 26h-8l-2 18h26" ${ink()}/><path d="M48 82l4 18" ${ink()}/>${drop(62, 40, 0.7)}${NO}`,
  'tombino-no': `<ellipse cx="52" cy="62" rx="40" ry="18" ${ink()}/><path d="M24 56l56 12M20 64l56 12M32 50l52 10" ${ink(2.5)}/><path d="M40 40c0-10 8-16 16-16" ${ink()}/><path d="M50 22l6 2-2 6" ${ink()}/>${NO}`,
  'lontano': `<path d="M60 22l32 56H28z" fill="${AMBER_T}" ${inkF()}/><path d="M60 42v18" ${ink(4)}/><circle cx="60" cy="69" r="2.8" fill="currentColor"/><circle cx="14" cy="66" r="6" ${ink()}/><path d="M14 72v16M7 79h14M14 88l-5 12M14 88l5 12" ${ink()}/><ellipse cx="104" cy="92" rx="8" ry="7" fill="currentColor"/><circle cx="94" cy="80" r="3.5" fill="currentColor"/><circle cx="101" cy="75" r="3.5" fill="currentColor"/><circle cx="109" cy="75" r="3.5" fill="currentColor"/><circle cx="115" cy="81" r="3.5" fill="currentColor"/><path d="M30 104h-10M20 104l5-5M20 104l5 5M88 106h10M98 106l-5-5M98 106l-5 5" ${ink()}/>`,
  /* ---- tyres ---- */
  'quattro-frecce': `<path d="M18 58l8-22h68l8 22v26H18z" ${ink()}/><path d="M18 84v12h14V84M88 84v12h14V84" ${ink()}/><path d="M28 58h64" ${ink()}/><path d="M60 34l9 15H51z" fill="${RED}"/><path d="M60 38l5 8h-10z" fill="#fff"/><path d="M22 66h12v8H22zM86 66h12v8H86z" fill="${AMBER}"/><path d="M14 66l-6-4M14 74l-6 4M106 66l6-4M106 74l6 4" fill="none" stroke="${AMBER}" stroke-width="3" stroke-linecap="round"/>`,
  'giubbotto': `<path d="M40 16l20 14 20-14 18 12-6 30v46H28V58l-6-30z" fill="${AMBER_T}" ${inkF()}/><path d="M60 30v74" ${ink()}/><path d="M28 70h64M28 86h64" fill="none" stroke="#B0B6BD" stroke-width="7"/><path d="M28 70h64M28 86h64" ${ink(1.5)}/>`,
  /* ---- pests ---- */
  'nido-no': `<path d="M52 14v12" ${ink()}/><path d="M52 26c-20 0-30 16-30 34s12 34 30 34 30-16 30-34-10-34-30-34z" fill="${AMBER_T}" ${inkF()}/><path d="M26 46h52M23 62h58M28 78h48" ${ink(2.5)}/><ellipse cx="52" cy="70" rx="6" ry="7" fill="currentColor"/><g fill="${AMBER}"><ellipse cx="14" cy="30" rx="5" ry="3"/><ellipse cx="94" cy="30" rx="5" ry="3"/><ellipse cx="102" cy="54" rx="5" ry="3"/></g>${NO}`,
  /* ---- cooling ---- */
  'telecomando': `<rect x="12" y="20" width="62" height="24" rx="6" ${ink()}/><path d="M22 36h42" ${ink(2.5)}/><rect x="62" y="48" width="30" height="58" rx="8" ${ink()}/><circle cx="77" cy="64" r="8" fill="${RED}"/><path d="M77 59v5" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><path d="M72 80h10M72 90h10" ${ink(2.5)}/><path d="M52 56a14 14 0 0 1 4-8M44 62a24 24 0 0 1 6-14" ${ink(2.5)}/>`,
  'secchio': `<rect x="14" y="16" width="80" height="26" rx="6" ${ink()}/><path d="M24 34h60" ${ink(2.5)}/>${drop(48, 56, 0.6)}${drop(60, 66, 0.6)}<path d="M30 76h48l-6 30H36z" fill="${BLUE_T}" ${inkF()}/><path d="M30 76c0-10 48-10 48 0" ${ink()}/>`,
  /* ---- metalwork ---- */
  'struttura-instabile': `<path d="M14 100h92" ${ink()}/><path d="M24 100L40 30M40 30l44 10M84 40L68 100" ${ink()}/><path d="M34 54l42 8M30 74l42 8" ${ink(2.5)}/><path d="M90 20l16 28H74z" fill="${AMBER}"/><path d="M90 28v10" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="90" cy="43" r="1.8" fill="#fff"/>`,
  'saldatura-no': `<path d="M16 76l40-40" ${ink(6)}/><path d="M56 36l10-10 8 8-10 10z" ${ink()}/><path d="M66 46l8 8" ${ink()}/><g stroke="${AMBER}" stroke-width="3" stroke-linecap="round"><path d="M80 60l8 8M84 54l12-2M78 66l2 12"/></g><path d="M10 102h56" ${ink()}/>${NO}`,
  /* ---- clearance ---- */
  'oggetti-valore': `<path d="M14 50h72v50H14z" ${ink()}/><path d="M14 50l10-16h52l10 16" ${ink()}/><rect x="26" y="20" width="28" height="36" rx="2" fill="#fff" ${inkF()}/><path d="M32 30h16M32 38h16M32 46h10" ${ink(2.5)}/><circle cx="66" cy="36" r="7" ${ink()}/><path d="M66 43v14M66 50h6" ${ink()}/>${OK}`,
  /* ---- Come funziona ---- */
  'chiami-scrivi': `${phone(38, 14, 44, 84)}<path d="M46 38h28a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H60l-8 7v-7h-6a4 4 0 0 1-4-4V42a4 4 0 0 1 4-4z" fill="${RED}"/><path d="M24 40a30 30 0 0 0 0 30M14 32a44 44 0 0 0 0 46M96 40a30 30 0 0 1 0 30M106 32a44 44 0 0 1 0 46" ${ink()}/>`,
  'chi-mandiamo': `<path d="M8 60h104" ${ink()}/><rect x="10" y="46" width="28" height="28" rx="6" ${ink()}/><rect x="82" y="46" width="28" height="28" rx="6" ${ink()}/><rect x="42" y="38" width="36" height="44" rx="8" fill="${BLUE}"/>${drop(60, 64, 1, '#fff')}<path d="M19 66l5-8h-3l5-8" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"/><circle cx="92" cy="58" r="4" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M95 61l7 7" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>`,
  'risolto': `<path d="M14 56l46-36 46 36" ${ink()}/><path d="M24 50v52h72V50" ${ink()}/><rect x="36" y="64" width="22" height="38" ${ink()}/>${OK}`,
  /* ---- the five steps of a call ---- */
  'prezzo-prima': `<rect x="16" y="18" width="66" height="80" rx="8" ${ink()}/><path d="M64 42a18 18 0 1 0 0 32" ${ink(4)}/><path d="M30 53h24M30 63h24" ${ink(4)}/>${OK}`,
  'decidi': `<rect x="14" y="20" width="76" height="34" rx="10" fill="${GREEN}"/><path d="M30 37l8 8 14-15" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M62 37h16" stroke="#fff" stroke-width="5" stroke-linecap="round"/><rect x="14" y="66" width="76" height="34" rx="10" ${ink()}/><path d="M32 76l14 14M46 76 32 90" ${ink(4)}/><path d="M62 83h16" ${ink(4)}/><path d="M100 30l10 7-10 7" ${ink()}/>`,
  'fattura': `<path d="M24 12h56v90l-7-5-7 5-7-5-7 5-7-5-7 5-7-5-7 5z" ${ink()}/><path d="M36 32h32M36 44h32M36 56h20" ${ink(2.5)}/><path d="M36 74h18" ${ink(4)}/>${OK}`,
  'sopralluogo': `<path d="M10 56l38-30 38 30" ${ink()}/><path d="M18 50v46h60V50" ${ink()}/><circle cx="74" cy="70" r="16" fill="${BLUE_T}" ${inkF()}/><path d="M86 82l16 16" ${ink(5)}/>`,
  'preventivo': `<rect x="18" y="14" width="62" height="86" rx="6" ${ink()}/><path d="M30 32h38M30 44h38M30 56h24" ${ink(2.5)}/><path d="M60 72a10 10 0 1 0 0 16M44 78h12M44 84h12" ${ink(3)}/>${OK}`,
};

/* The drawing for each "while you wait" step of a service page, in the order of content/trades.js. */
const STEP_PICTOS = {
  idraulico: ['valvola', 'quadro-bagnato', 'scarico-no'],
  elettricista: ['quadro-bagnato', 'presa-no'],
  'fabbro-serramenti': ['porta-no', 'foto-whatsapp'],
  spurghi: ['wc-no', 'tombino-no', 'lontano'],
  'cambio-gomma': ['quattro-frecce', 'giubbotto'],
  disinfestazione: ['lontano', 'nido-no'],
  climatizzazione: ['telecomando', 'secchio', 'interruttore-giu'],
  'carpenteria-metallica': ['struttura-instabile', 'saldatura-no', 'foto-whatsapp'],
  sgombero: ['oggetti-valore', 'foto-stanze'],
};

/* The drawing for each of the five steps "Dalla chiamata alla fattura" (urgent trades, and booked ones). */
const FLOW_PICTOS = ['chiami-scrivi', 'chi-mandiamo', 'prezzo-prima', 'decidi', 'fattura'];
const FLOW_PICTOS_PLANNED = ['chiami-scrivi', 'sopralluogo', 'preventivo', 'decidi', 'fattura'];

const picto = (name, label = '') => {
  if (!PICTOS[name]) throw new Error('unknown picture: ' + name);
  return `<svg class="picto" viewBox="0 0 120 120" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} focusable="false">${PICTOS[name]}</svg>`;
};

module.exports = { PICTOS, STEP_PICTOS, FLOW_PICTOS, FLOW_PICTOS_PLANNED, picto };
