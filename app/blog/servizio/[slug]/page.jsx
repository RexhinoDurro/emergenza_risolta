import { sectionRoutes } from '@/lib/blog-routes';

/* /blog/servizio/<trade>: the posts about one service (2026-12-09). */
const routes = sectionRoutes('blog');

export const revalidate = 60;
export const generateStaticParams = routes.serviceParams;
export const generateMetadata = routes.serviceMetadata;
export default routes.servicePage;
