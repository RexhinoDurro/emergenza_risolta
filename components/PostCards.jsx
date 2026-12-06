import Icon from './Icon';
import { SECTIONS, dayOf, isoDay, postPath } from '@/lib/blog';

/* Posts as cards: the picture, the kind (Blog or Guida), the title, the date and one line.
   The whole card is the link, with "Leggi" written out: easy to hit and to understand at any age. */
export default function PostCards({ posts, headingLevel = 'h3' }) {
  const Heading = headingLevel;
  return (
    <ul className="post-cards">
      {posts.map(post => (
        <li key={`${post.section}/${post.slug}`}>
          <a className="post-card" href={postPath(post)}>
            {post.cover ? (
              <span className="post-pic">
                <img src={post.cover.url} alt="" width={post.cover.width} height={post.cover.height} loading="lazy" decoding="async" />
                {post.cover.is_ai ? <span className="ai-note">Immagine generata con IA</span> : null}
              </span>
            ) : (
              <span className="post-pic post-pic-empty" aria-hidden="true"><Icon name={post.section === 'guide' ? 'first-aid' : 'article'} /></span>
            )}
            <span className="post-text">
              <span className="post-kind">{post.section === 'guide' ? 'Guida' : SECTIONS.blog.name}{post.trade ? ` · ${post.trade.name}` : ''}</span>
              <Heading className="post-title">{post.title}</Heading>
              {post.excerpt ? <span className="post-excerpt">{post.excerpt}</span> : null}
              <span className="post-meta">
                <time dateTime={isoDay(post.published_at)}>{dayOf(post.published_at)}</time>
                <span className="post-read">Leggi <Icon name="arrow-right" /></span>
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
