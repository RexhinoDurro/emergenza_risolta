/* Blog pictures at the size they are shown (speed, 2026-12-22). The dashboard keeps each one 1920 px wide, up to 1 MB;
   the site's own resizer (/_next/image, next.config.mjs) makes smaller copies the first time somebody asks and keeps
   them. Only for the dashboard's pictures over https: any other address is used as it is. */
const HOSTS = [process.env.NEXT_PUBLIC_REQUESTS_URL, process.env.BLOG_API_ORIGIN].flatMap(value => {
  try { const url = new URL(value); return url.protocol === 'https:' ? [url.host] : []; } catch { return []; }
});
/* must be widths and a quality next.config.mjs allows */
const WIDTHS = [384, 640, 828, 1200, 1920];
const QUALITY = 65;

function ours(src) {
  try {
    const url = new URL(src);
    return url.protocol === 'https:' && HOSTS.includes(url.host) && url.pathname.startsWith('/media/') && /\.(webp|jpe?g|png|avif)$/i.test(url.pathname);
  } catch { return false; }
}
const at = (src, width) => `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${QUALITY}`;

/* { src, srcSet, sizes } for an <img>; `sizes` says how wide it is shown */
export function blogPicture(src, sizes, width) {
  if (!ours(src)) return { src };
  const widths = WIDTHS.filter((w, index) => !width || w <= width || WIDTHS[index - 1] < width);
  return { src: at(src, 828), srcSet: widths.map(w => `${at(src, w)} ${w}w`).join(', '), sizes };
}

/* the pictures inside a post's text, which is HTML from the dashboard */
export const blogHtml = html => String(html ?? '').replace(/<img\b([^>]*?)\ssrc="([^"]+)"([^>]*)>/g, (all, before, src, after) => {
  if (/\ssrcset=/i.test(all) || !ours(src)) return all;
  const picture = blogPicture(src, '(min-width: 1000px) 720px, 100vw');
  const attr = value => value.replace(/&/g, '&amp;');
  return `<img${before} src="${attr(picture.src)}" srcset="${attr(picture.srcSet)}" sizes="${picture.sizes}"${after}>`;
});
