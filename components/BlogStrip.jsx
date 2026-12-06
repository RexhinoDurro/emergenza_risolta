import PostCards from './PostCards';
import { listPosts } from '@/lib/blog';

/* "Dal blog": the three newest posts, on the home page, or the newest about one trade on its page.
   Shows nothing at all when there is nothing to show or the dashboard does not answer. */
export default async function BlogStrip({ trade }) {
  let posts = await listPosts({ trade, limit: 3 });
  if (trade && (!posts || posts.length === 0)) return null;
  if (!posts || posts.length === 0) return null;
  posts = posts.slice(0, 3);
  return (
    <section className="section blog-strip" aria-labelledby={`h-blog${trade ? '-' + trade : ''}`}>
      <div className="wrap">
        <h2 id={`h-blog${trade ? '-' + trade : ''}`}>{trade ? 'Da leggere su questo problema.' : 'Consigli e guide.'}</h2>
        <PostCards posts={posts} />
        <p className="booked"><a href="/blog">Tutti gli articoli</a> · <a href="/guide">Tutte le guide</a></p>
      </div>
    </section>
  );
}
