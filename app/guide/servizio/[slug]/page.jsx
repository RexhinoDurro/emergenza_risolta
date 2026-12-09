import { sectionRoutes } from '@/lib/blog-routes';

/* /guide/servizio/<trade>: the posts about one service (2026-12-09). */
const routes = sectionRoutes('guide');

export const revalidate = 60;
export const generateStaticParams = routes.serviceParams;
export const generateMetadata = routes.serviceMetadata;
export default routes.servicePage;
