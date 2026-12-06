import { FOOTER, TEL_HREF, TEL_SHOWN } from './nav';

export default function Footer({ wa }) {
  return (
    <footer className="footer on-black">
      <div className="wrap">
        <div className="footer-call">
          <a className="num" href={TEL_HREF}>{TEL_SHOWN}</a>
          <p>Rispondiamo 24 ore su 24, tutti i giorni. Lo stesso numero è su <a href={wa}>WhatsApp</a>.</p>
        </div>

        <nav className="footer-nav" aria-label="Tutte le pagine">
          {FOOTER.map(([title, list, cls]) => (
            <div key={title} className={cls}>
              <h2>{title}</h2>
              <ul>
                {list.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}
              </ul>
            </div>
          ))}
        </nav>

        <div className="company">
          <p><strong>EMERGENZA RISOLTA SRL</strong> · Sede legale: Via Giuseppe Mazzini 3/A, 20063 Cernusco sul Naviglio (MI) · P.IVA e C.F. 14625640967 · REA MI-2796707, Registro Imprese di Milano Monza Brianza Lodi · <span className="todo">Capitale sociale € … i.v.</span></p>
          <p className="ai-footnote">Alcune immagini del sito sono generate con intelligenza artificiale e sono indicate: le persone che vi compaiono non sono persone reali.</p>
          <p>PEC <a href="mailto:emergenzarisoltasrl@pec.it">emergenzarisoltasrl@pec.it</a> · <a href="mailto:info@emergenzarisolta.eu">info@emergenzarisolta.eu</a></p>
        </div>
      </div>
    </footer>
  );
}
