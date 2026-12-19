/* Content for the nine trade pages. Every line comes from the live site
   (checked 6 December 2026) unless it is wrapped in T(), which marks a fact
   the business has not confirmed yet (see Open Questions.md). */
const T = s => `<span class="todo">${s}</span>`;

const DM3708 = T('Impianti eseguiti secondo il DM 37/08.');

module.exports = [
  {
    slug: 'idraulico', name: 'Idraulico', typical: 'Perdite, tubi rotti, scarichi intasati',
    title: 'Idraulico urgente a Milano, 24 ore su 24',
    desc: 'Idraulico di pronto intervento a Milano e provincia, giorno e notte. Perdite, tubi rotti, scarichi intasati.',
    h1: 'Idraulico urgente a Milano, giorno e notte.',
    lead: 'Perdite, tubi rotti, scarichi intasati. Il prezzo del lavoro lo senti sul posto, prima di iniziare.',
    wa: 'Ciao, mi serve un idraulico. Zona: … Problema: …',
    nowTitle: 'Mentre aspetti, fai queste tre cose.',
    steps: ['Chiudi la valvola generale dell’acqua.', 'Non toccare il quadro elettrico se è bagnato.', 'Non usare più lo scarico e non versarci altra acqua.'],
    warning: 'Odore di gas? Esci di casa e chiama il <a href="tel:112">112</a>.',
    rows: [
      ['Perdita d’acqua o tubo rotto', 'Dicci dove si vede l’acqua e se hai già chiuso la valvola generale.'],
      ['Scarico o WC intasato', 'Dicci se l’acqua risale da un solo scarico o da tutti.'],
      ['Cantina o box allagati', 'Dicci quanta acqua c’è e se la corrente è staccata.'],
      ['Rubinetto o miscelatore che perde', 'Se puoi, mandaci una foto su WhatsApp.'],
      ['Riscaldamento spento', 'Dicci se manca solo il riscaldamento o anche l’acqua calda.'],
      ['Scaldabagno, sanitari, pompe sommerse', 'Li ripariamo e li sostituiamo.']
    ],
    priceH2: 'Per l’idraulico paghi l’uscita, da € 61 a € 122. Il lavoro lo approvi prima.',
    role: 'l’idraulico', cert: DM3708,
    scope: 'Impianti idrico-sanitari, riscaldamento, disotturazioni, pompe sommerse per acque bianche e nere, sanitari e miscelatori.',
    faqTitle: 'Domande sull’idraulico',
    faq: [
      ['Quanto costa un idraulico di pronto intervento?', 'PRICE', true],
      ['Venite anche di notte?', 'Sì, 24 ore su 24, tutti i giorni. Di notte risponde una persona, non una segreteria.'],
      ['In quali zone lavorate?', 'ZONE'],
      ['Posso mandare una foto prima di chiamare?', 'Sì, su WhatsApp allo stesso numero. Ci aiuta a capire se è urgente e a mandare il tecnico già preparato.']
    ],
    related: ['spurghi', 'elettricista', 'fabbro-serramenti']
  },
  {
    slug: 'elettricista', name: 'Elettricista', typical: 'Manca la corrente, salta il salvavita, cortocircuiti',
    title: 'Elettricista urgente a Milano, 24 ore su 24',
    desc: 'Elettricista di pronto intervento a Milano e provincia, giorno e notte. Manca la corrente, salta il salvavita, cortocircuiti.',
    h1: 'Elettricista urgente a Milano, giorno e notte.',
    lead: 'Manca la corrente, salta il salvavita, una presa fa scintille. Il prezzo del lavoro lo senti sul posto, prima di iniziare.',
    wa: 'Ciao, mi serve un elettricista. Zona: … Problema: …',
    nowTitle: 'Mentre aspetti, non toccare niente di bagnato o rotto.',
    steps: ['Non toccare il quadro elettrico se è bagnato.', 'Non toccare prese, fili o apparecchi danneggiati.'],
    warning: 'Odore di bruciato o fumo? Esci di casa e chiama il <a href="tel:112">112</a>.',
    rows: [
      ['Manca la corrente o salta il salvavita', 'Dicci se manca in tutta casa o solo in una stanza.'],
      ['Cortocircuito o odore di bruciato', 'Dicci cosa è successo e se hai già staccato il salvavita.'],
      ['Quadro elettrico da riparare o sostituire', 'Mandaci una foto del quadro su WhatsApp.'],
      ['Impianto da mettere a norma', 'Dicci che tipo di casa o locale è.']
    ],
    priceH2: 'Per l’elettricista paghi l’uscita, da € 61 a € 122. Il lavoro lo approvi prima.',
    role: 'l’elettricista', cert: DM3708,
    scope: 'Riparazione di cortocircuiti, riparazione e sostituzione di quadri elettrici, messa a norma di impianti esistenti, manutenzione degli impianti elettrici.',
    faqTitle: 'Domande sull’elettricista',
    faq: [
      ['Quanto costa un elettricista di pronto intervento?', 'PRICE', true],
      ['Venite anche di notte?', 'Sì, 24 ore su 24, tutti i giorni. Di notte risponde una persona, non una segreteria.'],
      ['È un caso da 112?', 'Se senti odore di bruciato o vedi fumo, sì: esci di casa e chiama il 112. Per tutto il resto chiama noi.'],
      ['In quali zone lavorate?', 'ZONE']
    ],
    related: ['idraulico', 'fabbro-serramenti', 'climatizzazione']
  },
  {
    slug: 'fabbro-serramenti', name: 'Fabbro e serramenti', typical: 'Chiuso fuori, serrature e serrande bloccate',
    title: 'Fabbro urgente a Milano, 24 ore su 24',
    desc: 'Fabbro di pronto intervento a Milano e provincia, giorno e notte. Chiuso fuori casa, serrature, tapparelle e serrande bloccate.',
    h1: 'Fabbro urgente a Milano, giorno e notte.',
    lead: 'Chiuso fuori casa, serratura che non gira, tapparella bloccata. Il prezzo del lavoro lo senti sul posto, prima che il fabbro tocchi la porta.',
    wa: 'Ciao, mi serve un fabbro. Zona: … Problema: …',
    waLabel: 'Manda una foto della serratura',
    nowTitle: 'Mentre aspetti, non forzare la porta.',
    steps: ['Non forzare la porta né la serratura: rischi di danneggiarla.', 'Se puoi, fai una foto della serratura e mandala su WhatsApp.'],
    warning: 'In casa c’è una persona in difficoltà, o hai lasciato qualcosa sul fuoco? Chiama subito il <a href="tel:112">112</a>.',
    rows: [
      ['Chiuso fuori casa', 'Dicci se la porta è solo tirata o chiusa a chiave.'],
      ['Serratura bloccata o chiave che non gira', 'Dicci se la porta è blindata e se la chiave è rimasta dentro.'],
      ['Tapparella o serranda bloccata', 'Dicci se è manuale o elettrica.'],
      ['Basculante del box che non si apre', 'Dicci se è manuale o elettrico.'],
      ['Serramenti da riparare o sostituire', 'Mandaci una foto su WhatsApp e dicci quanti sono.'],
      ['Cancelli elettrici, casseforti, persiane', 'Li apriamo e li ripariamo.']
    ],
    priceH2: 'Per il fabbro paghi l’uscita, da € 61 a € 122. Il lavoro lo approvi prima.',
    role: 'il fabbro',
    scope: 'Apertura porte in emergenza, sostituzione di cilindri e serrature, basculanti manuali ed elettriche, cancelli elettrici, casseforti, serramenti, tapparelle e persiane.',
    faqTitle: 'Domande sul fabbro',
    faq: [
      ['Quanto costa l’apertura di una porta?', 'PRICE', true],
      ['Devo dimostrare che la casa è mia?', 'Sì. Prima di aprire ti chiediamo di dimostrare che la casa è tua o che ci abiti.'],
      ['Venite anche di notte?', 'Sì, 24 ore su 24, tutti i giorni. Di notte risponde una persona, non una segreteria.'],
      ['In quali zone lavorate?', 'ZONE']
    ],
    related: ['carpenteria-metallica', 'elettricista', 'idraulico']
  },
  {
    slug: 'spurghi', name: 'Spurghi', typical: 'Fosse piene, scarichi lenti, cattivo odore dai pozzetti',
    title: 'Spurghi urgenti a Milano, 24 ore su 24',
    desc: 'Spurgo di fosse e linee di scarico a Milano e provincia, giorno e notte, per abitazioni e altre strutture.',
    h1: 'Spurghi a Milano, giorno e notte.',
    lead: 'Fossa piena, scarichi che non scendono, cattivo odore dai pozzetti. Il prezzo del lavoro lo senti sul posto, prima di iniziare.',
    wa: 'Ciao, mi serve uno spurgo. Zona: … Problema: …',
    nowTitle: 'Mentre aspetti, non usare gli scarichi.',
    steps: ['Non usare i servizi e non versare altra acqua negli scarichi.', 'Non aprire tu il pozzetto.', 'Tieni lontani bambini e animali dal pozzetto.'],
    rows: [
      ['Fossa piena o scarichi da spurgare', 'Dicci dove si trova la fossa e da quanto è piena.'],
      ['Scarichi lenti o linea di scarico intasata', 'Dicci se il problema è in un solo bagno o in tutta la casa.'],
      ['Cattivo odore dai pozzetti', 'Dicci dove senti l’odore.'],
      ['Fossa o scarichi da sanificare', 'Dicci che struttura è: casa, condominio o altro.']
    ],
    priceH2: 'Per lo spurgo paghi l’uscita, da € 61 a € 122. Il lavoro lo approvi prima.',
    role: 'il tecnico',
    scope: 'Spurgo di fosse, spurgo e pulizia di linee di scarico, sanificazione di fosse e scarichi, in abitazioni e altre strutture.',
    faqTitle: 'Domande sugli spurghi',
    faq: [
      ['Quanto costa uno spurgo?', 'PRICE', true],
      ['Venite anche di notte?', 'Sì, 24 ore su 24, tutti i giorni. Di notte risponde una persona, non una segreteria.'],
      ['Lavorate anche per i condomini?', 'Sì: abitazioni, condomini e altre strutture.'],
      ['In quali zone lavorate?', 'ZONE']
    ],
    related: ['idraulico', 'disinfestazione', 'elettricista']
  },
  {
    slug: 'cambio-gomma', name: 'Cambio gomma', typical: 'Gomma forata: montiamo il tuo ruotino',
    title: 'Cambio gomma a Milano con il tuo ruotino, 24 ore su 24',
    desc: 'Hai forato a Milano o in provincia? Ti raggiungiamo e montiamo il tuo ruotino di scorta, giorno e notte.',
    h1: 'Gomma forata a Milano? Montiamo il tuo ruotino, giorno e notte.',
    lead: 'Ti raggiungiamo dove sei e cambiamo la ruota con il ruotino che hai nel bagagliaio. Non vendiamo e non forniamo ruote.',
    wa: 'Ciao, ho forato una gomma e ho il ruotino di scorta. Dove sono: … Auto: …',
    waLabel: 'Manda la posizione su WhatsApp',
    nowTitle: 'Mentre aspetti, mettiti al sicuro.',
    steps: ['Fermati in un punto sicuro e accendi le quattro frecce.', 'Indossa il giubbotto catarifrangente prima di scendere.'],
    rows: [
      ['Ho forato una gomma', 'Dicci dove sei e se hai il ruotino di scorta.'],
      ['Ho il ruotino ma non so montarlo', 'Dicci che auto hai e dove si trova il ruotino.'],
      ['Sono in un parcheggio o in un garage', 'Dicci il piano o il punto in cui si trova l’auto.']
    ],
    priceH2: 'Per il cambio gomma paghi l’uscita, da € 61 a € 122. Il lavoro lo approvi prima.',
    role: 'il tecnico',
    scope: 'Sostituzione della ruota usando solo il ruotino di proprietà del cliente.',
    faqTitle: 'Domande sul cambio gomma',
    faq: [
      ['Quanto costa il cambio gomma?', 'PRICE', true],
      ['Che ruota montate?', 'Solo il ruotino di tua proprietà. Non forniamo ruote.'],
      ['Venite anche di notte?', 'Sì, 24 ore su 24, tutti i giorni. Di notte risponde una persona, non una segreteria.'],
      ['In quali zone lavorate?', 'ZONE']
    ],
    related: ['fabbro-serramenti', 'idraulico', 'elettricista']
  },
  {
    /* Since 2026-12-19 the hub of "Sanificazione e disinfestazione": its address is servizi/sanificazione-disinfestazione/
       (content/generate.js, GROUP), with the ozone page and the nine pest-control pages under it. The slug stays
       "disinfestazione": it is the trade the dashboard knows. */
    slug: 'disinfestazione', name: 'Sanificazione e disinfestazione', typical: 'Ozono, vespe, topi, blatte, cimici dei letti',
    title: 'Sanificazione e disinfestazione a Milano: ozono, vespe, topi, insetti',
    desc: 'Disinfestazione, derattizzazione e sanificazione a ozono a Milano e provincia per case, condomini, uffici e negozi.',
    h1: 'Sanificazione e disinfestazione a Milano.',
    lead: 'Per case, condomini, uffici e negozi. Scegli qui sotto cosa hai visto, oppure chiamaci: ti spieghiamo come interveniamo.',
    wa: 'Ciao, ho un problema di insetti, topi o vespe. Zona: … Cosa ho visto: …',
    nowTitle: 'Mentre aspetti, stai lontano dal nido.',
    steps: ['Tieni lontani bambini e animali.', 'Se è un nido di vespe o calabroni, non avvicinarti e non provare a toglierlo.'],
    rows: [
      ['Nido di vespe o calabroni', 'Dicci dove si trova il nido.'],
      ['Blatte, formiche o altri insetti in casa', 'Dicci in quale stanza li vedi e da quanto tempo.'],
      ['Cimici dei letti, pulci o zecche', 'Dicci dove li hai notati: letto, divano, animali.'],
      ['Topi o ratti', 'Dicci dove senti o vedi i segni.'],
      ['Un ambiente da sanificare', 'Dicci che ambiente è e quanto è grande.']
    ],
    priceH2: 'Per la disinfestazione paghi l’uscita, da € 61 a € 122. Il lavoro lo approvi prima.',
    role: 'il tecnico',
    scope: 'Disinfestazione da blatte, formiche e altri insetti; cimici dei letti, pulci, zecche e acari; zanzare, vespe e calabroni con rimozione dei nidi; derattizzazione; prevenzione e monitoraggio; sanificazione ambientale.',
    faqTitle: 'Domande sulla disinfestazione',
    faq: [
      ['Quanto costa una disinfestazione?', 'PRICE', true],
      ['Lavorate anche per uffici, negozi e condomini?', 'Sì: abitazioni, condomini, uffici e locali commerciali.'],
      ['Fate anche la sanificazione a ozono?', 'Sì, su appuntamento. Durante il trattamento nella stanza non resta nessuno. <a href="{P}sanificazione-ozono/">Come funziona la sanificazione a ozono</a>.'],
      ['In quali zone lavorate?', 'ZONE']
    ],
    related: ['spurghi', 'sgombero', 'idraulico']
  },
  {
    slug: 'climatizzazione', name: 'Climatizzazione', typical: 'Non raffredda, perde acqua, ricarica gas, installazione', bookable: true,
    title: 'Condizionatori a Milano: riparazione, ricarica gas, installazione',
    desc: 'Assistenza condizionatori a Milano e provincia: ricarica del gas, pulizia, manutenzione e installazione di nuovi impianti.',
    h1: 'Condizionatori a Milano: riparazione, ricarica, installazione.',
    lead: 'Non raffredda, perde acqua o fa rumore? Raccontaci cosa fa il tuo impianto. Per un guasto chiama; pulizia e installazione si fissano su appuntamento.',
    wa: 'Ciao, ho un problema con il condizionatore. Zona: … Marca e modello: … Problema: …',
    nowTitle: 'Se l’impianto dà problemi, spegnilo.',
    steps: ['Spegni il condizionatore dal telecomando o dall’interruttore.', 'Se l’unità perde acqua, metti un contenitore sotto e non toccare le parti elettriche.', 'Se senti odore di bruciato, stacca l’interruttore e chiamaci.'],
    rows: [
      ['Il condizionatore non raffredda', 'Dicci marca e modello, se li vedi sull’unità.'],
      ['L’unità perde acqua o fa rumore', 'Dicci se il problema è nell’unità interna o in quella esterna.'],
      ['Serve la ricarica del gas', 'Dicci da quanto tempo non raffredda bene.'],
      ['Pulizia e manutenzione', 'Dicci quante unità interne ed esterne hai.'],
      ['Nuovo impianto da installare', 'Dicci in quali stanze lo vuoi.']
    ],
    priceH2: 'Per il condizionatore paghi l’uscita, da € 61 a € 122. Il lavoro lo approvi prima.',
    role: 'il tecnico', cert: DM3708,
    scope: 'Ricarica del gas refrigerante, pulizia delle unità interne ed esterne, manutenzione, predisposizione, fornitura e posa di nuovi impianti.',
    faqTitle: 'Domande sui condizionatori',
    faq: [
      ['Quanto costa l’assistenza a un condizionatore?', 'PRICE', true],
      ['Posso fissare un appuntamento invece di chiamare subito?', 'Sì. Scrivici su WhatsApp con marca, modello e una foto: fissiamo giorno e ora.'],
      ['Installate impianti nuovi?', 'Sì: predisposizione, fornitura e posa. Dicci in quali stanze lo vuoi.'],
      ['In quali zone lavorate?', 'ZONE']
    ],
    related: ['elettricista', 'idraulico', 'carpenteria-metallica']
  },
  {
    slug: 'carpenteria-metallica', name: 'Carpenteria metallica', typical: 'Cancelli, inferriate, ringhiere, saldature', bookable: true,
    title: 'Cancelli, inferriate e ringhiere a Milano: riparazioni e lavori su misura',
    desc: 'Carpenteria metallica a Milano e provincia: riparazione e saldatura di cancelli, inferriate e ringhiere, e realizzazioni su misura.',
    h1: 'Cancelli, inferriate e ringhiere a Milano: riparati o fatti su misura.',
    lead: 'Dalla saldatura di un’inferriata alla realizzazione di ringhiere, scale e cancelli. Mandaci una foto: ti diciamo come procedere.',
    wa: 'Ciao, ho un lavoro in ferro da riparare o realizzare. Zona: … Lavoro: …',
    waLabel: 'Manda una foto su WhatsApp',
    nowTitle: 'Se un cancello o una ringhiera è instabile, non toccarla.',
    steps: ['Tieni lontane persone e bambini dalla struttura instabile.', 'Non provare a saldarla o a forzarla.', 'Mandaci una foto su WhatsApp: ci aiuta a capire il lavoro.'],
    rows: [
      ['Cancello, inferriata o ringhiera da riparare', 'Mandaci una foto su WhatsApp e dicci dove si trova.'],
      ['Una saldatura da rifare', 'Dicci che materiale è: ferro, inox, alluminio o altro.'],
      ['Cancello o ringhiera su misura', 'Dicci le misure, anche approssimative.'],
      ['Scala, soppalco o tettoia in ferro', 'Dicci dove andrebbe e a cosa serve.'],
      ['Porte, portoni e basculanti metallici', 'Li ripariamo e li rinforziamo.'],
      ['Strutture arrugginite o danneggiate', 'Le ripristiniamo o le modifichiamo.']
    ],
    priceH2: 'Per una riparazione paghi l’uscita, da € 61 a € 122. Per i lavori su misura facciamo sopralluogo e preventivo.',
    role: 'il tecnico',
    scope: 'Riparazione e saldatura su ferro, acciaio inox e alluminio; inferriate, grate, cancelli pedonali e carrabili, ringhiere e parapetti, scale, pensiline, tettoie e soppalchi su misura. Per abitazioni, condomini, negozi, uffici e capannoni.',
    faqTitle: 'Domande sui lavori in ferro',
    faq: [
      ['Quanto costa un lavoro in ferro?', 'Dipende dal lavoro. L’uscita ha un prezzo fisso secondo l’orario: <span class="fig">€ 61,00</span> di giorno, <span class="fig">€ 97,60</span> la sera, <span class="fig">€ 122,00</span> la notte, IVA inclusa. Il prezzo del lavoro te lo dice il tecnico sul posto, prima di iniziare. Decidi tu se procedere.', true],
      ['Come funziona il preventivo su misura?', 'Facciamo un sopralluogo e ti diamo il preventivo.'],
      ['Lavorate anche per negozi e capannoni?', 'Sì: abitazioni, condomini, negozi, uffici, capannoni e attività commerciali.'],
      ['In quali zone lavorate?', 'ZONE']
    ],
    related: ['fabbro-serramenti', 'elettricista', 'sgombero']
  },
  {
    slug: 'sgombero', name: 'Sgombero', typical: 'Case, cantine, uffici: sopralluogo e preventivo', bookable: true, planned: true,
    title: 'Sgombero di case, cantine e uffici a Milano',
    desc: 'Sgombero completo a Milano e provincia: rimozione di mobili e ingombranti, smaltimento tramite operatori autorizzati, pulizia finale su richiesta.',
    h1: 'Sgombero di case, cantine e uffici a Milano.',
    lead: 'Portiamo via mobili e ingombranti, li smaltiamo tramite operatori autorizzati e, se vuoi, puliamo. Prima il sopralluogo e il preventivo, poi decidi.',
    wa: 'Ciao, devo svuotare una casa, una cantina o un ufficio. Zona: … Locali e piano: …',
    waLabel: 'Manda le foto su WhatsApp',
    nowTitle: 'Prima del sopralluogo, due cose ci aiutano a darti un prezzo giusto.',
    steps: ['Metti da parte documenti, chiavi e oggetti di valore: li tieni tu.', 'Mandaci qualche foto degli ambienti su WhatsApp.'],
    rows: [
      ['Casa, cantina o ufficio da svuotare', 'Dicci quanti locali sono e a che piano.'],
      ['Cantina, solaio o box pieni', 'Dicci se ci sono scale o ascensore.'],
      ['Mobili ed elettrodomestici da portare via', 'Dicci cosa c’è e quanto è voluminoso.'],
      ['Ufficio o negozio da svuotare', 'Dicci quanti locali sono e quando serve libero.'],
      ['Pulizia dopo lo sgombero', 'Dicci se serve la pulizia finale.']
    ],
    priceH2: 'Per lo sgombero facciamo sopralluogo e preventivo. Il lavoro lo approvi prima.',
    role: 'la squadra',
    scope: 'Sgombero di cantine, solai, sottotetti, box, magazzini, appartamenti, ville, uffici, negozi e capannoni. Smontaggio e rimozione di mobili, elettrodomestici e ingombranti. Pulizia finale su richiesta.',
    faqTitle: 'Domande sullo sgombero',
    faq: [
      ['Quanto costa uno sgombero?', 'Dipende dagli ambienti e da cosa c’è da portare via. L’uscita ha un prezzo fisso secondo l’orario: <span class="fig">€ 61,00</span> di giorno, IVA inclusa. Il prezzo del lavoro te lo diamo dopo il sopralluogo, prima di iniziare. Decidi tu se procedere.', true],
      ['Fate il sopralluogo prima di iniziare?', 'Sì, facciamo sopralluoghi e preventivi.'],
      ['Che fine fanno i rifiuti?', 'Lo smaltimento avviene tramite operatori autorizzati.'],
      ['In quali zone lavorate?', 'ZONE']
    ],
    related: ['disinfestazione', 'carpenteria-metallica', 'idraulico']
  }
];
module.exports.T = T;
