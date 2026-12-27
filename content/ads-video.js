/* The video ads (vertical films with sound): one list, read by the home page, the service pages and the ad pages.
   Nothing of a film loads before a tap: a card is a cover picture and a link; lib/enhance.js, adVideos(), plays the
   film in the card itself, one at a time. Files: public/assets/video/ad-<slug>-it.mp4, public/assets/video/phone/ad-<slug>-it.mp4,
   public/assets/photos/ad-<slug>-poster.webp. To take a film off the site, delete its line here. */
const fs = require('fs');
const path = require('path');

/* slug, title, service shown under it, seconds */
const GROUP = 'servizi/sanificazione-disinfestazione';
const FILMS = [
  ['rubinetto', 'Il rubinetto è a secco', 'Idraulico', 57],
  ['elettricista', 'Salta il salvavita', 'Elettricista', 55],
  ['porta', 'Chiuso fuori casa', 'Fabbro', 45],
  ['caldaia', 'Niente acqua calda', 'Caldaie', 50],
  ['spurghi-wc', 'Il WC è otturato', 'Spurghi', 54],
  ['climatizzazione', 'Il condizionatore non raffredda', 'Climatizzazione', 62],
  ['batteria-auto', 'L’auto non parte', 'Batteria auto', 59],
  ['apertura-auto', 'Le chiavi sono rimaste in macchina', 'Apertura auto', 47],
  ['serranda-negozio', 'La serranda non si alza', 'Serrande negozi', 42],
  ['fognature', 'L’acqua sale in cantina', 'Spurghi e fognature', 59],
  ['vespe', 'Un nido di vespe sul balcone', 'Disinfestazione', 49],
  ['ozono-cimici', 'Cimici nel letto', 'Cimici dei letti', 50],
  ['ozono-muffa', 'Muffa in camera', 'Sanificazione a ozono', 47],
  ['ozono-appartamento', 'Odore di fumo in casa', 'Sanificazione a ozono', 88],
  ['ozono-dentista', 'Ozono nello studio dentistico', 'Sanificazione a ozono', 47],
  ['ozono-dopo-infestanti', 'Ozono dopo la disinfestazione', 'Sanificazione a ozono', 49]
].map(([slug, title, trade, seconds]) => ({ slug, title, trade, seconds }));

/* page address: [the section the films come after, the films in order] */
const PAGES = {
  'servizi/idraulico': ['lavoro', ['rubinetto']],
  'servizi/elettricista': ['lavoro', ['elettricista']],
  'servizi/fabbro-serramenti': ['lavoro', ['porta', 'serranda-negozio']],
  'servizi/spurghi': ['lavoro', ['spurghi-wc', 'fognature']],
  'servizi/climatizzazione': ['lavoro', ['climatizzazione']],
  'servizi/batteria-auto': ['lavoro', ['batteria-auto']],
  'servizi/apertura-auto': ['fix', ['apertura-auto']],
  [`${GROUP}/vespe-calabroni`]: ['lavoro', ['vespe']],
  [`${GROUP}/cimici-dei-letti`]: ['lavoro', ['ozono-cimici']],
  [GROUP]: ['ozono-come', ['ozono-muffa', 'ozono-appartamento', 'ozono-dentista', 'ozono-dopo-infestanti']],
  'lp/idraulico': ['lavoro', ['rubinetto']],
  'lp/elettricista': ['lavoro', ['elettricista']],
  'lp/fabbro-serramenti': ['lavoro', ['porta', 'serranda-negozio']],
  'lp/spurghi': ['lavoro', ['spurghi-wc', 'fognature']],
  'lp/climatizzazione': ['lavoro', ['climatizzazione']],
  'lp/batteria-auto': ['lavoro', ['batteria-auto']],
  'lp/apertura-auto': ['prezzi', ['apertura-auto']],
  'lp/sanificazione-disinfestazione': ['prezzi', ['vespe']],
  'lp/sanificazione-disinfestazione?disinfestazione': ['prezzi', ['vespe']],
  'lp/sanificazione-disinfestazione?vespe-calabroni': ['lavoro', ['vespe']],
  'lp/sanificazione-disinfestazione?cimici-dei-letti': ['lavoro', ['ozono-cimici']],
  'lp/sanificazione-disinfestazione?muffe-ozono': ['lavoro', ['ozono-muffa']],
  'lp/sanificazione-disinfestazione?sanificazione-ozono': ['lavoro', ['ozono-appartamento', 'ozono-dentista', 'ozono-dopo-infestanti']]
};

const PUBLIC = path.join(__dirname, '..', 'public', 'assets');
const has = file => fs.existsSync(path.join(PUBLIC, file));
/* a film whose three files are not all there is left out, so the site never shows an empty card */
const ready = f => ['video/ad-' + f.slug + '-it.mp4', 'video/phone/ad-' + f.slug + '-it.mp4', 'photos/ad-' + f.slug + '-poster.webp']
  .every(file => has(file) || console.warn(`ads-video: ${file} is missing, "${f.slug}" is left out`));
const LIVE = FILMS.filter(ready);

const icon = n => `<i class="ph-duotone ph-${n} ph" aria-hidden="true"></i>`;
const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const TEL = `<a class="btn btn-call" href="tel:+390280889678">${icon('phone')}<span class="verb">Chiama</span> <span class="num">02 8088 9678</span></a>`;

const card = (f, M) => `<li><a class="ad" href="/assets/video/ad-${f.slug}-it.mp4" data-ad data-phone="/assets/video/phone/ad-${f.slug}-it.mp4">
          <span class="ad-pic"><img src="/assets/photos/ad-${f.slug}-poster.webp"${M.srcset(`ad-${f.slug}-poster`, 600, false).replace(/ sizes="[^"]*"/, "")} sizes="(min-width: 400px) 260px, 68vw" alt="" width="600" height="1067" loading="lazy" decoding="async"><span class="ad-play" aria-hidden="true">${icon('play')}</span><span class="ad-time" aria-hidden="true">${clock(f.seconds)}</span></span>
          <span class="ad-title"><span class="vh">Guarda il video:</span> <span data-ad-title>${f.title}</span></span>
          <span class="ad-trade">${f.trade}</span>
        </a></li>`;

const row = (films, M) => `<ul class="ad-row" tabindex="0" aria-label="Video">
        ${films.map(f => card(f, M)).join('\n        ')}
      </ul>`;

function home(M) {
  if (!LIVE.length) return '';
  return `<section class="section ads" id="video" aria-labelledby="h-video-ads">
    <div class="wrap">
      <div class="ads-head">
        <div>
          <h2 id="h-video-ads">Guarda come interveniamo.</h2>
          <p class="lead">Un guasto, una chiamata, un tecnico. Scegli il tuo caso.</p>
        </div>
        <div class="ads-nav" hidden>
          <button type="button" data-ads="-1" aria-label="Video precedenti">${icon('caret-left')}</button>
          <button type="button" data-ads="1" aria-label="Altri video">${icon('caret-right')}</button>
        </div>
      </div>
      ${row(LIVE, M)}
    </div>
  </section>`;
}

/* puts the films of a page after the section PAGES names; `key` is the page's address */
function place(html, key, M) {
  if (!html || !PAGES[key]) return html;
  const [after, slugs] = PAGES[key];
  const films = slugs.map(s => LIVE.find(f => f.slug === s)).filter(Boolean);
  if (!films.length) return html;
  const open = html.search(new RegExp(`<section\\b[^>]*\\bid="${after}"`));
  if (open < 0) throw new Error(`ads-video: no section "${after}" on ${key}`);
  const end = html.indexOf('</section>', open) + '</section>'.length;
  const one = films.length === 1;
  const block = `

  <section class="section ads" id="video-intervento" aria-labelledby="h-video-ads">
    <div class="wrap${one ? ' ads-one' : ''}">
      <div class="ads-words">
        <h2 id="h-video-ads">${one ? 'Guarda un intervento.' : 'Guarda i nostri interventi.'}</h2>
        <p class="lead">Dalla chiamata al lavoro finito, in circa un minuto.</p>
        ${one ? `<div class="actions">${TEL}</div>` : ''}
      </div>
      ${row(films, M)}
    </div>
  </section>`;
  return html.slice(0, end) + block + html.slice(end);
}

module.exports = { home, place, FILMS, PAGES };
