import { ORIGIN, pages } from '@/lib/site';

export const dynamic = 'force-static';

/* Addresses as on the original site: no trailing slash. Pages marked noindex stay out. */
export default function sitemap() {
  return pages.filter(p => !p.noindex).map(p => ({ url: `${ORIGIN}/${p.slug}` }));
}
