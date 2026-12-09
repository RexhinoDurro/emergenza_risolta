import Icon from './Icon';
import { TEL_HREF } from './nav';

/* Phones only: the five places people need most, each an icon with its word, always on screen.
   Chiama is the red one. Big targets and plain words: many visitors are older and in a hurry. */
const ITEMS = [
  ['/servizi', 'wrench', 'Servizi'],
  ['/prezzi', 'tag', 'Prezzi'],
  ['/contatti', 'envelope-simple', 'Contatti']
];
const ITEMS_EN = [
  ['/en/services', 'wrench', 'Services'],
  ['/en/prices', 'tag', 'Prices'],
  ['/en/contact', 'envelope-simple', 'Contact']
];

export default function BottomBar({ wa, slug = '', lang = 'it' }) {
  const en = lang === 'en';
  const here = href => slug === href.slice(1) || slug.startsWith(href.slice(1) + '/');
  return (
    <nav className="tabbar" aria-label={en ? 'Quick access' : 'Accesso rapido'} data-bar="">
      <a className="tab tab-call" href={TEL_HREF}><Icon name="phone" /><span>{en ? 'Call' : 'Chiama'}</span></a>
      <a className="tab" href={wa}><Icon name="whatsapp-logo" /><span>WhatsApp</span></a>
      {(en ? ITEMS_EN : ITEMS).map(([href, icon, label]) => (
        <a key={href} className="tab" href={href} aria-current={here(href) ? 'page' : undefined}>
          <Icon name={icon} /><span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
