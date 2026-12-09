import { Fragment } from 'react';
import Icon from './Icon';
import Translate from './Translate';
import { MENU, TEL_HREF, TEL_SHOWN } from './nav';
import { ORIGIN } from '@/lib/site';

export default function Header() {
  return (
    <header className="header on-black">
      <div className="wrap">
        {/* The two logos together: the client's round badge and the long logo, upright (2026-12-09). */}
        <a className="logo" href="/" aria-label="Emergenza Risolta, home">
          <img className="badge" src="/assets/brand/logo-badge.png" alt="" width="320" height="320" />
          <img className="long" src="/assets/brand/logo-long-upright-on-dark.svg" alt="" width="312" height="126" />
        </a>

        <a className="header-call" href={TEL_HREF} aria-label={`Chiama ${TEL_SHOWN}`}>
          <Icon name="phone" /><span className="verb">Chiama</span><span className="num">{TEL_SHOWN}</span>
        </a>

        <Translate origin={ORIGIN} />

        {/* Every link lives behind the burger, on phones and computers alike (2026-12-09). */}
        <details className="menu" data-menu="">
          <summary title="Menu"><Icon name="list" /><Icon name="x" /><span className="vh">Menu</span></summary>
          <nav className="menu-panel" aria-label="Menu">
            {MENU.map(([title, list]) => (
              <Fragment key={title}>
                <h2>{title}</h2>
                <ul>
                  {list.map(([href, label, icon]) => (
                    <li key={href}>
                      <a href={href} className={icon ? 'has-ic' : undefined}>
                        {icon ? <span className="ic" aria-hidden="true"><Icon name={icon} /></span> : null}
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </Fragment>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
