import { Fragment } from 'react';
import Icon from './Icon';
import { BOOKED, MAIN, MENU, TEL_HREF, TEL_SHOWN, URGENT } from './nav';

const links = list => list.map(([href, label]) => <a key={href} href={href}>{label}</a>);

export default function Header() {
  return (
    <header className="header on-black">
      <div className="wrap">
        <a className="logo" href="/"><img src="/assets/brand/logo-long-on-dark.svg" alt="Emergenza Risolta, home" width="143" height="52" /></a>

        <nav className="nav" aria-label="Principale">
          <details data-menu="">
            <summary>Servizi <Icon name="caret-down" /></summary>
            <div className="nav-panel">
              <h2>Pronto intervento, 24 ore su 24</h2>
              {links(URGENT)}
              <a href="/servizi">Tutti i servizi</a>
              <h2>Su appuntamento</h2>
              {links(BOOKED)}
            </div>
          </details>
          {links(MAIN)}
        </nav>

        <a className="header-call" href={TEL_HREF} aria-label={`Chiama ${TEL_SHOWN}`}>
          <Icon name="phone" /><span className="num">{TEL_SHOWN}</span>
        </a>

        <details className="menu" data-menu="">
          <summary><Icon name="list" /><Icon name="x" />Menu</summary>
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
