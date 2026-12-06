/** @type {import('next').NextConfig} */
const nextConfig = {
  /* Every page is known at build time, so "npm run build" writes plain files into out/: they run on any static host.
     "npm run dev" leaves this off, so an address that does not exist shows the not-found page instead of an error. */
  output: process.env.NODE_ENV === 'production' ? 'export' : undefined,
  images: { unoptimized: true }
};

export default nextConfig;
