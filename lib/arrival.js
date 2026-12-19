/* Where this visit began (2026-12-19): the page the visitor arrived on and the ad's codes in its address
   (gclid, gbraid, wbraid, any utm_*), kept until the tab is closed, so a form sent three pages later still says
   which ad it came from. A new ad click in the same tab replaces them. Read by lib/enhance.js when a form is sent;
   never sent anywhere else. */
const KEY = 'er-arrival';
const WANTED = /^(gclid|gbraid|wbraid|utm_[a-z0-9_]{1,40})$/i;

function fromAddress() {
  const found = {};
  new URLSearchParams(location.search).forEach((value, key) => {
    if (WANTED.test(key) && value) found[key.toLowerCase()] = value.slice(0, 500);
  });
  return found;
}

function kept() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY));
    return saved && typeof saved === 'object' ? saved : null;
  } catch { return null; }
}

/* { landing_page, gclid?, gbraid?, wbraid?, utm_…? } */
export function arrival() {
  const here = fromAddress();
  const before = kept();
  /* no codes in this address, or the same ones: the visit began on an earlier page */
  if (before && Object.keys(here).every(key => before[key] === here[key])) return before;
  const now = { ...here, landing_page: location.pathname };
  try { sessionStorage.setItem(KEY, JSON.stringify(now)); } catch { /* storage blocked: this page's own address still counts */ }
  return now;
}
