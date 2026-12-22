/* Google Ads: the tag, the visitor's choice about cookies, and the conversions (2026-12-19, launch preparation).
   Nothing here runs, and nothing is asked, when NEXT_PUBLIC_GOOGLE_ADS_ID is empty; a conversion whose label is
   empty is not sent. The four variables are read when the site is built.

   Consent mode v2: the four signals are "denied" before the tag loads. "Accetta" grants them, "Rifiuta" leaves them
   denied. While they are denied Google sets no advertising cookie but still gets a signal without cookies: the cookie
   page says so (content/legal.js). */
export const ADS_ID = (process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || '').trim();
const LABELS = {
  call: (process.env.NEXT_PUBLIC_ADS_LABEL_CALL || '').trim(),
  whatsapp: (process.env.NEXT_PUBLIC_ADS_LABEL_WHATSAPP || '').trim(),
  form: (process.env.NEXT_PUBLIC_ADS_LABEL_FORM || '').trim()
};

/* ---------- the choice, kept for 6 months ----------
   Its own name, because the site before this one kept an "er_consent" that was given for something else.
   Written twice: here, so it counts at once, and by the server (app/consenso/route.js), because Safari forgets
   after 7 days a cookie written by a script. */
export const CHOICE_COOKIE = 'er_ads_consent';
export const CHOICE_SECONDS = 15552000; /* 180 days */
export const CHOICE_EVENT = 'er-cookie-choice';

/* 'granted', 'denied', or '' when the visitor has not chosen yet */
export function readChoice() {
  const found = /(?:^|;\s*)er_ads_consent=(granted|denied)(?:;|$)/.exec(document.cookie);
  return found ? found[1] : '';
}

const signals = value => ({ ad_storage: value, ad_user_data: value, ad_personalization: value, analytics_storage: value });

/* After "Rifiuta" the cookies an earlier "Accetta" left on this site go away. */
function forgetAdCookies() {
  const parts = location.hostname.split('.');
  document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(name => /^_gcl_/.test(name)).forEach(name => {
    document.cookie = `${name}=; path=/; max-age=0`;
    for (let i = 0; i < parts.length - 1; i += 1) document.cookie = `${name}=; path=/; max-age=0; domain=.${parts.slice(i).join('.')}`;
  });
}

export function setChoice(value) {
  const choice = value === 'granted' ? 'granted' : 'denied';
  document.cookie = `${CHOICE_COOKIE}=${choice}; path=/; max-age=${CHOICE_SECONDS}; samesite=lax${location.protocol === 'https:' ? '; secure' : ''}`;
  fetch('/consenso', { method: 'POST', body: choice, headers: { 'Content-Type': 'text/plain' }, keepalive: true }).catch(() => {});
  if (window.gtag) window.gtag('consent', 'update', signals(choice));
  if (choice === 'denied') forgetAdCookies();
  window.dispatchEvent(new CustomEvent(CHOICE_EVENT, { detail: choice }));
}

/* ---------- conversions ---------- */
export function conversion(kind) {
  try {
    if (!ADS_ID || !LABELS[kind] || !window.gtag) return;
    window.gtag('event', 'conversion', { send_to: `${ADS_ID}/${LABELS[kind]}`, transport_type: 'beacon' });
  } catch { /* counting must never get in the way */ }
}

/* The buttons on the cookie page (content/legal.js): they say what the choice is now and change it. */
function choiceOnCookiePage() {
  const box = document.querySelector('[data-cookie-choice]');
  if (!box) return;
  const show = () => {
    const now = readChoice();
    box.querySelectorAll('[data-cookie-state]').forEach(p => { p.hidden = p.getAttribute('data-cookie-state') !== (now || 'none'); });
    box.querySelectorAll('[data-cookie-set]').forEach(b => b.setAttribute('aria-pressed', String(b.getAttribute('data-cookie-set') === now)));
  };
  box.querySelectorAll('[data-cookie-set]').forEach(b => b.addEventListener('click', () => setChoice(b.getAttribute('data-cookie-set'))));
  window.addEventListener(CHOICE_EVENT, show);
  show();
  box.hidden = false;
}

/* Once per page, from lib/enhance.js. */
export function startAds() {
  if (!ADS_ID) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); }; /* Google's tag wants `arguments`, not an array */
  window.gtag('consent', 'default', signals('denied'));
  if (readChoice() === 'granted') window.gtag('consent', 'update', signals('granted'));
  window.gtag('js', new Date());
  window.gtag('config', ADS_ID);
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ADS_ID)}`;
  /* Speed (2026-12-22): Google's tag is 160 KB of work, so it waits until the page has loaded and is quiet, or for the
     visitor's first touch, scroll or key, whichever comes first. Until then every call above and every conversion
     waits in dataLayer, and the tag sends them when it starts. The ads' landing pages do not wait for quiet. */
  const START = ['pointerdown', 'touchstart', 'keydown', 'scroll'];
  let started = false;
  const load = () => {
    if (started) return;
    started = true;
    START.forEach(name => window.removeEventListener(name, load, true));
    document.head.appendChild(tag);
  };
  START.forEach(name => window.addEventListener(name, load, { capture: true, passive: true }));
  const loaded = () => {
    if (/^\/lp\//.test(location.pathname)) load();
    else if (window.requestIdleCallback) window.requestIdleCallback(load, { timeout: 3000 });
    else setTimeout(load, 1500);
  };
  if (document.readyState === 'complete') loaded();
  else window.addEventListener('load', loaded, { once: true });

  /* Every tap on our number or on WhatsApp, wherever it is: pages, menus, sticky bars. Only our number counts:
     112 is not a call to us, and the blog's "share on WhatsApp" (wa.me/?text=) is not a message to us. */
  document.addEventListener('click', e => {
    const link = e.target.closest && e.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (!/0280889678/.test(href.replace(/[^0-9]/g, ''))) return;
    if (/^tel:/i.test(href)) conversion('call');
    else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) conversion('whatsapp');
  }, true);

  choiceOnCookiePage();
}
