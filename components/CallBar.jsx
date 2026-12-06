import Icon from './Icon';
import { TEL_HREF, TEL_SHOWN } from './nav';

/* The bar at the bottom of a phone screen, shown once the first buttons have scrolled away (lib/enhance.js). */
export default function CallBar({ wa }) {
  return (
    <div className="bar is-hidden" data-bar="">
      <a className="btn btn-call" href={TEL_HREF}><Icon name="phone" /><span className="verb">Chiama</span> <span className="num">{TEL_SHOWN}</span></a>
      <a className="btn btn-wa" href={wa}><Icon name="whatsapp-logo" />WhatsApp</a>
    </div>
  );
}
