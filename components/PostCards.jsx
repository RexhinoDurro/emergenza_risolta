import Icon from './Icon';
import { blogPicture } from '@/lib/blog-picture';
import { SECTIONS, dayOf, isoDay, postPath } from '@/lib/blog';

/* Posts as cards, laid out as Tolatiles does (2026-12-09): the picture 16:9, the categories as small tags, the title,
   two lines of summary, the date and the minutes to read, then "Leggi l'articolo". The whole card is the link. */
export default function PostCards({ posts, headingLevel = 'h3' }) {
  const Heading = headingLevel;
  return (
    <ul className="post-cards">
      {posts.map(post => {
        const tags = [...(post.trade ? [post.trade.name] : []), ...(post.categories ?? []).map(c => c.name)].slice(0, 3);
        return (
          <li key={`${post.section}/${post.slug}`}>
            <a className="post-card" href={postPath(post)}>
              {post.cover ? (
                <span className="post-pic">
                  <img {...blogPicture(post.cover.url, '(min-width: 1000px) 345px, (min-width: 700px) 50vw, 100vw', post.cover.width)} alt={post.cover.alt || ''} width={post.cover.width} height={post.cover.height} loading="lazy" decoding="async" />
                </span>
              ) : (
                <span className="post-pic post-pic-empty" aria-hidden="true"><Icon name={post.section === 'guide' ? 'first-aid' : 'article'} /></span>
              )}
              <span className="post-text">
                {tags.length ? (
                  <span className="post-tags">
                    {tags.map(tag => <span key={tag} className="post-tag"><Icon name="tag" />{tag}</span>)}
                  </span>
                ) : <span className="post-kind">{post.section === 'guide' ? 'Guida' : SECTIONS.blog.name}</span>}
                <Heading className="post-title">{post.title}</Heading>
                {post.excerpt ? <span className="post-excerpt">{post.excerpt}</span> : null}
                <span className="post-meta">
                  <span><Icon name="calendar-blank" /><time dateTime={isoDay(post.published_at)}>{dayOf(post.published_at)}</time></span>
                  {post.reading_time ? <span><Icon name="clock" />{post.reading_time} min di lettura</span> : null}
                </span>
                <span className="post-read">Leggi l’articolo <Icon name="arrow-right" /></span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
