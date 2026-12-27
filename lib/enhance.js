/* Emergenza Risolta: progressive enhancements only, run once per page load by components/SiteBehaviour.jsx.
   Every page is complete without this file. It adds:
   1. the call-out fee for this hour (Europe/Rome time)
   2. the town search answer
   3. the phone bottom bar timing
   4. "Copia numero" on desktop
   5. closing menus on Escape and outside click */
import COMUNI from '@/content/comuni.json';
import { conversion, ga4Event, startAds } from './ads';
import { arrival } from './arrival';
import { v as ICONS } from './icons-version.json';

/* An icon from the site's sprite (scripts/icons.js), as components/Icon.jsx writes it. */
function makeIcon(d, name) {
  var NS = 'http://www.w3.org/2000/svg';
  var svg = d.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'ph-duotone ph-' + name + ' ph');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  var use = d.createElementNS(NS, 'use');
  use.setAttribute('href', '/icons.svg?v=' + ICONS + '#' + name);
  svg.appendChild(use);
  return svg;
}
/* Draws another icon in the same place (the class says which, for the stylesheet). */
function setIcon(svg, name) {
  svg.setAttribute('class', 'ph-duotone ph-' + name + ' ph');
  var use = svg.querySelector('use');
  if (use) use.setAttribute('href', '/icons.svg?v=' + ICONS + '#' + name);
}

/* The form's service, as the dashboard names its trades. Anything else goes into the text. */
var TRADES = {
  'Idraulico': 'idraulico', 'Elettricista': 'elettricista', 'Fabbro e serramenti': 'fabbro-serramenti', 'Spurghi': 'spurghi',
  'Climatizzazione': 'climatizzazione', 'Carpenteria metallica': 'carpenteria-metallica', 
  'Disinfestazione': 'disinfestazione', 'Sgombero': 'sgombero'
};
/* The English pages live under /en/ (2026-12-09): the few sentences this file writes, in English there. */
var EN = typeof location !== 'undefined' && /^\/en(\/|$)/.test(location.pathname);
var L = EN ? {
  fail: ['We couldn’t send your request. Call us on ', ' or write to us on ', '. What you wrote is still here: you can try again.'],
  fields: { phone: 'Enter a complete phone number.', name: 'Enter your name.', consent: 'Confirm that you have read the privacy notice.' },
  fee: function (g) { return 'Call-out: € ' + g.replace(',', '.') + ' VAT included'; },
  day: ['Day band, from ', '8:00 a.m.', ' to ', '7:00 p.m.', '.'], evening: ['Evening band, from ', '7:00 p.m.', ' to midnight.'], night: ['Night band, from midnight to ', '8:00 a.m.', '.'],
  yes: function (c) { return 'Yes, we come to ' + c + '. '; }, callNum: 'Call 02 8088 9678',
  no: function (q) { return 'We can’t find “' + q + '” among the towns of the province. If it’s a district of Milan, we come. Otherwise '; }, callUs: 'call us', noEnd: ': we’ll tell you straight away whether we can come.',
  field: 'Field to fill in',
  map: { win: 'Use Ctrl + scroll to zoom the map', mac: 'Use ⌘ + scroll to zoom the map', mobile: 'Use two fingers to move the map', zin: 'Zoom in', zout: 'Zoom out', north: 'Reset north to the top' }
} : {
  fail: ['Non siamo riusciti a inviare la richiesta. Chiamaci al ', ' o scrivici su ', '. Quello che hai scritto è ancora qui: puoi riprovare.'],
  fields: null, /* the dashboard answers in Italian */
  fee: function (g) { return 'Uscita: € ' + g + ' IVA inclusa'; },
  day: ['Fascia diurna, dalle ', '8:00', ' alle ', '19:00', '.'], evening: ['Fascia serale, dalle ', '19:00', ' a mezzanotte.'], night: ['Fascia notturna, da mezzanotte alle ', '8:00', '.'],
  yes: function (c) { return 'Sì, veniamo a ' + c + '. '; }, callNum: 'Chiama 02 8088 9678',
  no: function (q) { return 'Non troviamo «' + q + '» tra i comuni della provincia. Se è un quartiere di Milano, veniamo. Altrimenti '; }, callUs: 'chiamaci', noEnd: ': ti diciamo subito se arriviamo.',
  field: 'Campo da compilare',
  map: { win: 'Usa Ctrl + rotella per ingrandire la mappa', mac: 'Usa ⌘ + rotella per ingrandire la mappa', mobile: 'Usa due dita per muovere la mappa', zin: 'Ingrandisci', zout: 'Riduci', north: 'Riporta il nord in alto' }
};

/* Sends a request form to the dashboard (lib/enhance.js, section 6). A plain form post, without cookies:
   resolves when the request is in the dashboard's Richieste (since 2026-12-09; the office calls back and makes it
   a job), rejects with a sentence for the visitor when a field is wrong, with '' for anything else (refused, no
   connection, no answer in SEND_WAIT). It says which form and which page it came from. */
/* Statistiche (2026-12-09): a tiny anonymous note to the dashboard for each page seen and for the taps that matter
   (Chiama, WhatsApp, a form sent, a film played, the map shown, English chosen). No cookie, nothing stored on the
   phone; the dashboard keeps daily totals only. Visitors who ask browsers not to be tracked are not counted.
   The address is the forms' one with stats/ in place of requests/. */
var STATS_URL = (process.env.NEXT_PUBLIC_REQUESTS_URL || '').replace(/requests\/?$/, 'stats/');
/* Each note also says, for the dashboard's Lead → Tocchi (2026-12-20): where the visit came from (the site that sent
   the visitor, only its address, kept for this tab; whether an ad's click code was in the first address; the first
   page) and, for a tap, where on the page the button was (PLACES). Still nothing about the person. */
var FROM = 'er-from';
function visitFrom() { try { return sessionStorage.getItem(FROM) || ''; } catch (e) { return ''; } }
function noteVisitFrom() {
  try {
    var ref = document.referrer ? new URL(document.referrer) : null;
    var outside = ref && ref.host !== location.host;
    if (outside) sessionStorage.setItem(FROM, ref.origin + '/');
    else if (sessionStorage.getItem(FROM) === null) sessionStorage.setItem(FROM, '');
  } catch (e) { /* storage blocked: the note goes without it */ }
}
function fromAd(from) {
  return !!(from.gclid || from.gbraid || from.wbraid || (/google/i.test(from.utm_source || '') && /cpc|ppc|paid/i.test(from.utm_medium || '')));
}
/* Where a button sits, by the part of the page around it; [data-track] names it when the part cannot. First match wins. */
var PLACES = [
  ['[data-track]', null], ['.case', 'caso'], ['.tabbar, .lp-bar', 'barra'], ['.page-hero', 'primo-schermo'],
  ['.how-band', 'come-funziona'], ['.article-cta, .article-side, .article-share, .post-body', 'articolo'],
  ['[data-form-done]', 'modulo-inviato'], ['.header', 'testata'], ['.footer', 'piede']
];
function placeOf(el) {
  for (var i = 0; i < PLACES.length; i++) {
    var box = el.closest(PLACES[i][0]);
    if (box) return PLACES[i][1] || box.getAttribute('data-track');
  }
  return 'testo';
}
function track(event, where) {
  try {
    if (!STATS_URL || navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;
    var from = arrival();
    /* one ad page can serve several ads (/lp/sanificazione-disinfestazione?servizio=…): each version is its own line */
    var page = location.pathname;
    var version = /^\/(en\/)?lp\//.test(page) && new URLSearchParams(location.search).get('servizio');
    if (version && /^[a-z0-9-]{1,40}$/.test(version)) page += '?servizio=' + version;
    var note = JSON.stringify({
      e: event, p: page, r: visitFrom(), l: from.landing_page || '', g: fromAd(from) ? 1 : 0, w: where || ''
    });
    if (navigator.sendBeacon && navigator.sendBeacon(STATS_URL, new Blob([note], { type: 'text/plain' }))) return;
    fetch(STATS_URL, { method: 'POST', body: note, headers: { 'Content-Type': 'text/plain' }, credentials: 'omit', mode: 'no-cors', keepalive: true });
  } catch (e) { /* counting must never get in the way */ }
}
if (typeof window !== 'undefined') window.erTrack = track;

function stats() {
  noteVisitFrom();
  track('visita');
  /* a page reached inside the site without reloading counts as a page too */
  var last = location.pathname;
  var moved = function () { if (location.pathname !== last) { last = location.pathname; track('visita'); } };
  var push = history.pushState;
  history.pushState = function () { var out = push.apply(this, arguments); setTimeout(moved, 0); return out; };
  window.addEventListener('popstate', moved);
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[href]');
    if (!link) return;
    var href = link.getAttribute('href') || '';
    /* only the company's number: 112 on the safety warnings and the blog's "share on WhatsApp" are not contacts */
    if (!/0280889678/.test(href.replace(/[^0-9]/g, ''))) return;
    if (href.indexOf('tel:') === 0) track('chiama', placeOf(link));
    else if (/wa\.me|whatsapp/i.test(href)) track('whatsapp', placeOf(link));
  }, true);
}

function sendRequest(f, button) {
  var value = function (name) { var el = f.elements[name]; return el && el.value ? String(el.value).trim() : ''; };
  var service = value('servizio');
  var parts = [];
  /* Lavora con noi (2026-12-09): the application reaches Richieste too, labelled "Candidatura"; its files do not yet */
  if (f.getAttribute('data-request') === 'candidatura') {
    var picked = function (name) { return Array.prototype.map.call(f.querySelectorAll('input[name="' + name + '"]:checked'), function (c) { return c.value; }).join(', '); };
    parts.push('Candidatura da «Lavora con noi».');
    if (picked('mestiere')) parts.push('Mestieri: ' + picked('mestiere') + '.');
    if (value('esperienza')) parts.push('Esperienza: ' + value('esperienza') + '.');
    if (picked('disponibile')) parts.push('Disponibile anche: ' + picked('disponibile') + '.');
    if (value('email')) parts.push('Email: ' + value('email'));
    if (value('racconta')) parts.push(value('racconta'));
    var files = ['cv', 'certificati', 'lavori'].reduce(function (n, k) { return n + (f.elements[k] && f.elements[k].files ? f.elements[k].files.length : 0); }, 0);
    if (files) parts.push('Ha allegato ' + files + ' file nel modulo: non arrivano ancora alla dashboard, chiedili quando lo chiami.');
    return post(f, button, { name: value('nome'), phone: value('telefono'), town: value('zona'), when: '', problem: parts.join('\n') });
  }
  /* Google Ads landing pages (2026-12-19): the page knows its service; the dashboard files it as "Google Ads · <service>" */
  if (f.getAttribute('data-request') === 'annuncio') {
    parts.push(value('problema') || 'Chiede di essere richiamato: nessuna descrizione nel modulo.');
    return post(f, button, { name: value('nome'), phone: value('telefono'), town: value('comune'), when: '', problem: parts.join('\n'), trade: f.getAttribute('data-trade') || '' });
  }
  if (f.getAttribute('data-request') === 'videoassistenza') parts.push('Videoassistenza richiesta dal sito.');
  if (service && !TRADES[service]) parts.push('Servizio: ' + service + '.');
  parts.push(value('problema') || 'Chiede di essere richiamato: nessuna descrizione nel modulo.');
  var photos = f.elements.foto && f.elements.foto.files ? f.elements.foto.files.length : 0;
  if (photos) parts.push('Ha allegato ' + photos + (photos === 1 ? ' foto' : ' foto') + ' nel modulo: non arrivano ancora alla dashboard, chiedile su WhatsApp.');
  return post(f, button, { name: value('nome'), phone: value('telefono'), town: value('comune'), when: value('quando'), problem: parts.join('\n'), trade: TRADES[service] });
}

/* GA4 (2026-12-24): the request is in the dashboard. The service in Italian on every page, as the dashboard has it. */
var FORM_SERVICE = { candidatura: 'Lavora con noi', videoassistenza: 'Videoassistenza' };
function formEvents(f) {
  var chosen = f.elements.servizio && f.elements.servizio.value;
  var service = f.getAttribute('data-ad-group') || FORM_SERVICE[f.getAttribute('data-request')] || chosen || 'Non indicato';
  ga4Event('generate_lead', { service: service });
  ga4Event('form_submit', { service: service });
}

var SEND_WAIT = 20000; /* a connection that hangs counts as lost */
/* The post itself: a plain form, without cookies. Resolves when the request is in Richieste. */
function post(f, button, fields) {
  var value = function (name) { var el = f.elements[name]; return el && el.value ? String(el.value).trim() : ''; };
  var body = new URLSearchParams({
    name: fields.name,
    phone: fields.phone,
    town: fields.town,
    when: fields.when,
    problem: fields.problem,
    consent: f.elements.privacy && f.elements.privacy.checked ? 'true' : 'false',
    form: f.getAttribute('data-request') || '',
    page: location.pathname,
    website: value('website')
  });
  if (fields.trade) body.set('trade', fields.trade);
  /* Where the visitor came from: the ad's service on a landing page, the page this visit began on (landing_page),
     every utm tag and Google's click codes (lib/arrival.js). `click_id` is the older single field, kept as it was.
     The dashboard decides what counts as Google Ads. */
  var group = f.getAttribute('data-ad-group');
  if (group) body.set('ad_group', group);
  var from = arrival();
  var click = from.gclid || from.gbraid || from.wbraid;
  if (click) body.set('click_id', click.slice(0, 200));
  Object.keys(from).forEach(function (key) {
    body.set(key, /^utm_(source|medium|campaign)$/.test(key) ? from[key].slice(0, 120) : from[key]);
  });
  if (button) { button.disabled = true; button.setAttribute('aria-busy', 'true'); }
  var free = function () { clearTimeout(timer); if (button) { button.disabled = false; button.removeAttribute('aria-busy'); } };
  var stop = window.AbortController ? new AbortController() : null;
  var timer = setTimeout(function () { if (stop) stop.abort(); }, SEND_WAIT);
  return fetch(process.env.NEXT_PUBLIC_REQUESTS_URL, { method: 'POST', body: body, credentials: 'omit', mode: 'cors', signal: stop ? stop.signal : undefined })
    .then(function (response) {
      free();
      if (response.ok) { track('modulo', f.getAttribute('data-request') || 'modulo'); conversion('form'); formEvents(f); return true; }
      if (response.status !== 400) throw '';
      return response.json().catch(function () { return null; }).then(function (data) {
        var key = ['phone', 'name', 'consent'].filter(function (k) { return data && data[k]; })[0];
        throw !key ? '' : L.fields ? L.fields[key] : String([].concat(data[key])[0]);
      });
    }, function () {
      free();
      throw '';
    });
}

function core() {
  var d = document;

  /* 1. Fee for this hour ---------------------------------------------- */
  var SLOTS = {
    day:     { gross: '61,00',  when: L.day },
    evening: { gross: '97,60',  when: L.evening },
    night:   { gross: '122,00', when: L.night }
  };
  var clock; /* made once: loading the time zone is the slowest line of this file on a phone */
  function romeHour() {
    try {
      clock = clock || new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', hour: '2-digit', hourCycle: 'h23' });
      var h = clock.format(new Date());
      return parseInt(h, 10) % 24;
    } catch (e) { return null; }
  }
  function slotFor(h) { return h >= 8 && h < 19 ? 'day' : h >= 19 ? 'evening' : 'night'; }
  function showFee() {
    var h = romeHour();
    if (h === null) return;
    var key = slotFor(h), slot = SLOTS[key];
    d.querySelectorAll('[data-fee-now]').forEach(function (el) { el.textContent = L.fee(slot.gross); });
    d.querySelectorAll('[data-fee-when]').forEach(function (el) {
      el.textContent = '';
      slot.when.forEach(function (part, i) {
        if (i % 2 === 0) { el.appendChild(d.createTextNode(part)); return; }
        var s = d.createElement('span'); s.className = 'fig'; s.textContent = part; el.appendChild(s); /* times in the display face */
      });
    });
    d.querySelectorAll('tr[data-slot]').forEach(function (tr) { tr.classList.toggle('is-now', tr.getAttribute('data-slot') === key); });
  }
  if (d.querySelector('[data-fee-now], [data-fee-when], tr[data-slot]')) {
    setTimeout(showFee, 0); /* a task of its own (speed, 2026-12-22), so a tap is not kept waiting */
    setInterval(showFee, 60000);
  }

  /* 2. Town search ----------------------------------------------------- */
  /* The 133 comuni are in content/comuni.json. To verify against the current ISTAT list before launch. */

  function norm(s) {
    return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’'`.\-]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function findComune(q) {
    var n = norm(q);
    if (!n) return null;
    var exact = COMUNI.filter(function (c) { return norm(c) === n; });
    if (exact.length) return exact[0];
    var starts = COMUNI.filter(function (c) { return norm(c).indexOf(n) === 0; });
    return starts.length === 1 && n.length >= 3 ? starts[0] : null;
  }
  var form = d.querySelector('[data-town-form]');
  if (form) {
    var input = form.querySelector('input');
    var list = d.getElementById('comuni');
    var out = d.querySelector('[data-town-answer]');
    COMUNI.forEach(function (c) { var o = d.createElement('option'); o.value = c; list.appendChild(o); });

    var answer = function () {
      var q = input.value.trim();
      out.className = 'answer';
      out.textContent = '';
      if (!q) return;
      var hit = findComune(q);
      if (hit) {
        out.classList.add('yes');
        out.appendChild(makeIcon(d, 'check'));
        out.appendChild(d.createTextNode(L.yes(hit)));
        var a = d.createElement('a'); a.href = 'tel:+390280889678'; a.textContent = L.callNum;
        out.appendChild(a);
      } else {
        out.appendChild(d.createTextNode(L.no(q)));
        var b = d.createElement('a'); b.href = 'tel:+390280889678'; b.textContent = L.callUs;
        out.appendChild(b);
        out.appendChild(d.createTextNode(L.noEnd));
      }
    };
    form.addEventListener('submit', function (e) { e.preventDefault(); answer(); });
    input.addEventListener('change', answer);
  }

  /* 3. Bottom bar: always on screen on phones, away while a form is on screen or a field is being filled */
  var bar = d.querySelector('[data-bar]');
  if (bar) {
    var root = d.documentElement, back = 0;
    d.addEventListener('focusin', function (e) { clearTimeout(back); root.classList.toggle('typing', e.target.matches('input, textarea, select')); });
    /* a moment later, so the tap that leaves the field lands on what the visitor saw */
    d.addEventListener('focusout', function () { clearTimeout(back); back = setTimeout(function () { root.classList.remove('typing'); }, 500); });
    var here = new Set(), forms = d.querySelectorAll('form[data-validate]');
    if (forms.length && 'IntersectionObserver' in window) {
      var seen = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) here.add(e.target); else here.delete(e.target); });
        root.classList.toggle('form-here', here.size > 0);
      });
      forms.forEach(function (f) { seen.observe(f); });
    }
  }
  /* Ad landing pages: one red call button at a time. The bar and the header's button come when the first screen's
     own button is out of sight. */
  if (d.querySelector('.lp-bar')) {
    var own = d.querySelector('[data-first-actions]');
    if (own && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        d.documentElement.classList.toggle('lp-past', !entries[entries.length - 1].isIntersecting);
      }, { rootMargin: '-64px 0px 0px 0px' }).observe(own);
    } else d.documentElement.classList.add('lp-past');
  }

  /* 4. Copy number ------------------------------------------------------ */
  d.querySelectorAll('[data-copy]').forEach(function (btn) {
    var label = btn.querySelector('[data-copy-label]');
    var icon = btn.querySelector('.ph');
    btn.addEventListener('click', function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(btn.getAttribute('data-copy')).then(function () {
        label.textContent = EN ? 'Number copied' : 'Numero copiato';
        if (icon) setIcon(icon, 'check');
        setTimeout(function () {
          label.textContent = EN ? 'Copy number' : 'Copia numero';
          if (icon) setIcon(icon, 'copy');
        }, 1500);
      });
    });
  });

  /* 6. Request forms: check on leaving a field, clear at once, summary on submit.
     A form marked data-request becomes a job in the dashboard's queue when NEXT_PUBLIC_REQUESTS_URL is set
     (the dashboard's /api/public/requests/); otherwise it stays a draft and says so. */
  var ENDPOINT = process.env.NEXT_PUBLIC_REQUESTS_URL || '';
  if (ENDPOINT) d.querySelectorAll('form[data-request] [data-not-connected]').forEach(function (p) { p.hidden = true; });
  d.querySelectorAll('form[data-validate]').forEach(function (f) {
    var summary = f.parentNode.querySelector('[data-error-summary]');
    var done = f.parentNode.querySelector('[data-form-done]');
    var fail = f.querySelector('[data-form-fail]');
    if (!fail) { fail = d.createElement('p'); fail.className = 'form-fail'; fail.setAttribute('role', 'alert'); fail.hidden = true; f.appendChild(fail); }
    fail.tabIndex = -1;
    var button = f.querySelector('button[type="submit"]');
    var required = Array.prototype.slice.call(f.querySelectorAll('[required]'));
    function wrap(el) { return el.closest('.field, .check'); }
    function bad(el) { return el.type === 'checkbox' ? !el.checked : !el.value.trim(); }
    function mark(el) { var w = wrap(el); if (w) w.classList.toggle('has-error', bad(el)); el.setAttribute('aria-invalid', bad(el) ? 'true' : 'false'); }
    required.forEach(function (el) {
      el.addEventListener('blur', function () { mark(el); });
      el.addEventListener('input', function () { if (!bad(el)) mark(el); });
      el.addEventListener('change', function () { if (!bad(el)) mark(el); });
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); /* sent by script below, or not at all while the form is a draft */
      fail.hidden = true;
      required.forEach(mark);
      var wrong = required.filter(bad);
      if (summary) {
        var ul = summary.querySelector('ul');
        if (!ul) { ul = d.createElement('ul'); summary.appendChild(ul); } /* a missing list must never stop a request */
        ul.textContent = '';
        wrong.forEach(function (el) {
          var li = d.createElement('li'), a = d.createElement('a');
          a.href = '#' + el.id; a.textContent = el.getAttribute('data-error') || L.field;
          li.appendChild(a); ul.appendChild(li);
        });
        summary.hidden = wrong.length === 0;
        if (wrong.length) { summary.focus(); return; }
      }
      if (!ENDPOINT || !f.hasAttribute('data-request')) {
        if (done) { done.hidden = false; done.focus(); }
        return;
      }
      sendRequest(f, button).then(function () {
        f.hidden = true;
        if (done) { done.hidden = false; done.focus(); }
      }, function (message) {
        /* the form stays as it was, with what the visitor wrote, and its button works again */
        fail.textContent = '';
        if (message) fail.textContent = message;
        else {
          var wa = d.querySelector('a[href*="wa.me/390280889678"]');
          [L.fail[0], ['tel:+390280889678', '02 8088 9678'], L.fail[1], [wa ? wa.href : 'https://wa.me/390280889678', 'WhatsApp'], L.fail[2]].forEach(function (part) {
            if (typeof part === 'string') { fail.appendChild(d.createTextNode(part)); return; }
            var a = d.createElement('a'); a.href = part[0]; a.textContent = part[1]; fail.appendChild(a);
          });
        }
        fail.hidden = false;
        fail.focus();
      });
    });
  });

  /* 5. Menus close on Escape and on a click outside --------------------- */
  var menus = d.querySelectorAll('[data-menu]');
  d.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    menus.forEach(function (m) { if (m.open) { m.open = false; m.querySelector('summary').focus(); } });
  });
  d.addEventListener('click', function (e) {
    menus.forEach(function (m) { if (m.open && !m.contains(e.target)) m.open = false; });
  });

  /* 7. A 'Richiedi' button remembers its service, so the request form opens with it chosen. */
  try {
    document.querySelectorAll('a[data-service]').forEach(function (a) {
      a.addEventListener('click', function () { sessionStorage.setItem('er-service', a.getAttribute('data-service')); });
    });
    var sel = document.getElementById('servizio'), want = sessionStorage.getItem('er-service');
    if (sel && want) {
      Array.prototype.forEach.call(sel.options, function (o) { if (o.text === want) sel.value = o.value || o.text; });
      sessionStorage.removeItem('er-service');
    }
  } catch (e) { /* storage blocked: the form still works, nothing is preselected */ }
}

/* 6. Motion: what is below the first screen rises in as it enters; the figures count up.
      Nothing is hidden without this script, and nothing moves when the visitor asks for less motion. */
function motion() {
  var d = document;
  if (!('IntersectionObserver' in window) || !window.matchMedia) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var sel = 'main > .section > .wrap > *:not(.tiles), main > .band > .wrap > *, .tiles > li, .figures li, .closing > .wrap';
  var items = Array.prototype.slice.call(d.querySelectorAll(sel));
  if (!items.length) return;

  function countUp(el) {
    var to = parseInt(el.getAttribute('data-count'), 10), t0 = null;
    if (!to || !window.requestAnimationFrame) return;
    function step(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / 900);
      el.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) window.requestAnimationFrame(step); else el.textContent = String(to);
    }
    window.requestAnimationFrame(step);
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var el = e.target;
      if (e.isIntersecting) {
        if (el.classList.contains('reveal')) {
          var i = Array.prototype.indexOf.call(el.parentNode.children, el);
          if (el.parentNode.classList.contains('tiles') || el.parentNode.parentNode.parentNode.classList.contains('figures')) el.style.transitionDelay = (i % 4) * 70 + 'ms';
          el.classList.add('in');
        }
        var n = el.querySelector ? el.querySelector('[data-count]') : null;
        if (n) countUp(n);
        io.unobserve(el);
      } else if (!el.classList.contains('reveal')) {
        var h = e.rootBounds ? e.rootBounds.height : window.innerHeight;
        if (e.boundingClientRect.top >= h) el.classList.add('reveal'); else io.unobserve(el);
      }
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  items.forEach(function (el) { io.observe(el); });
}

/* Films: "Guarda il filmato" under the poster, or a tap on the poster, starts it. Listening on the document,
   so films on pages reached later (client-side navigation) work too. The class on <html> shows the buttons
   only once this has run. */
function films() {
  document.documentElement.classList.add('er-films');
  function start(film) {
    var video = film.querySelector('video');
    if (!video) return;
    var playing = video.play();
    track('film');
    if (playing && playing.catch) playing.catch(function () { film.classList.remove('playing'); });
    video.focus();
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    /* a first-screen film loops by itself and has no button: a tap on it pauses it, another tap starts it again */
    if (e.target.tagName === 'VIDEO' && e.target.closest('.hero-blend')) {
      if (e.target.paused) { e.target.setAttribute('data-asked', ''); e.target.play(); } else e.target.pause();
      return;
    }
    var button = e.target.closest('.film-play');
    var film = e.target.closest('figure.film');
    if (!film) return;
    if (button || (e.target.tagName === 'VIDEO' && !film.classList.contains('playing'))) {
      e.preventDefault();
      start(film);
    }
  });
  /* media events do not bubble: listen in the capture phase */
  document.addEventListener('play', function (e) {
    var film = e.target.closest && e.target.closest('figure.film');
    if (film) film.classList.add('playing');
  }, true);
  document.addEventListener('ended', function (e) {
    var film = e.target.closest && e.target.closest('figure.film');
    if (film) film.classList.remove('playing');
  }, true);
  /* a first-screen film starts by itself (autoplay in the markup), except for a visitor who asked the system
     for less motion: there it goes back to its poster until it is tapped */
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  document.addEventListener('play', function (e) {
    var v = e.target;
    if (calm && calm.matches && v.closest && (v.closest('.hero-blend') || v.closest('.hero-shot')) && !v.hasAttribute('data-asked')) {
      v.removeAttribute('autoplay'); v.load();
    }
  }, true);
  /* Speed (2026-12-09): the first-screen film waits for the page to finish loading (its still is already on
     screen), then starts by itself; not for a visitor who asked for less motion */
  function startHeroFilms() {
    if (calm && calm.matches) return;
    /* SEO audit (2026-12-20): the film is 1–2 MB. A phone that asked to save data, or is on a slow connection,
       keeps the still and spends its bandwidth on the call instead; a tap still plays the film. */
    var net = navigator.connection;
    if (net && (net.saveData || /(^|-)(2g|3g)$/.test(net.effectiveType || ''))) return;
    document.querySelectorAll('.hero-blend video[data-autoplay]').forEach(function (v) {
      v.preload = 'auto'; v.autoplay = true;
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    });
    /* the pest pages' film over the first-screen photo (20 December 2026): decoration, so not on saved data */
    if (navigator.connection && navigator.connection.saveData) return;
    document.querySelectorAll('.hero-shot video[data-autoplay]').forEach(function (v) {
      v.addEventListener('playing', function () { v.classList.add('is-playing'); });
      v.preload = 'auto'; v.autoplay = true;
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    });
  }
  if (document.readyState === 'complete') setTimeout(startHeroFilms, 200);
  else window.addEventListener('load', function () { setTimeout(startHeroFilms, 200); });
  /* the first-screen film is one <video> with two sources, the film with words for a phone and the wordless one
     for the two columns (content/media.js). A browser picks the source once, when the page loads; when the window
     crosses 720 px afterwards, pick again, or the wide layout would keep the phone's film and the other way round */
  var narrow = window.matchMedia && window.matchMedia('(max-width: 719px)');
  function pickAgain() {
    document.querySelectorAll('.hero-blend video').forEach(function (v) {
      var still = v.paused || (calm && calm.matches && !v.hasAttribute('data-asked'));
      v.load();
      if (!still) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    });
  }
  if (narrow) {
    var wasNarrow = narrow.matches;
    var crossed = function () { if (narrow.matches !== wasNarrow) { wasNarrow = narrow.matches; pickAgain(); } };
    if (narrow.addEventListener) narrow.addEventListener('change', crossed); else if (narrow.addListener) narrow.addListener(crossed);
    window.addEventListener('resize', crossed);
    document.addEventListener('visibilitychange', crossed);
  }
}

/* The film at the foot of every page (components/HowItWorks.jsx): a browser fetches a film's still picture at once, before
   it can show the page, so it is asked for only when the film comes near (speed, 2026-12-27). */
function latePosters() {
  var list = document.querySelectorAll('video[data-poster]');
  function show(v) { v.poster = v.dataset.poster; v.removeAttribute('data-poster'); }
  if (!window.IntersectionObserver) { list.forEach(show); return; }
  var near = new IntersectionObserver(function (seen) {
    seen.forEach(function (s) { if (s.isIntersecting) { near.unobserve(s.target); show(s.target); } });
  }, { rootMargin: '1000px 0px' });
  list.forEach(function (v) { near.observe(v); });
}

/* The video ads (content/ads-video.js): a tap on a card plays its film there, over the cover, with sound. Nothing of a
   film is asked for before the tap, and stopping it stops the download. */
function adVideos() {
  if (!document.querySelector('[data-ad]')) return;
  var now = null; /* the film that plays: { card, video, paused } */
  document.querySelectorAll('.ad-round').forEach(goRound);

  /* A row of films moves on by itself and goes round without an end (asked for on 27 December 2026): copies of all the
     cards before and after, made only when the row comes near, so the page weighs the same. The copies are for the eye
     and the finger: a keyboard and a screen reader meet each film once. */
  function goRound(row) {
    var SPEED = 45; /* px a second */
    var set = 0; /* the width of one round of cards; of a few films, several rounds, so that they fill a wide screen */
    var at = 0, last = 0, mine = -1, frame = 0; /* where the row is, to a part of a pixel; the last place we gave it */
    var seen = false, over = false, finger = false, keys = false, until = 0, rest;
    var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');

    function copies() {
      var cards = Array.prototype.slice.call(row.children);
      if (set || cards.length < 2) return;
      var was = row.scrollLeft;
      function copy() {
        var some = document.createDocumentFragment();
        cards.forEach(function (li) {
          var c = li.cloneNode(true);
          c.setAttribute('aria-hidden', 'true');
          c.querySelector('.ad').tabIndex = -1;
          some.appendChild(c);
        });
        return some;
      }
      var times = Math.ceil(2200 / (cards[1].offsetLeft - cards[0].offsetLeft) / cards.length), i;
      for (i = 0; i < times; i++) row.insertBefore(copy(), cards[0]);
      for (i = 0; i < times * 2 - 1; i++) row.appendChild(copy());
      /* a cover must be there the moment the row turns back, not a frame later */
      row.querySelectorAll('img').forEach(function (img) { img.decoding = 'sync'; });
      measure();
      put(was + set);
    }
    function measure() { set = row.children[row.children.length / 3].offsetLeft - row.children[0].offsetLeft; }
    function put(x) { at = x; row.scrollLeft = x; mine = row.scrollLeft; }
    /* the rounds are alike: a whole round back or forth is not seen. Never under a film that plays */
    function middle() {
      if (!set || now) return;
      var x = row.scrollLeft;
      if (x < set * 0.5) put(x + set); else if (x >= set * 2) put(x - set);
    }
    function wait(ms) { until = Math.max(until, performance.now() + ms); }
    function step(t) {
      frame = 0;
      if (!seen) return;
      var gone = Math.min(t - last, 50); last = t;
      if (set && !now && !over && !finger && !keys && t > until && !(calm && calm.matches)) {
        if (Math.abs(row.scrollLeft - at) > 2) at = row.scrollLeft;
        var x = at + SPEED * gone / 1000;
        put(x >= set * 2 ? x - set : x);
      }
      frame = requestAnimationFrame(step);
    }
    row.addEventListener('scroll', function () {
      if (Math.abs(row.scrollLeft - mine) < 2) return; /* our own */
      wait(1500);
      /* nobody swipes to an end */
      if (set && !now && (row.scrollLeft < 40 || row.scrollLeft > row.scrollWidth - row.clientWidth - 40)) middle();
      clearTimeout(rest);
      rest = setTimeout(function () { if (!finger) middle(); }, 160);
    }, { passive: true });
    row.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') over = true; });
    row.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') over = false; });
    row.addEventListener('touchstart', function () { finger = true; }, { passive: true });
    ['touchend', 'touchcancel'].forEach(function (n) { row.addEventListener(n, function (e) { finger = e.touches.length > 0; wait(1500); }, { passive: true }); });
    row.addEventListener('focusin', function (e) { keys = e.target.matches(':focus-visible') && e.target.tagName !== 'VIDEO'; });
    row.addEventListener('focusout', function () { keys = false; });
    row.addEventListener('adstop', function () { wait(1500); });
    window.addEventListener('resize', function () { if (set) { measure(); middle(); } });
    if (!window.IntersectionObserver) { copies(); seen = true; frame = requestAnimationFrame(step); return; }
    var near = new IntersectionObserver(function (list) {
      if (list.some(function (x) { return x.isIntersecting; })) { near.disconnect(); copies(); }
    }, { rootMargin: '400px 0px' });
    near.observe(row);
    new IntersectionObserver(function (list) {
      seen = list[list.length - 1].isIntersecting;
      if (seen) copies(); /* whichever of the two sees it first */
      if (seen && !frame) { last = performance.now(); frame = requestAnimationFrame(step); }
    }, { threshold: [0, 0.2] }).observe(row);
  }

  function full(v) { return document.fullscreenElement === v || v.webkitDisplayingFullscreen; }
  function stop(focus) {
    if (!now) return;
    var was = now; now = null;
    if (was.eye) was.eye.disconnect();
    was.video.pause();
    was.video.removeAttribute('src');
    was.video.load();
    was.video.remove();
    if (was.copy) was.li.setAttribute('aria-hidden', 'true');
    if (focus) was.card.focus({ preventScroll: true });
    was.others.forEach(function (v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); });
    was.li.parentElement.dispatchEvent(new Event('adstop'));
  }
  function start(card) {
    stop();
    var li = card.parentElement, row = li.parentElement, video = document.createElement('video');
    var small = window.innerWidth < 720 || (navigator.connection && navigator.connection.saveData);
    var others = Array.prototype.filter.call(document.querySelectorAll('video'), function (v) { return !v.paused; });
    others.forEach(function (v) { v.pause(); });
    video.className = 'ad-film';
    video.controls = true;
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('aria-label', card.querySelector('[data-ad-title]').textContent);
    video.poster = card.querySelector('img').currentSrc;
    video.src = small ? card.dataset.phone : card.href;
    now = { card: card, li: li, video: video, copy: li.hasAttribute('aria-hidden'), seen: false,
      others: others.filter(function (v) { return v.muted && v.autoplay; }) }; /* the silent film of the first screen goes on afterwards */
    li.removeAttribute('aria-hidden');
    li.appendChild(video);
    var mine = now, playing = video.play();
    if (playing && playing.catch) playing.catch(function () {});
    video.focus({ preventScroll: true });
    video.addEventListener('ended', function () { if (now === mine && !full(video)) stop(document.activeElement === video); });
    /* a card cut off at the side comes into the row whole */
    var r = row.getBoundingClientRect(), c = li.getBoundingClientRect();
    if (c.left < r.left - 2 || c.right > r.right + 2) {
      var gap = c.left < r.left ? c.left - r.left - 4 : Math.min(c.right - r.right + 4, c.left - r.left - 4);
      row.scrollBy({ left: gap, behavior: 'smooth' });
    }
    if (window.IntersectionObserver) {
      mine.eye = new IntersectionObserver(function (seen) {
        var part = seen[seen.length - 1].intersectionRatio;
        if (part >= 0.5) mine.seen = true;
        else if (now === mine && !full(video) && (part < 0.05 || (mine.seen && part < 0.3))) stop();
      }, { threshold: [0, 0.05, 0.3, 0.5] });
      mine.eye.observe(video);
    }
    track('film');
  }
  document.addEventListener('click', function (e) {
    var card = e.target.closest && e.target.closest('[data-ad]');
    if (!card || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    start(card);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && now && !full(now.video)) stop(true); });
  /* any other film of the page started by hand stops this one */
  document.addEventListener('play', function (e) {
    if (!now || e.target === now.video) return;
    if (e.target.autoplay) { e.target.pause(); now.others.push(e.target); } else stop(); /* the silent first-screen film waits */
  }, true);
}

/* A post picture that fails to load (file moved, dashboard down) leaves the plain grey frame, not a broken-image mark. */
function brokenPictures() {
  function hide(img) {
    var frame = img.closest && img.closest('.post-pic');
    if (frame) { frame.classList.add('post-pic-empty'); img.remove(); }
  }
  document.querySelectorAll('.post-pic img').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) hide(img);
  });
  document.addEventListener('error', function (e) {
    if (e.target.tagName === 'IMG') hide(e.target);
  }, true);
}

/* The map (2026-12-09): MapLibre with OpenFreeMap's "Liberty" style, a Google-like look with no account and no
   tracking cookies. The page shows a picture of the map; the library (over 1 MB) loads only when somebody presses
   "Muovi la mappa" (2026-12-19). One finger scrolls
   the page on a phone (two fingers move the map) and the wheel scrolls it on a computer (Ctrl + wheel zooms).
   If the map cannot start (no WebGL, tiles unreachable), an OpenStreetMap frame takes its place. */
var MAP_CENTRE = [9.1842, 45.46524]; /* Via Gaetano Negri 8, Milano (OpenStreetMap) */
var OSM_FRAME = 'https://www.openstreetmap.org/export/embed.html?bbox=9.170%2C45.459%2C9.198%2C45.471&layer=mapnik&marker=45.46524%2C9.1842';

function liveMap() {
  var frame = document.querySelector('[data-map]');
  var button = frame && frame.querySelector('[data-map-start]');
  if (!button) return;
  var box;
  function fallback() {
    box.innerHTML = '';
    var f = document.createElement('iframe');
    f.src = OSM_FRAME;
    f.title = frame.querySelector('img').alt;
    box.appendChild(f);
    frame.classList.add('map-on');
  }
  function start() {
    track('mappa');
    button.disabled = true;
    box = document.createElement('div');
    box.className = 'map-live';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', frame.querySelector('img').alt);
    box.tabIndex = -1;
    frame.appendChild(box);
    Promise.all([import('maplibre-gl'), import('maplibre-gl/dist/maplibre-gl.css')]).then(function (mods) {
      var maplibregl = mods[0];
      maplibregl.setWorkerUrl('/vendor/maplibre-gl-worker.mjs');
      var map = new maplibregl.Map({
        container: box,
        style: 'https://tiles.openfreemap.org/styles/liberty',
        center: MAP_CENTRE,
        zoom: window.innerWidth < 900 ? 14.7 : 15.1,
        minZoom: 7, maxZoom: 17,
        cooperativeGestures: true,
        attributionControl: { compact: true },
        locale: {
          'CooperativeGesturesHandler.WindowsHelpText': L.map.win,
          'CooperativeGesturesHandler.MacHelpText': L.map.mac,
          'CooperativeGesturesHandler.MobileHelpText': L.map.mobile,
          'NavigationControl.ZoomIn': L.map.zin,
          'NavigationControl.ZoomOut': L.map.zout,
          'NavigationControl.ResetBearing': L.map.north
        }
      });
      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
      var pin = document.createElement('div');
      pin.className = 'map-marker';
      pin.innerHTML = '<span class="map-marker-dot"></span><span class="map-marker-label">Via Gaetano Negri 8</span>';
      new maplibregl.Marker({ element: pin, anchor: 'bottom' }).setLngLat(MAP_CENTRE).addTo(map);
      map.on('load', function () {
        /* place names in Italian (Milano, not Milan); road numbers keep their own field */
        map.getStyle().layers.forEach(function (layer) {
          var field = layer.layout && layer.layout['text-field'];
          if (field && JSON.stringify(field).indexOf('name') !== -1) {
            map.setLayoutProperty(layer.id, 'text-field', ['coalesce', ['get', 'name:it'], ['get', 'name:latin'], ['get', 'name']]);
          }
        });
        box.classList.add('map-ready');
        frame.classList.add('map-on'); /* the picture's own pin, button and credit give way */
        box.focus({ preventScroll: true });
        /* the credit starts folded behind its (i) button, so it does not cover the map on a phone */
        var credit = box.querySelector('.maplibregl-ctrl-attrib');
        if (credit) { credit.classList.remove('maplibregl-compact-show'); credit.removeAttribute('open'); }
      });
      map.on('error', function (e) { if (!box.classList.contains('map-ready') && e && e.error) { map.remove(); fallback(); } });
    }).catch(fallback);
  }
  button.addEventListener('click', start, { once: true });
}

export function enhance() {
  if (window.__erEnhanced) return; /* React runs effects twice in development */
  window.__erEnhanced = true;
  arrival(); /* note where the visit began, on every page */
  startAds();
  stats();
  core();
  /* motion() (sections fading in while scrolling, numbers counting up) stays off: the website rules forbid it,
     and many visitors are older people who are put off by things moving. Kept for reference. */
  films();
  adVideos();
  latePosters();
  brokenPictures();
  liveMap();
}
