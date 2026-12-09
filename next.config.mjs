/* The Content-Security-Policy is set per page in proxy.js (a new nonce each time, 2026-12-09). */
const SECURITY = [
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
  async headers() {
    if (process.env.NODE_ENV !== 'production') return [];
    return [{ source: '/:path*', headers: SECURITY }];
  },
};

export default nextConfig;
