'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';

/* "EN" / "IT" in the header (2026-12-09): translates the page in place, without leaving it.
   It uses Google's page translator, loaded only when the visitor taps (nothing comes from Google before that).
   The choice is kept in Google's own cookie, so the next page opens in English straight away;
   tapping "IT" puts the Italian back. The brand, the number and this button carry translate="no". */
const SCRIPT = 'https://translate.google.com/translate_a/element.js?cb=erTranslateReady';

function setChoice(lang) {
  const value = lang === 'en' ? '/it/en' : '';
  const age = lang === 'en' ? 'max-age=31536000' : 'max-age=0';
  document.cookie = `googtrans=${value}; path=/; ${age}; samesite=lax`;
  const host = window.location.hostname;
  if (host.includes('.')) document.cookie = `googtrans=${value}; path=/; domain=.${host}; ${age}; samesite=lax`;
}
const chosen = () => /(?:^|;\s*)googtrans=\/it\/en/.test(document.cookie);

/* Loads the translator once; resolves when its (hidden) language list exists. */
function loadTranslator() {
  if (window.__erTranslator) return window.__erTranslator;
  window.__erTranslator = new Promise((resolve, reject) => {
    window.erTranslateReady = () => {
      // eslint-disable-next-line no-new
      new window.google.translate.TranslateElement({ pageLanguage: 'it', includedLanguages: 'en,it', autoDisplay: false }, 'er-translate');
      let tries = 0;
      const wait = setInterval(() => {
        const combo = document.querySelector('#er-translate select.goog-te-combo');
        if (combo || ++tries > 50) { clearInterval(wait); combo ? resolve(combo) : reject(new Error('no translator')); }
      }, 100);
    };
    const s = document.createElement('script');
    s.src = SCRIPT;
    s.async = true;
    s.onerror = () => reject(new Error('translator not reachable'));
    document.head.appendChild(s);
  });
  return window.__erTranslator;
}

function pick(combo, lang) {
  combo.value = lang;
  combo.dispatchEvent(new Event('change'));
}

export default function Translate() {
  const [lang, setLang] = useState('it');
  const [busy, setBusy] = useState(false);

  /* English was chosen on an earlier page: load the translator, which reads the cookie and translates. */
  useEffect(() => {
    if (!chosen()) return;
    setLang('en');
    loadTranslator().catch(() => setLang('it'));
  }, []);

  async function toggle() {
    const next = lang === 'en' ? 'it' : 'en';
    if (next === 'en') window.erTrack?.('inglese'); /* Statistiche: English chosen (lib/enhance.js) */
    setBusy(true);
    setChoice(next);
    try {
      const combo = await loadTranslator();
      pick(combo, next); /* "it" gives the page its own Italian back, in place */
      setLang(next);
    } catch {
      setChoice('it');
      setLang('it');
    } finally {
      setBusy(false);
    }
  }

  const toEnglish = lang === 'it';
  return (
    <>
      <button
        type="button"
        className="header-lang"
        translate="no"
        onClick={toggle}
        aria-pressed={!toEnglish}
        aria-busy={busy || undefined}
        aria-label={toEnglish ? 'Translate this page into English' : 'Torna all’italiano'}
        title={toEnglish ? 'Translate into English' : 'Torna all’italiano'}
        lang={toEnglish ? 'en' : 'it'}
      >
        <Icon name="translate" /><span aria-hidden="true">{busy ? '…' : toEnglish ? 'EN' : 'IT'}</span>
      </button>
      <div id="er-translate" hidden />
    </>
  );
}
