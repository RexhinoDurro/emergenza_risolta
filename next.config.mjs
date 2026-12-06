/** @type {import('next').NextConfig} */
const nextConfig = {
  /* The site runs as a Next.js server ("npm run build", then "npm start"). The 26 pages of
     content/pages.json are still written once at build time; only the blog and the guides are
     rebuilt while the site runs, at most once a minute, so a post planned in the dashboard
     appears at its time without a new build. Until 2026-12-06 the site was a static export (out/). */
  images: { unoptimized: true }
};

export default nextConfig;
