/* Parity with the original site (emergenzarisolta.eu, read 6 December 2026).
   Rexhino asked for every section of the original to exist in the new build.
   This module holds the sections the new pages did not have yet. The words
   are the original site's own, unless wrapped in T() (a claim we could not
   check: see Open Questions.md).

   What is NOT carried over, on purpose:
   - The original's photos. Many are labelled "immagine generata con IA" on
     the original itself. Each one is an empty labelled frame here.
   - The original's animated films. Each is a frame with its own description.
   Frames never ship: they mark what the business has to supply. */

const WORK = {
  idraulico: {
    film: 'Animazione senza audio, 12 secondi. Di notte, in una cucina: sotto il lavello un raccordo perde, l’acqua forma una pozza nel mobile e scende sul pavimento. Arriva l’idraulico con la cassetta degli attrezzi e la posa a terra. In ginocchio chiude il rubinetto dell’acqua sotto il lavello, poi stringe il raccordo con la chiave. La perdita si ferma e l’acqua sparisce. L’idraulico si alza e guarda il lavoro. Risolto.',
    shots: [['Si interviene sulla cassetta di scarico a incasso.', false], ['Anche scaldabagno e raccordi.', false]],
    scope: ['Impianti idrico-sanitari', 'Impianti di riscaldamento', 'Impianti idromeccanici', 'Disotturazione e risoluzione di otturazioni', 'Sostituzione e ripristino di pompe sommerse per acque bianche e/o nere', 'Fornitura e sostituzione di sanitari', 'Fornitura e sostituzione di miscelatori', 'Interventi di idraulica generale'],
    wait: 'Chiudi la valvola generale dell’acqua. Non toccare il quadro se è bagnato. Non usare più lo scarico e non versarci altra acqua. Odore di gas? Esci di casa e chiama il 112.'
  },
  elettricista: {
    film: 'Animazione senza audio, 12 secondi. Di sera, in un soggiorno, salta la corrente: le lampade si spengono e la stanza resta al buio, mentre fuori dalla finestra la città è illuminata. Arriva l’elettricista con la torcia e la cassetta degli attrezzi. Apre il quadro elettrico, controlla gli interruttori con il cercafase e rialza quello scattato. Le luci si riaccendono. L’elettricista fa un passo indietro e guarda il lavoro. Risolto.',
    shots: [['Si misura con il tester.', true], ['Un quadro in ordine, con i fili ben sistemati.', true]],
    scope: ['Riparazione di cortocircuiti', 'Riparazione e/o sostituzione di quadri elettrici', 'Messa a norma di impianti esistenti', 'Interventi di manutenzione e riparazione degli impianti elettrici'],
    wait: 'Non toccare il quadro se è bagnato e non toccare prese o fili danneggiati. Se senti odore di bruciato o vedi fumo, esci di casa e chiama il 112.'
  },
  'fabbro-serramenti': {
    film: 'Animazione senza audio, 12 secondi. Di notte, sul pianerottolo, la porta di casa è chiusa: la chiave si è rotta nella serratura e metà cade sullo zerbino. Arriva il fabbro con la cassetta degli attrezzi. Si accovaccia davanti alla serratura, estrae il vecchio cilindro, monta un cilindro nuovo e gira la chiave nuova. La porta si apre sull’ingresso illuminato. Il fabbro si alza e fa un passo indietro. Risolto.',
    shots: [['Telaio e serratura, controllati insieme.', false], ['Persiane e serramenti, anche all’esterno.', false]],
    scope: ['Apertura porte in emergenza', 'Sostituzione di cilindri e serrature', 'Apertura di basculanti per box, manuali ed elettriche', 'Riparazione di cancelli elettrici', 'Apertura di casseforti', 'Riparazione di serramenti', 'Sostituzione di serramenti con preventivi personalizzati', 'Sostituzione e riparazione di tapparelle manuali e/o elettriche', 'Riparazione e ripristino di persiane esistenti'],
    wait: 'Non forzare la porta né la serratura: rischi di danneggiarla. Se dentro c’è una persona in difficoltà, chiama subito il 112.'
  },
  spurghi: {
    film: 'Animazione senza audio, 12 secondi. In un bagno, di giorno, il lavandino non scarica e si riempie d’acqua; una sezione del muro mostra il tubo bloccato da un’ostruzione. Arriva lo spurghista con la macchina sturatrice. Si inginocchia, toglie il tappo di ispezione e fa scorrere la sonda dentro il tubo fino all’ostruzione, che si rompe. L’acqua scorre via e il lavandino si svuota. Lo spurghista richiude il tappo, si alza e fa un passo indietro. Risolto.',
    shots: [['La telecamera mostra dove si blocca lo scarico.', false], ['Lo scarico è libero e l’acqua scorre.', true]],
    scope: ['Spurgo di fosse', 'Spurgo e pulizia di linee di scarico', 'Interventi presso abitazioni e altre strutture', 'Sanificazione di fosse e linee di scarico'],
    wait: 'Non usare i servizi e non versare altra acqua negli scarichi. Non aprire tu il pozzetto e tieni lontani bambini e animali.'
  },
  climatizzazione: {
    film: 'Animazione senza audio, 12 secondi. Una camera da letto in una giornata di sole: fa caldo, l’aria calda sale dal pavimento e il termometro sulla parete è alto, ma il condizionatore non rinfresca. Arriva il tecnico con la cassetta degli attrezzi. Sale su uno sgabello, apre il condizionatore, toglie il filtro, lo pulisce, lo rimette e richiude. Il condizionatore riparte, esce aria fresca e il termometro scende. Il tecnico scende e fa un passo indietro. Risolto.',
    shots: [['Controllo dell’unità esterna.', true], ['Gli strumenti per controllare l’impianto.', true]],
    scope: ['Ricarica del gas refrigerante', 'Pulizia delle unità interne', 'Pulizia delle unità esterne', 'Installazione di nuovi impianti', 'Predisposizione per nuovi impianti di climatizzazione', 'Fornitura e posa di impianti di climatizzazione', 'Manutenzione degli impianti'],
    wait: 'Spegni il condizionatore. Se l’unità perde acqua, metti un contenitore sotto e non toccare le parti elettriche. Se senti odore di bruciato, stacca l’interruttore.'
  },
  'carpenteria-metallica': {
    film: 'Animazione senza audio, 12 secondi. Di notte, all’ingresso di un palazzo, il cancello di ferro pende: la cerniera in alto è rotta e il cancello non si chiude. Arriva il tecnico con la cassetta degli attrezzi. Rimette il cancello in squadra, abbassa la maschera e salda la cerniera: un bagliore caldo e qualche scintilla. Il cancello si chiude. Il tecnico esce dall’androne e fa un passo indietro. Risolto.',
    shots: [['Rifinitura di una saldatura.', true], ['Un cancello su misura, installato.', true]],
    groups: [
      ['Riparazioni', ['Riparazione, ripristino e saldatura di inferriate e grate di sicurezza', 'Riparazione e saldatura di cancelli, cancellate e recinzioni', 'Riparazione e rinforzo di strutture metalliche esistenti', 'Riparazione di porte, portoni e basculanti metallici', 'Saldatura su ferro, acciaio inox, alluminio e altri materiali, secondo lavorazione e fattibilità', 'Modifiche e adattamenti di manufatti metallici esistenti', 'Ripristino di elementi metallici danneggiati, deteriorati o arrugginiti']],
      ['Su misura', ['Realizzazione di inferriate su misura', 'Realizzazione, riparazione e modifica di ringhiere e parapetti', 'Realizzazione di scale in ferro e strutture metalliche su misura', 'Realizzazione di cancelli pedonali e carrabili', 'Realizzazione di pensiline e tettoie', 'Realizzazione di soppalchi e strutture in carpenteria metallica', 'Realizzazione di telai, supporti, staffe e strutture su misura', 'Lavorazioni di carpenteria leggera', 'Opere artigianali personalizzate su disegno o richiesta del cliente', 'Sopralluoghi e preventivi per realizzazioni su misura']],
      ['Per chi lavoriamo', ['Abitazioni e condomini', 'Negozi e uffici', 'Capannoni e attività commerciali']]
    ],
    wait: 'Tieni lontane persone e bambini da una struttura instabile e non provare a saldarla o forzarla. Mandaci una foto su WhatsApp.'
  },
  'cambio-gomma': {
    film: 'Animazione senza audio, 12 secondi. Di notte, un’auto ferma a lato della strada con una gomma a terra e le quattro frecce accese. Arriva il tecnico con la cassetta degli attrezzi. Apre il bagagliaio e prende il ruotino di scorta dell’auto, alza la macchina con il cric, toglie la ruota a terra, monta il ruotino e stringe i bulloni. L’auto torna giù, le frecce si spengono e la ruota bucata va nel bagagliaio. Il tecnico si alza e fa un passo indietro. Risolto.',
    shots: [['Si allentano i dadi della ruota.', true], ['Gli attrezzi per il cambio ruota.', true]],
    scope: ['Sostituzione della ruota, usando solo il ruotino di proprietà del cliente', 'Non vendiamo e non forniamo ruote'],
    wait: 'Fermati in un punto sicuro, accendi le quattro frecce e indossa il giubbotto catarifrangente prima di scendere.'
  },
  disinfestazione: {
    film: 'Animazione senza audio, 12 secondi. In una cucina, di giorno, una fila di formiche entra da una fessura vicino alla finestra e attraversa le piastrelle fino al cesto della frutta. Arriva il tecnico con la cassetta degli attrezzi, indossa la mascherina e con uno spruzzino tratta il punto da cui entrano e tutta la fila, con una nebbia leggera. Le formiche non ci sono più. Il tecnico toglie la mascherina e fa un passo indietro. Risolto.',
    shots: [['Sanificazione all’ozono: tuta, mascherina e guanti.', false], ['Postazioni di controllo lungo la parete.', true]],
    scope: ['Disinfestazione da blatte, formiche e altri insetti', 'Trattamenti contro cimici dei letti, pulci, zecche e acari', 'Lotta a zanzare, vespe e calabroni, con rimozione dei nidi', 'Derattizzazione (ratti e topi)', 'Servizi di prevenzione e monitoraggio', 'Sanificazione ambientale e trattamenti igienizzanti', 'Interventi per abitazioni, condomini, uffici e locali commerciali'],
    wait: 'Tieni lontani bambini e animali. Se è un nido di vespe o calabroni, non avvicinarti.'
  },
  sgombero: {
    film: 'Animazione senza audio, 12 secondi. Una cantina piena di cose vecchie: un armadio, un materasso, degli scatoloni e una poltrona. Arriva il tecnico con la cassetta degli attrezzi. Solleva gli scatoloni e li porta fuori dalla porta; mentre è fuori, se ne vanno anche la poltrona, il materasso e l’armadio. Torna con la scopa, spazza il pavimento e appoggia la scopa vicino alla porta. La cantina è vuota e pulita. Risolto.',
    shots: [['Si smonta e si porta via, un pezzo alla volta.', true], ['La stanza torna libera.', true]],
    scope: ['Sgombero di cantine, solai, sottotetti, box e magazzini', 'Sgombero di appartamenti, case e ville', 'Sgombero di uffici, negozi, magazzini e capannoni', 'Rimozione di mobili, elettrodomestici e ingombranti', 'Smontaggio e rimozione di mobili', 'Pulizia finale su richiesta']
  }
};

const HOME_FILM = 'Un breve filmato muto di 20 secondi. Si vede una piastrella blu con una goccia d’acqua e la domanda «Un problema in casa?». Poi entra una fascia rossa con una cornetta del telefono e la scritta «Chiama. Rispondiamo 24 ore su 24.» Dalla fascia scende una linea grafite che corre come una linea della metropolitana, su due file: le fermate sono i nove mestieri e si accendono una dopo l’altra. La linea si ferma sull’idraulico, che si ingrandisce, con la scritta «Il tecnico giusto.» Poi compare una spunta sulla piastrella, la linea si completa fino al capolinea e la scritta dice «Risolto.» Alla fine la fascia rossa riempie lo schermo e compaiono il logo di Emergenza Risolta, la parola «Chiama» con una cornetta e la frase «Pronto intervento a Milano, giorno e notte».';

/* The original /pronto-intervento page: what to do while you wait, by emergency. */
const EMERGENCIES = [
  ['acqua', 'Perdite d’acqua e allagamenti', ['Chiudi la valvola generale dell’acqua.', 'Non toccare il quadro se è bagnato.', 'Non usare più lo scarico e non versarci altra acqua.', 'Odore di gas? Esci di casa e chiama il <a href="tel:112">112</a>.'], 'idraulico', 'Vai all’idraulico'],
  ['corrente', 'Blackout, salvavita e cortocircuiti', ['Non toccare il quadro se è bagnato.', 'Non toccare prese, fili o apparecchi danneggiati.', 'Se senti odore di bruciato o vedi fumo, esci di casa e chiama il <a href="tel:112">112</a>.'], 'elettricista', 'Vai all’elettricista'],
  ['porte', 'Chiuso fuori o serratura bloccata', ['Non forzare la porta né la serratura.', 'Se in casa c’è una persona in difficoltà o hai lasciato qualcosa sul fuoco, chiama subito il <a href="tel:112">112</a>.'], 'fabbro-serramenti', 'Vai al fabbro'],
  ['scarichi', 'Scarichi intasati e fosse piene', ['Non usare i servizi e non aprire tu il pozzetto.', 'Tieni lontani bambini e animali dal pozzetto.'], 'spurghi', 'Vai agli spurghi'],
  ['gomma', 'Gomma forata', ['Fermati in un punto sicuro e accendi le quattro frecce.', 'Indossa il giubbotto catarifrangente prima di scendere.'], 'cambio-gomma', 'Vai al cambio gomma'],
  ['insetti', 'Vespe, calabroni e insetti', ['Tieni lontani bambini e animali.', 'Se è un nido di vespe o calabroni, non avvicinarti.'], 'disinfestazione', 'Vai alla disinfestazione']
];

const frame = (title, note, caption) => `<figure>
          <div class="photo-missing"><strong>${title}</strong><span>${note}</span></div>
          ${caption ? `<figcaption>${caption}</figcaption>` : ''}
        </figure>`;
const filmFrame = (title, desc) => `<figure class="film">
          <div class="photo-missing"><strong>${title}</strong><span>Sul sito attuale è un’animazione. In questa bozza c’è solo la sua descrizione.</span></div>
          <figcaption><details class="film-desc"><summary>Descrizione del filmato</summary><p>${desc}</p></details></figcaption>
        </figure>`;
const shot = ([caption, ai]) => frame('Foto da inserire', ai ? 'Sul sito attuale è un’immagine generata: serve una foto vera.' : 'Sul sito attuale c’è una foto: da confermare che sia vostra.', caption);
const ul = (items, cls = 'plain') => `<ul class="${cls}">
${items.map(s => `        <li>${s}</li>`).join('\n')}
      </ul>`;
/* Points with a title: an icon each when the row gives one (["Title", "text", "icon"]). */
const titled = rows => rows.some(row => row[2])
  ? `<ul class="points">
${rows.map(([a, b, i]) => `        <li><span class="ic" aria-hidden="true"><i class="ph-duotone ph-${i || 'check'} ph"></i></span><div><strong>${a}</strong><p>${b}</p></div></li>`).join('\n')}
      </ul>`
  : `<ul class="plain">
${rows.map(([a, b]) => `        <li><strong>${a}</strong> ${b}</li>`).join('\n')}
      </ul>`;

module.exports = h => {
  const { M, section, band, faq, feeTable, callBtn, waBtn, warning, T, facts, TRADES } = h;
  let F = null; /* form helpers arrive later, once build.js has defined them */

  const hours = () => section('orari', 'Rispondiamo 24 ore su 24, a Milano e in tutta la provincia.', `<div class="split">
        <div>
          <h3>Sempre raggiungibili</h3>
          <ul><li>Pronto intervento tutti i giorni, 24 ore su 24, anche di notte.</li></ul>
        </div>
        <div>
          <h3>Dove arriviamo</h3>
          <ul>
            <li>Milano e tutta la provincia di Milano.</li>
            <li>Fuori provincia? Chiamaci: ti diciamo subito se arriviamo.</li>
            <li><a href="zone-servite/">Controlla il tuo comune</a></li>
          </ul>
        </div>
      </div>`);

  const steps = rows => `<ol class="steps-long">
${rows.map(([a, b]) => `        <li><div><strong>${a}</strong> ${b}</div></li>`).join('\n')}
      </ol>`;

  const ozonePromo = () => section('ozono', 'Sanificazione all’ozono e trattamento odori.', `<div class="who-grid">
        ${M.photo('real-ozono-generatore', '', 'crop tall')}
        <div class="prose">
        <p>Contro cattivi odori, muffe e contaminazione microbica, con generatori di ozono professionali e personale formato.</p>
        <p>Formazione IWM per l’uso del generatore Ozocid 400 (aprile 2026). ${T('Tempo di rientro dopo il trattamento.')}</p>
        <p><a href="sanificazione-ozono/">Come funziona la sanificazione a ozono</a></p>
        </div>
      </div>`);

  return {
    useForms: f => { F = f; },
    hours, ozonePromo,
    HOME_FILM, filmFrame,

    /* ---- trade pages ---- */
    tradeWork: t => {
      const w = t.work || WORK[t.slug];
      return `<!-- 3b. The work (original: "Il lavoro") -->
  ${section('lavoro', 'Il lavoro.', `<div class="shots">
        ${M.photo(M.HERO[t.slug])}
        ${w.shots.map(([cap], i) => M.photo(M.SHOTS[t.slug][i], cap)).join('\n        ')}
      </div>`)}

  <!-- 3c. What we do (original: "Di cosa ci occupiamo") -->
  ${section('scope', 'Di cosa ci occupiamo.', w.groups
    ? `<div class="covers">
${w.groups.map(([title, items]) => `        <div><h3>${title}</h3><ul>${items.map(s => `<li>${s}</li>`).join('')}</ul></div>`).join('\n')}
      </div>`
    : ul(w.scope, 'plain cols'))}`;
    },
    tradeFaq: t => {
      const w = t.work || WORK[t.slug];
      if (!w.wait) return t.faq;
      const out = t.faq.slice();
      out.splice(1, 0, ['Cosa faccio mentre aspetto?', w.wait]);
      return out;
    },

    /* ---- hub: the original /servizi and /pronto-intervento pages ---- */
    /* /pronto-intervento: what to do right now, by emergency */
    emergencyGuide: () => `<section class="section" id="subito" aria-labelledby="h-subito">
    <div class="wrap">
      <h2 id="h-subito">Cosa è successo?</h2>
      <p class="related">
${EMERGENCIES.map(([id, title]) => `        <a href="#${id}">${title.split(/ e |,/)[0]}</a>`).join('\n')}
      </p>
      <div class="covers">
${EMERGENCIES.map(([id, title, tips, slug, link]) => `        <div id="${id}"><h3>${title}</h3><ul>${tips.map(s => `<li>${s}</li>`).join('')}<li><a href="servizi/${slug}/">${link}</a></li></ul></div>`).join('\n')}
      </div>
      ${warning('Odore di gas o di bruciato? Esci, non toccare gli interruttori e chiama il <a href="tel:112">112</a>.')}
    </div>
  </section>`,

    /* both hub pages: the original three steps */
    callSteps: h2 => section('chiami', h2, `<div class="who-grid">
        ${M.photo(M.pick('chiami-ai', 'real-idraulico-cassetta'), '', 'crop tall')}
        <div>${steps([
    ['Ci dici cosa è successo e dove sei.', 'Bastano il problema, il comune e un numero per richiamarti.'],
    ['Ti diciamo quanto costa l’uscita.', 'Dipende dall’orario: è quello della tabella qui sotto.'],
    ['Prima vediamo, poi ti diamo il prezzo.', 'Il tecnico guarda il lavoro e ti dice il prezzo prima di iniziare. Decidi tu.']
  ])}</div>
      </div>`),

    planned: () => section('programmati', 'Non è un’emergenza? Lo programmiamo insieme.', `<div class="prose" style="margin-top: var(--s4)">
        <p>Condizionatori, lavori in ferro e sgomberi li programmiamo insieme. Scrivici e ti richiamiamo per fissare l’intervento.</p>
      </div>
      <p class="related">
        <a href="servizi/climatizzazione/">Climatizzazione</a>
        <a href="servizi/carpenteria-metallica/">Carpenteria metallica</a>
        <a href="servizi/sgombero/">Sgombero</a>
        <a href="contatti/#richiesta">Lascia una richiesta</a>
      </p>`),

    /* ---- company ---- */
    chiSiamoWhy: () => `${section('why', 'Un solo numero per i guasti di casa.', `<div class="who-grid">
        ${M.photo('home-night-v4-ai', 'Anche di notte. Il pronto intervento non chiude: di notte, nel fine settimana e nei giorni di festa.', 'wide')}
        <div class="stack">
          <p class="lead">Quando si rompe qualcosa in casa, in negozio o in ufficio, spesso non sai chi chiamare: l’idraulico, l’elettricista, il fabbro? Noi abbiamo messo i mestieri del pronto intervento sotto un solo nome e un solo numero.</p>
          <p>Chiami, ci dici cosa è successo e dove sei, e organizziamo l’intervento con il tecnico del mestiere giusto: che sia una perdita d’acqua di notte o una ringhiera da rifare.</p>
        </div>
      </div>`)}

  ${section('rules', 'Come lavoriamo.', `${titled([
    ['Un solo numero', 'Qualunque sia il problema, chiami lo stesso numero. Se non sai quale mestiere ti serve, ce lo racconti e ci pensiamo noi.', 'phone-call'],
    ['24 ore su 24', 'Il pronto intervento è attivo giorno e notte, 7 giorni su 7, per tutti e nove i mestieri.', 'clock'],
    ['Prezzi detti prima', 'L’uscita del tecnico ha un costo fisso in base alla fascia oraria, pubblicato sul sito. Il prezzo del lavoro te lo diamo sul posto, dopo aver visto cosa c’è da fare e prima di iniziare: decidi tu. <a href="prezzi/">Vedi il diritto di chiamata</a>.', 'tag'],
    ['Milano e provincia', 'Lavoriamo a Milano e in tutta la provincia: chiamaci e ti diciamo subito se arriviamo da te.', 'map-pin']
  ])}
      <p class="measure" style="margin-top: var(--s4)">Dopo il lavoro ricevi sempre la fattura. Di notte risponde una persona, non una segreteria.</p>`)}`,
    chiSiamoFilm: () => `${section('film', 'Il nostro lavoro, in breve.', `<div class="shots one">
        ${M.film('emergenza-risolta-16x9-it', 'video-poster', 'Emergenza Risolta in 20 secondi', HOME_FILM, 1280, 720)}
      </div>`)}

  ${hours()}`,

    /* ---- contact ---- */
    contattiAfter: () => `${section('dopo', 'Cosa succede dopo.', `<div class="who-grid">
        ${M.photo(M.pick('contatti-dopo-ai', 'real-fabbro-telaio'), '', 'crop tall')}
        <div>${steps([
      ['Rispondiamo e capiamo il problema.', 'Ti facciamo poche domande: dove sei, cosa è successo, se c’è pericolo.'],
      ['Ti diciamo chi viene e quanto costa l’uscita.', 'Il tecnico giusto per il tuo problema. Il prezzo del lavoro te lo diamo sul posto, dopo aver visto cosa c’è da fare e prima di iniziare.'],
      ['Il tecnico interviene e ricevi la fattura.', 'Lavoro fatto, spiegato e fatturato.']
    ])}</div>
      </div>`)}

  ${band('prezzi', 'Quanto costa l’uscita.', `<div class="price-grid">
        <div>
          ${feeTable()}
          <p class="fees-note">Il diritto di chiamata copre l’arrivo del tecnico. Non è il prezzo del lavoro.</p>
        </div>
        <div class="agreement">
          <h3>Prima vediamo, poi ti diamo il prezzo</h3>
          <p style="margin-top: var(--s2)">Ogni guasto è diverso, per questo non diamo prezzi a distanza. Il tecnico arriva, vede cosa c’è da fare e ti dice quanto costa il lavoro prima di iniziare. Decidi tu se procedere: nessuna sorpresa.</p>
          <p class="small" style="margin-top: var(--s3)"><a href="prezzi/">Cosa copre l’uscita e cosa no</a></p>
        </div>
      </div>`)}

  ${hours()}

  ${section('dati', 'Dati aziendali.', facts())}`,

    /* ---- ozone ---- */
    ozonoBenefits: () => section('vantaggi', 'I vantaggi del trattamento professionale con ozono.', `<p class="measure" style="margin-top: var(--s3)">Negli ambienti interni, in condizioni operative appropriate e validate, il trattamento con ozono porta questi vantaggi.</p>
      ${titled([
        ['Batteri e virus', 'Riduzione e inattivazione di determinati microrganismi.', 'shield-check'],
        ['Muffe e funghi', 'Riduzione della contaminazione microbica.', 'drop'],
        ['Cattivi odori', 'Fumo, cucina, animali domestici e altre fonti persistenti.', 'wind'],
        ['Sanificazione degli ambienti', 'Ambienti interni trattati con apparecchiature avanzate per la generazione di ozono.', 'house'],
        ['Senza pesticidi tradizionali', 'Nessuna applicazione abituale di pesticidi chimici convenzionali.', 'hand-heart'],
        [T('Fino al 99,9% di riduzione microbica'), 'Ove supportato dalla documentazione tecnica del produttore e da test di laboratorio.', 'seal-check']
      ])}`),
    ozonoRemoves: () => section('elimina', 'Cosa elimina.', ul(['Odori: fumo, animali, muffa, cibo, sudore, vomito', 'Batteri e virus nell’aria e sulle superfici', 'Muffe e lieviti', 'Allergeni e acari della polvere', 'Pollini e polveri sottili'], 'plain cols')),
    ozonoDocs: () => `${section('documenti', 'Formazione e documentazione.', `<p class="measure" style="margin-top: var(--s3)">I documenti, così come li abbiamo ricevuti. Apri l’immagine o il PDF per leggerli per intero.</p>
      <div class="split">
        <div>
          <h3>Attestato di partecipazione al corso di formazione</h3>
          <ul>
            <li>IWM International Water Machines · 3 aprile 2026</li>
            <li>Corso «OZONO: biocida e virustatico. Come sanificare un ambiente mediante ozono», per l’utilizzo del generatore di ozono Ozocid 400. L’attestato è rilasciato al Sig. Vincenzo Basile per conto della società Emergenza Risolta SRL ed è firmato dal legale rappresentante di IWM.</li>
            <li><a href="documenti/ozono/attestato-corso-ozono-iwm-2026-04-03.pdf">Apri il PDF (291 KB)</a></li>
            <li><a href="documenti/ozono/attestato-corso-ozono-iwm-2026-04-03.pdf"><img class="doc" src="documenti/ozono/attestato-corso-ozono-iwm-2026-04-03.webp" alt="Attestato di partecipazione al corso IWM, 3 aprile 2026" width="900" height="636" loading="lazy" decoding="async"></a></li>
          </ul>
        </div>
        <div>
          <h3>Validazioni scientifiche dell’uso dell’ozono</h3>
          <ul>
            <li>Documento di sintesi · riporta il protocollo n. 24482 del 31 luglio 1996</li>
            <li>${T('Riporta il riconoscimento dell’ozono da parte del Ministero della Salute (protocollo n. 24482 del 31 luglio 1996) come «presidio naturale per la sterilizzazione degli ambienti contaminati». Cita due studi: Università di Trieste (2007-2008) e Università di Pavia (2004). Elenca anche i protocolli delle Università di Napoli, Udine e Parma e dell’Istituto Superiore di Sanità.')}</li>
            <li><a href="documenti/ozono/validazioni-scientifiche-ozono.pdf">Apri il PDF (316 KB)</a></li>
            <li><a href="documenti/ozono/validazioni-scientifiche-ozono.pdf"><img class="doc" src="documenti/ozono/validazioni-scientifiche-ozono.webp" alt="Documento di sintesi sulle validazioni scientifiche dell’ozono" width="900" height="1272" loading="lazy" decoding="async"></a></li>
          </ul>
        </div>
      </div>`)}

  ${section('tradizionale', 'Per insetti e roditori serve la disinfestazione tradizionale.', `<p class="measure" style="margin-top: var(--s3)">Per ogni tipo di infestazione usiamo il trattamento professionale adatto.</p>
      <div class="split">
        <div>
          <h3>Disinfestazione tradizionale</h3>
          <ul><li>Cimici dei letti</li><li>Blatte</li><li>Vespe e nidi di vespe</li><li>Ratti e topi</li><li>Pulci, zecche e acari</li><li>Tarme e altri infestanti domestici</li></ul>
        </div>
        <div>
          <h3>L’ozono a supporto della disinfestazione</h3>
          <ul><li>Acari</li><li>Muffe e batteri che attirano gli insetti</li><li>${T('Blatte, formiche, topi, zanzare e cimici')}</li><li><a href="servizi/disinfestazione/">Vai alla disinfestazione</a></li></ul>
        </div>
      </div>`)}`,

    /* ---- video assistance: the original has its own form on the page ---- */
    videoForm: () => `${section('richiesta', 'Richiedi la videoassistenza.', `<p class="measure" style="margin-top: var(--s3)">Se è un’emergenza in corso, non aspettare la videochiamata: chiama.</p>
      ${F.formShell('video-form', `${F.fText('nome', 'Nome', { required: true, error: 'Scrivi il tuo nome', auto: 'name' })}
        ${F.fText('telefono', 'Telefono', { required: true, error: 'Scrivi il numero a cui richiamarti', type: 'tel', auto: 'tel', hint: 'Ti richiamiamo a questo numero.' })}
        ${F.fText('comune', 'Dove sei', { opt: true, auto: 'address-level2', hint: 'Comune o zona, ad esempio Monza.' })}
        <div class="field">
          <label for="problema">Qual è il problema</label>
          <span class="hint" id="problema-hint">Cosa succede, dove, da quando. Se hai già provato qualcosa, dillo.</span>
          <textarea class="textarea" id="problema" name="problema" aria-describedby="problema-hint" required data-error="Descrivi il problema"></textarea>
          <span class="field-error">Descrivi il problema</span>
        </div>
        <div class="field">
          <label for="foto">Foto del problema <span class="optional">(facoltativo)</span></label>
          <span class="hint" id="foto-hint">Fino a 5 file: JPG, PNG o WEBP, massimo 3 MB ciascuno.</span>
          <input class="file" id="foto" name="foto" type="file" accept="image/*" multiple aria-describedby="foto-hint">
        </div>
        <fieldset>
          <legend>Quando puoi fare la videochiamata? <span class="optional">(facoltativo)</span></legend>
          <span class="hint">È un’indicazione: l’orario lo fissiamo insieme al telefono.</span>
          <div class="check"><input type="checkbox" id="q-subito" name="quando" value="appena possibile"><label for="q-subito">Appena possibile</label></div>
          <div class="check"><input type="checkbox" id="q-mattina" name="quando" value="mattina"><label for="q-mattina">Mattina</label></div>
          <div class="check"><input type="checkbox" id="q-pomeriggio" name="quando" value="pomeriggio"><label for="q-pomeriggio">Pomeriggio</label></div>
          <div class="check"><input type="checkbox" id="q-sera" name="quando" value="sera"><label for="q-sera">Sera</label></div>
        </fieldset>
        ${F.fText('email', 'Email', { opt: true, type: 'email', auto: 'email' })}
        ${F.privacyCheck('video')}
        <div class="check">
          <input type="checkbox" id="video-termini" name="termini" required data-error="Conferma di aver letto i termini della videoassistenza">
          <label for="video-termini">Ho letto e accetto i <a href="videoassistenza/termini/">termini della videoassistenza</a></label>
        </div>`, 'Invia la richiesta', 'Richiesta inviata. Ti richiamiamo per fissare giorno e ora della videochiamata.')}`)}

  ${section('dopo', 'Cosa succede dopo.', ul(['Ti richiamiamo per fissare giorno e ora della videochiamata.', 'Prima della videochiamata ti diciamo se ha un costo e quanto.', 'All’ora fissata il tecnico ti chiama in video.']))}`,

    /* ---- careers ---- */
    lavoraRoles: () => section('who', 'Chi cerchiamo: nove mestieri, una sola squadra.', `${titled([
      ['Idraulica', 'Idraulico', 'drop'], ['Elettricista', 'Elettricista', 'lightning'], ['Fabbro e serramenti', 'Fabbro', 'key'], ['Spurghi', 'Tecnico spurghi', 'toilet'], ['Climatizzazione', 'Tecnico climatizzazione', 'snowflake'],
      ['Carpenteria metallica', 'Saldatore · Carpentiere metallico · Artigiano lavorazioni su misura', 'hammer'], ['Cambio gomma', 'Operatore cambio gomma', 'tire'], ['Disinfestazione e sanificazione', 'Disinfestatore', 'bug'], ['Sgombero completo', 'Operatore sgomberi', 'package']
    ])}
      <p class="measure" style="margin-top: var(--s4)"><a href="#candidatura">Candidati</a>: puoi scegliere più di un mestiere.</p>`),
    lavoraAfter: () => `${section('faq', 'Domande sulla candidatura', faq([
      ['Posso candidarmi per più mestieri?', 'Sì. Nel modulo puoi sceglierne quanti vuoi.', true],
      ['Non ho un curriculum: posso candidarmi lo stesso?', 'Sì. Raccontaci la tua esperienza nel messaggio e, se puoi, allega le foto dei lavori che hai fatto.'],
      ['Che file posso allegare?', 'Il curriculum in PDF o Word, fino a 3 certificati (PDF o foto) e fino a 5 foto dei tuoi lavori, per un totale di 4 MB. Se hai altri file, potrai mandarceli dopo il primo contatto.'],
      ['Si lavora anche di notte e nei fine settimana?', 'Il pronto intervento è attivo 24 ore su 24, tutti i giorni. Nel modulo puoi dirci se sei disponibile anche di notte o nei fine settimana.'],
      ['Dove si lavora?', 'A Milano e nei comuni della provincia.'],
      ['Cosa succede ai miei dati?', 'Li usiamo solo per valutare la candidatura e li cancelliamo in automatico dopo il periodo scritto nell’informativa. Puoi chiederne la cancellazione quando vuoi.']
    ]))}

  ${section('closing', 'Il tuo mestiere è tra questi?', `<p class="lead" style="margin-top: var(--s3)">Mandaci la candidatura: bastano pochi minuti.</p>
      <div class="actions" style="margin-top: var(--s5)"><a class="btn btn-ink" href="#candidatura">Candidati ora</a></div>`)}`,
    lavoraFiles: () => `<div class="field">
          <label for="certificati">Certificati e abilitazioni <span class="optional">(facoltativo)</span></label>
          <span class="hint" id="certificati-hint">Fino a 3 file: PDF, JPG, PNG o WEBP, massimo 2 MB ciascuno.</span>
          <input class="file" id="certificati" name="certificati" type="file" accept=".pdf,image/*" multiple aria-describedby="certificati-hint">
        </div>
        <div class="field">
          <label for="lavori">Foto dei tuoi lavori <span class="optional">(facoltativo)</span></label>
          <span class="hint" id="lavori-hint">Fino a 5 file: JPG, PNG o WEBP, massimo 2 MB ciascuno. Niente persone o indirizzi riconoscibili.</span>
          <input class="file" id="lavori" name="lavori" type="file" accept="image/*" multiple aria-describedby="lavori-hint">
        </div>
        `,

    /* ---- pages the original has and the new build did not: News, Recensioni ---- */
    newsMain: (crumbs, hero) => `
  ${crumbs([['Home', ''], ['News']])}

  ${hero({ photo: M.pick('news-hero-ai', 'real-idraulico-scaldabagno'), h1: 'News, offerte e video.', lead: 'Novità dell’azienda, offerte con la loro scadenza, video dei lavori e foto prima e dopo.' })}

  ${section('qui', 'Per ora non abbiamo pubblicato niente.', `<p class="measure" style="margin-top: var(--s3)">Le prime notizie arrivano con i primi lavori. Questo è quello che troverai.</p>
      ${titled([
        ['Novità', 'Quello che cambia in azienda: nuovi servizi, orari dei giorni di festa, avvisi utili.', 'newspaper'],
        ['Offerte', 'Promozioni con il prezzo chiaro, le condizioni scritte e la data di scadenza.', 'tag'],
        ['Video', 'I tecnici al lavoro e brevi consigli. Il video si carica solo se premi play.', 'video-camera'],
        ['Prima e dopo', 'Lavori finiti con le foto di prima e di dopo, ad esempio una cantina sgomberata o una ringhiera rifatta.', 'image']
      ])}`)}

  ${section('newsletter', 'Novità e offerte per email.', `<p class="measure" style="margin-top: var(--s3)">Lasciaci la tua email: ti scriviamo quando c’è un’offerta o una novità. Ti cancelli quando vuoi, con un clic.</p>
      ${F.formShell('newsletter-form', `${F.fText('email', 'La tua email', { required: true, error: 'Scrivi la tua email', type: 'email', auto: 'email', hint: 'Ti mandiamo subito un’email per confermare l’iscrizione.' })}
        <div class="check">
          <input type="checkbox" id="news-consenso" name="consenso" required data-error="Conferma che vuoi ricevere la newsletter">
          <label for="news-consenso">Voglio ricevere per email novità e offerte di Emergenza Risolta</label>
        </div>
        <p class="small">Usiamo la tua email solo per mandarti la newsletter, finché non ti disiscrivi. <a href="privacy/">Informativa privacy</a></p>`, 'Iscriviti', 'Iscrizione ricevuta. Controlla la posta per confermarla.')}`)}`,

    recensioniMain: (crumbs, hero) => `
  ${crumbs([['Home', ''], ['Recensioni']])}

  ${hero({ photo: M.pick('recensioni-hero-ai', 'real-fabbro-cilindro'), h1: 'Recensioni.', lead: 'Hai lavorato con noi? Raccontalo: una recensione aiuta chi cerca un tecnico a scegliere, e aiuta noi a fare meglio.' })}

  ${section('community', 'Ancora nessuna recensione dei clienti.', `<div class="prose" style="margin-top: var(--s4)">
        <p>Le scrivono i clienti stessi: noi le pubblichiamo dopo un controllo e non cambiamo le loro parole.</p>
        <p><a href="#scrivi">Scrivi la prima recensione</a></p>
      </div>`)}

  ${section('google', 'Lascia una recensione su Google.', `<p class="measure" style="margin-top: var(--s3)">Il link e il codice QR compaiono qui appena la scheda Google dell’azienda è attiva.</p>`)}

  ${section('scrivi', 'Racconta la tua esperienza.', `<p class="measure" style="margin-top: var(--s3)">Scrivi com’è andata, bene o male. Ci vogliono due minuti. Se è un’emergenza in corso, chiama: è il modo più veloce.</p>
      ${F.formShell('recensione-form', `<div class="field">
          <label for="voto">Che voto dai?</label>
          <select class="select" id="voto" name="voto" required data-error="Scegli un voto">
            <option value="">Scegli</option><option value="5">5 – Ottimo</option><option value="4">4 – Buono</option><option value="3">3 – Discreto</option><option value="2">2 – Scarso</option><option value="1">1 – Pessimo</option>
          </select>
          <span class="field-error">Scegli un voto</span>
        </div>
        <div class="field">
          <label for="testo">La tua recensione</label>
          <span class="hint" id="testo-hint">Cosa è successo e come ti sei trovato. Scrivi del lavoro: niente numeri di telefono, email o link. Almeno 30 caratteri.</span>
          <textarea class="textarea" id="testo" name="testo" minlength="30" maxlength="1200" aria-describedby="testo-hint" required data-error="Scrivi la tua recensione"></textarea>
          <span class="field-error">Scrivi la tua recensione</span>
        </div>
        ${F.fText('nome', 'Il tuo nome', { required: true, error: 'Scrivi nome e cognome', auto: 'name', hint: 'Scrivi nome e cognome. Sul sito compaiono solo il nome e l’iniziale del cognome.' })}
        ${F.fText('citta', 'Città o paese', { required: true, error: 'Scrivi la città o il paese', auto: 'address-level2' })}
        <div class="field">
          <label for="servizio">Che servizio hai usato? <span class="optional">(facoltativo)</span></label>
          <select class="select" id="servizio" name="servizio">
            <option value="">Scegli</option>
${TRADES.map(t => `            <option>${t.name}</option>`).join('\n')}
            <option>Sanificazione a ozono</option>
            <option>Videoassistenza</option>
          </select>
        </div>
        ${F.fText('quando', 'Quando è stato l’intervento?', { opt: true, hint: 'Ad esempio marzo 2026.' })}
        ${F.fText('email', 'Email', { required: true, error: 'Scrivi la tua email', type: 'email', auto: 'email', hint: 'Non la pubblichiamo. Ci serve per controllare la recensione e risponderti.' })}
        ${F.fText('telefono', 'Telefono', { opt: true, type: 'tel', auto: 'tel', hint: 'Lo usiamo solo se dobbiamo verificare la recensione. Non lo pubblichiamo.' })}
        <div class="check">
          <input type="checkbox" id="rec-consenso" name="consenso" required data-error="Conferma che la recensione può essere pubblicata">
          <label for="rec-consenso">Sono d’accordo che il testo, il voto, il mio nome (nome e iniziale del cognome) e la città siano pubblicati su questo sito.</label>
        </div>
        <p class="small">Email e telefono non vengono mai pubblicati. <a href="privacy/">Informativa privacy</a></p>`, 'Invia la recensione', 'Recensione ricevuta. Una persona la legge prima di pubblicarla.')}`)}

  ${section('dopo', 'Cosa succede dopo.', ul(['Una persona legge la recensione e controlla che parli del nostro lavoro.', 'Se va bene la pubblichiamo così com’è, e ti scriviamo per dirtelo. Se non la pubblichiamo, ti scriviamo il motivo (non scriviamo solo se è spam).', 'Puoi chiederci di toglierla quando vuoi.']))}

  ${section('regole', 'Come gestiamo le recensioni.', `${ul(['Chiediamo un parere a tutti i clienti, a fine lavoro: non solo a chi è contento.', 'Pubblichiamo anche le recensioni negative. Non le togliamo perché non ci piacciono.', 'Non offriamo sconti, regali o altro in cambio di una recensione.', 'Non mostriamo medie o conteggi fatti da noi: quelli veri sono sulla scheda Google.'])}
      ${faq([
        ['Le regole, in breve', 'Ogni recensione viene letta da una persona prima di andare online. Prima del controllo non è visibile a nessuno. Compare come «Cliente verificato» chi scrive dal link personale che mandiamo dopo l’intervento, o chi abbiamo confermato noi come nostro cliente. Chi scrive dal modulo aperto è pubblicato lo stesso, dopo lo stesso controllo, ma senza l’etichetta. Non modifichiamo le parole dei clienti. Per segnalare una recensione, scrivici dalla pagina dei contatti e indica il suo numero: la controlliamo e ti rispondiamo.'],
        ['Quando togliamo una recensione', 'Solo per uno di questi motivi, e avvisiamo chi l’ha scritta con una email che spiega perché (tranne per lo spam): è spam o pubblicità; non parla del nostro lavoro; contiene insulti o minacce; mostra dati personali di altri; contiene cose illegali o false su persone; non è di un cliente vero; è uguale a un’altra già inviata; la persona che l’ha scritta ci chiede di toglierla.']
      ])}
      <p class="measure" style="margin-top: var(--s4)">Dopo il lavoro ti mandiamo il link personale per scrivere la recensione qui sul sito, e quello per lasciarla su Google.</p>`)}`
  };
};
module.exports.WORK = WORK;
module.exports.HOME_FILM = HOME_FILM;
