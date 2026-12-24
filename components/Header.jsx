import { Fragment } from 'react';
import Icon from './Icon';
import Translate from './Translate';
import { MENU, MENU_EN, TEL_HREF, TEL_SHOWN } from './nav';
import { asset } from '@/lib/asset';

/* lang: the page's language. alt: the address of the same page in the other language, when there is one:
   then EN / IT is a plain link to it; without one, EN translates the page in place (Translate). */
export default function Header({ lang = 'it', alt }) {
  const en = lang === 'en';
  const menu = en ? MENU_EN : MENU;
  return (
    <header className="header on-black">
      <div className="wrap">
        {/* The two logos together: the client's round badge and the long logo, upright (2026-12-09). */}
        <a className="logo" href={en ? '/en' : '/'} aria-label="Emergenza Risolta, home" translate="no">
          <img className="badge" src={asset('/assets/brand/logo-badge-136.webp')} alt={en ? 'Round Emergenza Risolta badge: a house under the symbols of the trades' : 'Stemma rotondo di Emergenza Risolta: una casa sotto i simboli dei mestieri'} width="136" height="136" />
          <img className="long" src={asset('/assets/brand/logo-long-upright-on-dark.svg')} alt={en ? 'Emergenza Risolta logo' : 'Logo Emergenza Risolta'} width="312" height="126" />
        </a>

        <a className="header-call" href={TEL_HREF} aria-label={`${en ? 'Call' : 'Chiama'} ${TEL_SHOWN}`}>
          <Icon name="phone" /><span className="verb">{en ? 'Call' : 'Chiama'}</span><span className="num" translate="no">{TEL_SHOWN}</span>
        </a>

        {alt !== undefined && alt !== null
          ? <a className="header-lang" href={'/' + alt} hrefLang={en ? 'it' : 'en'} lang={en ? 'it' : 'en'} translate="no"
              aria-label={en ? 'Questa pagina in italiano' : 'This page in English'} title={en ? 'Italiano' : 'English'}>
              <Icon name="translate" /><span aria-hidden="true">{en ? 'IT' : 'EN'}</span>
            </a>
          : <Translate />}

        {/* Every link lives behind the burger, on phones and computers alike (2026-12-09). */}
        <details className="menu" data-menu="">
          <summary title="Menu"><Icon name="list" /><Icon name="x" /><span className="vh">Menu</span></summary>
          <nav className="menu-panel" aria-label="Menu">
            {menu.map(([title, list, kind]) => {
              const links = (
                <ul>
                  {list.map(([href, label, icon, kind, line]) => (
                    <li key={href + label}>
                      {/* 'main': the main service, set apart at the top (ozone, 2026-12-22) */}
                      <a href={href} className={[icon ? 'has-ic' : '', kind === 'main' ? 'is-main' : ''].join(' ').trim() || undefined}>
                        {icon ? <span className="ic" aria-hidden="true"><Icon name={icon} /></span> : null}
                        {line ? <span className="menu-text"><span>{label}</span><span className="menu-line">{line}</span></span> : label}
                      </a>
                    </li>
                  ))}
                </ul>
              );
              /* a long group opens in place (2026-12-19): one line until it is needed */
              return kind === 'fold'
                ? <details key={title} className="menu-fold"><summary>{title}<Icon name="caret-down" /></summary>{links}</details>
                : <Fragment key={title}><h2>{title}</h2>{links}</Fragment>;
            })}
          </nav>
        </details>
      </div>
    </header>
  );
}
