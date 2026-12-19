/* Second round of sections, added 6 December 2026 at Rexhino's request
   ("more sections on every page, following the structure").
   Every block is one from website-building/_shared/master-concepts.md that the
   page did not use yet: N4 urgent-or-can-wait, S2 coverage, P1 fee table,
   P3 how it goes, S3 questions, N6 links onward.

   Where the text comes from:
   - FAQ, ozone, video and careers lines: the live site, read 6 December 2026.
   - URGENT lists and the "tieni pronto" list: written by us from each trade's
     own problem list. They are guidance, not business facts, and need a read
     by a native speaker and by the business before launch.
   - Anything wrapped in T() is not confirmed (see Open Questions.md). */

const URGENT = {
  idraulico: {
    now: ['L’acqua continua a uscire anche con la valvola chiusa.', 'L’acqua è arrivata vicino alle prese o al quadro elettrico.', 'La cantina o il box si stanno allagando.'],
    wait: ['Un rubinetto che gocciola.', 'Uno scarico lento, ma che scende ancora.', 'Un sanitario o uno scaldabagno da sostituire.']
  },
  elettricista: {
    now: ['Manca la corrente in tutta la casa.', 'Il salvavita salta ogni volta che lo riarmi.', 'Una presa fa scintille o scalda.'],
    wait: ['Una sola presa o una luce che non funziona.', 'Un quadro da sostituire, senza guasti in corso.', 'Un impianto da mettere a norma.']
  },
  'fabbro-serramenti': {
    now: ['Sei chiuso fuori casa.', 'La porta non si chiude più a chiave.', 'La serranda del negozio non si apre o non si chiude.'],
    wait: ['Una serratura da cambiare, che funziona ancora.', 'Una tapparella che scorre male.', 'Serramenti da riparare o sostituire.']
  },
  spurghi: {
    now: ['L’acqua risale dagli scarichi.', 'La fossa è piena.', 'Non puoi usare nessun bagno.'],
    wait: ['Scarichi lenti, ma che scendono ancora.', 'Cattivo odore dai pozzetti.', 'Una fossa da svuotare o sanificare senza urgenza.']
  },
  'cambio-gomma': {
    now: ['Sei fermo in strada con una gomma a terra.', 'Devi ripartire e non riesci a montare il ruotino.'],
    wait: ['L’auto è in garage o in un parcheggio e non ti serve subito.', 'Non sai se hai il ruotino: mandaci una foto del bagagliaio.']
  },
  disinfestazione: {
    now: ['Un nido di vespe o calabroni vicino a porte, finestre o dove giocano i bambini.', 'Topi o ratti in casa o in un locale aperto al pubblico.'],
    wait: ['Blatte o formiche che vedi da qualche giorno.', 'Cimici dei letti, pulci o zecche.', 'Un ambiente da sanificare.']
  },
  climatizzazione: {
    now: ['Senti odore di bruciato dall’unità.', 'L’unità perde molta acqua.'],
    wait: ['Non raffredda come prima.', 'Pulizia e manutenzione.', 'Un impianto nuovo da installare.']
  },
  'carpenteria-metallica': {
    now: ['Un cancello o una ringhiera instabile, che può cadere.', 'Un cancello o un portone che non si chiude più.'],
    wait: ['Una saldatura da rifare.', 'Un lavoro su misura: cancello, ringhiera, scala o tettoia.']
  }
  /* sgombero: a planned job, so no urgent list. */
};

const GENERAL_URGENT = {
  now: ['L’acqua esce e non si ferma.', 'Sei chiuso fuori casa.', 'Manca la corrente in tutta la casa.', 'Gli scarichi risalgono.'],
  wait: ['Un rubinetto che gocciola o una tapparella che scorre male.', 'Un lavoro da programmare: condizionatore, cancello, sgombero.', 'Non sai se è urgente: manda una foto, te lo diciamo noi.']
};

const li = a => a.map(s => `            <li>${s}</li>`).join('\n');
const urgentSplit = u => `<div class="split">
        <div>
          <h3>Chiama subito se</h3>
          <ul>
${li(u.now)}
          </ul>
        </div>
        <div>
          <h3>Può aspettare se</h3>
          <ul>
${li(u.wait)}
          </ul>
        </div>
      </div>`;

module.exports = h => {
  const { section, band, faq, feeTable, townSearch, callBtn, T } = h;

  const onward = (label, links) => `<section class="section" aria-labelledby="h-onward">
    <div class="wrap">
      <h2 id="h-onward" class="vh">Continua da qui</h2>
      <p class="small">${label}</p>
      <p class="related">
${links.map(([t, u]) => `        <a href="${u}">${t}</a>`).join('\n')}
      </p>
    </div>
  </section>`;

  const feeBand = (h2, lead) => band('prezzi', h2, `<div class="price-grid">
        <div>
          ${feeTable()}
        </div>
        <div class="agreement">
          <p class="lead">${lead}</p>
          <div class="actions">${callBtn()}</div>
          <p class="small" style="margin-top: var(--s3)"><a href="prezzi/">Cosa copre l’uscita e cosa no</a></p>
        </div>
      </div>`);

  const steps = rows => `<ol class="steps-long">
${rows.map(([a, b]) => `        <li><div><strong>${a}</strong> ${b}</div></li>`).join('\n')}
      </ol>`;

  return {
    /* ---- trade pages ---- */
    tradeUrgent: t => (t.urgent !== undefined ? t.urgent : URGENT[t.slug])
      ? `<!-- 2b. Urgent or can wait (N4) -->
  ${section('urgent', 'Chiama subito in questi casi. Per gli altri basta una foto.', `${urgentSplit(t.urgent || URGENT[t.slug])}
      <p class="booked">Nel dubbio <a href="{WA}">manda una foto su WhatsApp</a>: ti diciamo noi se è urgente.</p>`)}`
      : '',

    coverage: () => `<!-- 6b. Coverage (S2) -->
  <section class="section where" id="zona" aria-labelledby="h-zona">
    <div class="wrap">
      <div>
        <h2 id="h-zona">Veniamo a Milano e in tutti i 133 comuni della provincia.</h2>
        <p class="lead" style="margin-top: var(--s3)">L’uscita costa uguale ovunque: cambia solo con l’orario.</p>
      </div>
      ${townSearch()}
    </div>
  </section>`,

    /* ---- hub ---- */
    /* The three steps now come from the original site: see hubGuide in original.js. */
    hubExtra: () => feeBand('Quanto costa l’uscita: uguale per tutti i mestieri.', 'Ogni guasto è diverso, per questo non diamo prezzi a distanza. Il tecnico arriva, vede cosa c’è da fare e ti dice quanto costa il lavoro prima di iniziare. Decidi tu se procedere: nessuna sorpresa.'),

    /* ---- prices ---- */
    prezziExtra: () => `${section('faq', 'Domande sui prezzi', faq([
    ['Il diritto di chiamata è il prezzo del lavoro?', 'No. Copre l’arrivo del tecnico. Il prezzo del lavoro te lo dice il tecnico sul posto, prima di iniziare.', true],
    ['L’uscita costa di più fuori Milano?', 'No. Costa uguale a Milano e in tutti i 133 comuni della provincia: cambia solo con l’orario.'],
    ['Le fasce valgono anche la domenica e nei festivi?', T('Sì, le tre fasce valgono tutti i giorni.')],
    ['Ricevo sempre la fattura?', `Sì, a lavoro finito. ${T('Anche per la sola uscita, se non accetti il prezzo del lavoro.')}`]
  ]))}

  ${onward('Ti può servire anche', [['Controlla il tuo comune', 'zone-servite/'], ['Tutti i servizi', 'servizi/'], ['Contatti', 'contatti/']])}`,

    /* ---- area ---- */
    zoneBand: () => feeBand('L’uscita costa uguale in tutti i 133 comuni.', 'Cambia solo con l’orario. Il prezzo del lavoro lo senti sul posto, prima di iniziare.'),
    zoneExtra: () => `${section('faq', 'Domande sulle zone', faq([
    ['In quanto tempo arrivate?', 'Dipende da dove sei e dall’ora. Te lo diciamo al telefono, prima di partire: chi mandiamo e quando arriva.', true],
    ['Venite in tutti i quartieri di Milano?', 'Sì, in tutta Milano città.'],
    ['Il mio comune non è nell’elenco. Cosa faccio?', 'Chiama lo stesso: ti diciamo subito se arriviamo.']
  ]))}

  ${onward('Ti può servire anche', [['Quanto costa l’uscita', 'prezzi/'], ['Tutti i servizi', 'servizi/'], ['Contatti', 'contatti/']])}`,

    /* ---- company ---- */
    chiSiamoExtra: () => `<section class="section" id="what" aria-labelledby="h-what">
    <div class="wrap">
      <h2 id="h-what">Di cosa ci occupiamo: nove mestieri e due servizi su appuntamento.</h2>
      <p class="related" style="margin-top: var(--s4)">
${h.TRADES.map(t => `        <a href="servizi/${t.slug}/">${t.name}</a>`).join('\n')}
        <a href="sanificazione-ozono/">Sanificazione a ozono</a>
        <a href="videoassistenza/">Videoassistenza</a>
      </p>
    </div>
  </section>

  ${section('training', 'Per l’ozono, il tecnico ha l’attestato del produttore.', `<div class="prose" style="margin-top: var(--s4)">
        <p>Per la sanificazione usiamo il generatore Ozocid 400 di IWM International Water Machines. Il nostro tecnico Vincenzo Basile ha seguito il corso IWM per usarlo: attestato del 3 aprile 2026, rilasciato per conto di Emergenza Risolta SRL.</p>
        <p><a href="sanificazione-ozono/">Come funziona la sanificazione a ozono</a></p>
        <p>${T('Le altre abilitazioni, mestiere per mestiere.')}</p>
      </div>`)}`,

    /* ---- contact ---- */
    contattiTell: () => section('tell', 'Tre cose da dirci, così parte il tecnico giusto.', steps([
      ['Dove sei.', 'Via, numero, comune. Piano e citofono, se sei in casa.'],
      ['Cosa è successo.', 'Il problema in poche parole, e da quando. Se c’è acqua o corrente di mezzo, dillo subito.'],
      ['Una foto, se puoi.', 'Mandala su WhatsApp: ci aiuta a capire prima di arrivare.']
    ])),
    contattiExtra: () => section('faq', 'Prima di chiamare', faq([
      ['Rispondete anche di notte e nei festivi?', 'Sì, 24 ore su 24, tutti i giorni. Di notte risponde una persona, non una segreteria.', true],
      ['Posso mandare una foto invece di chiamare?', 'Sì, su WhatsApp allo stesso numero. Ci aiuta a capire se è urgente e a mandare il tecnico già preparato.'],
      ['Quanto costa l’uscita?', 'PRICE']
    ])),

    /* ---- ozone ---- */
    ozonoKnow: () => section('know', 'Quattro cose da sapere prima di prenotare.', `<ul class="plain">
        <li>La stanza resta chiusa e vuota per tutto il trattamento.</li>
        <li>Il ciclo lo imposta il tecnico, con il timer del generatore.</li>
        <li>Non si spruzzano pesticidi chimici convenzionali.</li>
        <li>Il trattamento non lascia residui chimici.</li>
      </ul>`),
    ozonoExtra: () => `${section('faq', 'Domande sulla sanificazione a ozono', faq([
    ['Devo uscire durante il trattamento?', 'Sì. Durante la generazione di ozono nelle aree trattate non devono esserci persone, animali domestici né piante.', true],
    ['Dopo quanto tempo posso rientrare?', `Quando il tecnico ha controllato la concentrazione di ozono e verificato la sicurezza. ${T('Tempo indicativo: da confermare.')}`],
    ['Cosa fare contro l’odore di fumo in casa?', 'Il trattamento con ozono interviene sugli odori persistenti negli ambienti interni, come quelli di fumo, cucina e animali domestici.'],
    ['E per insetti e roditori?', 'Per cimici dei letti, blatte, vespe, topi, pulci, zecche, acari e tarme serve la disinfestazione, con il trattamento adatto a ciascuna infestazione. <a href="servizi/disinfestazione/">Vai alla disinfestazione</a>.']
  ]))}

  ${onward('Ti può servire anche', [['Disinfestazione', 'servizi/disinfestazione/'], ['Sgombero', 'servizi/sgombero/'], ['Contatti', 'contatti/']])}`,

    /* ---- video assistance ---- */
    videoReady: () => section('ready', 'Per la videochiamata tieni pronte tre cose.', `<ul class="plain">
        <li>Il telefono carico, con la fotocamera che funziona.</li>
        <li>Una buona luce sul guasto: accendi la luce o usa una torcia.</li>
        <li>Quello che hai già provato a fare, da raccontare al tecnico.</li>
      </ul>`),
    videoExtra: () => onward('Ti può servire anche', [['Tutti i servizi', 'servizi/'], ['Quanto costa l’uscita', 'prezzi/'], ['Contatti', 'contatti/']]),

    /* ---- careers ---- */
    lavoraWho: () => section('who', 'Chi cerchiamo: tecnici per nove mestieri.', `<p class="measure" style="margin-top: var(--s4)">Idraulici, elettricisti, fabbri, tecnici spurghi, tecnici di climatizzazione, saldatori e carpentieri metallici, operatori cambio gomma, disinfestatori e operatori sgomberi.</p>`),
    lavoraHow: () => section('how', 'Come candidarsi, in tre passi.', steps([
      ['Scegli il tuo mestiere.', 'Uno o più, tra i nove che seguiamo.'],
      ['Invia la candidatura.', 'Bastano nome e telefono. Se lo hai, allega il curriculum.'],
      ['Ti contattiamo.', 'Leggiamo la candidatura e, se il profilo fa per noi, ti chiamiamo per conoscerci.']
    ]))
  };
};
module.exports.URGENT = URGENT;
module.exports.GENERAL_URGENT = GENERAL_URGENT;
module.exports.urgentSplit = urgentSplit;
