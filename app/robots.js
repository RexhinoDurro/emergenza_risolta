import { ORIGIN } from '@/lib/site';

export const dynamic = 'force-static';

export default function robots() {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${ORIGIN}/sitemap.xml` };
}
