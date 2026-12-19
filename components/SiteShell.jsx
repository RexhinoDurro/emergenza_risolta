import { Fragment } from 'react';
import BlogStrip from './BlogStrip';
import BottomBar from './BottomBar';
import Footer from './Footer';
import Header from './Header';
import HowItWorks from './HowItWorks';
import LandingShell from './LandingShell';

/* Where a page's HTML asks for the latest posts: <!--BLOG_STRIP--> (any) <!--BLOG_STRIP:idraulico--> (one trade, or any when it has none)
   or <!--BLOG_STRIP:derattizzazione:only--> (that one, or no section). */
const STRIP = /<!--BLOG_STRIP(?::([a-z-]+))?(?::(only))?-->/;
/* Pages that do not place the blog section themselves get it at their foot (2026-12-09), except these. */
const NO_STRIP = new Set(['privacy', 'cookie', 'videoassistenza/termini', 'accessibilita', '404', 'news']);

/* The page's HTML, with the blog strip (a live component) where the HTML marks it, or at the end.
   The HTML around it sits in wrappers with display: contents, so the sections stay direct children of <main>. */
function Content({ html, slug, lang }) {
  /* The blog is written in Italian: the English pages leave it out. */
  if (lang === 'en') return <main id="main" dangerouslySetInnerHTML={{ __html: html.replace(new RegExp(STRIP.source, 'g'), '') }} />;
  const parts = html.split(STRIP); // [html, trade?, only?, html, ...]
  const tail = parts.length === 1 && !NO_STRIP.has(slug);
  if (parts.length === 1 && !tail) return <main id="main" dangerouslySetInnerHTML={{ __html: html }} />;
  return (
    <main id="main">
      {parts.map((part, index) =>
        index % 3 === 0
          ? <div key={index} style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: part }} />
          : index % 3 === 1
            ? <Fragment key={index}><BlogStrip trade={part || undefined} only={!!parts[index + 1]} /></Fragment>
            : null
      )}
      {tail ? <BlogStrip /> : null}
    </main>
  );
}

/* Everything around a page's content. The content itself is HTML written by content/generate.js.
   Links are plain <a> on purpose: each page loads as a document, so lib/enhance.js always finds a fresh page.
   Every page ends with the black "Come funziona" band before the footer (2026-12-09). */
export default function SiteShell({ page, children }) {
  /* The Google Ads landing pages have their own, quieter shell (2026-12-19). */
  if (page.shell === 'landing') return <LandingShell page={page} />;
  /* English pages (/en/...) carry lang 'en' and the address of their Italian twin (alt); Italian pages, of their English one. */
  const lang = page.lang === 'en' ? 'en' : 'it';
  return (
    <div lang={lang} style={{ display: 'contents' }}>
      <a className="skip" href="#main">{lang === 'en' ? 'Skip to content' : 'Vai al contenuto'}</a>
      <Header lang={lang} alt={page.alt} />
      {/* The blog pages are written in JSX (children); every other page is HTML. */}
      {children ? <main id="main">{children}</main> : <Content html={page.html} slug={page.slug} lang={lang} />}
      <HowItWorks wa={page.wa} lang={lang} />
      <Footer wa={page.wa} lang={lang} />
      <BottomBar wa={page.wa} slug={page.slug} lang={lang} />
    </div>
  );
}
