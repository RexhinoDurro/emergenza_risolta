import { sectionRoutes } from '@/lib/blog-routes';

const routes = sectionRoutes('guide');

/* Written on each visit from the dashboard's data, kept for a minute (lib/blog.js). No list of posts at build time
   (SEO audit, 2026-12-20): a build made while the dashboard was down or had no posts gave a 500 for every later post. */
export const revalidate = 60;
export const generateMetadata = routes.articleMetadata;
export default routes.articlePage;
