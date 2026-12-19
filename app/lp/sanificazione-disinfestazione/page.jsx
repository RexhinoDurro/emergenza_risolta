import { notFound } from 'next/navigation';
import SiteShell from '@/components/SiteShell';
import { getPage, pageMetadata } from '@/lib/site';

/* The one Google Ads landing page of the Sanificazione e disinfestazione campaign (2026-12-19, content/landing.js).
   ?servizio=<ad group> picks that ad group's version on the server, so the visitor sees the headline of the ad
   they clicked from the first paint, and the form carries that ad group to the dashboard. Without it, or with an
   unknown value, the page speaks of the whole group. The only page read per request: the rest are built once. */
const SLUG = 'lp/sanificazione-disinfestazione';

async function version(searchParams) {
  const page = getPage(SLUG);
  if (!page) return null;
  const key = (await searchParams).servizio;
  const chosen = typeof key === 'string' ? page.variants?.[key] : undefined;
  return chosen ? { ...page, ...chosen } : page;
}

export async function generateMetadata({ searchParams }) {
  const page = await version(searchParams);
  return page ? pageMetadata(page) : {};
}

export default async function LandingGroup({ searchParams }) {
  const page = await version(searchParams);
  if (!page) notFound();
  return <SiteShell page={page} />;
}
