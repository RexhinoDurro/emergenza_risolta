import Icon from './Icon';
import PostCards from './PostCards';
import SiteShell from './SiteShell';
import TRADES from '@/content/trades';
import { TEL_HREF, TEL_SHOWN, URGENT, tradeHref } from './nav';
import { blogHtml, blogPicture } from '@/lib/blog-picture';
import { SECTIONS, dayOf, isoDay, ldScript, postLd, postPath } from '@/lib/blog';
import { ORIGIN } from '@/lib/site';

/* The WhatsApp message of the pages that are not about one trade. */
const WA = 'https://wa.me/390280889678?text=Ciao%2C%20ho%20bisogno%20di%20un%20intervento.%20Zona%3A%20%E2%80%A6%20Problema%3A%20%E2%80%A6';
const PAGE = { wa: WA };

function Breadcrumb({ items }) {
  return (
    <nav className="breadcrumb wrap" aria-label="Percorso">
      <ol>
        {items.map(([href, label], index) =>
          index === items.length - 1
            ? <li key={label}><span aria-current="page">{label}</span></li>
            : <li key={href} className={index === items.length - 2 ? 'parent' : undefined}><a href={href}>{label}</a></li>
        )}
      </ol>
    </nav>
  );
}

function Picture({ picture, eager, className = 'pic hero-photo wide-subject' }) {
  return (
    <figure className={className}>
      <img
        {...blogPicture(picture.url, '(min-width: 1100px) 1086px, 100vw', picture.width)}
        alt={picture.alt}
        width={picture.width}
        height={picture.height}
        decoding="async"
        {...(eager ? { fetchPriority: 'high' } : { loading: 'lazy' })}
      />
    </figure>
  );
}

/* The bar of topics under the list's header (as Tolatiles): "Tutti", then the services and the categories that have
   posts. Links, not a filter in the page: each topic has its own address, which Google can read. */
function TopicBar({ base, current, services, categories, section }) {
  const topics = [
    ...services.map(item => ({ href: `${base}/servizio/${item.slug}`, label: item.name, key: `s-${item.slug}` })),
    ...categories.filter(item => item[section] > 0).map(item => ({ href: `${base}/categoria/${item.slug}`, label: item.name, key: `c-${item.slug}` })),
  ];
  if (!topics.length) return null;
  return (
    <nav className="topic-bar" aria-label="Argomenti">
      <div className="wrap">
        <ul>
          <li><a href={base} aria-current={current === '' ? 'page' : undefined}>Tutti</a></li>
          {topics.map(topic => (
            <li key={topic.key}><a href={topic.href} aria-current={current === topic.href ? 'page' : undefined}>{topic.label}</a></li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

/** /blog, /guide, and the page of one category or one service in either. Laid out as Tolatiles' blog (2026-12-09). */
export function PostList({ section, posts, categories, category, services = [], service }) {
  const info = SECTIONS[section];
  const base = `/${info.path}`;
  const current = category ? `${base}/categoria/${category.slug}` : service ? `${base}/servizio/${service.slug}` : '';
  const crumbs = category
    ? [['/', 'Home'], [base, info.name], [current, category.name]]
    : service
      ? [['/', 'Home'], [base, info.name], [current, service.name]]
      : [['/', 'Home'], [base, info.name]];
  return (
    <SiteShell page={PAGE}>
      <Breadcrumb items={crumbs} />
      <section className="page-hero dark on-black blog-hero" aria-labelledby="h-hero">
        <div className="wrap">
          <h1 id="h-hero">{category ? category.name : service ? `${service.name}: ${info.name.toLowerCase()}` : info.h1}</h1>
          <p className="lead">{category ? (category.description || `${info.name} sull’argomento ${category.name}.`) : service ? `Cosa fare, cosa sapere e quando chiamare, per il servizio ${service.name}.` : info.lead}</p>
          <div className="actions">
            <a className="btn btn-call" href={TEL_HREF}><Icon name="phone" /><span className="verb">Chiama</span> <span className="num" translate="no">{TEL_SHOWN}</span></a>
          </div>
        </div>
      </section>

      <TopicBar base={base} current={current} services={services} categories={categories ?? []} section={section} />

      <section className="section blog-list" aria-labelledby="h-list">
        <div className="wrap">
          <h2 id="h-list" className="vh">{category ? `${info.name}: ${category.name}` : info.name}</h2>
          {posts === null ? (
            <p className="measure">In questo momento non riesco a mostrare gli articoli. Riprova tra qualche minuto, oppure chiamaci: <a href={TEL_HREF}>{TEL_SHOWN}</a>.</p>
          ) : posts.length === 0 ? (
            <div className="blog-empty">
              <p className="measure">{service ? `Per ora non abbiamo pubblicato niente su ${service.name}.` : info.empty}</p>
              {current ? <p><a href={base}>Vedi tutti gli articoli</a></p> : null}
            </div>
          ) : (
            <PostCards posts={posts} headingLevel="h3" />
          )}
        </div>
      </section>
    </SiteShell>
  );
}

const WA_SHARE = url => `https://wa.me/?text=${encodeURIComponent(url)}`;

/** One post, laid out as Tolatiles' article: the dark header with its topics, title and reading time, the picture
    over its edge, the text with its pictures and videos beside a help card, the questions, the call, the sharing
    and the related posts. Its text is HTML written by the dashboard's own renderer (server/blog/body.py). */
export function Article({ post }) {
  const info = SECTIONS[post.section];
  const base = `/${info.path}`;
  const trade = post.trade ? URGENT.find(([href]) => href === tradeHref(post.trade.slug)) : null;
  const url = ORIGIN + postPath(post);
  const tags = [
    /* only a service the site still has: a post about tyre change kept its trade in the dashboard (SEO audit, 2026-12-20) */
    ...(post.trade && TRADES.some(t => t.slug === post.trade.slug) ? [{ href: `${base}/servizio/${post.trade.slug}`, label: post.trade.name }] : []),
    ...post.categories.map(item => ({ href: `${base}/categoria/${item.slug}`, label: item.name })),
  ];
  const related = post.related ?? [];
  return (
    <SiteShell page={PAGE}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldScript(postLd(post)) }} />
      <Breadcrumb items={[['/', 'Home'], [base, info.name], [postPath(post), post.title]]} />
      <header className={`page-hero dark on-black article-hero${post.cover ? ' has-cover' : ''}`}>
        <div className="wrap"><div className="article-head">
          {tags.length ? (
            <p className="article-tags">
              {tags.map(tag => <a key={tag.href} href={tag.href}><Icon name="tag" />{tag.label}</a>)}
            </p>
          ) : null}
          <h1 id="h-hero">{post.title}</h1>
          {post.excerpt ? <p className="lead">{post.excerpt}</p> : null}
          <p className="article-meta">
            <span><Icon name="calendar-blank" /><time dateTime={isoDay(post.published_at)}>{dayOf(post.published_at)}</time></span>
            {post.reading_time ? <span><Icon name="clock" />{post.reading_time} min di lettura</span> : null}
            <span><Icon name="user" />Emergenza Risolta</span>
          </p>
        </div></div>
      </header>
      {post.cover ? (
        <div className="wrap article-cover">
          <Picture picture={post.cover} eager className="pic article-cover-pic" />
        </div>
      ) : null}

      <div className="section article-layout">
        <div className="wrap article-grid">
          <article className="post-body" aria-labelledby="h-hero">
            <div className="prose" dangerouslySetInnerHTML={{ __html: blogHtml(post.html) }} />

            {post.faq?.length ? (
              <section className="article-faq" id="faq" aria-labelledby="h-faq">
                <h2 id="h-faq">Domande frequenti</h2>
                <div className="faq">
                  {post.faq.map((row, index) => (
                    <details key={row.question} open={index === 0}>
                      <summary>{row.question} <Icon name="caret-down" /></summary>
                      <div className="a"><p>{row.answer}</p></div>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}

            <section className="article-cta" aria-labelledby="h-cta">
              <h2 id="h-cta">{trade ? `Ti serve un ${trade[1].toLowerCase()}?` : 'Ti serve un intervento?'}</h2>
              <p>Mandiamo un tecnico a Milano e in provincia. Chiama o scrivi allo stesso numero.</p>
              <div className="actions">
                <a className="btn btn-call" href={TEL_HREF}><Icon name="phone" /><span className="verb">Chiama</span> <span className="num" translate="no">{TEL_SHOWN}</span></a>
                <a className="btn btn-wa" href={WA}><Icon name="whatsapp-logo" />Scrivi su WhatsApp</a>
                {trade ? <a className="btn btn-quiet" href={trade[0]}>{trade[1]}: prezzi e come lavoriamo</a> : null}
              </div>
            </section>

            <p className="article-share">
              <span>Condividi:</span>
              <a href={WA_SHARE(url)} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp-logo" />WhatsApp</a>
              <a href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(url)}`}><Icon name="envelope-simple" />Email</a>
            </p>
          </article>

          <aside className="article-side" aria-label="Aiuto">
            <div className="side-card">
              <h2>Hai un guasto adesso?</h2>
              <p>Chiama o scrivi: ti rispondiamo e ti diciamo chi mandiamo.</p>
              <a className="btn btn-call" href={TEL_HREF}><Icon name="phone" /><span className="num" translate="no">{TEL_SHOWN}</span></a>
              <a className="btn btn-wa" href={WA}><Icon name="whatsapp-logo" />WhatsApp</a>
            </div>
            <div className="side-card side-nap">
              <h2>Emergenza Risolta</h2>
              <p>Via Gaetano Negri 8<br />20123 Milano (MI)</p>
              <p><a href={TEL_HREF} translate="no">{TEL_SHOWN}</a></p>
            </div>
          </aside>
        </div>
      </div>

      {related.length ? (
        <section className="section related-posts" aria-labelledby="h-related">
          <div className="wrap">
            <h2 id="h-related">Articoli correlati.</h2>
            <ul className="related-list">
              {related.map(item => (
                <li key={`${item.section}/${item.slug}`}>
                  <a href={postPath(item)}>
                    {item.cover ? <img {...blogPicture(item.cover.url, '160px', item.cover.width)} alt="" width={item.cover.width} height={item.cover.height} loading="lazy" decoding="async" /> : <span className="related-empty" aria-hidden="true"><Icon name="article" /></span>}
                    <span>
                      <span className="related-title">{item.title}</span>
                      <span className="related-meta">{dayOf(item.published_at)}{item.reading_time ? ` · ${item.reading_time} min` : ''}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </SiteShell>
  );
}
