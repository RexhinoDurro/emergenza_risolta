/* The short structure of the Sanificazione e disinfestazione pages (2026-12-19, DESIGN.md "Fourteenth round"):
   the hub and its nine pest pages. Asked for by Rexhino: the pages had no clear structure, said the same thing in
   three lists, and scrolled for 15 phone screens. Each section now answers one question of the visitor, once:
     1. hero       Do you do this, how do I call, what does it cost now?
     -  promises   Can I trust them? (a slim strip: price first, invoice, a person at night)
     2. casi       Is mine one of yours, and do I call or send a photo?   (was: urgent + fix + scope)
     3. prezzi     What do I pay?                                        (the one warm band)
     4. lavoro     What will you do here?                                (was: the 3D film frames)
     5. now        What do I do until you arrive, and who comes?          (was: now + who)
     6. faq        Anything else?                                        (the area is here: no town search)
     7. altri      Mine is another one: where is it?
   Where somebody can get hurt (t.warning: wasps) "now" comes straight after the hero.
   "Come funziona", on every page (components/HowItWorks.jsx), is the only place that tells the steps of a call.

   Every sentence comes from content/disinfestazione.js: the rows, the urgent lists, the scope and the questions.
   Nothing here is a new fact. */

/* 2. The visitor's case: [icon, what they see, what to tell us, 'chiama' (call now) or 'foto' (a photo is enough)].
   The urgent ones first. The whole row is the action: it calls, or opens WhatsApp with the case already written. */
const CASES = {
  derattizzazione: [
    ['cooking-pot', 'Topi in casa o in cucina', 'Dicci in quale stanza e da quanto tempo.', 'chiama'],
    ['ear', 'Rumori nei muri o nel controsoffitto', 'Dicci a che ora li senti.', 'chiama'],
    ['storefront', 'Ristorante, bar o negozio', 'Lavoriamo a locale chiuso: dicci quando.', 'chiama'],
    ['garage', 'Segni in cantina, cortile o box', 'Escrementi, rosicchiature o tane.', 'foto'],
    ['buildings', 'Parti comuni del condominio', 'Sopralluogo e piano di controllo.', 'foto']
  ],
  'blatte-scarafaggi': [
    ['cooking-pot', 'Blatte in cucina', 'Dicci se le vedi anche di giorno.', 'chiama'],
    ['storefront', 'Ristorante, bar o negozio', 'Lavoriamo a locale chiuso: dicci quando.', 'chiama'],
    ['toilet', 'Scarafaggi in bagno o in cantina', 'Dicci se escono dagli scarichi o dalle pareti.', 'foto'],
    ['buildings', 'Parti comuni del condominio', 'Dicci se le vedono anche i vicini.', 'foto']
  ],
  'formiche-insetti-striscianti': [
    ['cooking-pot', 'Formiche in cucina o sul cibo', 'Dicci da dove arriva la fila.', 'chiama'],
    ['house', 'Tante formiche, in più stanze', 'Dicci in quali stanze.', 'chiama'],
    ['plant', 'Formiche sul balcone o in giardino', 'Dicci se entrano anche in casa.', 'foto'],
    ['bathtub', 'Pesciolini d’argento in bagno', 'Dicci se il bagno ha una finestra.', 'foto'],
    ['question', 'Un insetto che non conosci', 'Mandaci la foto: ti diciamo cos’è.', 'foto']
  ],
  'insetti-volanti': [
    ['storefront', 'Mosche in un locale alimentare', 'Dicci dove si concentrano.', 'chiama'],
    ['calendar-blank', 'Un evento all’aperto tra pochi giorni', 'Dicci la data e quanto è grande lo spazio.', 'chiama'],
    ['tree', 'Zanzare in giardino o nel cortile', 'Dicci se ci sono tombini o acqua ferma.', 'foto'],
    ['plant', 'Zanzara tigre sul balcone', 'Dicci se ci sono vasi o sottovasi.', 'foto'],
    ['t-shirt', 'Tignole in dispensa o negli armadi', 'Dicci dove le vedi.', 'foto']
  ],
  'vespe-calabroni': [
    ['door-open', 'Nido vicino a porta, finestra o balcone', 'Dicci a che altezza si trova.', 'chiama'],
    ['house', 'Vespe che entrano in casa', 'Dicci da quale finestra.', 'chiama'],
    ['first-aid', 'In casa c’è chi è allergico', 'Dillo subito quando chiami.', 'chiama'],
    ['tree', 'Nido in un albero, lontano dai passaggi', 'Fotografalo da lontano.', 'foto'],
    ['question', 'Forse sono api', 'Non si trattano come le vespe: si privilegia il recupero.', 'foto']
  ],
  'cimici-dei-letti': [
    ['bed', 'Nuove punture ogni mattina', 'Dicci in quale letto e da quante notti.', 'chiama'],
    ['building', 'Hotel o B&B con ospiti in arrivo', 'Dicci quante camere e quando sono libere.', 'chiama'],
    ['magnifying-glass', 'Macchie scure sul materasso', 'Fotografale da vicino.', 'foto'],
    ['suitcase-rolling', 'Un dubbio dopo un viaggio', 'Lascia la valigia chiusa.', 'foto']
  ],
  'pulci-zecche-acari': [
    ['house', 'Pulci in casa, punture ogni giorno', 'Dicci in quali stanze e se hai animali.', 'chiama'],
    ['tree', 'Zecche in giardino', 'Dicci quanto è grande il giardino.', 'chiama'],
    ['key', 'Casa vuota dopo un inquilino con animali', 'Dicci quante stanze sono.', 'foto'],
    ['couch', 'Acari in tappeti, divani e tessili', 'Dicci quali ambienti ti preoccupano.', 'foto']
  ],
  'tarli-derrate': [
    ['warehouse', 'Magazzino o negozio di alimentari', 'Dicci il tipo di merce.', 'chiama'],
    ['house-line', 'Travi o parquet rovinati, polvere nuova', 'Dicci da quanto vedi la polvere.', 'chiama'],
    ['armchair', 'Fori e polvere sotto un mobile', 'Fotografa i fori e la polvere.', 'foto'],
    ['cooking-pot', 'Farfalline in dispensa', 'Dicci in quali alimenti le hai trovate.', 'foto']
  ],
  'muffe-ozono': [
    ['wall', 'Muffa sulle pareti o sul soffitto', 'Dicci se la stanza ha finestre.', 'foto'],
    ['wind', 'Cattivi odori in casa o in ufficio', 'Dicci da quando.', 'foto'],
    ['key', 'Casa da riaffittare o dopo un trasloco', 'Dicci quante stanze sono.', 'foto'],
    ['car', 'Auto o furgone', 'Dicci che veicolo è e dove si trova.', 'foto']
  ]
};

/* 4. What we do, in three or four steps; a photograph of that very job beside them, never a 3D image.
   `photo` is one the site already has; the others appear by themselves when svc-<slug>-5-ai (or -5) is in
   public/assets/photos, with the caption written for it in disinfestazione.js (-4-ai is the first screen's). */
const WORK = {
  derattizzazione: {
    h2: 'Troviamo da dove entrano e chiudiamo i passaggi.', caption: 'Le postazioni si chiudono a chiave.',
    steps: [['Cerchiamo i segni.', 'Vie di accesso, tane, escrementi.'], ['Mettiamo le postazioni.', 'Chiuse a chiave e fissate, lontano da bambini e animali.'], ['Chiudiamo i varchi.', 'Intorno a tubi e porte.'], ['Torniamo a controllare.', 'Ti diciamo noi quando.']]
  },
  'blatte-scarafaggi': {
    h2: 'Le trattiamo dove si nascondono.',
    steps: [['Cerchiamo i rifugi.', 'Cucine, bagni, cantine e vani tecnici.'], ['Mettiamo il gel.', 'Nei punti di rifugio, non solo dove le vedi.'], ['Lasciamo le trappole.', 'Servono a controllare se ce ne sono ancora.'], ['Torniamo a controllare.', 'Spesso serve: le uova si schiudono dopo.']]
  },
  'formiche-insetti-striscianti': {
    h2: 'Trattiamo il punto da cui entrano.', caption: 'L’esca nel punto da cui entrano.',
    steps: [['Seguiamo la fila.', 'Finestra, battiscopa, balcone.'], ['Mettiamo esche e gel.', 'Nei punti di ingresso.'], ['Trattiamo anche fuori.', 'Se arrivano dal balcone o dal giardino.']]
  },
  'insetti-volanti': {
    h2: 'Prima i focolai, poi il trattamento.', caption: 'Prima i focolai: l’acqua ferma dei sottovasi.',
    steps: [['Cerchiamo dove nascono.', 'Tombini, sottovasi, grondaie.'], ['Trattiamo lo spazio.', 'Giardini, cortili, balconi e locali.'], ['Ti diciamo quando tornare.', 'Durante il trattamento nella zona non resta nessuno.']]
  },
  'vespe-calabroni': {
    h2: 'Trattiamo il nido e lo portiamo via.',
    steps: [['Arriviamo in tuta protettiva.', 'Con personale qualificato.'], ['Trattiamo il nido.', 'Sotto gronde e balconi, in tapparelle, alberi e sottotetti.'], ['Lo rimuoviamo.', 'Dopo il trattamento.']]
  },
  'cimici-dei-letti': {
    h2: 'Trattiamo la stanza, non solo il letto.',
    steps: [['Ispezioniamo.', 'Materassi, letti, divani e arredi.'], ['Trattiamo.', 'Con vapore secco e trattamenti mirati.'], ['Ti diciamo cosa fare dei tessili.', 'Lenzuola, vestiti e cuscini.'], ['Torniamo a controllare.', 'Spesso serve almeno un controllo.']]
  },
  'pulci-zecche-acari': {
    h2: 'Trattiamo gli ambienti, mai gli animali.',
    steps: [['Guardiamo gli ambienti.', 'Tappeti, divani, cucce e giardino.'], ['Trattiamo le stanze o il giardino.', 'Persone e animali restano fuori.'], ['Ti diciamo quando rientrare.', 'E come lavare e aspirare.']]
  },
  'tarli-derrate': {
    h2: 'Prima capiamo che insetto è, poi trattiamo.',
    steps: [['Valutiamo il danno.', 'La specie, il materiale, quanto è esteso.'], ['Ti diciamo cosa si può salvare.', 'Mobili, travi e parquet.'], ['Puliamo e controlliamo.', 'Dispense e magazzini, anche nel tempo.']]
  },
  'muffe-ozono': {
    h2: 'Prima la causa, poi la muffa.', photo: 'real-ozono-finestra', caption: 'Il trattamento all’ozono di una stanza, in tuta protettiva.',
    steps: [['Cerchiamo la causa.', 'Umidità, condensa, infiltrazioni.'], ['Togliamo la muffa visibile.', 'Con metodi adeguati.'], ['Trattiamo l’ambiente con l’ozono.', 'È un passo in più, con il generatore OZOCID 400.'], ['Rientri dopo le verifiche.', 'Durante il trattamento nella stanza non resta nessuno.']]
  }
};

module.exports = ({ M, P, hero, section, band, warning, faq, feeTable, callBtn, waBtn, reqBtn, feeNow, icon, waUrl, tradePath, bySlug, groupRows, ozonePart }) => {
  /* The questions the page still has to answer: the price has its own section. */
  const questions = t => t.faq.filter(([, a]) => a !== 'PRICE');

  /* No icons in the case rows (the client, 20 December 2026): the words, and a button that says what it does.
     The first item of each case (an icon name) is no longer drawn. A case with its own photo
     (public/assets/photos/caso-<slug>-<n>.webp, n counted from 1 in CASES) shows it at the start of the row. */
  const caseRow = (c, slug) => {
    const [, what, tell, how] = c;
    const call = how === 'chiama';
    const href = call ? 'tel:+390280889678' : waUrl(`Ciao, ho questo problema: ${what}. Zona: …`);
    const pic = slug && M.pick(`caso-${slug}-${CASES[slug].indexOf(c) + 1}`, '');
    return `<li><a class="case${pic ? ' has-thumb' : ''}" href="${href}">${pic ? M.img(pic, { cls: 'thumb', alt: '' }) : ''}<span class="what">${what}</span><span class="tell">${tell}</span><span class="act ${call ? 'act-call' : 'act-photo'}">${call ? 'Chiama' : 'Manda la foto'}</span></a></li>`;
  };
  const list = (rows, slug) => `<ul class="rows cases">
${rows.map(c => '          ' + caseRow(c, slug)).join('\n')}
        </ul>`;
  /* Side by side on wide screens: what to call for, what a photo is enough for. On phones one list: the buttons say it. */
  const caseLists = (all, slug) => {
    const call = all.filter(c => c[3] === 'chiama'), foto = all.filter(c => c[3] === 'foto');
    if (!call.length) return `<div class="case-one">${list(all, slug)}</div>`;
    return `<div class="case-groups">
        <div><h3>Urgente: chiama</h3>
        ${list(call, slug)}</div>
        <div><h3>Può aspettare: basta una foto</h3>
        ${list(foto, slug)}</div>
      </div>`;
  };
  const cases = t => section('casi', CASES[t.slug].some(c => c[3] === 'chiama') ? 'Cosa vedi? Scegli il tuo caso.' : 'Cosa ti serve? Scegli il tuo caso.', `${caseLists(CASES[t.slug], t.slug)}
      <p class="booked">Non trovi il tuo caso? Chiama, o <a href="{WA}">scrivici su WhatsApp</a>.${t.extraLink ? ` Vedi anche: <a href="${t.extraLink[0]}">${t.extraLink[1]}</a>.` : ''}</p>`);

  const price = t => band('prezzi', t.bookable ? t.priceH2 : `${t.parent ? 'Paghi' : 'Disinfestazione: paghi'} l’uscita, da € 61 a € 122. Il lavoro solo se dici sì.`, `<div class="price-grid">
        <div>
          ${feeTable()}
        </div>
        <div class="agreement">
          <dl class="two-costs">
            <div><dt>L’uscita</dt><dd>Il tecnico arriva, guarda il problema e ti dice quanto costa il lavoro.</dd></div>
            <div><dt>Il lavoro</dt><dd>Lo paghi solo se approvi il prezzo. Decidi prima di iniziare.</dd></div>
            ${t.parent ? '' : '<div><dt>La sanificazione a ozono</dt><dd>Su appuntamento. Prezzo e durata te li diciamo prima, dopo aver visto le foto o fatto un sopralluogo.</dd></div>'}
          </dl>
          <p class="small"><a href="prezzi/">Cosa copre l’uscita e cosa no</a></p>
          <div class="actions">${callBtn()}${t.parent ? '' : `
          ${reqBtn('Richiedi la sanificazione', 'Sanificazione a ozono')}`}</div>
        </div>
      </div>`);

  const work = t => {
    const w = { ...WORK[t.slug] };
    const near = M.pick(`svc-${t.slug}-5-ai`, M.pick(`svc-${t.slug}-5`, ''));
    if (!w.photo && near) { w.photo = near; w.caption = w.caption || t.work.photoShots[0][0]; }
    return section('lavoro', w.h2, `<div class="${w.photo ? 'job-grid' : 'job'}">
        ${w.photo ? M.photo(w.photo, w.caption, 'crop') : ''}
        <ol class="job-steps${w.photo ? '' : ` n${w.steps.length}`}">
${w.steps.map(([a, b]) => `          <li><strong>${a}</strong> ${b}</li>`).join('\n')}
        </ol>
      </div>`);
  };

  /* The hub shows the work itself: three jobs, each photo opens its page. */
  const SHOWN = [['vespe-calabroni', 'svc-vespe-calabroni-4-ai'], ['derattizzazione', 'svc-derattizzazione-4-ai'], ['blatte-scarafaggi', 'svc-blatte-scarafaggi-4-ai']];
  const shown = () => section('al-lavoro', 'Così lavoriamo, caso per caso.', `<ul class="job-cards">
${SHOWN.map(([s, p]) => `        <li><a href="${tradePath(bySlug[s])}/">${M.img(p)}<span class="name">${bySlug[s].short || bySlug[s].name}${icon('caret-right')}</span><span class="did">${WORK[s].steps[1].join(' ')}</span></a></li>`).join('\n')}
      </ul>`);

  /* The safety steps: only what the visitor can do while waiting. "Who comes" is told by "Come funziona" (2026-12-20).
     Where the service has its safety photo (svc-<slug>-6-ai, 20 December 2026) it stands beside the steps, with the
     sentence it shows. */
  const SAFE = {
    derattizzazione: 'Le postazioni restano chiuse a chiave, lontano da bambini e animali.',
    'vespe-calabroni': 'Tieni lontani bambini e animali: lascia lavorare il tecnico.'
  };
  const now = t => {
    const safe = SAFE[t.slug] && M.pick(`svc-${t.slug}-6-ai`, '');
    const steps = `<ul class="step-cards">
${t.steps.map((s, i) => `        <li><span class="step-pic">${P.picto((t.pictos || P.STEP_PICTOS[t.slug] || [])[i] || 'chiami-scrivi')}</span><p>${s}</p></li>`).join('\n')}
      </ul>`;
    return section('now', t.nowTitle, `${safe ? `<div class="job-grid">
        ${M.photo(safe, SAFE[t.slug], 'crop')}
        ${steps}
      </div>` : steps}
      ${t.warning ? warning(t.warning) : ''}`);
  };

  /* Each service with its own photo, not an icon (20 December 2026). */
  const row = s => `<li><a${M.HERO[s] ? ' class="has-thumb"' : ''} href="${tradePath(bySlug[s])}/">${M.HERO[s] ? M.img(M.HERO[s], { cls: 'thumb', alt: '' }) : ''}<span class="what">${bySlug[s].short || bySlug[s].name}</span><span class="who">${bySlug[s].typical}</span>${icon('caret-right')}</a></li>`;
  const others = t => section('altri', t.parent ? 'Hai visto altro?' : 'Serve un altro mestiere?', `<ul class="rows three">
${t.related.map(s => '        ' + row(s)).join('\n')}
      </ul>
      <p class="booked">${t.parent ? `<a href="${tradePath(bySlug[t.parent])}/">Tutti i servizi di sanificazione e disinfestazione</a>` : '<a href="servizi/">Tutti i servizi</a>'}</p>`);

  const kinds = () => section('tipi', 'Cosa ti serve? Scegli il tuo caso.', `<ul class="rows two" style="margin-top: var(--s5)">
${groupRows.map(r => '        ' + r).join('\n')}
      </ul>
      <p class="booked">Non sai quale scegliere? Chiama, o <a href="{WA}">manda una foto su WhatsApp</a>: ti diciamo noi cosa serve.</p>`);

  /* What we promise, next to the first screen: facts the rest of the site already states, no badge and no number we
     cannot show. Professional pages put their guarantees here; ours were three screens down. */
  const promises = () => `<section class="promises" aria-label="Cosa ti garantiamo">
    <ul class="wrap">
      <li>${M.ic('tag')}<span>Il prezzo prima di iniziare</span></li>
      <li>${M.ic('receipt')}<span>Sempre la fattura</span></li>
      <li>${M.ic('phone-call')}<span>Di notte risponde una persona, non una segreteria.</span></li>
    </ul>
  </section>`;

  const main = t => [
    hero({ h1: t.h1, lead: t.lead, actions: `${callBtn(true)}\n        ${waBtn()}`, fee: feeNow('Vale per Milano e tutta la provincia.'), media: M.heroShot(t.slug), shot: !!M.HERO[t.slug] }),
    t.warning ? now(t) : '',
    promises(),
    t.parent ? cases(t) : kinds(),
    /* the hub: the ozone part, the main service (22 December 2026, content/generate.js) */
    t.parent ? '' : ozonePart(),
    price(t),
    t.parent ? work(t) : shown(),
    t.warning ? '' : now(t),
    /* only posts about this very service: general ones would add two phone screens (components/BlogStrip.jsx) */
    `<!--BLOG_STRIP:${t.slug}:only-->`,
    section('faq', t.faqTitle, faq(questions(t)), 'faq-split'),
    others(t)
  ].filter(Boolean).join('\n\n  ');

  /* "Muffe e cattivi odori" merged into the ozone page (20 December 2026), and the ozone page into the hub (22 December
     2026): its cases and its way of working on mould are drawn in the hub's ozone part (content/generate.js, ozonePart);
     the old addresses forward there (next.config.mjs). */
  const ozone = {
    cases: () => section('ozono', 'Sanificazione a ozono: muffa e cattivi odori.', `<p class="measure" style="margin-top: var(--s3)">Su appuntamento, per case, uffici, locali e veicoli. Scegli il tuo caso.</p>
      ${caseLists(CASES['muffe-ozono'], 'muffe-ozono')}
      <p class="booked">Non trovi il tuo caso? Chiama, o <a href="{WA}">scrivici su WhatsApp</a>.</p>`),
    mould: () => {
      const pic = M.pick('svc-muffe-ozono-4-ai', '');
      const steps = `<ol class="job-steps${pic ? '' : ` n${WORK['muffe-ozono'].steps.length}`}">
${WORK['muffe-ozono'].steps.map(([a, b]) => `          <li><strong>${a}</strong> ${b}</li>`).join('\n')}
        </ol>`;
      return section('muffa', 'Se è muffa: prima la causa, poi l’ozono.', `<div class="${pic ? 'job-grid' : 'job'}">
        ${pic ? M.photo(pic, 'Prima si cerca la causa: umidità, condensa, infiltrazioni.', 'crop') : ''}
        ${steps}
      </div>
      <p class="measure" style="margin-top: var(--s5)">Intanto arieggia la stanza e asciuga la condensa dalle finestre. Se c’è una perdita d’acqua, chiudi la valvola e chiama l’<a href="servizi/idraulico/">idraulico</a>.</p>`);
    }
  };

  return { main, questions, ozone };
};

/* The ad landing pages (content/landing.js) show the same cases and the same steps. */
module.exports.CASES = CASES;
module.exports.WORK = WORK;
