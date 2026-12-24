/* Google Ads and Google Analytics 4: the tag, the visitor's choice about cookies, the conversions and the events
   (2026-12-19, launch preparation; GA4 since 2026-12-24). Nothing here runs, and nothing is asked, when both
   NEXT_PUBLIC_GOOGLE_ADS_ID and NEXT_PUBLIC_GA4_ID are empty; a conversion whose label is empty is not sent.
   The variables are read when the site is built.

   Consent mode v2: the four signals are "denied" before the tag loads. "Accetta" grants them, "Rifiuta" leaves them
   denied. While they are denied Google sets no advertising cookie but still gets a signal without cookies: the cookie
   page says so (content/legal.js).

   GA4 is stricter: it is not even set up before "Accetta", so it gets nothing at all until then, not even the
   signal without cookies. */
import { arrival } from './arrival';

export const ADS_ID = (process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || '').trim();
export const GA4_ID = (process.env.NEXT_PUBLIC_GA4_ID || '').trim();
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

/* 'granted-ga4' is an "Accetta" to a question that named the visit statistics too. A plain 'granted' was given
   before GA4 was here, when the question named only the ads: it counts for the ads, not for GA4. */
const YES = GA4_ID ? 'granted-ga4' : 'granted';
export const CHOICES = ['granted', 'granted-ga4', 'denied'];
const stored = () => (/(?:^|;\s*)er_ads_consent=(granted-ga4|granted|denied)(?:;|$)/.exec(document.cookie) || [])[1] || '';

/* 'granted', 'denied', or '' when the visitor has not chosen yet */
export function readChoice() {
  return stored().replace('-ga4', '');
}

const signals = value => ({ ad_storage: value, ad_user_data: value, ad_personalization: value, analytics_storage: value });

/* After "Rifiuta" the cookies an earlier "Accetta" left on this site go away. */
function forgetGoogleCookies() {
  const parts = location.hostname.split('.');
  document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(name => /^(_gcl_|_ga(_|$))/.test(name)).forEach(name => {
    document.cookie = `${name}=; path=/; max-age=0`;
    for (let i = 0; i < parts.length - 1; i += 1) document.cookie = `${name}=; path=/; max-age=0; domain=.${parts.slice(i).join('.')}`;
  });
}

export function setChoice(value) {
  const choice = value === 'granted' ? 'granted' : 'denied';
  const kept = choice === 'granted' ? YES : 'denied';
  document.cookie = `${CHOICE_COOKIE}=${kept}; path=/; max-age=${CHOICE_SECONDS}; samesite=lax${location.protocol === 'https:' ? '; secure' : ''}`;
  fetch('/consenso', { method: 'POST', body: kept, headers: { 'Content-Type': 'text/plain' }, keepalive: true }).catch(() => {});
  if (GA4_ID) window[`ga-disable-${GA4_ID}`] = choice === 'denied'; /* before the update, so GA4 sends nothing about it */
  if (window.gtag) window.gtag('consent', 'update', signals(choice));
  if (choice === 'denied') forgetGoogleCookies();
  else startGa4();
  window.dispatchEvent(new CustomEvent(CHOICE_EVENT, { detail: choice }));
}

/* ---------- Google's tag: one file for both, fetched once ---------- */
let tagAsked = false, tagFailed = false;
function loadTag() {
  if (tagAsked) return;
  tagAsked = true;
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ADS_ID || GA4_ID)}`;
  tag.onerror = () => { tagFailed = true; }; /* blocked, or no connection */
  document.head.appendChild(tag);
}

/* ---------- GA4 ---------- */
let ga4On = false;
const ga4Allowed = () => Boolean(GA4_ID) && stored() === 'granted-ga4';
function startGa4() {
  if (ga4On || !ga4Allowed() || !window.gtag) return;
  ga4On = true;
  window.gtag('config', GA4_ID); /* counts the page view; the tag then fetches GA4's own part by itself */
  if (!ADS_ID) loadTag();
}
/* generate_lead, form_submit, call_click, whatsapp_click: only to GA4, only after "Accetta". No personal data:
   the page the visit began on and, for a form, the service. */
export function ga4Event(name, params, sent) {
  try {
    if (!ga4On || !ga4Allowed()) return false;
    window.gtag('event', name, {
      send_to: GA4_ID, landing_page: arrival().landing_page || location.pathname, transport_type: 'beacon', ...params,
      ...(sent ? { event_callback: sent } : {})
    });
    return true;
  } catch { return false; /* counting must never get in the way */ }
}

/* ---------- conversions ---------- */
export function conversion(kind, sent) {
  try {
    if (!ADS_ID || !LABELS[kind] || !window.gtag) return false;
    window.gtag('event', 'conversion', {
      send_to: `${ADS_ID}/${LABELS[kind]}`, transport_type: 'beacon', ...(sent ? { event_callback: sent } : {})
    });
    return true;
  } catch { return false; /* counting must never get in the way */ }
}

/* WhatsApp opens in this same tab, so the page goes away at the tap. When Google's tag has not arrived yet (a quick
   tap on a slow phone) the conversion was still waiting in dataLayer and was lost with the page (2026-12-24): then,
   and only then, the tap waits until it has been sent, HOLD at most. Calls do not need it: the page stays. */
const HOLD = 2000;
const tagReady = () => Boolean(window.google_tag_manager && window.google_tag_manager[ADS_ID || GA4_ID]);
function whatsapp(e, link) {
  const plain = e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && (!link.target || link.target === '_self');
  const hold = plain && !tagFailed && !tagReady() && (ADS_ID || ga4On);
  if (!hold) {
    conversion('whatsapp');
    ga4Event('whatsapp_click');
    return;
  }
  let waiting = 0, gone = false;
  const go = () => { if (!gone) { gone = true; location.href = link.href; } };
  const sent = () => { waiting -= 1; if (waiting <= 0) go(); };
  /* counted before either can answer: the tag is not here yet, so no answer comes during these two lines */
  if (conversion('whatsapp', sent)) waiting += 1;
  if (ga4Event('whatsapp_click', {}, sent)) waiting += 1;
  if (!waiting) return;
  e.preventDefault();
  loadTag();
  setTimeout(go, HOLD);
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
  if (!ADS_ID && !GA4_ID) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); }; /* Google's tag wants `arguments`, not an array */
  window.gtag('consent', 'default', signals('denied'));
  if (readChoice() === 'granted') window.gtag('consent', 'update', signals('granted'));
  window.gtag('js', new Date());
  if (ADS_ID) window.gtag('config', ADS_ID);
  startGa4(); /* only if this visitor has already said yes to it */
  /* Speed (2026-12-22): Google's tag is 160 KB of work, so it waits until the page has loaded and is quiet, or for the
     visitor's first touch, scroll or key, whichever comes first. Until then every call above and every conversion
     waits in dataLayer, and the tag sends them when it starts. The ads' landing pages do not wait for quiet. */
  const START = ['pointerdown', 'touchstart', 'keydown', 'scroll'];
  let started = false;
  const load = () => {
    if (started) return;
    started = true;
    START.forEach(name => window.removeEventListener(name, load, true));
    if (ADS_ID) loadTag(); /* GA4 alone waits for "Accetta": startGa4 fetches it */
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
    if (/^tel:/i.test(href)) {
      conversion('call');
      ga4Event('call_click');
    } else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) whatsapp(e, link);
  }, true);

  choiceOnCookiePage();
}
