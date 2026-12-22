import { createRequire } from 'node:module';

/* The Content-Security-Policy is set per page in proxy.js (a new nonce each time, 2026-12-09). */
const SECURITY = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

/* Sanificazione e disinfestazione (2026-12-19): the ozone page and the nine pest-control pages moved under one hub
   (content/generate.js, GROUP), and the campaign's landing pages became one (content/landing.js). The old addresses
   send visitors, Google and old ads to the new ones, for good (308); the query, a Google click id included, goes
   along. */
const require = createRequire(import.meta.url);
const { GROUP_KEYS } = require('./content/landing.js');
const GROUP = '/servizi/sanificazione-disinfestazione';
const MOVED = [
  /* "Muffe e cattivi odori" merged into the ozone page (20 December 2026), and the ozone page into the hub (22 December
     2026): their addresses open the hub at its ozone part. First, before the general rule below. */
  ...['muffe-ozono', 'sanificazione-ozono'].flatMap(page => [
    { source: `/servizi/disinfestazione/${page}`, destination: `${GROUP}#ozono` },
    { source: `${GROUP}/${page}`, destination: `${GROUP}#ozono` }
  ]),
  { source: '/servizi/disinfestazione/:service', destination: `${GROUP}/:service` },
  /* tyre change is no longer offered (2026-12-19): its English page and its ad page go to the services; its Italian
     page too, from proxy.js, because the ad bridge there comes first */
  { source: '/en/services/tyre-change', destination: '/en/services' },
  { source: '/lp/cambio-gomma', destination: '/servizi' },
  ...GROUP_KEYS.map(key => ({ source: `/lp/${key}`, destination: `/lp/sanificazione-disinfestazione?servizio=${key}` }))
].map(rule => ({ ...rule, permanent: true }));

/* Two addresses of the site before this one (2026-12-19, launch preparation): Google and the running ads know them, so
   they answer themselves (200) with the page that has since moved. Its canonical link names the new address. */
const SAME_PAGE = [
  /* the ozone page is part of the hub since 22 December 2026 */
  { source: '/sanificazione-ozono', destination: GROUP },
  { source: '/en/ozone-sanitization', destination: '/en/services/pest-control' },
  { source: '/servizi/disinfestazione', destination: GROUP }
];

/* Where the blog's pictures live: the dashboard, over https only. */
const BLOG_PICTURES = [process.env.NEXT_PUBLIC_REQUESTS_URL, process.env.BLOG_API_ORIGIN].flatMap(value => {
  try {
    const { protocol, hostname, port } = new URL(value);
    return protocol === 'https:' ? [{ protocol: 'https', hostname, port, pathname: '/media/**', search: '' }] : [];
  } catch {
    return [];
  }
});

/* How long browsers and Cloudflare keep our files (speed, 2026-12-22). An address with a version (?v=…,
   scripts/asset-versions.js and scripts/icons.js) never changes its content: a year. The others: a day. */
const YEAR = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];
const DAY = [{ key: 'Cache-Control', value: 'public, max-age=86400' }];
const VERSIONED = [{ type: 'query', key: 'v' }];

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* The site runs as a Next.js server ("npm run build", then "npm start"). The 26 pages of
     content/pages.json are still written once at build time; only the blog and the guides are
     rebuilt while the site runs, at most once a minute, so a post planned in the dashboard
     appears at its time without a new build. Until 2026-12-06 the site was a static export (out/). */
  /* The resizer serves only the dashboard's blog pictures (lib/blog-picture.js, 2026-12-22): their file names change
     with the picture, so a copy is good for a month. The site's own photos have their sizes made at build time. */
  images: {
    remotePatterns: BLOG_PICTURES,
    localPatterns: [],
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [384],
    qualities: [65],
    formats: ['image/webp'],
    minimumCacheTTL: 2592000,
    maximumDiskCacheSize: 300_000_000
  },
  /* No "X-Powered-By: Next.js": nothing tells a visitor what the site is built with. */
  poweredByHeader: false,
  async redirects() {
    return MOVED;
  },
  async rewrites() {
    return { beforeFiles: SAME_PAGE };
  },
  async headers() {
    if (process.env.NODE_ENV !== 'production') return [];
    return [
      { source: '/:path*', headers: SECURITY },
      { source: '/assets/:path*', missing: VERSIONED, headers: DAY },
      { source: '/assets/:path*', has: VERSIONED, headers: YEAR },
      { source: '/icons.svg', has: VERSIONED, headers: YEAR }
    ];
  },
};

export default nextConfig;
