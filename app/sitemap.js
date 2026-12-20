import { ORIGIN, pages } from '@/lib/site';
import { MIN_LIST_POSTS, SECTIONS, listCategories, listPosts, postPath } from '@/lib/blog';

/* Rebuilt at most once a minute, so a post that goes live is listed within a minute. */
export const revalidate = 60;

/* Addresses as on the original site: no trailing slash. Pages marked noindex stay out, and so do posts kept off
   Google in the dashboard and categories with fewer than MIN_LIST_POSTS posts (lib/blog.js). */
export default async function sitemap() {
  const [posts, categories] = await Promise.all([listPosts(), listCategories()]);
  const live = posts ?? [];
  const sections = Object.keys(SECTIONS).filter(section => live.some(post => post.section === section));
  return [
    ...pages.filter(p => !p.noindex).map(p => ({ url: `${ORIGIN}/${p.slug}` })),
    ...sections.map(section => ({ url: `${ORIGIN}/${SECTIONS[section].path}` })),
    ...(categories ?? []).flatMap(category =>
      sections.filter(section => category[section] >= MIN_LIST_POSTS).map(section => ({ url: `${ORIGIN}/${SECTIONS[section].path}/categoria/${category.slug}` }))
    ),
    ...live.filter(post => post.is_indexed).map(post => ({
      url: ORIGIN + postPath(post),
      lastModified: post.updated_at || post.published_at,
      ...(post.cover ? { images: [post.cover.url] } : {})
    }))
  ];
}
