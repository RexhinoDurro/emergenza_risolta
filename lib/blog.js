/* The blog and the guides. Written in the dashboard; this site reads the live
   posts from the dashboard's public API and rebuilds a page at most once a
   minute (`revalidate`), so a scheduled post shows up within a minute of its time.
   Only live posts ever reach this file: drafts, planned posts and unpublished
   edits stay in the dashboard. */
import { ORIGIN } from '@/lib/site';

const API = (process.env.BLOG_API_ORIGIN || 'http://localhost:8000').replace(/\/$/, '');
export const REFRESH = 60;
/* A category or service list with fewer posts than this is a thin page: shown, but kept out of Google and the sitemap
   (SEO audit, 2026-12-20). */
export const MIN_LIST_POSTS = 3;

export const SECTIONS = {
  blog: {
    path: 'blog',
    name: 'Blog',
    title: 'Blog: consigli e novità | Emergenza Risolta',
    h1: 'Consigli e novità.',
    lead: 'Cosa fare quando qualcosa si rompe in casa, come evitarlo e cosa cambia da noi.',
    empty: 'Per ora non abbiamo pubblicato articoli.'
  },
  guide: {
    path: 'guide',
    name: 'Guide',
    title: 'Guide: cosa fare se… | Emergenza Risolta',
    h1: 'Cosa fare se…',
    lead: 'Istruzioni passo per passo per un problema preciso, da seguire mentre aspetti il tecnico.',
    empty: 'Per ora non abbiamo pubblicato guide.'
  }
};

/* null when the dashboard does not answer: the page then says so, and the build does not fail. */
async function read(path) {
  try {
    const response = await fetch(`${API}/api/public/blog/${path}`, { next: { revalidate: REFRESH } });
    if (response.status === 404) return { missing: true };
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

export async function listPosts({ section, category, trade, limit } = {}) {
  const query = new URLSearchParams();
  if (section) query.set('section', section);
  if (category) query.set('category', category);
  if (trade) query.set('trade', trade);
  if (limit) query.set('limit', String(limit));
  const data = await read(`posts/${query.size ? `?${query}` : ''}`);
  return data && !data.missing ? data.posts : null;
}

export async function getPost(section, slug) {
  const data = await read(`posts/${encodeURIComponent(section)}/${encodeURIComponent(slug)}/`);
  if (data === null) return null;
  return data.missing ? { missing: true } : data;
}

export async function listCategories() {
  const data = await read('categories/');
  return data && !data.missing ? data.categories : null;
}

const DAY = new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Rome' });
export const dayOf = value => DAY.format(new Date(value));
export const isoDay = value => new Date(value).toISOString();

export const postPath = post => `/${SECTIONS[post.section].path}/${post.slug}`;

/* Structured data for Google: the article, and its questions when it has some. */
export function postLd(post) {
  const url = ORIGIN + postPath(post);
  const article = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.meta_description || post.excerpt,
    datePublished: post.published_at,
    dateModified: post.updated_at || post.published_at,
    mainEntityOfPage: url,
    inLanguage: 'it-IT',
    author: { '@type': 'Organization', name: 'Emergenza Risolta', url: `${ORIGIN}/` },
    /* the business of the home page's data (content/generate.js, BUSINESS_ID), with its logo (SEO audit, 2026-12-20) */
    publisher: {
      '@type': 'Organization', '@id': `${ORIGIN}/#business`, name: 'Emergenza Risolta', legalName: 'EMERGENZA RISOLTA SRL', url: `${ORIGIN}/`,
      logo: { '@type': 'ImageObject', url: `${ORIGIN}/assets/brand/logo-badge.png`, width: 320, height: 320 }
    }
  };
  if (post.cover) article.image = post.cover.url;
  const graph = [article];
  if (post.faq?.length) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faq.map(row => ({
        '@type': 'Question',
        name: row.question,
        acceptedAnswer: { '@type': 'Answer', text: row.answer }
      }))
    });
  }
  return graph;
}

/* JSON inside a <script>: "<" is escaped so no text of a post can close the tag. */
export const ldScript = data => JSON.stringify(data).replace(/</g, '\\u003c');
