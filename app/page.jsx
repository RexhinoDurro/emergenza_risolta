import SiteShell from '@/components/SiteShell';
import { getPage, pageMetadata } from '@/lib/site';

const home = getPage('');

export const metadata = pageMetadata(home);

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(home.ld) }} />
      <SiteShell page={home} />
    </>
  );
}
