'use client';

import { useEffect, useRef, useState } from 'react';
import { ADS_ID, GA4_ID, CHOICE_EVENT, readChoice, setChoice } from '@/lib/ads';

/* The cookie question (2026-12-19): one slim bar at the foot of the screen, above the sticky contact bar, until the
   visitor answers. Shown only when Google Ads or GA4 is on (NEXT_PUBLIC_GOOGLE_ADS_ID, NEXT_PUBLIC_GA4_ID): without them there is
   nothing to ask. The question names what is on, because the answer counts only for that (lib/ads.js).
   The two answers look the same. The bar never covers a way to reach us: whenever one of these would be under it, it
   steps aside, and comes back when they have scrolled away. */
const KEEP_CLEAR = 'a[href^="tel:"], a[href*="wa.me/"], [data-copy], button[type="submit"], .lp-callback a';

const QUESTION = !GA4_ID
  ? { it: 'Cookie Google per misurare e personalizzare gli annunci? ', en: 'Google cookies to measure and personalise ads? ' }
  : !ADS_ID
    ? { it: 'Cookie Google per le statistiche di visita? ', en: 'Google cookies for visit statistics? ' }
    : { it: 'Cookie Google per le statistiche di visita e per misurare e personalizzare gli annunci? ', en: 'Google cookies for visit statistics and to measure and personalise ads? ' };

export default function CookieBar() {
  const [open, setOpen] = useState(false);
  const [en, setEn] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!ADS_ID && !GA4_ID) return undefined;
    setEn(/^\/en(\/|$)/.test(location.pathname));
    setOpen(!readChoice());
    const answered = () => setOpen(false);
    window.addEventListener(CHOICE_EVENT, answered);
    return () => window.removeEventListener(CHOICE_EVENT, answered);
  }, []);

  useEffect(() => {
    const bar = ref.current;
    const html = document.documentElement;
    if (!open || !bar) return undefined;
    const sticky = document.querySelector('[data-bar]');
    const links = [...document.querySelectorAll(KEEP_CLEAR)].filter(el => !el.closest('[data-bar], .cookie-bar'));
    /* only the ones on screen are measured (speed, 2026-12-22): measuring them all would lay out the whole page */
    const near = new Set();
    let frame = 0, back = 0, typing = false;

    const check = () => {
      frame = 0;
      /* above the sticky bar when it is on screen (a landing page's comes up later) */
      const shown = sticky && getComputedStyle(sticky).display !== 'none' && (!sticky.classList.contains('lp-bar') || html.classList.contains('lp-past'));
      const up = shown ? sticky.offsetHeight : 0;
      bar.style.bottom = `${up}px`;
      bar.toggleAttribute('data-lowest', !up);
      html.style.setProperty('--cookie-h', `${bar.offsetHeight}px`);
      const bottom = window.innerHeight - up + 4, top = window.innerHeight - up - bar.offsetHeight - 4;
      const inTheWay = typing || [...near].some(el => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.bottom > top && r.top < bottom;
      });
      clearTimeout(back);
      if (inTheWay) bar.setAttribute('data-aside', '');
      else if (bar.hasAttribute('data-aside')) back = setTimeout(() => bar.removeAttribute('data-aside'), 250);
    };
    const soon = () => { if (!frame) frame = requestAnimationFrame(check); };
    const keyboard = e => { typing = e.type === 'focusin' && e.target.matches('input:not([type="checkbox"]), textarea, select'); soon(); };

    const onScreen = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) near.add(entry.target); else near.delete(entry.target); });
      soon();
    }, { rootMargin: '80px 0px' });
    links.forEach(el => onScreen.observe(el));
    soon();
    const sizes = new ResizeObserver(soon);
    sizes.observe(bar);
    sizes.observe(document.body);
    const past = new MutationObserver(soon);
    past.observe(html, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('scroll', soon, { passive: true });
    window.addEventListener('resize', soon);
    document.addEventListener('focusin', keyboard);
    document.addEventListener('focusout', keyboard);
    return () => {
      clearTimeout(back);
      cancelAnimationFrame(frame);
      onScreen.disconnect();
      sizes.disconnect();
      past.disconnect();
      window.removeEventListener('scroll', soon);
      window.removeEventListener('resize', soon);
      document.removeEventListener('focusin', keyboard);
      document.removeEventListener('focusout', keyboard);
      html.style.removeProperty('--cookie-h');
    };
  }, [open]);

  if (!open) return null;
  return (
    <section ref={ref} className="cookie-bar" aria-label="Cookie" lang={en ? 'en' : 'it'} data-aside="">
      <div className="wrap">
        <p>
          {en ? QUESTION.en : QUESTION.it}
          <a href={en ? '/en/cookies' : '/cookie'}>{en ? 'Details' : 'Dettagli'}</a>
        </p>
        <button type="button" onClick={() => setChoice('denied')}>{en ? 'Reject' : 'Rifiuta'}</button>
        <button type="button" onClick={() => setChoice('granted')}>{en ? 'Accept' : 'Accetta'}</button>
      </div>
    </section>
  );
}
