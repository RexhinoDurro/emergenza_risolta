import SiteShell from '@/components/SiteShell';
import { notFoundPage } from '@/lib/site';

export const metadata = { title: { absolute: notFoundPage.title }, description: notFoundPage.desc };

export default function NotFound() {
  return <SiteShell page={notFoundPage} />;
}
