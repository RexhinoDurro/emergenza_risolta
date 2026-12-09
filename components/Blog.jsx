import Icon from './Icon';
import PostCards from './PostCards';
import SiteShell from './SiteShell';
import { TEL_HREF, TEL_SHOWN, URGENT } from './nav';
import { SECTIONS, dayOf, isoDay, ldScript, postLd, postPath } from '@/lib/blog';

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
        src={picture.url}
        alt={picture.alt}
        width={picture.width}
        height={picture.height}
        decoding="async"
        {...(eager ? { fetchPriority: 'high' } : { loading: 'lazy' })}
      />
    </figure>
  );
}

/** /blog, /guide, and the page of one category in either. */
export function PostList({ section, posts, categories, category, services = [], service }) {
  const info = SECTIONS[section];
  const base = `/${info.path}`;
  const others = (categories ?? []).filter(item => item[section] > 0 && item.slug !== category?.slug);
  const crumbs = category
    ? [['/', 'Home'], [base, info.name], [`${base}/categoria/${category.slug}`, category.name]]
    : service
      ? [['/', 'Home'], [base, info.name], [`${base}/servizio/${service.slug}`, service.name]]
      : [['/', 'Home'], [base, info.name]];
  const otherServices = services.filter(item => item.slug !== service?.slug);
  return (
    <SiteShell page={PAGE}>
      <Breadcrumb items={crumbs} />
      <section className="page-hero dark on-black" aria-labelledby="h-hero">
        <div className="wrap">
          <h1 id="h-hero">{category ? category.name : service ? `${service.name}: ${info.name.toLowerCase()}` : info.h1}</h1>
          <p className="lead">{category ? (category.description || `${info.name} sull’argomento ${category.name}.`) : service ? `Cosa fare, cosa sapere e quando chiamare, per il servizio ${service.name}.` : info.lead}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="h-list">
        <div className="wrap">
          <h2 id="h-list" className="vh">{category ? `${info.name}: ${category.name}` : info.name}</h2>
          {posts === null ? (
            <p className="measure">In questo momento non riesco a mostrare gli articoli. Riprova tra qualche minuto, oppure chiamaci: <a href={TEL_HREF}>{TEL_SHOWN}</a>.</p>
          ) : posts.length === 0 ? (
            <p className="measure">{service ? `Per ora non abbiamo pubblicato niente su ${service.name}.` : info.empty} Intanto, se hai un guasto adesso, guarda <a href={service ? `/servizi/${service.slug}#now` : '/pronto-intervento'}>cosa fare subito</a>.</p>
          ) : (
            <PostCards posts={posts} />
          )}
          {otherServices.length > 0 ? (
            <>
              <h3 className="group-title" style={{ marginTop: 'var(--s7)' }}>{service ? 'Altri servizi' : 'Per servizio'}</h3>
              <p className="related">
                {otherServices.map(item => <a key={item.slug} href={`${base}/servizio/${item.slug}`}>{item.name}</a>)}
              </p>
            </>
          ) : null}
          {others.length > 0 ? (
            <>
              <h3 className="group-title" style={{ marginTop: 'var(--s7)' }}>{category ? 'Altri argomenti' : 'Argomenti'}</h3>
              <p className="related">
                {others.map(item => <a key={item.slug} href={`${base}/categoria/${item.slug}`}>{item.name}</a>)}
              </p>
            </>
          ) : null}
        </div>
      </section>

    </SiteShell>
  );
}

/** One post. Its text is HTML written by the dashboard's own renderer (server/blog/body.py). */
export function Article({ post }) {
  const info = SECTIONS[post.section];
  const base = `/${info.path}`;
  const trade = post.trade ? URGENT.find(([href]) => href === `/servizi/${post.trade.slug}`) : null;
  return (
    <SiteShell page={PAGE}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldScript(postLd(post)) }} />
      <Breadcrumb items={[['/', 'Home'], [base, info.name], [postPath(post), post.title]]} />
      <section className="page-hero dark on-black" aria-labelledby="h-hero">
        <div className={post.cover ? 'wrap hero-grid' : 'wrap'}>
          <div>
            <h1 id="h-hero">{post.title}</h1>
            {post.excerpt ? <p className="lead">{post.excerpt}</p> : null}
            <p className="small" style={{ marginTop: 'var(--s4)' }}>
              <time dateTime={isoDay(post.published_at)}>{dayOf(post.published_at)}</time>
              {post.categories.map(item => (
                <span key={item.slug}> · <a href={`${base}/categoria/${item.slug}`}>{item.name}</a></span>
              ))}
            </p>
          </div>
          {post.cover ? <Picture picture={post.cover} eager /> : null}
        </div>
      </section>

      <section className="section post-body" aria-label={post.title}>
        <div className="wrap">
          <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
        </div>
      </section>

      {post.faq?.length ? (
        <section className="section" id="faq" aria-labelledby="h-faq">
          <div className="wrap">
            <h2 id="h-faq">Domande frequenti</h2>
            <div className="faq">
              {post.faq.map((row, index) => (
                <details key={row.question} open={index === 0}>
                  <summary>{row.question} <Icon name="caret-down" /></summary>
                  <div className="a"><p>{row.answer}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {trade ? (
        <section className="section" aria-labelledby="h-trade">
          <div className="wrap">
            <h2 id="h-trade">Ti serve un intervento?</h2>
            <p className="measure" style={{ marginTop: 'var(--s3)' }}>
              Mandiamo un tecnico a Milano e nei 133 comuni della provincia, giorno e notte.
            </p>
            <p className="related"><a href={trade[0]}>{trade[1]}: prezzi e come lavoriamo <Icon name="arrow-right" /></a></p>
          </div>
        </section>
      ) : null}

    </SiteShell>
  );
}
