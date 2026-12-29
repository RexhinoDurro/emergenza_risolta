/* Two services with their own film and their own pages (2026-12-29): the shop's rolling shutter and the sewer line.
   Like Apertura auto and Batteria auto they are not among the eight trades: the shutter is work of "Fabbro e serramenti",
   the sewer line of "Spurghi", and `desk` is the trade the dashboard files their requests under. So they are not in
   content/trades.js, which feeds the menus, the lists and the forms. Read by content/generate.js (/servizi/<slug>, built
   by the same template as the trades) and content/landing.js (/lp/<slug>).
   Facts and prices are those of the parent trade's page. The safety advice is written by us. */
module.exports = [
  {
    slug: 'serrande-negozi', desk: 'fabbro-serramenti', name: 'Serrande negozi', typical: 'Serranda bloccata, storta o che non si chiude',
    title: 'Serrande negozi a Milano, 24 ore su 24',
    desc: 'Serranda del negozio bloccata a Milano e provincia? Riparazione di serrande manuali ed elettriche, giorno e notte.',
    h1: 'Serranda del negozio bloccata a Milano? Veniamo giorno e notte.',
    lead: 'La serranda non si alza, non scende o è uscita dalle guide. Il prezzo del lavoro lo senti sul posto, prima che il fabbro inizi.',
    wa: 'Ciao, ho la serranda del negozio bloccata. Zona: … Problema: …',
    waLabel: 'Manda una foto della serranda',
    nowTitle: 'Mentre aspetti, non forzare la serranda.',
    steps: ['Non forzarla e non tirarla da un lato solo: può uscire dalle guide.', 'Se è elettrica, non insistere con il pulsante o il telecomando.', 'Fai una foto della serranda intera e del punto bloccato, e mandala su WhatsApp.'],
    pictos: ['porta-no', 'telecomando', 'foto-whatsapp'],
    warning: 'La serranda è rimasta a metà? Non passarci sotto e tieni lontane le persone: può scendere all’improvviso.',
    urgent: {
      now: ['La serranda del negozio non si apre o non si chiude.', 'È rimasta a metà, o è uscita dalle guide.', 'Qualcuno ha provato a forzarla.'],
      wait: ['Si alza, ma è diventata pesante.', 'Fa rumore o scorre male.', 'La serratura è dura, ma gira ancora.']
    },
    rows: [
      ['La serranda non si alza', 'Dicci se è manuale o elettrica.'],
      ['La serranda non scende o non si chiude', 'Dicci a che punto si è fermata.'],
      ['È storta o uscita dalle guide', 'Mandaci una foto su WhatsApp.'],
      ['È diventata pesante da alzare', 'Può essere la molla. Dicci quanto è larga la serranda.'],
      ['La serratura della serranda non gira', 'Dicci se hai la chiave e se la serranda è chiusa.'],
      ['La serranda elettrica non risponde', 'Dicci se nel negozio c’è corrente e se il motore fa rumore.']
    ],
    extraLink: ['servizi/fabbro-serramenti/', 'Fabbro e serramenti'],
    priceH2: 'Per la serranda paghi l’uscita, da € 61 a € 122. Il lavoro lo approvi prima.',
    role: 'il fabbro',
    work: {
      shots: [['La molla sul rullo, controllata e fissata.', true], ['La serratura a terra, provata a serranda chiusa.', true]],
      scope: ['Sblocco di serrande manuali ed elettriche', 'Riparazione e sostituzione delle molle', 'Serrande uscite dalle guide', 'Serrature e cilindri della serranda', 'Riparazione degli elementi danneggiati', 'Interventi per negozi, bar, uffici e magazzini'],
      wait: 'Non forzare la serranda e non passarci sotto se è rimasta a metà. Se è elettrica, non insistere con il pulsante. Mandaci una foto su WhatsApp.'
    },
    faqTitle: 'Domande sulle serrande',
    faq: [
      ['Quanto costa riparare una serranda?', 'PRICE', true],
      ['Venite anche di notte?', 'Sì, 24 ore su 24, tutti i giorni. Di notte risponde una persona, non una segreteria.'],
      ['Lavorate anche sulle serrande elettriche?', 'Sì, su serrande manuali ed elettriche. Quando chiami, dicci di che tipo è la tua.'],
      ['Devo dimostrare che il negozio è mio?', 'Sì. Prima di aprire ti chiediamo di dimostrare che il negozio è tuo o che ci lavori.'],
      ['In quali zone lavorate?', 'ZONE']
    ],
    related: ['fabbro-serramenti', 'carpenteria-metallica', 'elettricista']
  },
  {
    slug: 'pulizia-fognature', desk: 'spurghi', name: 'Pulizia fognature', typical: 'Fognatura intasata, acqua che risale in cantina',
    title: 'Pulizia fognature a Milano, 24 ore su 24',
    desc: 'Fognatura intasata a Milano e provincia? Pulizia di fognature, pozzetti e linee di scarico, giorno e notte, per case e condomini.',
    h1: 'Pulizia fognature a Milano, giorno e notte.',
    lead: 'L’acqua risale in cantina, il pozzetto è pieno, gli scarichi del palazzo non scendono. Il prezzo del lavoro lo senti sul posto, prima di iniziare.',
    wa: 'Ciao, ho la fognatura intasata. Zona: … Problema: …',
    waLabel: 'Manda una foto del pozzetto',
    nowTitle: 'Mentre aspetti, non usare gli scarichi.',
    steps: ['Non usare i servizi e non versare altra acqua negli scarichi.', 'Non aprire tu il pozzetto.', 'Tieni lontani bambini e animali dal pozzetto.'],
    pictos: ['wc-no', 'tombino-no', 'lontano'],
    warning: 'L’acqua in cantina è vicina alle prese o al quadro elettrico? Non entrare e non toccare niente: chiamaci da fuori.',
    urgent: {
      now: ['L’acqua risale dagli scarichi.', 'La cantina o il box si stanno allagando.', 'Il pozzetto è pieno e trabocca.'],
      wait: ['Scarichi lenti, ma che scendono ancora.', 'Cattivo odore dai pozzetti.', 'Una pulizia della linea di scarico, senza guasti in corso.']
    },
    rows: [
      ['L’acqua risale in cantina o nel box', 'Dicci da dove esce e quanta ce n’è.'],
      ['Il pozzetto è pieno o trabocca', 'Dicci dove si trova: cortile, cantina o strada privata.'],
      ['Gli scarichi di più appartamenti non scendono', 'Dicci a quali piani succede.'],
      ['Cattivo odore dai pozzetti', 'Dicci dove senti l’odore.'],
      ['Si intasa spesso', 'Dicci ogni quanto succede e da quanto tempo.'],
      ['Linea di scarico da pulire', 'Dicci che struttura è: casa, condominio o altro.']
    ],
    extraLink: ['servizi/spurghi/', 'Spurghi'],
    priceH2: 'Per la fognatura paghi l’uscita, da € 61 a € 122. Il lavoro lo approvi prima.',
    role: 'il tecnico',
    work: {
      shots: [['Il tubo ad alta pressione pulisce la linea dal pozzetto.', true], ['Il pozzetto è pulito e l’acqua scorre.', true]],
      scope: ['Pulizia di fognature e linee di scarico', 'Disotturazione della linea dal pozzetto', 'Pulizia dei pozzetti', 'Spurgo di fosse', 'Sanificazione di fosse e linee di scarico', 'Interventi in case, condomini e altre strutture'],
      wait: 'Non usare i servizi e non versare altra acqua negli scarichi. Non aprire tu il pozzetto e tieni lontani bambini e animali.'
    },
    faqTitle: 'Domande sulle fognature',
    faq: [
      ['Quanto costa la pulizia di una fognatura?', 'PRICE', true],
      ['Venite anche di notte?', 'Sì, 24 ore su 24, tutti i giorni. Di notte risponde una persona, non una segreteria.'],
      ['Lavorate anche per i condomini?', 'Sì: abitazioni, condomini e altre strutture.'],
      ['In quali zone lavorate?', 'ZONE']
    ],
    related: ['spurghi', 'idraulico', 'disinfestazione']
  }
];
