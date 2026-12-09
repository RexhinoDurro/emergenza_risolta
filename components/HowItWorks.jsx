import P from '@/content/pictos';
import Icon from './Icon';
import { TEL_HREF, TEL_SHOWN } from './nav';

/* "Come funziona" (2026-12-09): the black band that closes every page before the footer. Three steps, each with
   its drawing (content/pictos.js), the call and WhatsApp buttons, and the 2D film that tells the same story with
   icons (Media Production/incoming/films/emergenza-risolta-16x9-it.mp4, silent, 34 s). The film starts only when
   the visitor asks: "Guarda il filmato" or a tap on it (lib/enhance.js, films()). */
const STEPS = [
  ['chiami-scrivi', 'Chiami o scrivi', 'Un solo numero, anche su WhatsApp. Ci racconti il problema.'],
  ['chi-mandiamo', 'Ti diciamo chi mandiamo', 'Il tecnico giusto per il tuo problema, nella tua zona, e quando arriva.'],
  ['risolto', 'Il problema si risolve', 'Il tecnico guarda il guasto, ti dice il prezzo prima di iniziare e lo ripara.'],
];
const FILM_DESC = 'Su fondo nero, un orologio segna le 2:40 e una chiave prova a girare nella serratura, senza riuscirci. Poi il numero 02 8088 9678: la chiamata viene presa, «Risponde una persona». Il prezzo dell’uscita di giorno, di sera e di notte, IVA inclusa. «Prima il prezzo, poi il lavoro.» Nove riquadri con i simboli dei nove mestieri diventano un solo riquadro rosso con una cornetta: «Nove mestieri, un numero.» Un segnaposto su Milano, «Milano e provincia», e un quadrante con il sole e la luna, «Giorno e notte». Alla fine il logo Emergenza Risolta e il numero.';

const STEPS_EN = [
  ['chiami-scrivi', 'You call or write', 'One number, on WhatsApp too. You tell us the problem.'],
  ['chi-mandiamo', 'We tell you who we’re sending', 'The right technician for your problem, in your area, and when they’ll arrive.'],
  ['risolto', 'The problem gets fixed', 'The technician looks at the fault, tells you the price before starting and fixes it.'],
];
const FILM_DESC_EN = 'On a black background, a clock shows 2:40 and a key tries to turn in the lock, without success. Then the number 02 8088 9678: the call is answered, “A person answers”. The call-out price by day, in the evening and at night, VAT included. “First the price, then the work.” Nine tiles with the symbols of the nine trades become a single red tile with a phone handset: “Nine trades, one number.” A pin on Milan, “Milan and its province”, and a dial with the sun and the moon, “Day and night”. At the end the Emergenza Risolta logo and the number. The captions in the film are in Italian.';

const WA_DEFAULT = 'https://wa.me/390280889678?text=' + encodeURIComponent('Ciao, ho bisogno di un intervento. Zona: … Problema: …');

export default function HowItWorks({ wa = WA_DEFAULT, lang = 'it' }) {
  const en = lang === 'en';
  const steps = en ? STEPS_EN : STEPS;
  return (
    <section className="how-band dark on-black" aria-labelledby="h-how-band">
      <div className="wrap how-grid">
        <div>
          <h2 id="h-how-band">{en ? 'How it works' : 'Come funziona'}</h2>
          <ol className="how-steps">
            {steps.map(([pic, title, text]) => (
              <li key={pic}>
                <span className="how-pic" dangerouslySetInnerHTML={{ __html: P.picto(pic) }} />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="actions">
            <a className="btn btn-call" href={TEL_HREF}><Icon name="phone" /><span className="verb">{en ? 'Call' : 'Chiama'}</span> <span className="num" translate="no">{TEL_SHOWN}</span></a>
            <a className="btn btn-wa" href={wa}><Icon name="whatsapp-logo" />{en ? 'Write on WhatsApp' : 'Scrivi su WhatsApp'}</a>
          </div>
        </div>
        <figure className="film how-film">
          <div className="film-frame">
            <video controls muted playsInline preload="none" poster="/assets/photos/come-funziona-2d-poster.webp" width="1920" height="1080" aria-label={en ? 'Film: how Emergenza Risolta works' : 'Filmato: come funziona Emergenza Risolta'}>
              <source src="/assets/video/come-funziona-2d-it.mp4" type="video/mp4" />
            </video>
          </div>
          <figcaption className="film-caption">
            <button className="film-play" type="button" aria-label={en ? 'Watch the film: how it works' : 'Guarda il filmato: come funziona'}><Icon name="play" />{en ? 'Watch the film' : 'Guarda il filmato'}</button>
            <details className="film-desc"><summary>{en ? 'Description of the film' : 'Descrizione del filmato'}</summary><p>{en ? FILM_DESC_EN : FILM_DESC}</p></details>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
