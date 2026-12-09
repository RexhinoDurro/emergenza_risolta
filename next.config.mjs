/* Where the website talks to the dashboard (forms, statistics, blog pictures): the origin of the forms' address. */
const DASHBOARD = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_REQUESTS_URL || '').origin;
  } catch {
    return '';
  }
})();

/* Security rules sent with every page (2026-12-09). Each outside address is there for one reason:
   Google's page translator (the EN button), the OpenFreeMap map, the YouTube and Vimeo players in blog posts,
   the OpenStreetMap frame shown when the map cannot start, and the dashboard (forms, statistics, pictures).
   Only in the production build: the development server needs 'unsafe-eval' for its live reload. */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://translate.google.com https://translate.googleapis.com https://translate-pa.googleapis.com https://www.gstatic.com",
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

const SECURITY = [
  { key: 'Content-Security-Policy', value: CSP },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* The site runs as a Next.js server ("npm run build", then "npm start"). The 26 pages of
     content/pages.json are still written once at build time; only the blog and the guides are
     rebuilt while the site runs, at most once a minute, so a post planned in the dashboard
     appears at its time without a new build. Until 2026-12-06 the site was a static export (out/). */
  images: { unoptimized: true },
  /* No "X-Powered-By: Next.js": nothing tells a visitor what the site is built with. */
  poweredByHeader: false,
  /* Addresses of the old site that have no page of their own here: sent, for good, to the nearest one. */
  async redirects() {
    return [{ source: '/servizi/apertura-auto', destination: '/servizi/fabbro-serramenti', permanent: true }];
  },
  async headers() {
    if (process.env.NODE_ENV !== 'production') return [];
    return [{ source: '/:path*', headers: SECURITY }];
  },
};

export default nextConfig;
