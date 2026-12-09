/* The pages, as content/generate.js wrote them. */
import data from '@/content/pages.json';

export const ORIGIN = data.origin;
export const pages = data.pages;
export const notFoundPage = data.notFound;
export const getPage = slug => pages.find(p => p.slug === slug);

const OG_IMAGE = {
  url: '/assets/brand/og-share.jpg', width: 1200, height: 630,
  alt: 'Emergenza Risolta, pronto intervento a Milano 24 ore su 24: 02 8088 9678. Ai lati, due tecnici al lavoro.'
};

/* Title, description, canonical address and link preview of one page. */
/* A page with a twin in the other language tells Google both addresses (hreflang); Italian is the default. */
const languages = p => {
  if (p.alt === undefined || p.alt === null) return undefined;
  const it = '/' + (p.lang === 'en' ? p.alt : p.slug), en = '/' + (p.lang === 'en' ? p.slug : p.alt);
  return { it, en, 'x-default': it };
};
export const pageMetadata = p => ({
  title: { absolute: p.title },
  description: p.desc,
  alternates: { canonical: '/' + p.slug, languages: languages(p) },
  robots: p.noindex ? { index: false } : undefined,
  openGraph: { type: 'website', siteName: 'Emergenza Risolta', locale: p.lang === 'en' ? 'en_GB' : 'it_IT', alternateLocale: p.alt !== undefined ? [p.lang === 'en' ? 'it_IT' : 'en_GB'] : undefined, title: p.title, description: p.desc, url: '/' + p.slug, images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image' }
});
