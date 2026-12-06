import { sectionRoutes } from '@/lib/blog-routes';

const routes = sectionRoutes('guide');

/* Rebuilt at most once a minute (REFRESH in lib/blog.js). */
export const revalidate = 60;
export const metadata = routes.listMetadata;
export default routes.listPage;
