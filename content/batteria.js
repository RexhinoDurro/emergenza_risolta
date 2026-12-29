/* Batteria auto (2026-12-19, launch preparation): the original site's page, at its own address, and its ad page.
   Every fact here is the original site's (read 19 December 2026). The jump-start is the only service with a fixed
   price that includes the call-out: the running Google ad promises PRICE, word for word, so it is written once, here,
   and shown on /servizi/batteria-auto (content/generate.js) and /lp/batteria-auto (content/landing.js).
   Like Apertura auto, it is not one of the eight trades. */
const PRICE = 'Avviamento: 70 € + IVA (85,40 € IVA inclusa)';

module.exports = {
  slug: 'batteria-auto', name: 'Batteria auto', PRICE,
  wa: 'Ciao, ho la batteria dell’auto scarica. Dove sono: … Auto: …',
  waLabel: 'Manda la posizione su WhatsApp',
  h1: 'Batteria auto scarica a Milano, giorno e notte.',
  lead: 'Ti raggiungiamo dove si trova l’auto e la rimettiamo in moto. In strada, nei parcheggi, nei garage e nei cortili. Se la batteria è da cambiare te lo diciamo solo dopo una verifica, con il prezzo, e decidi tu.',
  title: 'Batteria auto scarica a Milano, avviamento 24 ore su 24',
  desc: 'L’auto non parte? Avviamento € 85,40 IVA inclusa (€ 70 + IVA), uscita compresa, 24 ore su 24 a Milano e provincia. Cambio batteria dopo la verifica.',
  included: 'Uscita del tecnico compresa.',
  nowTitle: 'Mentre aspetti, spegni tutto.',
  steps: [
    'Spegni luci, radio e clima e non insistere con l’avviamento: ogni tentativo scarica ancora di più la batteria.',
    'Tieni pronte le chiavi e dicci dove si trova la batteria, se lo sai: in alcune auto è nel bagagliaio o sotto un sedile.',
    'Mandaci su WhatsApp la posizione e il modello dell’auto.'
  ],
  pictos: ['interruttore-giu', 'oggetti-valore', 'foto-whatsapp'],
  warning: 'Sei in autostrada o in tangenziale? Accendi le quattro frecce, mettiti oltre il guardrail e chiama il soccorso stradale.',
  rows: [
    ['La macchina non parte', 'Dicci dove si trova l’auto, che modello è e cosa succede quando giri la chiave.'],
    ['Ho lasciato le luci accese', 'Dicci dove sei e da quanto tempo l’auto è ferma.'],
    ['Spia della batteria accesa', 'L’auto fatica a partire da giorni? Dicci modello e anno: controlliamo la batteria prima di proporti il cambio.']
  ],
  priceH2: 'Avviamento a prezzo fisso, con l’uscita compresa.',
  know: [
    ['La batteria nuova non è compresa.', 'L’avviamento copre l’uscita e la ripartenza.'],
    ['Batteria da cambiare?', 'Te lo diciamo dopo la verifica tecnica, con il prezzo, e decidi tu.'],
    ['Batteria fuori dal vano motore?', 'Eventuali costi in più te li comunichiamo dopo aver visto l’auto.']
  ],
  flow: [
    ['Chiami o scrivi.', 'Ci dici dove si trova l’auto e cosa succede quando giri la chiave.'],
    ['Ti diciamo chi arriva e quando.', 'Il tecnico parte con l’avviatore.'],
    ['Rimettiamo in moto l’auto.', 'Al prezzo fisso dell’avviamento, uscita compresa.'],
    ['Batteria da cambiare? Decidi tu.', 'Prima la verifica e il prezzo. Senza il tuo sì non si cambia.'],
    ['Lavoro fatto, fattura.', 'Sempre.']
  ],
  /* the change of the battery, a part of this page (2026-12-29): the same facts as `lead`, `know`, `flow` and `faq` */
  change: {
    id: 'cambio', h2: 'Batteria da cambiare? Prima la verifica, poi decidi tu.',
    lead: 'Una batteria scarica non è sempre da buttare. Se non tiene più la carica, il tecnico te lo dice sul posto e la sostituisce solo con il tuo sì.',
    steps: [
      ['Verifica della batteria.', 'Il tecnico la controlla con lo strumento e ti mostra il risultato.'],
      ['Prezzo prima del cambio.', 'La batteria nuova non è compresa nell’avviamento: il costo lo sai prima.'],
      ['Sostituzione.', 'Togliamo la vecchia batteria, montiamo la nuova e controlliamo che l’auto riparta.']
    ],
    photos: [['svc-batteria-auto-cambio-1-ai', 'La batteria vecchia esce dal vano motore.'], ['svc-batteria-auto-cambio-2-ai', 'I morsetti si fissano sulla batteria nuova.']]
  },
  faq: [
    ['Quanto costa l’avviamento?', 'L’avviamento costa <span class="fig">€ 70,00</span> + IVA, cioè <span class="fig">€ 85,40</span> IVA inclusa, con l’uscita del tecnico già compresa. Se la batteria non si trova nel vano motore, eventuali costi in più te li comunichiamo dopo aver visto l’auto.', true],
    ['E se la batteria è da cambiare?', 'Prima facciamo una verifica tecnica: una batteria scarica non è sempre da buttare. Se va sostituita te lo diciamo sul posto, con il prezzo, e decidi tu se procedere.'],
    ['Venite in autostrada o in tangenziale?', 'No. In autostrada, in tangenziale e nelle piazzole di sosta può intervenire solo il soccorso stradale: chiama l’assistenza della tua assicurazione o della casa dell’auto. Noi veniamo in città, nei parcheggi, nei garage e nei cortili, a Milano e provincia.'],
    ['La mia auto ha lo start-stop: cambia qualcosa?', 'Su alcune auto con start-stop la batteria nuova deve essere dello stesso tipo e va registrata nella centralina con uno strumento di diagnosi, in officina. Dicci modello e anno al telefono: ti diciamo prima cosa possiamo fare noi.'],
    ['La mia auto è ibrida o elettrica: venite lo stesso?', 'Di solito anche su queste auto a scaricarsi è la batteria di servizio da 12 volt. Dicci al telefono modello e anno: ti diciamo subito se possiamo intervenire.'],
    ['In quali zone lavorate?', 'ZONE']
  ],
  /* the price as a table, in the look of the call-out fees */
  table: () => `<table class="fees">
            <caption>Avviamento auto a Milano e provincia, IVA al 22%.</caption>
            <thead><tr><th scope="col">Servizio</th><th scope="col" class="num col-net">IVA esclusa</th><th scope="col" class="num">IVA inclusa</th></tr></thead>
            <tbody>
              <tr><th scope="row">Avviamento auto <span class="hours">Uscita del tecnico compresa</span></th><td class="num net">€ 70,00</td><td class="num gross">€ 85,40</td></tr>
            </tbody>
          </table>`
};
