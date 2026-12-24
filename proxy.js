import { NextResponse } from 'next/server';

/* The security policy (2026-12-09), as the dashboard has it: a new random "nonce" for every page, so only
   the scripts this page wrote itself may run, and the scripts they load ('strict-dynamic': Google's
   translator, the map's worker). No inline script from anywhere else can run. Next.js reads the nonce from
   the request's policy and puts it on its own scripts; app/layout.jsx puts it on the one it writes.
   Production only: the development server needs eval for its live reload.

   Each outside address is there for one reason: Google's page translator (the EN button on pages without an
   English twin), the OpenFreeMap map, the YouTube and Vimeo players in blog posts, the OpenStreetMap frame
   shown when the map cannot start, and the dashboard (forms, statistics, blog pictures). */
const DASHBOARD = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_REQUESTS_URL || '').origin;
  } catch {
    return '';
  }
})();

/* Google Ads (lib/ads.js): its addresses are allowed only when the tag is on. The list is Google's own
   (developers.google.com/tag-platform/security/guides/csp, "Google Ads"); pictures from https are already allowed. */
const ADS = (process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || '').trim() !== '';
const ADS_SCRIPT = ADS ? ' https://www.googletagmanager.com https://www.googleadservices.com https://www.google.com' : '';
const ADS_CONNECT = ADS ? ' https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://pagead2.googlesyndication.com https://ad.doubleclick.net https://www.google.com https://www.google.it' : '';
const ADS_FRAME = ADS ? ' https://www.googletagmanager.com' : '';

/* Google Analytics 4 (NEXT_PUBLIC_GA4_ID), from the same guide: only when it is on. */
const GA4 = (process.env.NEXT_PUBLIC_GA4_ID || '').trim() !== '';
const GA4_SCRIPT = GA4 && !ADS ? ' https://www.googletagmanager.com' : '';
const GA4_CONNECT = GA4 ? ' https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://*.googletagmanager.com https://stats.g.doubleclick.net' : '';

function policy(nonce) {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https://translate.google.com https://translate.googleapis.com https://translate-pa.googleapis.com https://www.gstatic.com${ADS_SCRIPT}${GA4_SCRIPT}`,
    "style-src 'self' 'unsafe-inline' https://translate.googleapis.com https://www.gstatic.com",
    `img-src 'self' data: blob: https: ${DASHBOARD}`.trim(),
    "font-src 'self' data:",
    `connect-src 'self' ${DASHBOARD} https://tiles.openfreemap.org https://translate.googleapis.com https://translate-pa.googleapis.com${ADS_CONNECT}${GA4_CONNECT}`.replace(/\s+/g, ' '),
    "worker-src 'self' blob:",
    "child-src 'self' blob:",
    `frame-src 'self' https://www.youtube-nocookie.com https://player.vimeo.com https://www.openstreetmap.org https://translate.google.com${ADS_FRAME}`,
    "media-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(DASHBOARD.startsWith('https:') ? ['upgrade-insecure-requests'] : []),
  ].join('; ');
}

/* The ad bridge (2026-12-19, temporary): the running Google Ads still send people to the old site's service pages. With
   ADS_LP_FORWARD=on, a visit that carries Google's click code goes to that service's landing page, its whole query
   string with it; everybody else sees the normal page. Off (or not set): nothing is forwarded.
   To remove it once the ads have their new addresses: unset the variable, then delete this block.
   302 and not stored, so switching it off works at once for everybody. */
const BRIDGE = {
  ...Object.fromEntries(['idraulico', 'elettricista', 'fabbro-serramenti', 'spurghi', 'climatizzazione', 'carpenteria-metallica',
    'sgombero', 'apertura-auto', 'batteria-auto', 'cambio-gomma'].map(slug => [`/servizi/${slug}`, `/lp/${slug}`])),
  '/servizi/disinfestazione': '/lp/sanificazione-disinfestazione'
};
function adBridge(url) {
  if (process.env.ADS_LP_FORWARD !== 'on' || !Object.hasOwn(BRIDGE, url.pathname)) return null;
  if (!['gclid', 'gbraid', 'wbraid'].some(code => url.searchParams.has(code))) return null;
  const response = NextResponse.redirect(new URL(BRIDGE[url.pathname] + url.search, url), 302);
  response.headers.set('Cache-Control', 'no-store');
  return response;
}

export function proxy(request) {
  const url = new URL(request.url);
  const forward = adBridge(url);
  if (forward) return forward;
  /* Tyre change is no longer offered. Here and not in next.config.mjs, whose redirects run before the bridge. */
  if (url.pathname === '/servizi/cambio-gomma') return NextResponse.redirect(new URL('/servizi' + url.search, url), 308);
  /* The page's language for <html lang> in app/layout.jsx (SEO audit, 2026-12-20): the English pages live under /en.
     Always set here, so a visitor cannot choose it with a header of their own. */
  const headers = new Headers(request.headers);
  headers.set('x-lang', url.pathname === '/en' || url.pathname.startsWith('/en/') ? 'en' : 'it');
  if (process.env.NODE_ENV !== 'production') return NextResponse.next({ request: { headers } });
  const nonce = btoa(crypto.randomUUID());
  const csp = policy(nonce);
  headers.set('x-nonce', nonce);
  headers.set('content-security-policy', csp);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set('Content-Security-Policy', csp);
  return response;
}

/* Pages only: files (pictures, films, scripts, fonts) need no policy of their own. */
export const config = {
  matcher: [{ source: '/((?!_next/static|_next/image|assets/|vendor/|favicon|robots.txt|sitemap.xml|site.webmanifest|.*\\.(?:png|jpg|jpeg|webp|avif|svg|ico|mp4|webm|pdf|vcf|json|js|css|woff2?)$).*)' }]
};
