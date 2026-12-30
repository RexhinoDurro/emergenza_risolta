/* Batteria auto (2026-12-19, launch preparation): the original site's page, at its own address, and its ad page.
   The facts were the original site's (read 19 December 2026). On 30 December 2026 the client sent new ones: the
   jump-start now costs by the hour (70, 100 or 120 € + VAT), batteries are supplied for every make, Start&Stop included,
   with a dedicated quote, and there are agreements for businesses. The jump-start is the only service whose price
   includes the call-out. PRICE, its starting price, is written once, here, and shown on /servizi/batteria-auto
   (content/generate.js) and /lp/batteria-auto (content/landing.js); the page's own headline and first lines are `page`.
   Like Apertura auto, it is not one of the eight trades. */
const PRICE = 'Avviamento: da 70 € + IVA (85,40 € IVA inclusa)';

module.exports = {
  slug: 'batteria-auto', name: 'Batteria auto', PRICE,
  wa: 'Ciao, ho la batteria dell’auto scarica. Dove sono: … Auto: …',
  waLabel: 'Manda la posizione su WhatsApp',
  h1: 'Batteria auto scarica a Milano, giorno e notte.',
  lead: 'Ti raggiungiamo dove si trova l’auto e la rimettiamo in moto. In strada, nei parcheggi, nei garage e nei cortili. Se la batteria è da cambiare te lo diciamo solo dopo una verifica, con il prezzo, e decidi tu.',
  page: {
    h1: 'La tua auto non parte? Batteria scarica? Ci pensiamo noi.',
    lead: 'Nuovo servizio a Milano e provincia. Ti raggiungiamo a casa, al lavoro, nel parcheggio o nel garage in cui si trova l’auto. La rimettiamo in moto e, se serve, forniamo e sostituiamo la batteria sul posto.'
  },
  title: 'Batteria auto scarica a Milano, avviamento 24 ore su 24',
  desc: 'L’auto non parte? Avviamento da € 85,40 IVA inclusa (€ 70 + IVA), uscita compresa, 24 ore su 24 a Milano e provincia. Batterie nuove fornite e montate sul posto.',
  included: 'Uscita del tecnico compresa. Il prezzo cambia con l’orario.',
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
  priceH2: 'Avviamento a prezzo fisso, secondo l’orario.',
  always: 'Disponibili tutti i giorni, compresi sabato, domenica e festivi.',
  know: [
    ['La batteria nuova non è compresa.', 'L’avviamento copre l’uscita e la ripartenza.'],
    ['Batteria da cambiare?', 'Dopo aver visto l’auto ti diamo un preventivo dedicato, per la batteria e la sostituzione. Decidi tu.'],
    ['Batteria fuori dal vano motore?', 'Eventuali costi in più te li comunichiamo dopo aver visto l’auto.']
  ],
  flow: [
    ['Chiami o scrivi.', 'Ci dici dove si trova l’auto e cosa succede quando giri la chiave.'],
    ['Ti diciamo chi arriva e quando.', 'Il tecnico parte con l’avviatore.'],
    ['Rimettiamo in moto l’auto.', 'Al prezzo fisso della fascia oraria, uscita compresa.'],
    ['Batteria da cambiare? Decidi tu.', 'Prima la verifica e il prezzo. Senza il tuo sì non si cambia.'],
    ['Lavoro fatto, fattura.', 'Sempre.']
  ],
  /* the change of the battery, a part of this page (2026-12-29): the same facts as `lead`, `know`, `flow` and `faq` */
  change: {
    id: 'cambio', h2: 'Hai bisogno di una batteria nuova?',
    lead: 'Forniamo batterie per tutte le marche e i modelli di auto, comprese quelle con sistema Start&amp;Stop, previa verifica tecnica. La sostituzione la facciamo sul posto, solo con il tuo sì.',
    steps: [
      ['Verifica della batteria.', 'Il tecnico la controlla con lo strumento e ti mostra il risultato.'],
      ['Preventivo dedicato.', 'Dopo aver visto l’auto ti diciamo il prezzo della batteria nuova e della sostituzione.'],
      ['Sostituzione.', 'Togliamo la vecchia batteria, montiamo la nuova e controlliamo che l’auto riparta.']
    ],
    photos: [['svc-batteria-auto-cambio-1-ai', 'La batteria vecchia esce dal vano motore.'], ['svc-batteria-auto-cambio-2-ai', 'I morsetti si fissano sulla batteria nuova.']]
  },
  /* agreements with businesses (30 December 2026), on the service page only */
  partners: {
    id: 'convenzioni', h2: 'Collaborazioni e convenzioni.',
    lead: 'Il servizio è anche per chi ha clienti, ospiti o veicoli da seguire. Un unico referente, sempre disponibile, per offrire assistenza ai vostri clienti, ospiti e collaboratori.',
    who: ['Alberghi e residence', 'Parcheggi e autorimesse', 'Autonoleggi', 'Concessionarie', 'Amministratori condominiali', 'Aziende con flotte di veicoli']
  },
  faq: [
    ['Quanto costa l’avviamento?', 'Dipende dall’orario: <span class="fig">€ 70,00</span> + IVA dalle 8:00 alle 19:00, <span class="fig">€ 100,00</span> + IVA dalle 19:00 a mezzanotte, <span class="fig">€ 120,00</span> + IVA da mezzanotte alle 8:00. Vale tutti i giorni, compresi sabato, domenica e festivi, con l’uscita del tecnico già compresa. Se la batteria non si trova nel vano motore, eventuali costi in più te li comunichiamo dopo aver visto l’auto.', true],
    ['E se la batteria è da cambiare?', 'Prima facciamo una verifica tecnica: una batteria scarica non è sempre da buttare. Se va sostituita ti diamo sul posto un preventivo dedicato, per la batteria e la sostituzione, e decidi tu se procedere.'],
    ['Venite in autostrada o in tangenziale?', 'No. In autostrada, in tangenziale e nelle piazzole di sosta può intervenire solo il soccorso stradale: chiama l’assistenza della tua assicurazione o della casa dell’auto. Noi veniamo in città, nei parcheggi, nei garage e nei cortili, a Milano e provincia.'],
    ['La mia auto ha lo start-stop: cambia qualcosa?', 'Forniamo batterie anche per le auto con start-stop, previa verifica tecnica. Su alcune la batteria nuova deve essere dello stesso tipo e va registrata nella centralina con uno strumento di diagnosi, in officina. Dicci modello e anno al telefono: ti diciamo prima cosa possiamo fare noi.'],
    ['La mia auto è ibrida o elettrica: venite lo stesso?', 'Di solito anche su queste auto a scaricarsi è la batteria di servizio da 12 volt. Dicci al telefono modello e anno: ti diciamo subito se possiamo intervenire.'],
    ['In quali zone lavorate?', 'ZONE']
  ],
  /* the prices as a table, in the look of the call-out fees: the row of this hour is marked by lib/enhance.js */
  table: () => `<table class="fees">
            <caption>Avviamento auto a Milano e provincia, IVA al 22%.</caption>
            <thead><tr><th scope="col">Fascia oraria</th><th scope="col" class="num col-net">IVA esclusa</th><th scope="col" class="num">IVA inclusa</th></tr></thead>
            <tbody>
              <tr data-slot="day"><th scope="row">Giorno <span class="tag-now"><span>Adesso</span></span><span class="hours">dalle 8:00 alle 19:00</span></th><td class="num net">€ 70,00</td><td class="num gross">€ 85,40</td></tr>
              <tr data-slot="evening"><th scope="row">Sera <span class="tag-now"><span>Adesso</span></span><span class="hours">dalle 19:00 a mezzanotte</span></th><td class="num net">€ 100,00</td><td class="num gross">€ 122,00</td></tr>
              <tr data-slot="night"><th scope="row">Notte <span class="tag-now"><span>Adesso</span></span><span class="hours">da mezzanotte alle 8:00</span></th><td class="num net">€ 120,00</td><td class="num gross">€ 146,40</td></tr>
            </tbody>
          </table>
          <p class="fees-note">${module.exports.always}</p>`
};
