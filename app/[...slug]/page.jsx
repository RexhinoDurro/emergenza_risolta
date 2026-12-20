import { notFound } from 'next/navigation';
import { ldScript } from '@/lib/blog';
import SiteShell from '@/components/SiteShell';
import { getPage, pageMetadata, pages } from '@/lib/site';

/* One route for every page of content/pages.json except the home page. Nothing else exists. */
export const dynamicParams = false;

export function generateStaticParams() {
  /* a page with versions has its own route (app/lp/sanificazione-disinfestazione/) */
  return pages.filter(p => p.slug && !p.variants).map(p => ({ slug: p.slug.split('/') }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = getPage(slug.join('/'));
  return page ? pageMetadata(page) : {};
}

export default async function ContentPage({ params }) {
  const { slug } = await params;
  const page = getPage(slug.join('/'));
  if (!page) notFound();
  return (
    <>
      {[].concat(page.ld ?? []).map((item, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldScript(item) }} />
      ))}
      <SiteShell page={page} />
    </>
  );
}
