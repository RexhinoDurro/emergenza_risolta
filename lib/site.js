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
export const pageMetadata = p => ({
  title: { absolute: p.title },
  description: p.desc,
  alternates: { canonical: '/' + p.slug },
  robots: p.noindex ? { index: false } : undefined,
  openGraph: { type: 'website', siteName: 'Emergenza Risolta', locale: 'it_IT', title: p.title, description: p.desc, url: '/' + p.slug, images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image' }
});
