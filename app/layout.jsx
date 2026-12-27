import { Atkinson_Hyperlegible_Next, Barlow_Semi_Condensed } from 'next/font/google';
import './site.css';
import CookieBar from '@/components/CookieBar';
import SiteBehaviour from '@/components/SiteBehaviour';
import { headers } from 'next/headers';
import { ORIGIN } from '@/lib/site';

/* Both families are downloaded at build time and served from this site: no request goes to Google. */
const display = Barlow_Semi_Condensed({ subsets: ['latin'], weight: ['700', '800'], style: ['normal'], variable: '--font-display', display: 'swap' });
/* the same family in italic: 800 is the phone number in the header; 700 is on no first screen, so it is not fetched ahead (speed, 2026-12-27) */
const displayItalic = Barlow_Semi_Condensed({ subsets: ['latin'], weight: ['800'], style: ['italic'], variable: '--font-display-italic', display: 'swap' });
const displayItalicBold = Barlow_Semi_Condensed({ subsets: ['latin'], weight: ['700'], style: ['italic'], variable: '--font-display-italic-bold', display: 'swap', preload: false });
const text = Atkinson_Hyperlegible_Next({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-text', display: 'swap', adjustFontFallback: false });

export const metadata = {
  metadataBase: new URL(ORIGIN),
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/assets/brand/favicon-32.png', type: 'image/png', sizes: '32x32' },
      { url: '/assets/brand/favicon-48.png', type: 'image/png', sizes: '48x48' },
      { url: '/assets/brand/icon-192.png', type: 'image/png', sizes: '192x192' }
    ],
    apple: '/assets/brand/apple-touch-icon.png'
  }
};

export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#0E0E0E' };

export default async function RootLayout({ children }) {
  /* The page's nonce (proxy.js): the one inline script below carries it, so the policy lets it run. */
  const asked = await headers();
  const nonce = asked.get('x-nonce') ?? undefined;
  /* English under /en, Italian everywhere else (proxy.js sets x-lang). */
  const lang = asked.get('x-lang') === 'en' ? 'en' : 'it';
  return (
    <html lang={lang} className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        {/* The stylesheet shows a few things only when scripts run (.js …): say so before the first paint. */}
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <CookieBar />
        {children}
        <SiteBehaviour />
      </body>
    </html>
  );
}
