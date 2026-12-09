/* The long logo, upright, for the header (asked for on 2026-12-09: "no longer italic").
   The same letters as the wordmark (public/assets/brand/wordmark-on-dark.svg): EMERGENZA in silver as drawn,
   RISOLTA in red with a white keyline, straightened by skewing it back 12°, and under it a straight
   green-white-red strip in three equal parts, as wide as the word. The slanted long logo, as printed on the
   uniform, stays in logo-long-on-dark.svg for the share picture and the film end card.

   Run:  node scripts/logo-upright.js   (writes public/assets/brand/logo-long-upright-on-dark.svg)       */
const fs = require('fs');
const path = require('path');
const BRAND = path.join(__dirname, '..', 'public', 'assets', 'brand');
const wordmark = fs.readFileSync(path.join(BRAND, 'wordmark-on-dark.svg'), 'utf8');
const paths = [...wordmark.matchAll(/ d="([^"]*)"/g)].map(m => m[1]);
const at = [...wordmark.matchAll(/transform="translate\(([\d.]+) ([\d.]+)\)"/g)].map(m => [+m[1], +m[2]]);
if (paths.length !== 2 || at.length !== 2) throw new Error('the wordmark is expected to hold EMERGENZA and RISOLTA, each placed with translate()');

const SLANT = 12;                       /* RISOLTA is drawn leaning 12°; skewX(+12) stands it up */
const LOGO_RED = '#E41C24', FLAG_GREEN = '#0B9444', FLAG_WHITE = '#F6F6F4';
const RISOLTA_X = Number(process.argv[2] || 0);     /* nudge, in RISOLTA units, after a visual check */
const EMERGENZA_X = Number(process.argv[3] || 0);
const W = 300;                          /* strip width in RISOLTA units: the upright word spans 300, like EMERGENZA */
const VIEW = process.argv[4] || '112 3 312 126';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEW}" role="img" aria-label="Emergenza Risolta"><title>Emergenza Risolta</title>`
  + `<defs><linearGradient id="er-silver-up" gradientUnits="userSpaceOnUse" x1="0" y1="-32" x2="0" y2="0"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.5" stop-color="#DADDE2"/><stop offset="0.64" stop-color="#B4B8C0"/><stop offset="1" stop-color="#EEF0F2"/></linearGradient></defs>`
  + `<path fill="url(#er-silver-up)" transform="translate(${(at[0][0] + EMERGENZA_X).toFixed(2)} ${at[0][1]})" d="${paths[0]}"/>`
  + `<g transform="translate(${(at[1][0] + RISOLTA_X).toFixed(2)} ${at[1][1]})">`
  + `<path fill="${LOGO_RED}" stroke="#FFFFFF" stroke-width="1.5" stroke-linejoin="round" paint-order="stroke" transform="skewX(${SLANT})" d="${paths[1]}"/>`
  + `<rect x="0" y="8" width="${(W / 3).toFixed(2)}" height="16" fill="${FLAG_GREEN}"/>`
  + `<rect x="${(W / 3).toFixed(2)}" y="8" width="${(W / 3).toFixed(2)}" height="16" fill="${FLAG_WHITE}"/>`
  + `<rect x="${(2 * W / 3).toFixed(2)}" y="8" width="${(W / 3).toFixed(2)}" height="16" fill="${LOGO_RED}"/>`
  + `<rect x="0" y="8" width="${W}" height="16" fill="none" stroke="#FFFFFF" stroke-width="1"/>`
  + `</g></svg>`;
fs.writeFileSync(path.join(BRAND, 'logo-long-upright-on-dark.svg'), svg + '\n');
console.log('made: logo-long-upright-on-dark.svg');
