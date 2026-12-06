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
      {picture.is_ai ? <figcaption><span className="ai-note">Immagine generata con IA</span></figcaption> : null}
    </figure>
  );
}

/* Call and WhatsApp, as at the end of the trade pages, without a photo behind. */
function Closing({ title, lead }) {
  return (
    <section className="closing on-black" aria-labelledby="h-closing">
      <div className="wrap">
        <h2 id="h-closing">{title}</h2>
        <p className="lead">{lead}</p>
        <div className="actions">
          <a className="btn btn-call btn-xl" href={TEL_HREF}><Icon name="phone" /><span className="verb">Chiama</span> <span className="num">{TEL_SHOWN}</span></a>
          <a className="btn btn-wa" href={WA}><Icon name="whatsapp-logo" />Scrivi su WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

/** /blog, /guide, and the page of one category in either. */
export function PostList({ section, posts, categories, category }) {
  const info = SECTIONS[section];
  const base = `/${info.path}`;
  const others = (categories ?? []).filter(item => item[section] > 0 && item.slug !== category?.slug);
  const crumbs = category
    ? [['/', 'Home'], [base, info.name], [`${base}/categoria/${category.slug}`, category.name]]
    : [['/', 'Home'], [base, info.name]];
  return (
    <SiteShell page={PAGE}>
      <Breadcrumb items={crumbs} />
      <section className="page-hero dark on-black" aria-labelledby="h-hero">
        <div className="wrap">
          <h1 id="h-hero">{category ? category.name : info.h1}</h1>
          <p className="lead">{category ? (category.description || `${info.name} sull’argomento ${category.name}.`) : info.lead}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="h-list">
        <div className="wrap">
          <h2 id="h-list" className="vh">{category ? `${info.name}: ${category.name}` : info.name}</h2>
          {posts === null ? (
            <p className="measure">In questo momento non riesco a mostrare gli articoli. Riprova tra qualche minuto, oppure chiamaci: <a href={TEL_HREF}>{TEL_SHOWN}</a>.</p>
          ) : posts.length === 0 ? (
            <p className="measure">{info.empty} Intanto, se hai un guasto adesso, guarda <a href="/pronto-intervento">cosa fare subito</a>.</p>
          ) : (
            <PostCards posts={posts} />
          )}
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

      <Closing title="Hai un guasto adesso?" lead="Chiama: risponde una persona, giorno e notte." />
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

      <Closing title="Giorno e notte, 7 giorni su 7." lead="Di notte risponde una persona, non una segreteria." />
    </SiteShell>
  );
}
