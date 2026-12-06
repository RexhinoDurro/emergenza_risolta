import { sectionRoutes } from '@/lib/blog-routes';

const routes = sectionRoutes('guide');

/* The posts live when the site was built are written then; a newer one is written on its first visit. */
export const revalidate = 60;
export const generateStaticParams = routes.articleParams;
export const generateMetadata = routes.articleMetadata;
export default routes.articlePage;
