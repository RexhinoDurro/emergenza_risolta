import PostCards from './PostCards';
import { listPosts } from '@/lib/blog';

/* The blog section (on the home page, on every trade page and at the foot of the other pages): the three newest
   posts (on a trade page, the newest about that trade). With no posts, or when the dashboard does not answer, the
   section is not shown at all: no stand-in cards (the client asked, 2026-12-09). With `only`, posts about other trades
   do not stand in either (the pest-control pages, 2026-12-19). */
export default async function BlogStrip({ trade, only }) {
  let posts = (await listPosts({ trade, limit: 3 })) || [];
  if (trade && !only && posts.length === 0) posts = (await listPosts({ limit: 3 })) || [];
  posts = posts.slice(0, 3);
  if (posts.length === 0) return null;
  const id = `h-blog${trade ? '-' + trade : ''}`;
  return (
    <section className="section blog-strip" aria-labelledby={id}>
      <div className="wrap">
        <div className="strip-head">
          <h2 id={id}>Dal nostro blog.</h2>
          <a className="strip-all" href="/blog">Tutti gli articoli</a>
        </div>
        <PostCards posts={posts} />
      </div>
    </section>
  );
}
