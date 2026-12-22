/* The nine disinfestation services, each with its own page under /servizi/sanificazione-disinfestazione/<slug> (moved 2026-12-19).
   Written on 17 December 2026 from the client's brief "Disinfestazione e derattizzazione H24"
   (Dossier Web, sections 1–4): the eleven categories of section 2, with wood and pantry pests on one page and
   mould and odours on the ozone page. The brief's rules hold on every page: ozone is never offered against
   rodents, insects or mites; nobody stays in a room during a treatment; no "99%", "innocuo", "senza residui"
   or re-entry times. Facts the business has not confirmed yet are wrapped in T() (see Open Questions.md).

   Same fields as content/trades.js, plus:
   - parent: the hub these pages hang from, the trade "disinfestazione" (servizi/sanificazione-disinfestazione/)
   - work: what content/original.js keeps in WORK for the nine trades (film description, captions, scope, wait)
   - urgent: what content/extra.js keeps in URGENT ("Chiama subito se" / "Può aspettare se") */
const T = s => `<span class="todo">${s}</span>`;
const PRICE = 'Per la disinfestazione paghi l’uscita, da € 61 a € 122. Il lavoro lo approvi prima.';
const SIBLINGS = ['derattizzazione', 'blatte-scarafaggi', 'formiche-insetti-striscianti', 'insetti-volanti', 'vespe-calabroni',
  'cimici-dei-letti', 'pulci-zecche-acari', 'tarli-derrate'];
const others = (slug, n = 3) => {
  const i = SIBLINGS.indexOf(slug);
  return [1, 2, 3].slice(0, n).map(k => SIBLINGS[(i + k) % SIBLINGS.length]);
};
const ZONE = ['In quali zone lavorate?', 'ZONE'];
const COST = name => [`Quanto costa ${name}?`, 'PRICE', true];

module.exports = [
  {
    slug: 'derattizzazione', name: 'Derattizzazione', typical: 'Topi e ratti in casa, cantina, cortile',
    title: 'Derattizzazione a Milano: topi e ratti, 24 ore su 24',
    desc: 'Derattizzazione a Milano e provincia per case, condomini, cantine, ristoranti e magazzini: topi domestici, ratti neri e ratti delle fogne.',
    h1: 'Topi o ratti a Milano? Derattizzazione, giorno e notte.',
    lead: 'Per case, condomini, cantine, ristoranti e magazzini. Cerchiamo da dove entrano, mettiamo le postazioni dove servono e chiudiamo i passaggi.',
    wa: 'Ciao, ho un problema di topi o ratti. Zona: … Dove li vedo: …',
    nowTitle: 'Mentre aspetti, non toccare niente.',
    steps: ['Non toccare topi, escrementi o esche a mani nude.', 'Chiudi il cibo in contenitori ermetici e tieni lontani bambini e animali.'],
    pictos: ['lontano', 'oggetti-valore'],
    rows: [
      ['Topi in casa o in cucina', 'Dicci in quale stanza li vedi o li senti, e da quanto tempo.'],
      ['Ratti in cantina, cortile o box', 'Dicci dove vedi i segni: escrementi, rosicchiature, tane.'],
      ['Rumori nei muri o nel controsoffitto', 'Dicci a che ora li senti e in quale stanza.'],
      ['Ristorante, bar o magazzino', 'Dicci il tipo di locale e quando possiamo lavorare a locale chiuso.'],
      ['Parti comuni del condominio', 'Per l’amministratore: sopralluogo e piano di controllo.']
    ],
    priceH2: PRICE, role: 'il tecnico',
    scope: 'Topi domestici, ratti neri e ratti delle fogne: vie di accesso, segni di presenza, postazioni di controllo, chiusura dei varchi e prevenzione.',
    faqTitle: 'Domande sulla derattizzazione',
    faq: [
      COST('una derattizzazione'),
      ['Usate l’ozono contro i topi?', 'No. Contro topi e ratti serve una derattizzazione mirata: l’ozono non sostituisce questi metodi.'],
      ['Dove mettete le postazioni?', 'Lungo i muri e nei punti di passaggio, chiuse a chiave e fissate, lontano dalle zone dove giocano bambini e animali. Ti diciamo dove sono e quando torniamo a controllarle.'],
      ['Lavorate anche per ristoranti e condomini?', 'Sì: abitazioni, condomini, uffici, negozi, ristoranti e magazzini. Per i locali alimentari valutiamo prima i requisiti del settore.'],
      ZONE
    ],
    urgent: {
      now: ['Vedi topi o ratti in casa, in cucina o dove si prepara il cibo.', 'Senti rumori nei muri o nel controsoffitto ogni notte.', 'Hai un locale aperto al pubblico.'],
      wait: ['Hai trovato pochi escrementi in cantina o nel box.', 'Vuoi un controllo periodico delle parti comuni.']
    },
    work: {
      film: 'Animazione senza audio, 17 secondi. In una cantina, due topi escono da un buco alla base del muro e girano intorno agli scatoloni e a un sacchetto di farina. Arriva una postazione di derattizzazione nera, che si sistema lungo il muro. I topi tornano nel buco e il buco viene chiuso. La cantina resta in ordine, con la postazione lungo la parete.',
      shots: [['La postazione si sistema lungo il muro.', true], ['Il varco chiuso, la cantina in ordine.', true]],
      /* captions for the Gemini photos, when they replace the film frames */
      photoShots: [['Postazioni chiuse a chiave lungo il muro.', true], ['Si chiudono i varchi da cui entrano.', true]],
      scope: ['Topi domestici, ratti neri e ratti delle fogne', 'Ricerca delle vie di accesso e dei segni di presenza', 'Postazioni di controllo chiuse e fissate', 'Chiusura dei varchi intorno a tubi e porte', 'Controlli successivi e prevenzione', 'Case, condomini, cantine, ristoranti e magazzini'],
      wait: 'Non toccare topi, escrementi o esche a mani nude. Chiudi il cibo e tieni lontani bambini e animali.'
    },
    related: others('derattizzazione'), parent: 'disinfestazione'
  },
  {
    slug: 'blatte-scarafaggi', name: 'Blatte e scarafaggi', typical: 'Cucine, bagni, cantine, locali',
    title: 'Disinfestazione blatte e scarafaggi a Milano',
    desc: 'Disinfestazione da blatte e scarafaggi a Milano e provincia: blatta germanica, blatta orientale e altre specie in cucine, bagni, cantine e locali.',
    h1: 'Blatte e scarafaggi a Milano: li togliamo da dove si nascondono.',
    lead: 'Cucine, bagni, cantine, vani tecnici e locali. Trattiamo i punti dove si nascondono, non solo dove li vedi.',
    wa: 'Ciao, ho blatte o scarafaggi. Zona: … Dove li vedo: …',
    nowTitle: 'Mentre aspetti, togli il cibo dalla vista.',
    steps: ['Chiudi il cibo e lava i piatti: niente avanzi fuori la notte.', 'Non spruzzare insetticidi da supermercato: le spingi a nascondersi meglio.'],
    pictos: ['oggetti-valore', 'lontano'],
    rows: [
      ['Blatte in cucina', 'Dicci se le vedi di notte, sotto il lavello o dietro il frigorifero.'],
      ['Scarafaggi in bagno o in cantina', 'Dicci se escono dagli scarichi o dalle pareti.'],
      ['Ristorante, bar o negozio di alimentari', 'Dicci quando possiamo lavorare a locale chiuso.'],
      ['Condominio', 'Dicci se le vedono anche i vicini o nelle parti comuni.']
    ],
    priceH2: PRICE, role: 'il tecnico',
    scope: 'Blatta germanica, blatta orientale e altre specie: cucine, bagni, cantine, vani tecnici e aree di servizio.',
    faqTitle: 'Domande sulle blatte',
    faq: [
      COST('la disinfestazione dalle blatte'),
      ['Devo uscire di casa?', 'Dipende dal trattamento. Te lo diciamo prima: dove serve, durante il trattamento nella stanza non resta nessuno.'],
      ['Basta un solo intervento?', 'Spesso serve un controllo successivo, perché le uova si schiudono dopo. Te lo diciamo dopo aver visto i locali.'],
      ['Lavorate anche per ristoranti?', 'Sì, con una valutazione del locale, degli alimenti e delle attrezzature. Lavoriamo a locale chiuso.'],
      ZONE
    ],
    urgent: {
      now: ['Le vedi in cucina o dove si prepara il cibo.', 'Hai un locale aperto al pubblico.', 'Le vedi anche di giorno: di solito vuol dire che sono tante.'],
      wait: ['Ne hai vista una sola in cantina.', 'Vuoi un controllo preventivo.']
    },
    work: {
      film: 'Animazione senza audio, 17 secondi. Sotto il lavello di una cucina, di notte, alcuni scarafaggi escono da sotto lo zoccolo dei mobili. Arriva un applicatore di gel, che lascia piccole gocce negli angoli del mobile. Gli scarafaggi tornano sotto lo zoccolo e spariscono. L’anta si chiude sulla cucina pulita.',
      shots: [['Gel negli angoli del mobile, dove si nascondono.', true], ['La cucina libera, l’anta chiusa.', true]],
      /* captions for the Gemini photos, when they replace the film frames */
      photoShots: [['Gel nelle fessure dei mobili svuotati.', true], ['Trattamento mirato lungo i battiscopa, a locale chiuso.', true]],
      scope: ['Blatta germanica, blatta orientale e altre specie', 'Cucine, bagni, cantine, vani tecnici e aree di servizio', 'Gel e trattamenti mirati nei punti di rifugio', 'Trappole di monitoraggio e controlli successivi', 'Ristoranti, bar e negozi di alimentari'],
      wait: 'Chiudi il cibo e non lasciare avanzi fuori la notte. Non spruzzare insetticidi da supermercato.'
    },
    related: others('blatte-scarafaggi'), parent: 'disinfestazione'
  },
  {
    slug: 'formiche-insetti-striscianti', name: 'Formiche e insetti striscianti', typical: 'Formiche, pesciolini d’argento',
    title: 'Disinfestazione formiche a Milano: formiche e pesciolini d’argento',
    desc: 'Disinfestazione da formiche, pesciolini d’argento e altri insetti striscianti a Milano e provincia, in casa e negli spazi esterni.',
    h1: 'Formiche in casa a Milano? Le fermiamo dove entrano.',
    lead: 'Formiche, pesciolini d’argento e altri insetti striscianti. Troviamo il punto da cui entrano e lo trattiamo lì.',
    wa: 'Ciao, ho formiche o altri insetti in casa. Zona: … Dove li vedo: …',
    nowTitle: 'Mentre aspetti, aiutaci a trovare la fila.',
    steps: ['Non pulire la fila di formiche: ci mostra da dove entrano.', 'Chiudi zucchero, miele e cibo per animali.'],
    pictos: ['foto-whatsapp', 'oggetti-valore'],
    rows: [
      ['Formiche in cucina', 'Dicci da dove arriva la fila: finestra, battiscopa, balcone.'],
      ['Formiche sul balcone o in giardino', 'Dicci se entrano anche in casa.'],
      ['Pesciolini d’argento in bagno', 'Dicci se il bagno è umido o senza finestra.'],
      ['Altri insetti sulle pareti o sul pavimento', 'Se puoi, mandaci una foto su WhatsApp.']
    ],
    priceH2: PRICE, role: 'il tecnico',
    scope: 'Formiche, pesciolini d’argento e altri infestanti delle superfici e degli ambienti interni.',
    faqTitle: 'Domande sulle formiche',
    faq: [
      COST('la disinfestazione dalle formiche'),
      ['Perché non devo pulire la fila?', 'Perché ci mostra il punto da cui entrano: è lì che conviene trattare.'],
      ['Trattate anche il balcone e il giardino?', 'Sì, se le formiche arrivano da fuori trattiamo anche il perimetro esterno.'],
      ZONE
    ],
    urgent: {
      now: ['Le formiche sono arrivate al cibo o alla cucina di un locale.', 'Ne vedi tante e in più stanze.'],
      wait: ['Una piccola fila sul balcone.', 'Qualche pesciolino d’argento in bagno.']
    },
    work: {
      film: 'Animazione senza audio, 17 secondi. Una fila di formiche entra da una fessura del battiscopa e attraversa il parquet fino alla ciotola rossa del cane. Arriva un applicatore di gel, che tratta la fessura. Le formiche spariscono. La ciotola resta sul pavimento pulito.',
      shots: [['Il gel nel punto da cui entrano.', true], ['Il pavimento libero dalle formiche.', true]],
      /* captions for the Gemini photos, when they replace the film frames */
      photoShots: [['Gel nel punto da cui entrano.', true], ['Trattamento del perimetro esterno.', true]],
      scope: ['Formiche in casa, sul balcone e in giardino', 'Pesciolini d’argento e altri insetti striscianti', 'Ricerca dei punti di ingresso', 'Esche e gel nei punti di ingresso', 'Trattamento del perimetro esterno'],
      wait: 'Non pulire la fila di formiche: ci mostra da dove entrano. Chiudi zucchero, miele e cibo per animali.'
    },
    related: others('formiche-insetti-striscianti'), parent: 'disinfestazione'
  },
  {
    slug: 'insetti-volanti', name: 'Zanzare, mosche e insetti volanti', typical: 'Zanzare, mosche, moscerini',
    title: 'Disinfestazione zanzare e mosche a Milano',
    desc: 'Disinfestazione da zanzare, zanzara tigre, mosche, moscerini e tignole a Milano e provincia: giardini, cortili condominiali e locali.',
    h1: 'Zanzare e mosche a Milano: partiamo da dove nascono.',
    lead: 'Giardini, cortili condominiali, balconi e locali. Cerchiamo i ristagni e le fonti di attrazione, poi trattiamo.',
    wa: 'Ciao, ho un problema di zanzare o mosche. Zona: … Tipo di spazio: …',
    nowTitle: 'Mentre aspetti, togli l’acqua ferma.',
    steps: ['Svuota sottovasi, secchi e tutto ciò che raccoglie acqua.', 'Chiudi bene i bidoni dei rifiuti.'],
    pictos: ['secchio', 'oggetti-valore'],
    rows: [
      ['Zanzare in giardino o nel cortile', 'Dicci quanto è grande lo spazio e se ci sono tombini o ristagni.'],
      ['Zanzara tigre sul balcone', 'Dicci se ci sono vasi, sottovasi o grondaie.'],
      ['Mosche o moscerini in un locale', 'Dicci che locale è e dove si concentrano.'],
      ['Tignole in casa', 'Dicci se le vedi in dispensa o negli armadi.']
    ],
    priceH2: PRICE, role: 'il tecnico',
    scope: 'Zanzare, mosche, moscerini e tignole: valutazione dei focolai e delle fonti di attrazione, trattamenti in giardini, cortili e locali.',
    faqTitle: 'Domande su zanzare e mosche',
    faq: [
      COST('la disinfestazione dalle zanzare'),
      ['Devo restare dentro durante il trattamento?', 'Durante il trattamento all’aperto nella zona non resta nessuno, animali compresi. Ti diciamo prima quando puoi tornare.'],
      ['Trattate anche i tombini del condominio?', 'Sì, i tombini e le caditoie sono spesso il primo focolaio.'],
      ZONE
    ],
    urgent: {
      now: ['Hai un locale alimentare con mosche nella zona di lavoro.', 'C’è un evento all’aperto nei prossimi giorni.'],
      wait: ['Qualche zanzara la sera sul balcone.', 'Vuoi un piano per tutta l’estate.']
    },
    work: {
      film: 'Animazione senza audio, 17 secondi. Su un balcone, la sera, le zanzare girano intorno a un vaso di gerani; nel sottovaso c’è acqua ferma. Arriva una lancia per il trattamento, che spruzza alla base della pianta. Il sottovaso si svuota e le zanzare se ne vanno. Il balcone resta tranquillo.',
      shots: [['Il trattamento alla base della pianta.', true], ['Il balcone tranquillo, il sottovaso vuoto.', true]],
      /* captions for the Gemini photos, when they replace the film frames */
      photoShots: [['Trattamento di siepi e cespugli, senza persone nell’area.', true], ['Trattamento larvicida nelle caditoie.', true]],
      scope: ['Zanzare e zanzara tigre', 'Mosche, moscerini e tignole', 'Ricerca dei focolai: tombini, sottovasi, grondaie', 'Trattamenti di giardini, cortili e balconi', 'Locali commerciali e alimentari'],
      wait: 'Svuota sottovasi e secchi, e chiudi bene i bidoni dei rifiuti.'
    },
    related: others('insetti-volanti'), parent: 'disinfestazione'
  },
  {
    slug: 'vespe-calabroni', name: 'Vespe e calabroni', typical: 'Nidi sotto gronde, tapparelle, alberi',
    title: 'Rimozione nidi di vespe e calabroni a Milano, 24 ore su 24',
    desc: 'Trattamento e rimozione di nidi di vespe e calabroni a Milano e provincia, da parte di personale qualificato. Per le api, recupero dove possibile.',
    h1: 'Un nido di vespe o calabroni? Non avvicinarti: arriviamo noi.',
    lead: 'Sotto la gronda, nel cassonetto della tapparella, in un albero. Trattiamo il nido in tuta protettiva e lo rimuoviamo.',
    wa: 'Ciao, ho un nido di vespe o calabroni. Zona: … Dove si trova il nido: …',
    nowTitle: 'Mentre aspetti, stai lontano dal nido.',
    steps: ['Tieni lontani bambini e animali.', 'Non avvicinarti, non spruzzare niente e non provare a toglierlo.'],
    pictos: ['lontano', 'nido-no'],
    warning: 'Qualcuno è stato punto e ha difficoltà a respirare? Chiama subito il <a href="tel:112">112</a>.',
    rows: [
      ['Nido sotto la gronda o il balcone', 'Dicci a che altezza si trova e quanto è grande.'],
      ['Vespe nel cassonetto della tapparella', 'Non aprire e non chiudere la tapparella. Dicci da quale finestra.'],
      ['Calabroni in un albero o nel sottotetto', 'Dicci dove entrano ed escono.'],
      ['Sono api, non vespe', 'Le api richiedono un approccio diverso: si privilegia il recupero.']
    ],
    priceH2: PRICE, role: 'il tecnico',
    scope: 'Valutazione e gestione dei nidi di vespe e calabroni da parte di personale qualificato. Le api richiedono un approccio distinto, privilegiando il recupero.',
    faqTitle: 'Domande su vespe e calabroni',
    faq: [
      COST('la rimozione di un nido'),
      ['Venite anche di sera o nel weekend?', 'Sì, 24 ore su 24, tutti i giorni. Di notte risponde una persona, non una segreteria.'],
      ['E se sono api?', 'Le api non si trattano come le vespe: si privilegia il recupero, dove possibile.'],
      ['Posso toglierlo da solo?', 'No: un nido disturbato può far uscire tutte le vespe insieme. Stai lontano e chiamaci.'],
      ZONE
    ],
    urgent: {
      now: ['Il nido è vicino a una porta, una finestra o un balcone usato.', 'In casa c’è chi è allergico alle punture.', 'Le vespe entrano in casa.'],
      wait: ['Un nido piccolo e lontano dai passaggi.', 'Un nido vecchio, senza vespe intorno.']
    },
    work: {
      film: 'Animazione senza audio, 17 secondi. Sotto la gronda di una casa, le vespe girano intorno a un nido di carta. Arriva una lancia, che tratta il nido con una leggera nuvola di polvere. Le vespe se ne vanno e il nido viene rimosso. La gronda resta libera, sopra la finestra con i gerani.',
      shots: [['Il nido trattato, le vespe se ne vanno.', true], ['La gronda libera dopo la rimozione.', true]],
      /* captions for the Gemini photos, when they replace the film frames */
      photoShots: [['Trattamento del nido in tuta protettiva.', true], ['Il nido trattato viene staccato e chiuso in un sacco.', true]],
      scope: ['Nidi di vespe sotto gronde, balconi e tapparelle', 'Nidi di calabroni in alberi, sottotetti e cavità', 'Intervento in tuta protettiva da parte di personale qualificato', 'Rimozione del nido dopo il trattamento', 'Api: recupero, dove possibile'],
      wait: 'Tieni lontani bambini e animali. Non avvicinarti al nido e non provare a toglierlo.'
    },
    related: others('vespe-calabroni'), parent: 'disinfestazione'
  },
  {
    slug: 'cimici-dei-letti', name: 'Cimici dei letti', typical: 'Case, hotel, B&B',
    title: 'Disinfestazione cimici dei letti a Milano: case, hotel, B&B',
    desc: 'Disinfestazione da cimici dei letti a Milano e provincia: valutazione degli ambienti e trattamento mirato di rifugi, tessili e arredi, con controlli successivi.',
    h1: 'Cimici dei letti a Milano: le cerchiamo nelle cuciture, nei letti e negli arredi.',
    lead: 'Per case, hotel e B&B. Valutiamo gli ambienti, trattiamo rifugi, tessili e arredi, e torniamo a controllare.',
    wa: 'Ciao, credo di avere le cimici dei letti. Zona: … Dove le ho viste: …',
    nowTitle: 'Mentre aspetti, non spostare niente.',
    steps: ['Non portare materassi, cuscini o vestiti in altre stanze.', 'Chiudi lenzuola e vestiti in sacchi di plastica sigillati.'],
    pictos: ['oggetti-valore', 'foto-whatsapp'],
    rows: [
      ['Punture al mattino', 'Dicci in quale letto dormi e da quante notti.'],
      ['Macchie scure sul materasso', 'Se puoi, mandaci una foto su WhatsApp.'],
      ['Hotel o B&B', 'Dicci quante camere sono interessate e quando sono libere.'],
      ['Dopo un viaggio', 'Lascia la valigia chiusa e non disfarla in camera.']
    ],
    priceH2: PRICE, role: 'il tecnico',
    scope: 'Valutazione degli ambienti e trattamento mirato di rifugi, tessili e aree interessate; controlli successivi.',
    faqTitle: 'Domande sulle cimici dei letti',
    faq: [
      COST('la disinfestazione dalle cimici dei letti'),
      ['Devo buttare il materasso?', 'Di solito no. Dopo aver visto gli ambienti ti diciamo cosa si tratta e cosa conviene sostituire.'],
      ['Quante volte dovete venire?', 'Dipende dalla specie, dai materiali e da quanto è estesa l’infestazione. Spesso serve almeno un controllo successivo.'],
      ['Lavorate per hotel e B&B?', 'Sì, anche camera per camera, nei giorni in cui sono libere.'],
      ZONE
    ],
    urgent: {
      now: ['Hai un hotel o un B&B con ospiti in arrivo.', 'Ti svegli con nuove punture ogni notte.'],
      wait: ['Hai un dubbio dopo un viaggio, senza punture.', 'Vuoi un controllo preventivo delle camere.']
    },
    work: {
      film: 'Animazione senza audio, 17 secondi. Ai piedi di un letto, alcune cimici camminano lungo la cucitura del materasso. Arriva una lancia a vapore, che passa lungo la cucitura con un filo di vapore. Le cimici spariscono. Il letto resta in ordine, con la coperta rossa.',
      shots: [['Il vapore lungo la cucitura del materasso.', true], ['Il letto in ordine dopo il trattamento.', true]],
      /* captions for the Gemini photos, when they replace the film frames */
      photoShots: [['Vapore secco su cuciture e giunture del letto.', true], ['Trattamento mirato di battiscopa e bordi.', true]],
      scope: ['Cimici dei letti in case, hotel e B&B', 'Ispezione di materassi, letti, divani e arredi', 'Vapore secco e trattamenti mirati', 'Indicazioni per lenzuola, vestiti e tessili', 'Controlli successivi'],
      wait: 'Non spostare materassi o vestiti in altre stanze. Chiudi lenzuola e vestiti in sacchi sigillati.'
    },
    related: others('cimici-dei-letti'), parent: 'disinfestazione'
  },
  {
    slug: 'pulci-zecche-acari', name: 'Pulci, zecche e acari', typical: 'Tappeti, divani, giardini',
    title: 'Disinfestazione pulci, zecche e acari a Milano',
    desc: 'Disinfestazione da pulci, zecche e acari a Milano e provincia: trattamenti ambientali di case e giardini, non sugli animali o sulle persone.',
    h1: 'Pulci, zecche o acari? Trattiamo la casa e il giardino.',
    lead: 'Trattamenti ambientali di tappeti, divani, cucce e giardini. Non trattiamo gli animali né le persone: per il tuo animale senti il veterinario.',
    wa: 'Ciao, ho un problema di pulci, zecche o acari. Zona: … Dove: …',
    nowTitle: 'Mentre aspetti, prepara la casa.',
    steps: ['Porta il tuo animale dal veterinario: il trattamento dell’animale è suo.', 'Lava a caldo cucce, coperte e cuscini dell’animale.'],
    pictos: ['lontano', 'oggetti-valore'],
    rows: [
      ['Pulci in casa', 'Dicci in quali stanze e se hai animali.'],
      ['Zecche in giardino', 'Dicci quanto è grande il giardino e se ci sono erba alta o siepi.'],
      ['Acari e polvere', 'Dicci quali ambienti e tessili ti preoccupano.'],
      ['Dopo un trasloco o un inquilino con animali', 'Dicci quante stanze e se la casa è vuota.']
    ],
    priceH2: PRICE, role: 'il tecnico',
    scope: 'Interventi ambientali specifici contro pulci, zecche e acari, non trattamenti direttamente sugli animali o sulle persone.',
    faqTitle: 'Domande su pulci, zecche e acari',
    faq: [
      COST('la disinfestazione dalle pulci'),
      ['Trattate anche il mio cane o gatto?', 'No: trattiamo solo gli ambienti. Per l’animale serve il veterinario.'],
      ['Durante il trattamento posso restare in casa con l’animale?', 'No. Persone e animali restano fuori dalle stanze trattate finché non ti diciamo che puoi rientrare.'],
      ZONE
    ],
    urgent: {
      now: ['Le pulci pungono te o la famiglia ogni giorno.', 'Hai trovato zecche dopo essere stato in giardino.'],
      wait: ['Vuoi un trattamento preventivo del giardino.', 'Hai un dubbio sugli acari della polvere.']
    },
    work: {
      film: 'Animazione senza audio, 17 secondi. Su un tappeto, vicino al divano e a una cuccia rossa vuota, alcune pulci saltano. Arriva una lancia, che tratta i bordi del tappeto e lo spazio sotto il divano. Le pulci spariscono. Il soggiorno resta pulito, con la cuccia pronta.',
      shots: [['Il trattamento dei bordi del tappeto e sotto il divano.', true], ['Il soggiorno pulito, la cuccia pronta.', true]],
      /* captions for the Gemini photos, when they replace the film frames */
      photoShots: [['Trattamento di tappeti e divano, senza persone né animali.', true], ['Trattamento di erba alta e siepi contro le zecche.', true]],
      scope: ['Pulci in casa, tappeti, divani e cucce', 'Zecche in giardini e aree verdi', 'Acari e tessili', 'Solo trattamenti ambientali, mai sugli animali o sulle persone', 'Indicazioni per lavare e aspirare'],
      wait: 'Porta il tuo animale dal veterinario e lava a caldo cucce e coperte.'
    },
    related: others('pulci-zecche-acari'), parent: 'disinfestazione'
  },
  {
    slug: 'tarli-derrate', name: 'Tarli e infestanti delle derrate', typical: 'Mobili, travi, dispense',
    title: 'Tarli e tignole alimentari a Milano: mobili, travi e dispense',
    desc: 'Trattamenti contro tarli e insetti del legno e contro tignole alimentari, punteruoli e coleotteri delle derrate a Milano e provincia.',
    h1: 'Tarli nei mobili o tignole in dispensa? Li trattiamo.',
    lead: 'Mobili, travi e parquet. Dispense, magazzini e negozi di alimentari. Per il legno serve prima una valutazione della specie e del danno.',
    wa: 'Ciao, ho tarli o tignole in dispensa. Zona: … Cosa ho visto: …',
    nowTitle: 'Mentre aspetti, metti da parte il cibo infestato.',
    steps: ['Chiudi in un sacco il cibo con larve, ragnatele o insetti.', 'Lascia la polvere di legno dove si trova: ci aiuta a capire dove sono i tarli.'],
    pictos: ['oggetti-valore', 'foto-whatsapp'],
    rows: [
      ['Fori e polvere sotto un mobile', 'Mandaci una foto dei fori e della polvere su WhatsApp.'],
      ['Travi o parquet rovinati', 'Dicci dove si trovano e da quanto vedi la polvere.'],
      ['Tignole o farfalline in dispensa', 'Dicci in quali alimenti le hai trovate.'],
      ['Magazzino o negozio di alimentari', 'Dicci il tipo di merce e quando possiamo lavorare.']
    ],
    priceH2: PRICE, role: 'il tecnico',
    scope: 'Tarli e altri insetti xilofagi, con valutazione specialistica della specie, del materiale e del danno. Tignole alimentari, punteruoli, coleotteri delle derrate e altri insetti degli alimenti conservati.',
    faqTitle: 'Domande su tarli e tignole',
    faq: [
      COST('il trattamento contro tarli o tignole'),
      ['Si può salvare un mobile antico?', 'Spesso sì. Dipende dalla specie, dal legno e da quanto è esteso il danno: lo valutiamo sul posto.'],
      ['Le tignole della dispensa sono le stesse dei vestiti?', 'No, sono insetti diversi. Ti diciamo quali sono e come si trattano.'],
      ZONE
    ],
    urgent: {
      now: ['Hai un magazzino o un negozio di alimenti con insetti nella merce.', 'Una trave mostra danni e polvere nuova.'],
      wait: ['Qualche foro in un mobile vecchio, senza polvere nuova.', 'Qualche farfallina in dispensa.']
    },
    work: {
      film: 'Animazione senza audio, 17 secondi. Un cassettone di noce ha piccoli fori sul fianco e un mucchietto di polvere sul pavimento; sopra, intorno a un barattolo di pasta, volano alcune tignole. Arriva una siringa, che tratta i fori uno a uno. I fori si chiudono, la polvere sparisce e le tignole se ne vanno.',
      shots: [['Il trattamento dei fori, uno a uno.', true], ['Il mobile trattato, la dispensa libera.', true]],
      /* captions for the Gemini photos, when they replace the film frames */
      photoShots: [['Iniezione del trattamento antitarlo nei fori.', true], ['Pulizia della dispensa e trappola a feromoni.', true]],
      scope: ['Tarli e insetti del legno in mobili, travi e parquet', 'Valutazione della specie, del materiale e del danno', 'Tignole alimentari, punteruoli e coleotteri delle derrate', 'Pulizia e monitoraggio di dispense e magazzini', 'Negozi e magazzini di alimenti'],
      wait: 'Chiudi in un sacco il cibo infestato. Lascia la polvere di legno dove si trova.'
    },
    related: others('tarli-derrate'), parent: 'disinfestazione'
  },
  {
    /* merged into the ozone page on 20 December 2026, which is part of the hub since 22 December 2026: no page of its
       own any more. The entry stays for its ad group (content/landing.js) and for the cases and steps the hub's ozone
       part draws from it. */
    merged: 'sanificazione-disinfestazione#ozono',
    slug: 'muffe-ozono', name: 'Muffe, odori e sanificazione all’ozono', short: 'Muffe e cattivi odori', typical: 'Muffa sui muri, odori che non vanno via', bookable: true,
    title: 'Muffe e cattivi odori a Milano: bonifica e sanificazione all’ozono',
    desc: 'Valutazione di muffe, funghi e cattivi odori a Milano e provincia: rimozione della muffa visibile, indicazioni sulle cause e trattamento complementare all’ozono con OZOCID 400.',
    h1: 'Muffa o cattivi odori? Prima la causa, poi l’ozono se serve.',
    lead: 'Valutiamo le superfici e le cause, come umidità, condensa o infiltrazioni. Dove è appropriato, integriamo un trattamento ambientale all’ozono, su appuntamento.',
    wa: 'Ciao, ho un problema di muffa o cattivi odori. Zona: … Ambiente: …',
    waLabel: 'Scrivici su WhatsApp',
    nowTitle: 'Prima di chiamare, guarda la causa.',
    steps: ['Arieggia la stanza e asciuga la condensa dalle finestre.', 'Se c’è una perdita d’acqua, chiudi la valvola e chiama l’idraulico.'],
    pictos: ['foto-stanze', 'valvola'],
    rows: [
      ['Muffa sulle pareti o sul soffitto', 'Mandaci una foto e dicci se la stanza ha finestre.'],
      ['Cattivi odori in casa o in ufficio', 'Dicci da quando e se l’odore cambia con il tempo.'],
      ['Casa da riaffittare o dopo un trasloco', 'Dicci quante stanze e se è vuota.'],
      ['Auto o furgone', 'Dicci che veicolo è e dove si trova.']
    ],
    priceH2: 'La sanificazione è su appuntamento: ti diamo il preventivo prima.', role: 'il tecnico',
    scope: 'Valutazione delle superfici interessate e delle cause, come umidità, condensa o infiltrazioni. Eventuale intervento ambientale complementare all’ozono e indicazioni per la bonifica.',
    extraLink: ['sanificazione-ozono/', 'Come funziona la sanificazione a ozono'],
    faqTitle: 'Domande su muffe e ozono',
    faq: [
      ['Quanto costa la sanificazione all’ozono?', 'Dipende dalla grandezza dell’ambiente e dal problema. Ti diamo il preventivo prima, dopo aver visto le foto o fatto un sopralluogo.'],
      ['L’ozono elimina la muffa per sempre?', 'Non necessariamente. La muffa visibile va rimossa con metodi adeguati, e bisogna risolvere la causa dell’umidità per ridurre il rischio che torni.'],
      ['Posso restare in casa con il mio animale?', 'No, non durante il trattamento all’ozono. Persone e animali restano fuori dalle zone trattate finché il personale non autorizza il rientro.'],
      ['Quanto dura il trattamento?', 'Dipende da dimensioni, ventilazione, problema e tipo di intervento. Il rientro viene deciso dopo le verifiche di sicurezza.'],
      ZONE
    ],
    urgent: null,
    work: {
      film: 'Animazione senza audio, 17 secondi. Nell’angolo di una stanza vuota, la parete è macchiata di muffa scura. A terra c’è un generatore di ozono in acciaio. Si accende la spia e una leggera foschia si alza nella stanza chiusa, mentre le macchie si schiariscono. Alla fine la finestra si apre e la stanza prende aria.',
      shots: [['Il generatore acceso, la stanza chiusa e vuota.', true], ['La finestra aperta: la stanza prende aria.', true]],
      /* captions for the Gemini photos, when they replace the film frames */
      photoShots: [['La muffa visibile si rimuove prima del trattamento.', true], ['Il tecnico imposta il generatore e lascia la stanza.', true]],
      scope: ['Valutazione di muffe, funghi e spore', 'Ricerca delle cause: umidità, condensa, infiltrazioni', 'Rimozione della muffa visibile', 'Trattamento ambientale complementare all’ozono con OZOCID 400', 'Cattivi odori in case, uffici, locali e veicoli', 'Nessuno in stanza durante il trattamento; rientro dopo le verifiche'],
      wait: 'Arieggia la stanza e asciuga la condensa. Se c’è una perdita, chiudi la valvola.'
    },
    related: others('muffe-ozono'), parent: 'disinfestazione'
  }
];
module.exports.SIBLINGS = SIBLINGS;
module.exports.T = T;
