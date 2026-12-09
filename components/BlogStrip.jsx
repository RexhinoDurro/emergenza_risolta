import PostCards from './PostCards';
import Icon from './Icon';
import P from '@/content/pictos';
import TRADES from '@/content/trades';
import { listPosts } from '@/lib/blog';

/* The blog section (2026-12-09: on the home page, on every trade page and at the foot of the other pages).
   With posts: the three newest (on a trade page, the newest about that trade). Until there are posts, or when the
   dashboard does not answer: three short "cosa fare subito" guides made from the trade pages' own steps, each with
   its drawing, so the section is never empty and says nothing the site does not already say. */
const PROBLEM = {
  idraulico: 'Perde acqua', elettricista: 'Salta la corrente', 'fabbro-serramenti': 'Chiuso fuori casa',
  spurghi: 'WC o scarico intasato', 'cambio-gomma': 'Gomma forata', disinfestazione: 'Vespe, topi, insetti',
  climatizzazione: 'Il condizionatore perde', 'carpenteria-metallica': 'Cancello o ringhiera pericolanti', sgombero: 'Prima di uno sgombero',
};
const FIRST = ['idraulico', 'elettricista', 'fabbro-serramenti', 'spurghi'];

function Guides({ trade }) {
  const picks = [...FIRST, ...TRADES.map(t => t.slug)].filter((s, i, all) => s !== trade && all.indexOf(s) === i && PROBLEM[s]).slice(0, 3);
  return (
    <ul className="guide-cards">
      {picks.map(slug => {
        const t = TRADES.find(x => x.slug === slug);
        const pic = (P.STEP_PICTOS[slug] || [])[0] || 'chiami-scrivi';
        return (
          <li key={slug}>
            <a className="guide-card" href={`/servizi/${slug}#now`}>
              <span className="guide-pic" dangerouslySetInnerHTML={{ __html: P.picto(pic) }} />
              <span className="guide-text">
                <span className="post-kind">Guida rapida · {t.name}</span>
                <span className="guide-title">{PROBLEM[slug]}: cosa fare subito</span>
                <span className="guide-step">{t.steps[0]}</span>
                <span className="post-read">Leggi i passi <Icon name="arrow-right" /></span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default async function BlogStrip({ trade }) {
  const posts = ((await listPosts({ trade, limit: 3 })) || []).slice(0, 3);
  const id = `h-blog${trade ? '-' + trade : ''}`;
  const withPosts = posts.length > 0;
  return (
    <section className="section blog-strip" aria-labelledby={id}>
      <div className="wrap">
        <h2 id={id}>{withPosts ? (trade ? 'Da leggere su questo problema.' : 'Consigli e guide.') : 'Cosa fare subito, mentre aspetti.'}</h2>
        {withPosts ? <PostCards posts={posts} /> : <Guides trade={trade} />}
        <p className="booked">
          {withPosts ? <><a href="/blog">Tutti gli articoli</a> · <a href="/guide">Tutte le guide</a></> : <a href="/pronto-intervento">Tutte le istruzioni per le urgenze</a>}
        </p>
      </div>
    </section>
  );
}
