import { FOOTER, FOOTER_EN, TEL_HREF, TEL_SHOWN } from './nav';

/* What the client has not confirmed shows only on a review build (SHOW_DRAFTS=on, content/generate.js). */
const DRAFTS = process.env.SHOW_DRAFTS === 'on';

/* The company's data, which the law asks for on every page: the footer, and the ad landing pages' footer. */
export function Company({ en = false }) {
  return (
    <div className="company">
      {en
        ? <p><strong>EMERGENZA RISOLTA SRL</strong> · Registered office: Via Gaetano Negri 8, 20123 Milano (MI) · VAT and tax no. 14625640967 · REA MI-2796707, Companies Register of Milano Monza Brianza Lodi{DRAFTS ? <> · <span className="todo">Share capital € … fully paid</span></> : null}</p>
        : <p><strong>EMERGENZA RISOLTA SRL</strong> · Sede legale: Via Gaetano Negri 8, 20123 Milano (MI) · P.IVA e C.F. 14625640967 · REA MI-2796707, Registro Imprese di Milano Monza Brianza Lodi{DRAFTS ? <> · <span className="todo">Capitale sociale € … i.v.</span></> : null}</p>}
      <p>PEC <a href="mailto:emergenzarisoltasrl@pec.it">emergenzarisoltasrl@pec.it</a> · <a href="mailto:info@emergenzarisolta.eu">info@emergenzarisolta.eu</a></p>
    </div>
  );
}

export default function Footer({ wa, lang = 'it' }) {
  const en = lang === 'en';
  return (
    <footer className="footer on-black">
      <div className="wrap">
        <div className="footer-call">
          <a className="num" href={TEL_HREF}>{TEL_SHOWN}</a>
          {en
            ? <p>We answer 24 hours a day, every day. The same number is on <a href={wa}>WhatsApp</a>.</p>
            : <p>Rispondiamo 24 ore su 24, tutti i giorni. Lo stesso numero è su <a href={wa}>WhatsApp</a>.</p>}
        </div>

        <nav className="footer-nav" aria-label={en ? 'All pages' : 'Tutte le pagine'}>
          {(en ? FOOTER_EN : FOOTER).map(([title, list, cls]) => (
            <div key={title} className={cls}>
              <h2>{title}</h2>
              <ul>
                {list.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}
              </ul>
            </div>
          ))}
        </nav>

        <Company en={en} />
      </div>
    </footer>
  );
}
