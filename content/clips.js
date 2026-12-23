/* "Guarda come interveniamo." (2026-12-23): the four spoken videos of the home page, between the service cards and the
   ozone panel. Four stills in a row (two by two on a phone); a tap opens the video large, with sound, and the call
   button beside it (lib/enhance.js, clips()). Without scripts the still is a link to the video itself.

   Each one needs, before the section shows at all (a missing file or text keeps the whole section off the page):
   - public/assets/video/clip-<id>.mp4        720 x 1280, with its sound:
     ffmpeg -i <original>.mp4 -vf scale=720:-2:flags=lanczos -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart clip-<id>.mp4
   - public/assets/photos/clip-<id>.webp      600 x 1066, the technician at work or arriving, no subtitles on it
     clip-salvavita is not the whole film: the burnt socket (6.9 to 10.9 s) is out, because the line above the section
     says to leave the house and call 112. The breaker shot runs slower under the words "salta ancora" to cover it.
   - desc: what is seen and said, for people who cannot see or hear it (its English in content/en/strings.json) */
const fs = require('fs');
const path = require('path');

const CLIPS = [
  { id: 'rubinetto', title: 'Il rubinetto è a secco', trade: 'Idraulico', time: '0:28', href: '/servizi/idraulico', desc: 
    'Una donna apre il rubinetto della cucina e non esce acqua. Arriva l’idraulico di Emergenza Risolta e chiede se manca solo in cucina o in tutta casa. Controlla che i rubinetti sotto il lavandino siano aperti, svita il filtro, che spesso è pieno di calcare, e alla fine cambia la cartuccia del miscelatore. L’acqua torna a scorrere.' },
  { id: 'salvavita', title: 'Salta il salvavita', trade: 'Elettricista', time: '0:35', href: '/servizi/elettricista', desc: 
    'È sera e in cucina va via la luce. Qualcuno riarma il salvavita, che salta ancora. Una donna chiama Emergenza Risolta e risponde una persona. Arrivano due tecnici: prima guardano il guasto, poi dicono il prezzo. Controllano il quadro elettrico e sostituiscono una presa. La luce torna, e dopo il lavoro c’è sempre la fattura.' },
  { id: 'porta', title: 'Chiuso fuori casa', trade: 'Fabbro e serramenti', time: '0:44', href: '/servizi/fabbro-serramenti', desc: 
    'Un uomo esce con la spazzatura e la porta si chiude: le chiavi sono dentro. Un tecnico spiega di non forzarla e di mandare un messaggio WhatsApp. L’uomo scrive e riceve la risposta: «Tranquillo, non forzare la porta. Arriviamo». Un fabbro di Emergenza Risolta lavora sulla serratura e apre la porta.' },
  { id: 'batteria', title: 'L’auto non parte', trade: 'Batteria auto', time: '0:27', href: '/servizi/batteria-auto', desc: 
    'Un uomo gira la chiave, ma l’auto non parte. Chiama Emergenza Risolta e manda la posizione. Il tecnico arriva, apre il cofano e trova la batteria scarica: collega l’avviatore e l’auto riparte. L’uomo ringrazia dal finestrino.' }
];

const ASSETS = path.join(__dirname, '..', 'public', 'assets');
const lacks = c => [
  !fs.existsSync(path.join(ASSETS, 'video', `clip-${c.id}.mp4`)) && 'video',
  !fs.existsSync(path.join(ASSETS, 'photos', `clip-${c.id}.webp`)) && 'still',
  !c.desc && 'description'
].filter(Boolean);

const icon = n => `<i class="ph-duotone ph-${n} ph" aria-hidden="true"></i>`;

const card = (c, M) => `        <li><a class="clip" href="/assets/video/clip-${c.id}.mp4" data-clip="${c.id}">
          <span class="shot"><img src="/assets/photos/clip-${c.id}.webp"${M.srcset(`clip-${c.id}`, 600, false, 'card')} alt="" width="600" height="1066" loading="lazy" decoding="async"><span class="clip-time">${icon('play')}<span class="vh">Guarda il video, durata</span> ${c.time}</span></span>
          <span class="what">${c.title}</span>
          <span class="who">${c.trade}</span>
        </a></li>`;

/* data-track: the dashboard's Tocchi shows a call from here as "video" */
const player = c => `
  <dialog class="clip-box dark on-black" id="clip-${c.id}" aria-labelledby="clip-${c.id}-t" data-track="video">
    <div class="clip-in">
      <button class="clip-close" type="button" aria-label="Chiudi il video" autofocus>${icon('x')}</button>
      <video controls playsinline preload="none" width="720" height="1280" aria-labelledby="clip-${c.id}-t" aria-describedby="clip-${c.id}-d"><source src="/assets/video/clip-${c.id}.mp4" type="video/mp4"></video>
      <div class="clip-side">
        <p class="clip-trade">${c.trade}</p>
        <h3 id="clip-${c.id}-t">${c.title}</h3>
        <p class="vh" id="clip-${c.id}-d">${c.desc}</p>
        <a class="btn btn-call" href="tel:+390280889678">${icon('phone')}<span class="verb">Chiama</span> <span class="num">02 8088 9678</span></a>
        <a class="btn btn-line" href="${c.href}">Vedi il servizio</a>
      </div>
    </div>
  </dialog>`;

/* The section's HTML, or nothing while something is missing. */
module.exports = M => {
  const waiting = CLIPS.map(c => [c.id, lacks(c)]).filter(([, l]) => l.length);
  if (waiting.length) {
    console.log('home videos: not shown yet. Missing: ' + waiting.map(([id, l]) => `${id} (${l.join(', ')})`).join('; '));
    return '';
  }
  return `<!-- 2c. The four spoken videos: content/clips.js -->
  <section class="section" aria-labelledby="h-clips">
    <div class="wrap">
      <h2 id="h-clips">Guarda come interveniamo.</h2>
      <p class="lead" style="margin-top: var(--s3)">Quattro emergenze, raccontate in meno di un minuto.</p>
      <ul class="clips">
${CLIPS.map(c => card(c, M)).join('\n')}
      </ul>
      <p class="small clips-note">Video realizzati con IA</p>
    </div>
  </section>${CLIPS.map(player).join('')}

`;
};
