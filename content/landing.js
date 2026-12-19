/* The Google Ads landing pages (2026-12-19), one per service, at /lp/<service>; one for the whole
   Sanificazione e disinfestazione campaign, at /lp/sanificazione-disinfestazione?servizio=<ad group> (see below).
   Asked for in the Google Ads review of 18 December 2026: every ad sent people to the full website, with 84 links,
   about 13 phone screens and no short form. A landing page has one job: a call, a WhatsApp message or a call back.
   - No menu, no footer links but the legal ones, no blog, no "Come funziona" band: nothing to wander off to
     (components/LandingShell.jsx is the shell).
   - The headline says what the ad says: the service page's own headline, so the ads and the site agree.
   - Call and WhatsApp on the first screen and in a bar always on screen on phones; a short call-back form
     (name, phone, town, what happened) for people who cannot talk.
   - Hidden from Google (noindex, not in the sitemap) and from the menu: only the ads link here.
   - A form sent here reaches the dashboard's Richieste as "Google Ads · <service>" (form "annuncio"),
     with the ad's utm_campaign and Google's click id when the address carries them (lib/enhance.js).
   Every sentence comes from the service pages (content/trades.js, content/disinfestazione.js, generate.js);
   nothing here is a new fact. */

module.exports = function landingPages({ M, P, T, TRADES, SUBS, AUTO, feeTable, warning, privacyCheck, fText, waUrl }) {
  const icon = n => `<i class="ph-duotone ph-${n} ph" aria-hidden="true"></i>`;
  const callBtn = xl => `<a class="btn btn-call${xl ? ' btn-xl' : ''}" href="tel:+390280889678">${icon('phone')}<span class="verb">Chiama</span> <span class="num">02 8088 9678</span></a>`;
  const waBtn = (href, label) => `<a class="btn btn-wa" href="${href}">${icon('whatsapp-logo')}${label}</a>`;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

  /* What each kind of service promises, in the site's own words. */
  const POINTS = {
    urgent: [
      ['phone-call', 'Risponde una persona, giorno e notte.', 'Non una segreteria. 24 ore su 24, tutti i giorni.'],
      ['tag', 'Uscita a prezzo fisso.', 'Da <span class="fig">€ 61,00</span> IVA inclusa, a Milano e in tutta la provincia.'],
      ['receipt', 'Il prezzo del lavoro prima di iniziare.', 'Il tecnico te lo dice sul posto, decidi tu. Fattura sempre.']
    ],
    booked: [
      ['clock', 'Su appuntamento.', 'Chiami o scrivi, e fissiamo il giorno.'],
      ['tag', 'Uscita a prezzo fisso.', 'Da <span class="fig">€ 61,00</span> IVA inclusa, a Milano e in tutta la provincia.'],
      ['receipt', 'Il prezzo del lavoro prima di iniziare.', 'Senza il tuo sì non si inizia. Fattura sempre.']
    ],
    planned: [
      ['house', 'Sopralluogo e preventivo.', 'Vediamo gli ambienti e cosa c’è da portare via.'],
      ['seal-check', 'Il lavoro lo approvi prima.', 'Senza il tuo sì non si inizia.'],
      ['receipt', 'Fattura sempre.', 'A Milano e in tutti i 133 comuni della provincia.']
    ],
    ozone: [
      ['clock', 'Su appuntamento.', 'In case, uffici, locali e veicoli.'],
      ['wind', 'Generatore Ozocid 400.', 'E un tecnico formato IWM.'],
      ['receipt', 'Fattura sempre.', 'A Milano e in tutti i 133 comuni della provincia.']
    ]
  };

  /* One entry per landing page: the service page's words, its photo and how it is booked. */
  const fromTrade = t => ({
    key: t.slug, name: t.name, h1: t.h1, lead: t.lead, wa: t.wa, rows: t.rows, steps: t.steps, pictos: t.pictos || P.STEP_PICTOS[t.slug],
    nowTitle: t.nowTitle, warning: t.warning, priceH2: t.priceH2, planned: !!t.planned,
    kind: t.planned ? 'planned' : t.bookable ? 'booked' : 'urgent',
    photo: M.HERO[t.slug], icon: M.TRADE_ICON[t.slug] || 'wrench',
    /* the dashboard's trade: the nine trades are its own, the pest pages are "Disinfestazione" */
    trade: t.parent || t.slug,
    waLabel: t.waLabel || 'Manda una foto su WhatsApp'
  });
  const LANDINGS = [
    ...TRADES.filter(t => t.slug !== 'disinfestazione').map(fromTrade),
    {
      key: 'apertura-auto', name: AUTO.name, h1: 'Apertura auto a Milano, giorno e notte.',
      lead: 'Chiavi chiuse in macchina, perse o nel bagagliaio? Ti raggiungiamo dove si trova l’auto e la apriamo senza forzarla. Il prezzo del lavoro lo senti sul posto, prima di iniziare.',
      wa: AUTO.wa, rows: AUTO.rows, kind: 'urgent', priceH2: 'Per l’apertura auto paghi l’uscita, da € 61 a € 122. Il lavoro lo approvi prima.',
      steps: ['Non rompere il vetro e non forzare la portiera: il danno costa più dell’apertura.', 'Tieni pronto un documento d’identità: prima di riconsegnarti l’auto controlliamo i documenti.', 'Mandaci su WhatsApp la posizione e il modello dell’auto.'],
      pictos: ['chiami-scrivi', 'chi-mandiamo', 'risolto'], nowTitle: 'Mentre aspetti, tre cose.',
      warning: 'Bambino o animale chiuso in auto, soprattutto al caldo? Chiama subito il <a href="tel:112">112</a>.',
      photo: M.HERO['cambio-gomma'], icon: 'car', trade: '', waLabel: 'Manda la posizione su WhatsApp'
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
      photo: 'real-ozono-finestra', icon: 'wind', trade: '', waLabel: 'Manda le foto su WhatsApp'
    }
  ];

  const feeLine = () => `<p class="fee-now">
        <span class="amount" data-fee-now>Uscita da € 61,00 IVA inclusa</span>
        <span><span data-fee-when>Il costo cambia con l’orario.</span> Vale per Milano e tutta la provincia.</span>
      </p>`;

  const page = l => {
    const wa = waUrl(l.wa);
    const urgent = l.kind === 'urgent';
    const sections = [];

    /* 1. The first screen: what the ad said, the call, WhatsApp, a way in for who cannot talk, the fee now */
    sections.push(`<section class="page-hero dark on-black lp-hero" aria-labelledby="h-hero">
    <div class="wrap hero-grid">
      <div>
        <h1 id="h-hero">${l.h1}</h1>
        <p class="lead">${l.lead}</p>
        <div class="actions" data-first-actions>
          ${callBtn(true)}
          ${waBtn(wa, l.waLabel)}
        </div>
        <p class="lp-callback"><a href="#richiamami">${icon('phone-incoming')}Non puoi parlare? Ti richiamiamo noi</a></p>
        ${l.kind === 'urgent' || l.kind === 'booked' ? feeLine() : ''}
      </div>
      ${l.photo ? M.photo(l.photo, '', 'hero-photo', true) : ''}
    </div>
  </section>`);

    /* 2. Three reasons, one line each */
    sections.push(`<section class="section lp-points" aria-label="Perché chiamare noi">
    <div class="wrap">
      <ul class="points">
${POINTS[l.kind].map(([ic, title, text]) => `        <li>${M.ic(ic)}<div><strong>${title}</strong> ${text}</div></li>`).join('\n')}
      </ul>
    </div>
  </section>`);

    /* 3. What we fix, so the visitor sees their own problem (no links: nothing leads away) */
    if (l.rows) sections.push(`<section class="section" id="fix" aria-labelledby="h-fix">
    <div class="wrap">
      <h2 id="h-fix">${urgent ? 'Dicci cosa vedi: arriviamo con quello che serve.' : 'Dicci cosa serve.'}</h2>
      <div class="rows two" style="margin-top: var(--s5)">
${l.rows.map(([a, b]) => `        <div class="row"><span class="what">${a}</span><span class="tell">${b}</span></div>`).join('\n')}
      </div>
    </div>
  </section>`);

    /* 4. The call-back form: four fields and the privacy box */
    sections.push(`<section class="section" id="richiamami" aria-labelledby="h-richiamami">
    <div class="wrap">
      <h2 id="h-richiamami">Lascia il numero: ti richiamiamo noi.</h2>
      <p class="measure" style="margin-top: var(--s3)">${urgent ? 'Se è un’emergenza in corso, chiama: è il modo più veloce.' : 'Ti richiamiamo per fissare il giorno.'}</p>
      <div class="error-summary" data-error-summary tabindex="-1" role="alert" hidden>
        <h3>Controlla questi campi</h3>
        <ul></ul>
      </div>
      <form class="form" id="lp-form" method="post" data-validate novalidate data-request="annuncio" data-ad-group="${esc(l.name)}"${l.trade ? ` data-trade="${l.trade}"` : ''}>
        ${fText('nome', 'Nome', { required: true, error: 'Scrivi il tuo nome', auto: 'name' })}
        ${fText('telefono', 'Telefono', { required: true, error: 'Scrivi il numero a cui richiamarti', type: 'tel', auto: 'tel', hint: 'Ti richiamiamo a questo numero.' })}
        ${fText('comune', 'Comune o zona', { opt: true, auto: 'address-level2', hint: 'Ad esempio Milano, zona Navigli.' })}
        <div class="field">
          <label for="problema">Cosa è successo <span class="optional">(facoltativo)</span></label>
          <textarea class="textarea lp-textarea" id="problema" name="problema"></textarea>
        </div>
        ${privacyCheck('lp')}
        <div class="hp" aria-hidden="true"><label>Sito web <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
        <p class="small" data-not-connected>${T('Modulo non ancora collegato: in questa bozza non invia nulla.')}</p>
        <div><button class="btn btn-ink lp-submit" type="submit">${icon('phone-incoming')}Richiamami</button></div>
        <p class="form-fail" data-form-fail role="alert" hidden></p>
      </form>
      <p class="form-done" data-form-done tabindex="-1" role="status" hidden>Richiesta inviata: ti richiamiamo noi. Se è urgente chiama ora il <a class="fig" href="tel:+390280889678">02 8088 9678</a>.</p>
    </div>
  </section>`);

    /* 5. What it costs: the one warm band */
    if (l.priceH2) sections.push(`<section class="band" id="prezzi" aria-labelledby="h-prezzi">
    <div class="wrap">
      <h2 id="h-prezzi">${l.priceH2}</h2>
      ${l.planned ? `<p class="lead" style="margin-top: var(--s4)">Il prezzo te lo diamo dopo il sopralluogo, prima di iniziare. Decidi tu.</p>` : `<div class="price-grid">
        <div>
          ${feeTable()}
        </div>
        <div class="agreement">
          <p class="lead">Non diamo prezzi del lavoro al telefono: ogni caso è diverso. Il tecnico viene a vedere, ti dice quanto costa, e decidi tu.</p>
        </div>
      </div>`}
    </div>
  </section>`);

    /* 6. While you wait: the safety steps of the service page */
    if (l.steps) sections.push(`<section class="section" id="now" aria-labelledby="h-now">
    <div class="wrap">
      <h2 id="h-now">${l.nowTitle}</h2>
      <ol class="step-cards">
${l.steps.map((s, i) => `        <li><span class="step-pic">${P.picto((l.pictos || [])[i] || 'chiami-scrivi')}</span><span class="step-no" aria-hidden="true">${i + 1}</span><p>${s}</p></li>`).join('\n')}
      </ol>
      ${l.warning ? warning(l.warning) : ''}
    </div>
  </section>`);

    /* 7. The last word: call or write */
    sections.push(`<section class="section lp-last" aria-labelledby="h-last">
    <div class="wrap">
      <h2 id="h-last">${urgent ? 'Chiama adesso: risponde una persona.' : 'Chiama o scrivi allo stesso numero.'}</h2>
      <div class="actions">
        ${callBtn(true)}
        ${waBtn(wa, 'Scrivi su WhatsApp')}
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
