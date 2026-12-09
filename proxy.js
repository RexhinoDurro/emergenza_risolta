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

function policy(nonce) {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https://translate.google.com https://translate.googleapis.com https://translate-pa.googleapis.com https://www.gstatic.com`,
    "style-src 'self' 'unsafe-inline' https://translate.googleapis.com https://www.gstatic.com",
    `img-src 'self' data: blob: https: ${DASHBOARD}`.trim(),
    "font-src 'self' data:",
    `connect-src 'self' ${DASHBOARD} https://tiles.openfreemap.org https://translate.googleapis.com https://translate-pa.googleapis.com`.replace(/\s+/g, ' '),
    "worker-src 'self' blob:",
    "child-src 'self' blob:",
    "frame-src 'self' https://www.youtube-nocookie.com https://player.vimeo.com https://www.openstreetmap.org https://translate.google.com",
    "media-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(DASHBOARD.startsWith('https:') ? ['upgrade-insecure-requests'] : []),
  ].join('; ');
}

export function proxy(request) {
  if (process.env.NODE_ENV !== 'production') return NextResponse.next();
  const nonce = btoa(crypto.randomUUID());
  const csp = policy(nonce);
  const headers = new Headers(request.headers);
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
