import { Company } from './Footer';
import Icon from './Icon';
import { TEL_HREF, TEL_SHOWN } from './nav';
import { asset } from '@/lib/asset';

/* The shell of the Google Ads landing pages (/lp/<service>, content/landing.js, 2026-12-19).
   One job: a call, a WhatsApp message or a call back. So no menu, no language button, no blog and no
   "Come funziona" band; the logo is not a link. The footer keeps only what the law asks for (the company's
   data, privacy and cookies). On phones a bar with Chiama and WhatsApp comes up once the
   first screen's own buttons have scrolled away (lib/enhance.js), so there is one red button at a time. */
export default function LandingShell({ page }) {
  return (
    <div lang="it" style={{ display: 'contents' }}>
      <a className="skip" href="#main">Vai al contenuto</a>
      <header className="header on-black lp-header">
        <div className="wrap">
          <span className="logo" role="img" aria-label="Emergenza Risolta" translate="no">
            <img className="badge" src={asset('/assets/brand/logo-badge-136.webp')} alt="" width="136" height="136" />
            <img className="long" src={asset('/assets/brand/logo-long-upright-on-dark.svg')} alt="" width="312" height="126" />
          </span>
          <a className="header-call" href={TEL_HREF} aria-label={`Chiama ${TEL_SHOWN}`}>
            <Icon name="phone" /><span className="verb">Chiama</span><span className="num" translate="no">{TEL_SHOWN}</span>
          </a>
        </div>
      </header>

      <main id="main" dangerouslySetInnerHTML={{ __html: page.html }} />

      <footer className="footer lp-footer on-black">
        <div className="wrap">
          <Company />
          <p className="lp-legal"><a href="/privacy">Privacy</a> · <a href="/cookie">Cookie</a></p>
        </div>
      </footer>

      <nav className="lp-bar" aria-label="Chiama o scrivi" data-bar="">
        <a className="btn btn-call" href={TEL_HREF}><Icon name="phone" /><span>Chiama</span></a>
        <a className="btn btn-wa" href={page.wa}><Icon name="whatsapp-logo" /><span>WhatsApp</span></a>
      </nav>
    </div>
  );
}
