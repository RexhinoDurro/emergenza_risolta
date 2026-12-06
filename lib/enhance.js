/* Emergenza Risolta: progressive enhancements only, run once per page load by components/SiteBehaviour.jsx.
   Every page is complete without this file. It adds:
   1. the call-out fee for this hour (Europe/Rome time)
   2. the town search answer
   3. the phone bottom bar timing
   4. "Copia numero" on desktop
   5. closing menus on Escape and outside click */
import COMUNI from '@/content/comuni.json';

function core() {
  var d = document;

  /* 1. Fee for this hour ---------------------------------------------- */
  var SLOTS = {
    day:     { gross: '61,00',  when: ['Fascia diurna, dalle ', '8:00', ' alle ', '19:00', '.'] },
    evening: { gross: '97,60',  when: ['Fascia serale, dalle ', '19:00', ' a mezzanotte.'] },
    night:   { gross: '122,00', when: ['Fascia notturna, da mezzanotte alle ', '8:00', '.'] }
  };
  function romeHour() {
    try {
      var h = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', hour: '2-digit', hourCycle: 'h23' }).format(new Date());
      return parseInt(h, 10) % 24;
    } catch (e) { return null; }
  }
  function slotFor(h) { return h >= 8 && h < 19 ? 'day' : h >= 19 ? 'evening' : 'night'; }
  function showFee() {
    var h = romeHour();
    if (h === null) return;
    var key = slotFor(h), slot = SLOTS[key];
    d.querySelectorAll('[data-fee-now]').forEach(function (el) { el.textContent = 'Uscita adesso: € ' + slot.gross + ' IVA inclusa'; });
    d.querySelectorAll('[data-fee-when]').forEach(function (el) {
      el.textContent = '';
      slot.when.forEach(function (part, i) {
        if (i % 2 === 0) { el.appendChild(d.createTextNode(part)); return; }
        var s = d.createElement('span'); s.className = 'fig'; s.textContent = part; el.appendChild(s); /* times in the display face */
      });
    });
    d.querySelectorAll('tr[data-slot]').forEach(function (tr) { tr.classList.toggle('is-now', tr.getAttribute('data-slot') === key); });
  }
  showFee();
  setInterval(showFee, 60000);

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
        var i = d.createElement('i'); i.className = 'ph-bold ph-check'; i.setAttribute('aria-hidden', 'true');
        out.appendChild(i);
        out.appendChild(d.createTextNode('Sì, veniamo a ' + hit + '. '));
        var a = d.createElement('a'); a.href = 'tel:+390280889678'; a.textContent = 'Chiama 02 8088 9678';
        out.appendChild(a);
      } else {
        out.appendChild(d.createTextNode('Non troviamo «' + q + '» tra i comuni della provincia. Se è un quartiere di Milano, veniamo. Altrimenti '));
        var b = d.createElement('a'); b.href = 'tel:+390280889678'; b.textContent = 'chiamaci';
        out.appendChild(b);
        out.appendChild(d.createTextNode(': ti diciamo subito se arriviamo.'));
      }
    };
    form.addEventListener('submit', function (e) { e.preventDefault(); answer(); });
    input.addEventListener('change', answer);
  }

  /* 3. Bottom bar: shown once the first-screen actions scroll away ----- */
  var bar = d.querySelector('[data-bar]');
  var firstActions = d.querySelector('[data-first-actions]');
  if (bar && firstActions && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      bar.classList.toggle('is-hidden', entries[0].isIntersecting);
    }, { threshold: 0.2 }).observe(firstActions);
    /* hidden while the on-screen keyboard is open */
    d.addEventListener('focusin', function (e) { if (e.target.matches('input, textarea, select')) bar.style.display = 'none'; });
    d.addEventListener('focusout', function () { bar.style.display = ''; });
  } else if (bar) {
    bar.classList.remove('is-hidden');
  }

  /* 4. Copy number ------------------------------------------------------ */
  d.querySelectorAll('[data-copy]').forEach(function (btn) {
    var label = btn.querySelector('[data-copy-label]');
    var icon = btn.querySelector('.ph');
    btn.addEventListener('click', function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(btn.getAttribute('data-copy')).then(function () {
        label.textContent = 'Numero copiato';
        if (icon) icon.className = 'ph-bold ph-check ph';
        setTimeout(function () {
          label.textContent = 'Copia numero';
          if (icon) icon.className = 'ph-bold ph-copy ph';
        }, 1500);
      });
    });
  });

  /* 6. Request forms: check on leaving a field, clear at once, summary on submit */
  d.querySelectorAll('form[data-validate]').forEach(function (f) {
    var summary = f.parentNode.querySelector('[data-error-summary]');
    var done = f.parentNode.querySelector('[data-form-done]');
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
      e.preventDefault(); /* draft: the form is not connected to a server yet */
      required.forEach(mark);
      var wrong = required.filter(bad);
      if (summary) {
        var ul = summary.querySelector('ul'); ul.textContent = '';
        wrong.forEach(function (el) {
          var li = d.createElement('li'), a = d.createElement('a');
          a.href = '#' + el.id; a.textContent = el.getAttribute('data-error') || 'Campo da compilare';
          li.appendChild(a); ul.appendChild(li);
        });
        summary.hidden = wrong.length === 0;
        if (wrong.length) { summary.focus(); return; }
      }
      if (done) { done.hidden = false; done.focus(); }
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

export function enhance() {
  if (window.__erEnhanced) return; /* React runs effects twice in development */
  window.__erEnhanced = true;
  core();
  motion();
}
