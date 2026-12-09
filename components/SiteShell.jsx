import { Fragment } from 'react';
import BlogStrip from './BlogStrip';
import BottomBar from './BottomBar';
import Footer from './Footer';
import Header from './Header';
import HowItWorks from './HowItWorks';

/* Where a page's HTML asks for the latest posts: <!--BLOG_STRIP--> (any) or <!--BLOG_STRIP:idraulico--> (one trade). */
const STRIP = /<!--BLOG_STRIP(?::([a-z-]+))?-->/;
/* Pages that do not place the blog section themselves get it at their foot (2026-12-09), except these. */
const NO_STRIP = new Set(['privacy', 'cookie', 'videoassistenza/termini', 'accessibilita', '404', 'news']);

/* The page's HTML, with the blog strip (a live component) where the HTML marks it, or at the end.
   The HTML around it sits in wrappers with display: contents, so the sections stay direct children of <main>. */
function Content({ html, slug }) {
  const parts = html.split(STRIP); // [html, trade?, html, ...]
  const tail = parts.length === 1 && !NO_STRIP.has(slug);
  if (parts.length === 1 && !tail) return <main id="main" dangerouslySetInnerHTML={{ __html: html }} />;
  return (
    <main id="main">
      {parts.map((part, index) =>
        index % 2 === 0
          ? <div key={index} style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: part }} />
          : <Fragment key={index}><BlogStrip trade={part || undefined} /></Fragment>
      )}
      {tail ? <BlogStrip /> : null}
    </main>
  );
}

/* Everything around a page's content. The content itself is HTML written by content/generate.js.
   Links are plain <a> on purpose: each page loads as a document, so lib/enhance.js always finds a fresh page.
   Every page ends with the black "Come funziona" band before the footer (2026-12-09). */
export default function SiteShell({ page, children }) {
  return (
    <>
      <a className="skip" href="#main">Vai al contenuto</a>
      <Header />
      {/* The blog pages are written in JSX (children); every other page is HTML. */}
      {children ? <main id="main">{children}</main> : <Content html={page.html} slug={page.slug} />}
      <HowItWorks wa={page.wa} />
      <Footer wa={page.wa} />
      <BottomBar wa={page.wa} slug={page.slug} />
    </>
  );
}
