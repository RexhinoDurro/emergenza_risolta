# Emergenza Risolta: website

Website of EMERGENZA RISOLTA SRL, pronto intervento in Milan and its province (emergenzarisolta.eu).
Built with Next.js 16 (App Router) and React 19. Every page is prerendered: `npm run build` writes plain files into `out/`.

## Run it

```
npm install
npm run dev        # http://localhost:3000, reloads as you edit
npm run build      # writes the finished site into out/
npm run preview    # serves out/ on http://localhost:4173
```

Node 20 or newer.

## Where things are

| Folder | What it holds |
|---|---|
| `app/` | The routes. `layout.jsx` loads the fonts, the icons and the stylesheet. `page.jsx` is the home page, `[...slug]/page.jsx` is every other page, `not-found.jsx` the 404. `sitemap.js` and `robots.js` write those two files. `site.css` is the whole stylesheet. |
| `components/` | The header, the footer and the bottom call bar as React components; their links are in `nav.js`. `SiteBehaviour.jsx` starts the scripts of `lib/enhance.js`. |
| `content/` | The words of the site. `home.html` is the home page, written by hand. `generate.js` builds every other page from `trades.js` (the nine trades), `extra.js`, `original.js`, `legal.js` and the photo map in `media.js`. |
| `lib/` | `site.js` reads the pages and builds each page's title, description and link preview. `enhance.js` adds the fee for the current hour, the town search, the form checks and the motion. |
| `public/` | Photos, films, logos, the ozone documents, the contact card. |
| `scripts/` | `brand-graphics.js` redraws the link-preview picture and the icons from the client's logos (needs Edge or Chrome, and ffmpeg). |
| `DESIGN.md` | The design system: colours, type, spacing, components. |

## How a page is made

1. `npm run generate` (it runs by itself before `dev` and `build`) writes `content/pages.json`: for each page its address, title, description, WhatsApp link and the HTML of its `<main>`.
2. Next turns each entry into a route and wraps it in the header, footer and bar.

To change the words of a page, edit the files in `content/` and run `npm run dev`. To change the header or the footer, edit `components/`.

Two things are deliberate:

- **Page content is HTML, not JSX.** The pages were written as HTML first, and the nine trade pages share one template. Next renders that HTML inside React components.
- **Links are plain `<a>` tags.** Each page loads as a document, so the small scripts in `lib/enhance.js` always start on a fresh page. The pages are static files, so this stays fast.

Fonts and icons are served from the site itself: nothing is requested from Google or any other third party.

## Addresses

Addresses have no trailing slash (`/servizi/idraulico`), as on the original site. `out/` holds `servizi/idraulico.html`: the host must serve it at the address without `.html`. Vercel, Netlify and Cloudflare Pages do this by themselves.

## Still open before launch

- The request forms are not connected to a server yet: they check the fields and stop.
- Cookie banner, the Accessibilità text and the English pages are not written.
- Places marked `class="todo"` in the content are facts the client has not confirmed.

The first commit of this repository is the site before Next.js, as plain HTML with its own generator.
