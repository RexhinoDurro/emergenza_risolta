import { sectionRoutes } from '@/lib/blog-routes';

const routes = sectionRoutes('guide');

export const revalidate = 60;
export const generateStaticParams = routes.categoryParams;
export const generateMetadata = routes.categoryMetadata;
export default routes.categoryPage;
