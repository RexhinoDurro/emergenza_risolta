import { notFound } from 'next/navigation';
import SiteShell from '@/components/SiteShell';
import { getPage, pageMetadata, pages } from '@/lib/site';

/* One route for every page of content/pages.json except the home page. Nothing else exists. */
export const dynamicParams = false;

export function generateStaticParams() {
  return pages.filter(p => p.slug).map(p => ({ slug: p.slug.split('/') }));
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
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, '\\u003c') }} />
      ))}
      <SiteShell page={page} />
    </>
  );
}
