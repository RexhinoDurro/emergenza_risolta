/* The Google Ads landing pages (2026-12-19), one per service, at /lp/<service>; one for the whole
   Sanificazione e disinfestazione campaign, at /lp/sanificazione-disinfestazione?servizio=<ad group> (see below).
   Asked for in the Google Ads review of 18 December 2026: every ad sent people to the full website, with 84 links,
   about 13 phone screens and no short form. A landing page has one job: a call, a WhatsApp message or a call back.
   - No menu, no footer links but the legal ones, no blog, no "Come funziona" band: nothing to wander off to
     (components/LandingShell.jsx is the shell).
   - The headline says what the ad says: the service page's own headline, so the ads and the site agree.
   - One red action at a time: the big call button on the first screen; the bar at the foot (and the header's button on
     wide screens) comes only when that button has scrolled away (lib/enhance.js, html.lp-past).
   - Order (second version, 19 December 2026, after research; DESIGN.md "Seventeenth round"): first screen with the fee of
     this hour, three promises, the visitor's case (each row calls or writes), the price, the work, while you wait,
     questions, the call-back form (name, phone, one free box) beside the company's data.
   - Hidden from Google (noindex, not in the sitemap) and from the menu: only the ads link here.
   - A form sent here reaches the dashboard's Richieste as "Google Ads · <service>" (form "annuncio"),
     with the ad's utm_campaign and Google's click id when the address carries them (lib/enhance.js).
   Every sentence comes from the service pages (content/trades.js, content/disinfestazione.js, generate.js);
   nothing here is a new fact. */

const PEST = require('./pest-page.js');
const { WORK } = require('./original.js');
const BATTERY = require('./batteria.js');

module.exports = function landingPages({ faq, M, P, T, TRADES, SUBS, NEW, AUTO, feeTable, warning, privacyCheck, fText, waUrl }) {
  const icon = n => `<i class="ph-duotone ph-${n} ph" aria-hidden="true"></i>`;
  const callBtn = xl => `<a class="btn btn-call${xl ? ' btn-xl' : ''}" href="tel:+390280889678">${icon('phone')}<span class="verb">Chiama</span> <span class="num">02 8088 9678</span></a>`;
  const waBtn = (href, label) => `<a class="btn btn-wa" href="${href}">${icon('whatsapp-logo')}${label}</a>`;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

  /* Three promises under the first screen, in the site's own words. */
  const POINTS = {
    urgent: [['phone-call', 'Risponde una persona, giorno e notte'], ['tag', 'Uscita fissa, da € 61 IVA inclusa'], ['receipt', 'Sempre la fattura']],
    booked: [['calendar-check', 'Chiami o scrivi, e fissiamo il giorno'], ['tag', 'Uscita fissa, da € 61 IVA inclusa'], ['receipt', 'Sempre la fattura']],
    planned: [['house', 'Prima il sopralluogo e il preventivo'], ['seal-check', 'Il lavoro lo approvi prima'], ['receipt', 'Sempre la fattura']],
    ozone: [['clock', 'Su appuntamento'], ['wind', 'Generatore Ozocid 400 e tecnico formato IWM'], ['receipt', 'Sempre la fattura']]
  };

  /* The visitor's case. For a trade: [icon, 'chiama' or 'foto'] for each of its rows in content/trades.js, in order, with
     other words only where the row needs them here. Where there may be fire the row says to leave and call 112 first. */
  const HOW = {
    idraulico: [['drop', 'chiama'], ['toilet', 'chiama'], ['waves', 'chiama'], ['wrench', 'foto', 'Mandaci una foto del rubinetto.'], ['thermometer-cold', 'chiama'], ['bathtub', 'foto']],
    elettricista: [['lightning-slash', 'chiama'], ['fire', 'chiama', 'Senti odore di bruciato o vedi fumo? Prima esci e chiama il 112.', 'Cortocircuito'], ['circuitry', 'foto', 'Mandaci una foto del quadro.'], ['certificate', 'foto']],
    'fabbro-serramenti': [['door', 'chiama'], ['key', 'chiama'], ['storefront', 'chiama'], ['garage', 'chiama'], ['frame-corners', 'foto', 'Mandaci una foto e dicci quanti sono.'], ['vault', 'foto']],
    spurghi: [['toilet', 'chiama'], ['drop', 'chiama'], ['wind', 'foto'], ['sparkle', 'foto']],
    climatizzazione: [['snowflake', 'chiama'], ['drop', 'chiama'], ['gauge', 'foto'], ['sparkle', 'foto'], ['plus-circle', 'foto']],
    'carpenteria-metallica': [['wrench', 'foto', 'Mandaci una foto e dicci dove si trova.'], ['lightning', 'foto'], ['ruler', 'foto'], ['stairs', 'foto'], ['garage', 'foto'], ['hammer', 'foto']],
    sgombero: [['house-line', 'foto'], ['package', 'foto'], ['couch', 'foto'], ['storefront', 'foto'], ['broom', 'foto']],
    disinfestazione: [['vespa', 'chiama'], ['blatta', 'foto'], ['bed', 'foto'], ['topo', 'chiama'], ['wind', 'foto']],
    'apertura-auto': [['car', 'chiama'], ['key', 'chiama'], ['suitcase', 'chiama']],
    'batteria-auto': [['car', 'chiama'], ['headlights', 'chiama'], ['battery-warning-vertical', 'foto']],
    'serrande-negozi': [['storefront', 'chiama'], ['storefront', 'chiama'], ['storefront', 'chiama', 'Non passarci sotto. Dicci se è manuale o elettrica.'], ['storefront', 'foto'], ['key', 'chiama'], ['storefront', 'foto']],
    'pulizia-fognature': [['waves', 'chiama'], ['drop', 'chiama'], ['toilet', 'chiama'], ['wind', 'foto'], ['toilet', 'foto'], ['sparkle', 'foto']]
  };
  const casesOf = (key, rows) => PEST.CASES[key] || (HOW[key] && rows.map(([what, tell], i) => {
    const [ic, how, otherTell, otherWhat] = HOW[key][i];
    return [ic, otherWhat || what, otherTell || tell, how];
  }));
  const CASES_H2 = { urgent: 'Cosa è successo? Tocca il tuo caso.', booked: 'Cosa ti serve? Tocca il tuo caso.', planned: 'Cosa c’è da svuotare? Tocca il tuo caso.', ozone: 'Dove serve? Tocca il tuo caso.' };

  /* The work: for a trade its two photographs and what it does (content/original.js, WORK); for a pest the steps of that
     job and its photo (content/pest-page.js, WORK); for ozone the four steps of its page. */
  const DOES = {
    idraulico: [3, 1, 4, 5, 6, 0], elettricista: [0, 1, 2, 3], 'fabbro-serramenti': [0, 1, 2, 3, 7, 5], spurghi: [0, 1, 3, 2],
    climatizzazione: [0, 1, 2, 6, 3, 5]
  };
  const workOf = (key, own) => {
    const w = own || WORK[key];
    if (PEST.WORK[key]) {
      const p = PEST.WORK[key], near = p.photo || M.pick(`svc-${key}-5-ai`, M.pick(`svc-${key}-5`, ''));
      return { h2: p.h2, steps: p.steps, photos: near ? [[near, p.caption || '']] : [] };
    }
    if (!w) return null;
    const does = w.groups ? [...w.groups[0][1].slice(0, 3), ...w.groups[1][1].slice(0, 3)] : DOES[key] ? DOES[key].map(i => w.scope[i]) : w.scope.slice(0, 6);
    return { h2: 'Cosa facciamo.', does, photos: (M.SHOTS[key] || []).map((n, i) => [n, w.shots[i][0]]) };
  };
  const OZONE_WORK = {
    h2: 'Come si svolge, in quattro passi.',
    steps: [['Ambienti liberi.', 'Durante la generazione di ozono non restano dentro persone, animali o piante.'], ['Generatore in funzione.', 'Il tecnico posiziona il generatore, imposta il timer e chiude l’ambiente.'], ['Controllo dell’ozono.', 'A fine trattamento controlliamo la concentrazione di ozono nell’ambiente.'], ['Rientro.', 'Si arieggia, e quando il tecnico ha verificato la sicurezza torni a usare gli ambienti.']],
    photos: [[require('./media').pick('ozono-attesa-ai', 'ozono-sicurezza-ai'), 'Durante il trattamento la stanza resta chiusa e vuota.']]
  };

  /* The questions the page has not answered yet: the price has its own section. No link but a phone number. */
  const ZONE = 'A Milano e in tutti i 133 comuni della provincia.';
  const plainLinks = a => a.replace(/ ?<a href="(?!tel:)[^"]*">[^<]*<\/a>\.?/g, '');
  const questionsOf = list => (list || []).filter(([q, a]) => a !== 'PRICE' && !/^Quanto costa/.test(q)).map(([q, a]) => [q, a === 'ZONE' ? ZONE : plainLinks(a)]);
  const priceAnswer = list => { const q = (list || []).find(([q]) => /^Quanto costa/.test(q)); return q && q[1] !== 'PRICE' ? q[1] : ''; };

  /* One entry per landing page: the service page's words, its photo and how it is booked. */
  const fromTrade = t => ({
    key: t.slug, name: t.name, h1: t.h1, lead: t.lead, wa: t.wa, cases: casesOf(t.slug, t.rows), work: t.slug === 'disinfestazione' ? null : workOf(t.slug, t.work),
    questions: questionsOf(t.faq), priceNote: priceAnswer(t.faq), pest: !!t.parent || t.slug === 'disinfestazione', steps: t.steps, pictos: t.pictos || P.STEP_PICTOS[t.slug],
    nowTitle: t.nowTitle, warning: t.warning, priceH2: t.priceH2, planned: !!t.planned,
    kind: t.planned ? 'planned' : t.bookable ? 'booked' : 'urgent',
    photo: M.HERO[t.slug], icon: M.TRADE_ICON[t.slug] || 'wrench',
    /* the dashboard's trade: the trades are its own, the pest pages are "Disinfestazione" */
    trade: t.desk || t.parent || t.slug,
    waLabel: t.waLabel || 'Manda una foto su WhatsApp'
  });
  const LANDINGS = [
    ...TRADES.filter(t => t.slug !== 'disinfestazione').map(fromTrade),
    ...NEW.map(fromTrade),
    {
      key: 'apertura-auto', name: AUTO.name, h1: 'Apertura auto a Milano, giorno e notte.',
      lead: 'Chiavi chiuse in macchina, perse o nel bagagliaio? Ti raggiungiamo dove si trova l’auto e la apriamo senza forzarla. Il prezzo del lavoro lo senti sul posto, prima di iniziare.',
      wa: AUTO.wa, cases: casesOf('apertura-auto', AUTO.rows), questions: questionsOf(AUTO.faq), kind: 'urgent', framed: true, priceH2: 'Per l’apertura auto paghi l’uscita, da € 61 a € 122. Il lavoro lo approvi prima.',
      steps: ['Non rompere il vetro e non forzare la portiera: il danno costa più dell’apertura.', 'Tieni pronto un documento d’identità: prima di riconsegnarti l’auto controlliamo i documenti.', 'Mandaci su WhatsApp la posizione e il modello dell’auto.'],
      pictos: ['porta-no', 'oggetti-valore', 'foto-whatsapp'], nowTitle: 'Mentre aspetti, tre cose.',
      warning: 'Bambino o animale chiuso in auto, soprattutto al caldo? Chiama subito il <a href="tel:112">112</a>.',
      photo: 'svc-apertura-auto-v1-ai', icon: 'car', trade: '', waLabel: 'Manda la posizione su WhatsApp'
    },
    /* Batteria auto: the one service with a fixed price, the call-out included (`fixed`). The ad promises that price
       word for word, so it takes the place of the fee of this hour and of the fee table. */
    {
      key: BATTERY.slug, name: BATTERY.name, h1: BATTERY.h1, lead: BATTERY.lead, wa: BATTERY.wa, waLabel: BATTERY.waLabel,
      cases: casesOf(BATTERY.slug, BATTERY.rows), work: workOf(BATTERY.slug), change: BATTERY.change, questions: questionsOf(BATTERY.faq), kind: 'urgent', fixed: BATTERY,
      points: [['phone-call', 'Risponde una persona, giorno e notte'], ['tag', 'Prezzo fisso secondo l’orario, uscita compresa'], ['receipt', 'Sempre la fattura']],
      steps: BATTERY.steps, pictos: BATTERY.pictos, nowTitle: BATTERY.nowTitle, warning: BATTERY.warning, priceH2: BATTERY.priceH2,
      photo: M.HERO[BATTERY.slug], icon: M.TRADE_ICON[BATTERY.slug], trade: ''
    }
  ];

  /* Sanificazione e disinfestazione (2026-12-19): one page for the whole Google Ads campaign, whose ad groups are
     the nine pest-control services and ozone. /lp/sanificazione-disinfestazione?servizio=<key> shows that ad group's
     headline, list and safety steps (app/lp/sanificazione-disinfestazione/page.jsx picks it on the server), and a
     form sent from it carries the ad group's name to the dashboard. Without ?servizio, or with an unknown one,
     the page speaks of the whole group. The old /lp/<service> addresses come here (next.config.mjs). */
  const hub = TRADES.find(t => t.slug === 'disinfestazione');
  const GROUP_LANDINGS = [
    { ...fromTrade(hub), lead: 'Per case, condomini, uffici e negozi. Ci dici cosa hai visto e dove, e ti spieghiamo come interveniamo.' },
    ...SUBS.map(fromTrade),
    {
      key: 'sanificazione-ozono', name: 'Sanificazione a ozono', h1: 'Sanificazione a ozono a Milano, su appuntamento.',
      lead: 'Contro cattivi odori, muffe e contaminazione microbica, in case, uffici, locali e veicoli.',
      wa: 'Ciao, vorrei una sanificazione a ozono. Zona: … Ambiente o veicolo: …', kind: 'ozone',
      cases: PEST.CASES['muffe-ozono'], work: OZONE_WORK,
      questions: [
        ['Dopo quanto tempo posso rientrare?', 'Quando il tecnico ha controllato la concentrazione di ozono e verificato la sicurezza.'],
        ['Cosa fare contro l’odore di fumo in casa?', 'Il trattamento con ozono interviene sugli odori persistenti negli ambienti interni, come quelli di fumo, cucina e animali domestici.'],
        ['In quali zone lavorate?', ZONE]
      ],
      photo: 'real-ozono-finestra', icon: 'wind', trade: '', waLabel: 'Manda le foto su WhatsApp'
    }
  ];

  /* The point of the photo to keep in view: [wide screens, phones]. The pest photos have theirs in content/media.js. */
  const LP_FOCUS = { 'svc-apertura-auto-v1-ai': ['50% 50%', '50% 62%'], 'svc-batteria-auto-ai': ['72% 50%', '50% 42%'] };

  const feeLine = () => `<p class="fee-now lp-fee">
          <span class="amount" data-fee-now>Uscita da € 61,00 IVA inclusa</span>
          <span><span data-fee-when>Il costo cambia con l’orario.</span></span>
        </p>`;
  const fixedLine = b => `<p class="fee-now lp-fee">
          <span class="amount">${b.PRICE}</span>
          <span>${b.included}</span>
        </p>`;
  /* On a phone only the first sentence, so the call button stays high on the first screen. */
  const lead = text => {
    const m = /^(.+?[.?!]) (.+)$/.exec(text);
    return m ? `${m[1]} <span class="lp-more">${m[2]}</span>` : text;
  };
  const section = (id, h2, inner, cls = '') => `<section class="section${cls ? ' ' + cls : ''}" id="${id}" aria-labelledby="h-${id}">
    <div class="wrap">
      <h2 id="h-${id}">${h2}</h2>
      ${inner}
    </div>
  </section>`;

  /* A case is a link: it calls, or opens WhatsApp with the case already written. */
  const caseRow = ([, what, tell, how]) => {
    const call = how === 'chiama';
    const href = call ? 'tel:+390280889678' : waUrl(`Ciao, ho bisogno di un intervento: ${what}. Zona: …`);
    return `<li><a class="case" href="${href}"><span class="what">${what}</span><span class="tell">${tell}</span><span class="act ${call ? 'act-call' : 'act-photo'}">${call ? 'Chiama' : 'Scrivi'}</span></a></li>`;
  };
  const list = rows => `<ul class="rows cases">
${rows.map(c => '          ' + caseRow(c)).join('\n')}
        </ul>`;
  const caseLists = all => {
    const call = all.filter(c => c[3] === 'chiama'), write = all.filter(c => c[3] !== 'chiama');
    if (!call.length || !write.length) return `<div class="case-one">${list(all)}</div>`;
    return `<div class="case-groups">
        <div><h3>Urgente: chiama</h3>
        ${list(call)}</div>
        <div><h3>Può aspettare: scrivi</h3>
        ${list(write)}</div>
      </div>`;
  };

  const page = l => {
    const wa = waUrl(l.wa);
    const urgent = l.kind === 'urgent';
    const fee = urgent || l.kind === 'booked';
    const [wide, phone] = M.SHOT_FOCUS[l.photo] || LP_FOCUS[l.photo] || ['50% 50%', '50% 50%'];
    const sections = [];

    /* 1. The first screen: the job, what the ad said, the fee of this hour, the call */
    sections.push(`<section class="page-hero dark on-black lp-hero${l.framed ? ' lp-framed' : ''}" aria-labelledby="h-hero">
    <div class="wrap">
      <div class="lp-shot" style="--focus:${wide};--focus-phone:${phone}">${M.img(l.photo, { eager: true }).replace(/ style="[^"]*"/, '').replace(/ sizes="[^"]*"/, ' sizes="(min-width: 720px) 56vw, 80vw"')}</div>
      <div class="lp-words">
        <h1 id="h-hero">${l.h1}</h1>
        <p class="lead">${lead(l.lead)}</p>
        ${l.fixed ? fixedLine(l.fixed) : fee ? feeLine() : ''}
        <div class="actions" data-first-actions>
          ${callBtn(true)}
          ${waBtn(wa, l.waLabel)}
        </div>
        <p class="lp-callback"><a href="#richiamami">${icon('phone-incoming')}Non puoi parlare? Ti richiamiamo noi</a></p>
      </div>
    </div>
  </section>`);

    /* 2. Three promises: a slim strip */
    sections.push(`<section class="promises" aria-label="Cosa ti garantiamo">
    <ul class="wrap">
${(l.points || POINTS[l.kind]).map(([ic, text]) => `      <li>${M.ic(ic)}<span>${text}</span></li>`).join('\n')}
    </ul>
  </section>`);

    /* While you wait: the safety steps, and who rings the bell. Where somebody can get hurt it comes before the cases. */
    const steps = (l.steps || []).map((s, i) => [(l.pictos || [])[i] || 'chiami-scrivi', s]);
    if (urgent) steps.push(['chi-mandiamo', 'Ti diciamo chi arriva e quando. Ha la divisa nera con il logo Emergenza Risolta.']);
    const now = l.steps ? section('now', l.nowTitle, `<ul class="step-cards lp-steps n${steps.length}">
${steps.map(([pic, s]) => `        <li><span class="step-pic">${P.picto(pic)}</span><p>${s}</p></li>`).join('\n')}
      </ul>
      ${l.warning ? warning(l.warning) : ''}`) : '';
    const danger = l.pest && l.warning;
    if (danger) sections.push(now);

    /* 3. The visitor's case */
    if (l.cases) sections.push(section('casi', l.pest && urgent ? 'Cosa vedi? Tocca il tuo caso.' : CASES_H2[l.kind], `${caseLists(l.cases)}
      <p class="booked">Non trovi il tuo caso? Chiama lo stesso: <a class="fig" href="tel:+390280889678">02 8088 9678</a>.</p>`));

    /* 4. What it costs: the one warm band */
    if (l.fixed) sections.push(`<section class="band" id="prezzi" aria-labelledby="h-prezzi">
    <div class="wrap">
      <h2 id="h-prezzi">${l.priceH2}</h2>
      <p class="lead lp-price-lead">${l.fixed.PRICE}</p>
      <div class="price-grid">
        <div>
          ${l.fixed.table()}
        </div>
        <ol class="job-steps">
${l.fixed.know.map(([a, b]) => `          <li><strong>${a}</strong> ${b}</li>`).join('\n')}
        </ol>
      </div>
    </div>
  </section>`);
    else if (l.priceH2) sections.push(`<section class="band" id="prezzi" aria-labelledby="h-prezzi">
    <div class="wrap">
      <h2 id="h-prezzi">${l.planned ? 'Prima il sopralluogo, poi decidi tu.' : 'Prima il prezzo, poi il lavoro.'}</h2>
      <p class="lead lp-price-lead">${l.planned ? l.priceNote : l.kind === 'booked' && l.priceNote ? l.priceH2 : 'Paghi l’uscita, da € 61 a € 122. Il lavoro solo se dici sì.'}</p>
      ${l.planned ? `<ol class="job-steps n3 lp-three">
        <li><strong>Il sopralluogo.</strong> Vediamo gli ambienti e cosa c’è da portare via.</li>
        <li><strong>Il preventivo.</strong> Ti diamo il prezzo prima di iniziare.</li>
        <li><strong>Il lavoro.</strong> Senza il tuo sì non si inizia.</li>
      </ol>` : `<div class="price-grid">
        <div>
          ${feeTable()}
        </div>
        <ol class="job-steps">
          <li><strong>Il tecnico arriva.</strong> Guarda il problema. Questo è l’uscita.</li>
          <li><strong>Ti dice quanto costa il lavoro.</strong> Al telefono non lo diciamo: ogni caso è diverso.</li>
          <li><strong>Decidi tu.</strong> Senza il tuo sì non si inizia. Fattura sempre.</li>
        </ol>
      </div>`}
    </div>
  </section>`);

    /* 5. The work */
    if (l.work) {
      const w = l.work;
      const pics = w.photos.map(([n, cap]) => M.photo(n, cap, 'crop')).join('\n          ');
      const words = w.steps
        ? `<ol class="job-steps${pics ? '' : ` n${w.steps.length}`}">
${w.steps.map(([a, b]) => `          <li><strong>${a}</strong> ${b}</li>`).join('\n')}
        </ol>`
        : `<ul class="lp-does">
${w.does.map(x => `          <li>${icon('check')}<span>${x}</span></li>`).join('\n')}
        </ul>`;
      sections.push(section('lavoro', w.h2, pics ? `<div class="lp-work${w.photos.length > 1 ? ' two' : ''}">
        ${words}
        <div class="lp-pics">
          ${pics}
        </div>
      </div>` : `<div class="job">${words}</div>`));
    }

    /* 5b. Batteria auto: the change of the battery (2026-12-29) */
    if (l.change) sections.push(section(l.change.id, l.change.h2, `<div class="lp-work two">
        <ol class="job-steps">
${l.change.steps.map(([a, b]) => `          <li><strong>${a}</strong> ${b}</li>`).join('\n')}
        </ol>
        <div class="lp-pics">
          ${l.change.photos.map(([n, cap]) => M.photo(n, cap, 'crop')).join('\n          ')}
        </div>
      </div>`));

    /* 6. While you wait */
    if (now && !danger) sections.push(now);

    /* 7. The questions left */
    if (l.questions && l.questions.length) sections.push(section('faq', 'Altre domande.', faq(l.questions), 'faq-split'));

    /* 8. The end: call, or leave the number. Beside the form, who we are. */
    sections.push(`<section class="lp-end" id="richiamami" aria-labelledby="h-richiamami">
    <div class="wrap">
      <div class="dark on-black lp-end-words">
        <h2 id="h-richiamami">Non puoi parlare? Ti richiamiamo noi.</h2>
        <p class="lead">${urgent ? 'Se è un’emergenza in corso, chiama: è il modo più veloce.' : 'Ti richiamiamo per fissare il giorno.'}</p>
        <div class="actions">${callBtn(false)}</div>
        <ul class="lp-who">
          <li>${M.ic('buildings')}<span><strong>Emergenza Risolta SRL</strong> P.IVA 14625640967</span></li>
          <li>${M.ic('map-pin')}<span><strong>Via Gaetano Negri 8, Milano</strong> Lavoriamo in città e in tutti i 133 comuni della provincia</span></li>
        </ul>
      </div>
      <div class="lp-card">
        <div class="error-summary" data-error-summary tabindex="-1" role="alert" hidden>
          <h3>Controlla questi campi</h3>
          <ul></ul>
        </div>
        <form class="form" id="lp-form" method="post" data-validate novalidate data-request="annuncio" data-ad-group="${esc(l.name)}"${l.trade ? ` data-trade="${l.trade}"` : ''}>
          ${fText('nome', 'Nome', { required: true, error: 'Scrivi il tuo nome', auto: 'name' })}
          ${fText('telefono', 'Telefono', { required: true, error: 'Scrivi il numero a cui richiamarti', type: 'tel', auto: 'tel' })}
          <div class="field">
            <label for="problema">Cosa serve e dove <span class="optional">(facoltativo)</span></label>
            <textarea class="textarea lp-textarea" id="problema" name="problema" aria-describedby="problema-hint"></textarea>
            <span class="hint" id="problema-hint">Ad esempio il problema e la tua zona.</span>
          </div>
          ${privacyCheck('lp')}
          <div class="hp" aria-hidden="true"><label>Sito web <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
          ${process.env.NEXT_PUBLIC_REQUESTS_URL ? '' : `<p class="small" data-not-connected>${T('Modulo non ancora collegato: in questa bozza non invia nulla.')}</p>`}
          <div><button class="btn btn-ink lp-submit" type="submit">${icon('phone-incoming')}Richiamami</button></div>
          <p class="form-fail" data-form-fail role="alert" hidden></p>
        </form>
        <p class="form-done" data-form-done tabindex="-1" role="status" hidden>Richiesta inviata: ti richiamiamo noi. Se è urgente chiama ora il <a class="fig" href="tel:+390280889678">02 8088 9678</a>.</p>
      </div>
    </div>
  </section>`);

    return {
      slug: `lp/${l.key}`,
      title: `${l.name} a Milano: chiama o scrivi, 02 8088 9678 | Emergenza Risolta`,
      desc: `${l.h1} ${l.lead}`.replace(/<[^>]+>/g, ''),
      wa, noindex: true, shell: 'landing', adGroup: l.name,
      html: `\n  ${sections.join('\n\n  ')}\n`
    };
  };

  const [first, ...rest] = GROUP_LANDINGS.map(l => ({ key: l.key, ...page(l) }));
  const pick = ({ title, desc, wa, adGroup, html }) => ({ title, desc, wa, adGroup, html });
  const group = {
    ...first, key: undefined, slug: 'lp/sanificazione-disinfestazione',
    variants: Object.fromEntries([first, ...rest].map(v => [v.key, pick(v)]))
  };
  delete group.key;
  return [...LANDINGS.map(page), group];
};

/* The ad groups of the Sanificazione e disinfestazione campaign, for next.config.mjs (the old addresses). */
module.exports.GROUP_KEYS = ['disinfestazione', 'derattizzazione', 'blatte-scarafaggi', 'formiche-insetti-striscianti', 'insetti-volanti',
  'vespe-calabroni', 'cimici-dei-letti', 'pulci-zecche-acari', 'tarli-derrate', 'muffe-ozono', 'sanificazione-ozono'];
