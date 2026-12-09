/* The five blog routes of each section (/blog and /guide) are the same code:
   app/<section>/... only says which section it is. */
import { notFound } from 'next/navigation';
import { Article, PostList } from '@/components/Blog';
import { SECTIONS, getPost, listCategories, listPosts, postPath } from '@/lib/blog';
import TRADES from '@/content/trades';

/* the services that have posts in this list, for the "Per servizio" links */
const servicesOf = posts => TRADES.filter(t => (posts ?? []).some(p => p.trade?.slug === t.slug)).map(t => ({ slug: t.slug, name: t.name }));

const OG_IMAGE = { url: '/assets/brand/og-share.jpg', width: 1200, height: 630, alt: 'Emergenza Risolta, pronto intervento a Milano 24 ore su 24: 02 8088 9678.' };

function meta({ title, description, path, image, type = 'website', index = true }) {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    robots: index ? undefined : { index: false },
    openGraph: { type, siteName: 'Emergenza Risolta', locale: 'it_IT', title, description, url: path, images: [image ?? OG_IMAGE] },
    twitter: { card: 'summary_large_image' }
  };
}

export function sectionRoutes(section) {
  const info = SECTIONS[section];
  const base = `/${info.path}`;

  async function list() {
    const [posts, categories] = await Promise.all([listPosts({ section }), listCategories()]);
    return <PostList section={section} posts={posts} categories={categories} services={servicesOf(posts)} />;
  }

  /* /blog/servizio/<trade>: the posts about one service. Services are the site's own categories (2026-12-09). */
  async function service({ params }) {
    const { slug } = await params;
    const trade = TRADES.find(t => t.slug === slug);
    if (!trade) notFound();
    const [posts, all, categories] = await Promise.all([listPosts({ section, trade: slug }), listPosts({ section }), listCategories()]);
    return <PostList section={section} posts={posts} categories={categories} services={servicesOf(all)} service={{ slug, name: trade.name }} />;
  }

  async function findCategory(slug) {
    const categories = await listCategories();
    if (categories === null) return { categories };
    return { categories, category: categories.find(item => item.slug === slug && item[section] > 0) };
  }

  async function category({ params }) {
    const { slug } = await params;
    const { categories, category: found } = await findCategory(slug);
    if (categories !== null && !found) notFound();
    const posts = found ? await listPosts({ section, category: slug }) : null;
    return <PostList section={section} posts={posts} categories={categories} category={found ?? { slug, name: info.name, description: '' }} />;
  }

  async function article({ params }) {
    const { slug } = await params;
    const post = await getPost(section, slug);
    if (!post || post.missing) notFound();
    return <Article post={post} />;
  }

  return {
    listPage: list,
    listMetadata: meta({ title: info.title, description: info.lead, path: base }),

    categoryPage: category,
    async categoryParams() {
      const categories = await listCategories();
      return (categories ?? []).filter(item => item[section] > 0).map(item => ({ slug: item.slug }));
    },
    async categoryMetadata({ params }) {
      const { slug } = await params;
      const { category: found } = await findCategory(slug);
      if (!found) return {};
      return meta({
        title: `${found.name}: ${info.name.toLowerCase()} | Emergenza Risolta`,
        description: found.description || `${info.name} di Emergenza Risolta sull’argomento ${found.name}.`,
        path: `${base}/categoria/${found.slug}`
      });
    },

    servicePage: service,
    serviceParams() {
      return TRADES.map(t => ({ slug: t.slug }));
    },
    async serviceMetadata({ params }) {
      const { slug } = await params;
      const trade = TRADES.find(t => t.slug === slug);
      if (!trade) return {};
      const posts = await listPosts({ section, trade: slug });
      return meta({
        title: `${trade.name}: ${info.name.toLowerCase()} | Emergenza Risolta`,
        description: `${info.name} di Emergenza Risolta per il servizio ${trade.name}: cosa fare, cosa sapere, quando chiamare.`,
        path: `${base}/servizio/${slug}`,
        index: (posts ?? []).length > 0 /* an empty service page stays out of Google */
      });
    },

    articlePage: article,
    async articleParams() {
      return ((await listPosts({ section })) ?? []).map(post => ({ slug: post.slug }));
    },
    async articleMetadata({ params }) {
      const { slug } = await params;
      const post = await getPost(section, slug);
      if (!post || post.missing) return {};
      const description = post.meta_description || post.excerpt;
      return meta({
        title: `${post.meta_title || post.title} | Emergenza Risolta`,
        description,
        path: postPath(post),
        type: 'article',
        index: post.is_indexed,
        image: post.cover ? { url: post.cover.url, width: post.cover.width, height: post.cover.height, alt: post.cover.alt } : undefined
      });
    }
  };
}
