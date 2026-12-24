/* Legal text, carried over from the live site (emergenzarisolta.eu, read 6 December 2026).
   On the live site all three pages carry the notice "Bozza – da validare": the text waits for
   the company's legal adviser. The notice is kept here.

   Careful: the lists of suppliers and cookies describe the LIVE site's hosting and forms
   (Vercel, Supabase, Resend, Turnstile, Google Analytics 4, the admin panel). They must be
   rewritten for whatever the new site ends up using. They are marked on the page.
   The cookie page was rewritten for this site on 19 December 2026 (lib/ads.js, lib/arrival.js); the privacy page was not. */

/* What the cookie page says follows what is on: GA4 only when its variable is set (lib/ads.js, 24 December 2026). */
module.exports = ({ T, facts }) => {
  const GA4 = (process.env.NEXT_PUBLIC_GA4_ID || '').trim() !== '';
  /* the draft notice is public, as on the live site: a plain note, not a draft marker (2026-12-20) */
  const draftOf = day => `<p class="small">Bozza, da validare: testo in attesa di approvazione da parte del consulente legale dell’azienda.</p>
      <p class="small">Ultimo aggiornamento: ${day}</p>`;
  const draft = draftOf('29 ottobre 2026');
  const stack = `<p>${T('Elenco ripreso dal sito attuale: va aggiornato con l’hosting e i moduli del nuovo sito.')}</p>`;
  const suppliers = rows => `<ul class="plain">
${rows.map(([name, what, where, url]) => `        <li><strong>${name}</strong> ${what}. Dove sono i dati: ${where}. <a href="${url}" rel="noopener">Informativa di ${name.replace(/ \(.*\)$/, '')}</a></li>`).join('\n')}
      </ul>`;
  const cookies = rows => `<ul class="plain">
${rows.map(([name, who, what, life]) => `        <li><strong>${name}</strong> Fornitore: ${who}. ${what}.${life ? ` Durata: ${life}.` : ''}</li>`).join('\n')}
      </ul>`;

  const privacy = `${draft}

      <h2>Chi è il titolare del trattamento</h2>
      <p>Il titolare del trattamento è EMERGENZA RISOLTA SRL, con sede legale in Via Gaetano Negri 8, 20123 Milano (MI).</p>
      ${facts()}
      <p>Per qualsiasi domanda sui tuoi dati puoi scriverci a <a href="mailto:info@emergenzarisolta.eu">info@emergenzarisolta.eu</a> oppure via PEC a <a href="mailto:emergenzarisoltasrl@pec.it">emergenzarisoltasrl@pec.it</a>. Non abbiamo nominato un responsabile della protezione dei dati (DPO).</p>

      <h2>Quali dati trattiamo</h2>
      <ul>
        <li><strong>Dati di navigazione.</strong> Quando apri il sito, i server che lo ospitano registrano dati tecnici (indirizzo IP, tipo di browser, pagina richiesta, data e ora) per farlo funzionare e proteggerlo. Non li usiamo per capire chi sei.</li>
        <li><strong>Richieste e messaggi.</strong> Con i moduli del sito (per esempio “Lascia il numero, ti richiamiamo”) ci mandi nome, telefono, il servizio che ti serve, la zona, il messaggio e, se vuoi, una foto del problema.</li>
        <li><strong>Videoassistenza.</strong> Se chiedi una videoassistenza, trattiamo i dati della richiesta e, durante la videochiamata, le immagini che decidi di mostrarci.</li>
        <li><strong>Candidature.</strong> Con il modulo “Lavora con noi” ci mandi contatti, mestieri, esperienza, disponibilità, curriculum, certificati e foto dei lavori.</li>
        <li><strong>Telefonate e WhatsApp.</strong> Se ci chiami o ci scrivi su WhatsApp vediamo il tuo numero e quello che ci dici o scrivi. WhatsApp è un servizio di WhatsApp Ireland Ltd (gruppo Meta), che tratta i dati come titolare autonomo secondo la propria informativa.</li>
        <li><strong>Lavori.</strong> Se ci affidi un intervento trattiamo anche l’indirizzo del lavoro e i dati per la fattura.</li>
        <li><strong>Newsletter.</strong> Se ti iscrivi, il tuo indirizzo email, per mandarti novità e offerte. Ti scriviamo solo dopo che hai confermato con il link nell’email (doppia conferma). L’elenco degli iscritti lo vede ed esporta solo il personale autorizzato dell’azienda, per inviare la newsletter.</li>
        <li><strong>Statistiche.</strong> Solo se accetti i cookie statistici, Google Analytics 4 raccoglie dati sull’uso del sito (dettagli nella <a href="cookie/">cookie policy</a>).</li>
      </ul>
      <p>Non chiediamo dati sulla salute, documenti d’identità o altri dati particolari: per favore non mandarceli nei messaggi o nel curriculum.</p>

      <h2>Perché li trattiamo e su quale base giuridica</h2>
      <ul>
        <li><strong>Rispondere alla tua richiesta e organizzare l’intervento</strong> (prezzo, uscita del tecnico, videoassistenza): misure precontrattuali e contratto richiesti da te (art. 6.1.b GDPR). Non serve il consenso.</li>
        <li><strong>Valutare la tua candidatura:</strong> misure precontrattuali richieste da te (art. 6.1.b GDPR e art. 111-bis del Codice privacy). Non serve il consenso.</li>
        <li><strong>Fatture e obblighi di legge</strong> fiscali e contabili: obbligo legale (art. 6.1.c GDPR).</li>
        <li><strong>Sicurezza del sito e protezione dei moduli dallo spam</strong> (dati di navigazione, verifica anti-spam, limite di invii): legittimo interesse a proteggere il sito e chi lo usa (art. 6.1.f GDPR).</li>
        <li><strong>Difendere i nostri diritti</strong> in caso di contestazioni: legittimo interesse (art. 6.1.f GDPR).</li>
        <li><strong>Newsletter:</strong> il tuo consenso (art. 6.1.a GDPR), che puoi ritirare con il link presente in ogni email.</li>
        <li><strong>Statistiche di visita</strong> (Google Analytics 4): il tuo consenso (art. 6.1.a GDPR e art. 122 del Codice privacy), che puoi ritirare quando vuoi.</li>
      </ul>
      <p>Non usiamo i tuoi dati per pubblicità, non li vendiamo a nessuno e non prendiamo decisioni automatizzate su di te.</p>

      <h2>Sei obbligato a darci i dati?</h2>
      <p>No. Ma senza nome e numero di telefono non possiamo ricontattarti, e senza qualche informazione sul problema non possiamo organizzare l’intervento. Nei moduli i campi facoltativi sono indicati.</p>

      <h2>Per quanto tempo li conserviamo</h2>
      <ul>
        <li><strong>Richieste e messaggi</strong> inviati dal sito: 12 mesi, poi vengono cancellati in automatico insieme alle foto.</li>
        <li><strong>Candidature:</strong> 12 mesi, poi vengono cancellate in automatico insieme a curriculum e file.</li>
        <li><strong>Dati dei lavori e delle fatture:</strong> per il tempo richiesto dalla legge (10 anni per le scritture contabili, art. 2220 del Codice civile).</li>
        <li><strong>Dati di navigazione</strong> nei registri tecnici dei fornitori: per il tempo previsto da ciascun fornitore.</li>
        <li><strong>Newsletter:</strong> se non confermi l’iscrizione, il tuo indirizzo viene cancellato in automatico dopo 30 giorni. Se sei iscritto, finché non ti disiscrivi. Dopo la disiscrizione non ti scriviamo più.</li>
      </ul>
      <p>Puoi chiederci di cancellare i tuoi dati prima, quando vuoi, salvo quelli che la legge ci obbliga a conservare.</p>

      <h2>Chi tratta i dati per nostro conto</h2>
      <p>I dati li vede solo il personale dell’azienda che se ne occupa, dopo l’accesso con le proprie credenziali. Per far funzionare il sito usiamo questi fornitori, che trattano i dati per nostro conto come responsabili del trattamento (art. 28 GDPR):</p>
      ${stack}
      ${suppliers([
        ['Vercel Inc.', 'Hosting del sito', 'server a Francoforte (UE); società negli Stati Uniti (Data Privacy Framework)', 'https://vercel.com/legal/privacy-policy'],
        ['Supabase Inc.', 'Database e archivio dei file (richieste, candidature, foto)', 'Francoforte (UE); registri tecnici anche fuori dall’UE con clausole contrattuali standard', 'https://supabase.com/privacy'],
        ['Resend', 'Invio delle email di avviso all’azienda', 'registri delle email negli Stati Uniti (Data Privacy Framework e clausole contrattuali standard)', 'https://resend.com/legal/privacy-policy'],
        ['Cloudflare Inc. (Turnstile)', 'Verifica anti-spam dei moduli, attiva solo quando usi un modulo', 'rete mondiale di Cloudflare (Data Privacy Framework)', 'https://www.cloudflare.com/turnstile-privacy-policy/'],
        ['Google Ireland Ltd (Google Analytics 4)', 'Statistiche di visita, solo se accetti i cookie statistici', 'UE e Stati Uniti (Data Privacy Framework)', 'https://policies.google.com/privacy']
      ])}
      <p>Anche chi sviluppa e mantiene il sito può accedere ai dati, solo per l’assistenza tecnica e come responsabile del trattamento.</p>
      <p>Non comunichiamo i tuoi dati ad altri, salvo quando serve per legge (per esempio alle autorità o al commercialista per gli obblighi fiscali).</p>

      <h2>Trasferimenti fuori dall’Unione europea</h2>
      <p>Il database e i file del sito sono nell’Unione europea (Francoforte). Alcuni fornitori hanno sede negli Stati Uniti o trattano dati tecnici fuori dall’UE (per esempio i registri delle email di Resend). In questi casi il trasferimento avviene con le garanzie del GDPR: la decisione di adeguatezza EU-US Data Privacy Framework (art. 45) per i fornitori certificati, oppure le clausole contrattuali standard approvate dalla Commissione europea (art. 46).</p>

      <h2>I tuoi diritti</h2>
      <p>Puoi chiederci in ogni momento di:</p>
      <ul>
        <li>vedere quali dati abbiamo su di te (accesso, art. 15 GDPR);</li>
        <li>correggerli (rettifica, art. 16) o cancellarli (art. 17);</li>
        <li>limitarne l’uso (art. 18);</li>
        <li>riceverli in un formato leggibile o farli passare a un altro titolare (portabilità, art. 20);</li>
        <li>opporti al trattamento basato sul legittimo interesse (art. 21);</li>
        <li>ritirare il consenso quando vuoi: per i cookie statistici basta il link “Preferenze cookie” in fondo a ogni pagina. Il ritiro non tocca quello che è stato fatto prima.</li>
      </ul>
      <p>Per esercitare i tuoi diritti scrivici a <a href="mailto:info@emergenzarisolta.eu">info@emergenzarisolta.eu</a> o via PEC a <a href="mailto:emergenzarisoltasrl@pec.it">emergenzarisoltasrl@pec.it</a>: ti rispondiamo entro un mese.</p>
      <p>Se pensi che trattiamo i tuoi dati in modo non corretto puoi presentare reclamo al Garante per la protezione dei dati personali (<a href="https://www.garanteprivacy.it" rel="noopener">garanteprivacy.it</a>).</p>

      <h2>Cookie</h2>
      <p>Il sito usa i cookie tecnici necessari e, se accetti, i cookie statistici di Google Analytics 4. Se premi play su un video di YouTube o TikTok in una news, quella piattaforma può usare i propri cookie secondo la propria informativa. Tutti i dettagli sono nella <a href="cookie/">cookie policy</a>.</p>

      <h2>Modifiche a questa informativa</h2>
      <p>Se cambiamo il modo in cui trattiamo i dati aggiorniamo questa pagina e la data indicata in alto.</p>`;

  const cookie = `${draftOf(GA4 ? '24 dicembre 2026' : '19 dicembre 2026')}

      <h2>Cosa sono i cookie</h2>
      <p>I cookie sono piccoli file che un sito salva nel tuo browser. Strumenti simili, come la memoria locale del browser, funzionano allo stesso modo: in questa pagina li chiamiamo tutti “cookie”.</p>

      <h2>Cookie tecnici (sempre attivi)</h2>
      <p>Servono a far funzionare il sito e a ricordare la tua scelta sui cookie. Per questi cookie non serve il consenso (art. 122 del Codice privacy).</p>
      ${cookies([
        ['er_ads_consent', 'questo sito', GA4 ? 'Ricorda la tua scelta sui cookie di Google' : 'Ricorda la tua scelta sui cookie pubblicitari', '6 mesi'],
        ['er-arrival', 'questo sito', 'Ricorda la pagina da cui sei entrato e, se arrivi da un annuncio, i codici dell’annuncio che erano nell’indirizzo (gclid, gbraid, wbraid, utm). Li riceviamo solo se ci mandi un modulo', 'fino a quando chiudi la scheda'],
        ['er-service', 'questo sito', 'Ricorda il servizio che hai scelto, per preparare il modulo', 'fino a quando chiudi la scheda'],
        ['googtrans', 'questo sito', 'Ricorda che vuoi leggere in inglese una pagina senza versione inglese. Si crea solo se tocchi “EN” su quella pagina, che viene tradotta da Google', '1 anno']
      ])}

      <h2>Statistiche del sito (senza cookie)</h2>
      <p>Contiamo le pagine viste e i tocchi su “Chiama” e “WhatsApp” senza cookie e senza salvare nulla sul tuo telefono. Teniamo solo i totali di ogni giorno.</p>

${GA4 ? `      <h2 id="google-analytics">Cookie statistici di Google Analytics 4 (solo se accetti)</h2>
      <p>Se accetti, Google Analytics 4 ci dice quante persone visitano il sito, da dove arrivano, quali pagine aprono e se toccano “Chiama” o “WhatsApp” o mandano un modulo. Di un modulo riceve solo il servizio e la pagina da cui è iniziata la visita, mai quello che scrivi. Prima della tua scelta, e se rifiuti, Google Analytics non riceve nulla.</p>
      ${cookies([
        ['_ga e _ga_ (seguito dal codice del nostro sito)', 'Google, su questo sito', 'Distinguono un visitatore dall’altro e una visita dall’altra', 'fino a 2 anni']
      ])}

` : ''}      <h2 id="google-ads">Cookie pubblicitari di Google Ads (solo se accetti)</h2>
      <p>Facciamo pubblicità su Google. Se accetti, questi cookie servono a sapere se chi tocca un nostro annuncio poi ci chiama, ci scrive su WhatsApp o ci manda un modulo, e quindi quali annunci funzionano. Google può usarli anche per mostrare annunci personalizzati.</p>
      ${cookies([
        ['_gcl_ (cookie che iniziano così, per esempio _gcl_au e _gcl_aw)', 'Google, su questo sito', 'Ricordano il tocco su un nostro annuncio e lo collegano a quello che fai sul sito', '90 giorni'],
        ['IDE', 'Google, su doubleclick.net', 'Misura gli annunci e, se gli annunci personalizzati sono attivi, li personalizza', '13 mesi'],
        ['NID', 'Google, su google.com', 'Ricorda le tue preferenze e serve a mostrare annunci nei servizi di Google', '6 mesi dall’ultimo uso']
      ])}
      <p>Prima della tua scelta, e se rifiuti, Google non salva cookie pubblicitari. Il suo codice si carica lo stesso e manda a Google un segnale senza cookie: la pagina aperta con il suo indirizzo (compreso il codice dell’annuncio, se c’è), il tocco su “Chiama” o “WhatsApp”, il modulo inviato, il tipo di browser e l’indirizzo IP della connessione.</p>
${GA4 ? '' : '      <p>“Accetta” dà a Google anche il consenso per i cookie statistici, ma oggi su questo sito non ne usiamo.</p>\n'}      <p>Google può trattare questi dati anche negli Stati Uniti, con le garanzie dell’EU-US Data Privacy Framework. Informativa di Google: <a href="https://policies.google.com/privacy" rel="noopener">policies.google.com/privacy</a>. I cookie di Google: <a href="https://policies.google.com/technologies/cookies" rel="noopener">policies.google.com/technologies/cookies</a>.</p>

      <h2>Servizi di altri</h2>
      <p>Alcune news contengono un video di YouTube (Google) o di TikTok. Al posto del video vedi un’anteprima: finché non premi play il sito non carica nulla da questi servizi. Quando premi play su un video, il lettore di YouTube (dal dominio youtube-nocookie.com) o di TikTok si carica per quel video: da quel momento la piattaforma può salvare i propri cookie nel tuo browser e ricevere dati come il tuo indirizzo IP, secondo la propria informativa (<a href="https://policies.google.com/privacy" rel="noopener">informativa di Google</a>, <a href="https://www.tiktok.com/legal/page/eea/privacy-policy/en" rel="noopener">informativa di TikTok</a>). Premere play vale come tua scelta per quel solo video.</p>
      ${suppliers([
        ['Google Ireland Ltd (YouTube)', 'Video nelle news, solo quando premi play su quel video (lettore youtube-nocookie.com)', 'UE e Stati Uniti (Data Privacy Framework)', 'https://policies.google.com/privacy'],
        ['TikTok Technology Ltd (TikTok)', 'Video nelle news, solo quando premi play su quel video', 'Irlanda, con trasferimenti fuori dall’UE secondo l’informativa di TikTok', 'https://www.tiktok.com/legal/page/eea/privacy-policy/en']
      ])}
      <p>Il sito non incorpora mappe né contenuti dei social. I link a Google Maps, WhatsApp e ai social aprono quei servizi, che usano i propri cookie secondo le loro informative.</p>

      <h2 id="preferenze">Come cambiare la tua scelta</h2>
      <p>La prima volta che apri il sito scegli tu: “Accetta” o “Rifiuta”. Finché non scegli vale “Rifiuta”. Ricordiamo la tua scelta per 6 mesi, poi te la chiediamo di nuovo. Puoi cambiarla qui quando vuoi.</p>
      <div class="cookie-choice" data-cookie-choice hidden>
        <div role="status">
          <p data-cookie-state="none">Adesso: non hai ancora scelto.</p>
          <p data-cookie-state="granted" hidden>${GA4 ? 'Adesso: hai accettato i cookie di Google.' : 'Adesso: hai accettato i cookie pubblicitari.'}</p>
          <p data-cookie-state="denied" hidden>${GA4 ? 'Adesso: hai rifiutato i cookie di Google.' : 'Adesso: hai rifiutato i cookie pubblicitari.'}</p>
        </div>
        <div class="cookie-answers"><button type="button" data-cookie-set="denied">Rifiuta</button><button type="button" data-cookie-set="granted">Accetta</button></div>
      </div>
      <p>Con JavaScript disattivato il codice di Google non si carica: non c’è nulla da scegliere.</p>
      <p>Puoi anche cancellare i cookie dalle impostazioni del tuo browser: in quel caso ti chiederemo di nuovo la tua scelta.</p>

      <h2>Titolare e diritti</h2>
      <p>Il titolare del trattamento è EMERGENZA RISOLTA SRL, P.IVA 14625640967. Per i tuoi diritti e tutti i dettagli leggi l’<a href="privacy/">informativa privacy</a>.</p>`;

  const termini = `${draft}

      <h2>Che cos’è la videoassistenza</h2>
      <p>Un tecnico di EMERGENZA RISOLTA SRL ti guida in videochiamata a capire il problema e, quando si può fare in sicurezza, a risolverlo da solo o a mettere in sicurezza l’impianto in attesa dell’intervento.</p>

      <h2>Come si richiede</h2>
      <p>Compili il modulo nella pagina <a href="videoassistenza/">Videoassistenza</a>. Ti ricontattiamo per concordare giorno, ora, piattaforma della videochiamata e prezzo. La videochiamata parte solo dopo che hai accettato il prezzo.</p>

      <h2>Prezzo e pagamento</h2>
      <p>Il prezzo ti viene comunicato prima della videochiamata, IVA inclusa. Il sito non incassa pagamenti.</p>

      <h2>Cosa non si può fare a distanza</h2>
      <ul>
        <li>La videoassistenza non sostituisce l’intervento sul posto quando serve. Il tecnico può dirti in qualsiasi momento che è meglio fermarsi e mandare qualcuno.</li>
        <li>Non ti chiederemo mai di lavorare su impianti del gas, su parti elettriche sotto tensione, su quadri elettrici o su strutture portanti: questi lavori li fa solo un tecnico abilitato, sul posto.</li>
        <li>Se senti odore di gas, vedi fumo o fiamme o c’è un pericolo per le persone, chiudi la videochiamata e chiama subito il <a href="tel:112"><strong>112</strong></a>.</li>
        <li>Segui le indicazioni solo se te la senti e se puoi farlo in sicurezza. Se un’indicazione non è chiara, chiedi o fermati.</li>
      </ul>

      <h2>Responsabilità</h2>
      <p>Il tecnico ti dà indicazioni con cura e professionalità, ma non vede da vicino e non tocca l’impianto. Non risponde di operazioni fatte in modo diverso da come ti ha indicato o che non ti ha chiesto di fare; resta la responsabilità per dolo o colpa grave prevista dalla legge (art. 1229 del Codice civile).</p>

      <h2>Se il problema non si risolve a distanza</h2>
      <p>Possiamo organizzare l’uscita di un tecnico. L’uscita e il lavoro hanno il loro prezzo, che ti diciamo prima.</p>

      <h2>Diritto di recesso</h2>
      <p>Se sei un consumatore hai i diritti previsti dal Codice del consumo. Se chiedi espressamente che la videoassistenza inizi subito, il diritto di recesso non si applica più una volta che il servizio è stato interamente prestato (art. 59, comma 1, lett. a, del Codice del consumo).</p>

      <h2>Privacy</h2>
      <p>Non registriamo le videochiamate e non facciamo foto dello schermo senza chiedertelo. Inquadra solo l’impianto: evita persone, documenti e altri dettagli personali. Come trattiamo i dati della richiesta è spiegato nell’<a href="privacy/">informativa privacy</a>.</p>

      <h2>Chi offre il servizio</h2>
      ${facts()}

      <h2>Legge applicabile</h2>
      <p>Questi termini sono regolati dalla legge italiana. Se sei un consumatore, per le controversie è competente il giudice del luogo in cui risiedi (art. 66-bis del Codice del consumo).</p>`;

  return { privacy, cookie, 'videoassistenza/termini': termini };
};
