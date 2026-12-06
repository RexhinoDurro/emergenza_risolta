import CallBar from './CallBar';
import Footer from './Footer';
import Header from './Header';

/* Everything around a page's content. The content itself is HTML written by content/generate.js.
   Links are plain <a> on purpose: each page loads as a document, so lib/enhance.js always finds a fresh page. */
export default function SiteShell({ page }) {
  return (
    <>
      <a className="skip" href="#main">Vai al contenuto</a>
      <Header />
      <main id="main" dangerouslySetInnerHTML={{ __html: page.html }} />
      <Footer wa={page.wa} />
      <CallBar wa={page.wa} />
    </>
  );
}
