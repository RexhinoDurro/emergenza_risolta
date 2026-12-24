# Emergenza Risolta: website

Website of EMERGENZA RISOLTA SRL, pronto intervento in Milan and its province (emergenzarisolta.eu).
Built with Next.js 16 (App Router) and React 19. It runs as a Next.js server (`npm run build`, then `npm start`). The 26 content pages are prerendered at build time; the blog and the guides come from the dashboard and are rebuilt while the site runs, at most once a minute.

## Run it

```
npm install
npm run dev        # http://localhost:3000, reloads as you edit
npm run build      # builds the site into .next/
npm start          # runs the built site (npm run preview: the same on http://localhost:4173)
```

Node 20 or newer.

## Where things are

| Folder | What it holds |
|---|---|
| `app/` | The routes. `layout.jsx` loads the fonts and the stylesheet and sets the page's language (`it`, or `en` under `/en`, from `proxy.js`). `page.jsx` is the home page, `[...slug]/page.jsx` is every other page, `not-found.jsx` the 404. `sitemap.js` and `robots.js` write those two files. `site.css` is the whole stylesheet. |
| `components/` | The header, the footer and the bottom call bar as React components; their links are in `nav.js`. `SiteBehaviour.jsx` starts the scripts of `lib/enhance.js`. |
| `content/` | The words of the site. `home.html` is the home page, written by hand. `generate.js` builds every other page from `trades.js` (the eight trades), `extra.js`, `original.js`, `legal.js` and the photo map in `media.js`. |
| `lib/` | `site.js` reads the pages and builds each page's title, description and link preview. `enhance.js` adds the fee for the current hour, the town search, the form checks and the motion. |
| `public/` | Photos, films, logos, the ozone documents, the contact card. |
| `scripts/` | `brand-graphics.js` redraws the link-preview picture and the icons from the client's logos (needs Edge or Chrome, and ffmpeg). `icons.js` (last step of `npm run generate`) writes `public/icons.svg`, the sprite of the Phosphor icons the pages use. `test-addresses.js` checks every old address, the sitemap and what Google reads. |
| `DESIGN.md` | The design system: colours, type, spacing, components. |

## Google Ads landing pages

`/lp/<service>` (for example `/lp/idraulico`, `/lp/apertura-auto`): one short page per service for the ads, with no menu and a short call-back form (name, phone, one free box). They are written by `content/landing.js`, shown in `components/LandingShell.jsx`, kept out of Google and out of the menu. A request sent from one reaches the dashboard's Richieste as "Google Ads · <service>". See DESIGN.md, twelfth and seventeenth rounds.

The Sanificazione e disinfestazione campaign has one page for all its ad groups: `/lp/sanificazione-disinfestazione?servizio=<ad group>`, where the ad group is `derattizzazione`, `blatte-scarafaggi`, `formiche-insetti-striscianti`, `insetti-volanti`, `vespe-calabroni`, `cimici-dei-letti`, `pulci-zecche-acari`, `tarli-derrate`, `muffe-ozono` or `sanificazione-ozono` (none: the whole group). The server shows that ad group's headline and list (`app/lp/sanificazione-disinfestazione/page.jsx`) and the request reaches Richieste as "Google Ads · <that service>". The old `/lp/<pest>` addresses redirect there, keeping Google's click id. See DESIGN.md, thirteenth round.

## Blog and guides

Posts are written, scheduled and published in the dashboard (repository `emergenza-risolta-app`, its Blog section). This site reads the live ones from the dashboard's public API:

| Address | Page |
|---|---|
| `/blog`, `/guide` | the live posts of each section, newest first, and their categories |
| `/blog/<slug>`, `/guide/<slug>` | one post: its picture, text, questions and the link to its service page |
| `/blog/categoria/<slug>`, `/guide/categoria/<slug>` | the posts of one category |
| `/blog/servizio/<trade>`, `/guide/servizio/<trade>` | the posts about one service |

Nothing of the blog is written at build time: every page is made on its first visit, so a post published after the build answers at once. A category or service list with fewer than three posts (`MIN_LIST_POSTS`) is kept out of Google and the sitemap.

The code is `lib/blog.js` (reading the API), `lib/blog-routes.js` (the routes of a section) and `components/Blog.jsx` (the pages). Each page is cached and rebuilt at most once a minute, so a post planned for 9:00 is on the site by 9:01, and the same goes for `sitemap.xml`. The text of a post arrives as HTML written by the dashboard (`server/blog/body.py`), which escapes every word; the site prints it as it is.

`BLOG_API_ORIGIN` says where the dashboard's API answers, as seen from this site's server (default `http://localhost:8000`). If it does not answer, the blog pages say so and the build still works.

## How a page is made

1. `npm run generate` (it runs by itself before `dev` and `build`) writes `content/pages.json`: for each page its address, title, description, WhatsApp link and the HTML of its `<main>`.
2. Next turns each entry into a route and wraps it in the header, footer and bar.

To change the words of a page, edit the files in `content/` and run `npm run dev`. To change the header or the footer, edit `components/`.

Two things are deliberate:

- **Page content is HTML, not JSX.** The pages were written as HTML first, and the nine trade pages share one template. Next renders that HTML inside React components.
- **Links are plain `<a>` tags.** Each page loads as a document, so the small scripts in `lib/enhance.js` always start on a fresh page. The pages are static files, so this stays fast.

Fonts and icons are served from the site itself: nothing is requested from Google or any other third party. The icons are one SVG sprite, `public/icons.svg?v=<version>`, built from `@phosphor-icons/core` with only the icons in use (about 50 KB, loaded after the page; the old icon font held up the first paint).

**Kept out of Google** (`NOINDEX` in `content/generate.js`, and their English twins): `/accessibilita`, `/news`, `/recensioni`, until they have their content. Take a page out of the set, and out of `HELD` in `scripts/test-addresses.js`, to index it again. The landing pages `/lp/*` are always out.

**Titles** end with " | Emergenza Risolta" only when the whole title still fits 60 characters; a longer one keeps its own words whole.

## Addresses

Addresses have no trailing slash (`/servizi/idraulico`), as on the original site.

Until 2026-12-06 the site was a static export (`out/`, plain files on any static host). The blog needs a running server, so the host must now run Node (`npm start`); see the dashboard's build plan.

## Variables

No address of ours is written in the code: set these on the host. "Build" means the site must be built again after a change; "start" means a restart is enough.

| Variable | What it is | Read at |
| --- | --- | --- |
| `SITE_ORIGIN` | The site's own public address, for canonical links, sitemap, robots.txt, link previews, contact card. Default `https://emergenzarisolta.eu` | build |
| `NEXT_PUBLIC_REQUESTS_URL` | Where the forms go: `<dashboard>/api/public/requests/`. The cookie-free statistics go to `stats/` beside it | build |
| `BLOG_API_ORIGIN` | The dashboard's address for the blog and the guides, as seen from this server. Default `http://localhost:8000` | build and start |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | Google tag, `AW-…`. Empty: no Ads tag, nothing sent to Google Ads; no cookie question when GA4 is off too | build |
| `NEXT_PUBLIC_GA4_ID` | Google Analytics 4, `G-…`. Loaded only after "Accetta"; the cookie question and the cookie page then name it. Empty: no GA4 | build |
| `NEXT_PUBLIC_ADS_LABEL_CALL`, `NEXT_PUBLIC_ADS_LABEL_WHATSAPP`, `NEXT_PUBLIC_ADS_LABEL_FORM` | The label of each conversion (the part after the `/` in `send_to`). Empty: that conversion is not sent | build |
| `ADS_LP_FORWARD` | `on`: visits to `/servizi/<slug>` with gclid, gbraid or wbraid go to the landing page (302, query kept). Anything else: off | start |

## Addresses of the old site

`npm run test:addresses` (after `npm run build`) asks for the 46 addresses of the old site's sitemap, the contact card and the ozone documents, with the ad bridge off and on, and fails on anything but 200 or a redirect listed in `scripts/test-addresses.js`. Against a running site: `npm run test:addresses -- https://emergenzarisolta.eu` (add `--bridge` when the bridge is on there).

## Still open before launch

- The request forms of Contatti and Videoassistenza become a job in the dashboard's queue when `NEXT_PUBLIC_REQUESTS_URL` is set (the dashboard's `/api/public/requests/`; locally `http://localhost:8000/api/public/requests/` in `.env.local`, which git ignores). Without it they check the fields and stop, and say so. The dashboard accepts them only from the addresses in its `PUBLIC_FORM_ORIGINS`. Photos chosen in the form are not sent yet: the job says so and the office asks for them on WhatsApp. The careers, newsletter and review forms are not connected yet.
- The Accessibilità text is not written. The cookie page (19 December 2026) and the privacy page wait for the legal adviser; the privacy page does not mention Google Ads yet.
- Places marked `class="todo"` in the content are facts the client has not confirmed.

The first commit of this repository is the site before Next.js, as plain HTML with its own generator.
