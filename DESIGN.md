The design decisions for emergenzarisolta.eu. Every page uses only what is on this page. Structural numbers (spacing, type scale, tap sizes, motion) come from `website-building/local-emergency-service/assets/tokens.json`; the values here are the ones that belong to this client. The same values are the CSS variables at the top of `public/assets/css/site.css`.

This direction is built from the company's own material (wordmark, black uniform, van lettering) and the research report, not from a gallery of other sites.

## The idea
The site looks like the company's van and uniform, not like a web template: black, white, one red, heavy semi-condensed lettering with the same forward slant as the word RISOLTA. Content sits on the page as tables, lists and sentences. Nothing floats in a card.

## Signature element
The heavy red italic of **RISOLTA** in the wordmark. It is used in exactly three places, so it stays a signature:
1. the wordmark itself;
2. the phone number, set in heavy italic wherever it is the main action;
3. the "Adesso" tag on the current fee row, a small slanted red label at the wordmark's angle (12°).

Nowhere else. No italic word inside headlines.

## Colour
Red is matched to the real logo file (`#C4161C`), not to the earlier estimate in the report.

| Role | Token | Hex | Measured contrast |
|---|---|---|---|
| Brand and action red | `--red` | `#C4161C` | white text 6.04:1 · on warm surface 5.50:1 |
| Action pressed | `--red-pressed` | `#9E1217` | white text 8.23:1 |
| Red on uniform black | `--red-on-black` | `#FF4A3D` | 5.79:1 on `#0E0E0E` |
| Ink | `--ink` | `#141414` | 18.42:1 on white · 16.78:1 on warm |
| Muted text | `--muted` | `#5A5550` | 7.37:1 on white · 6.71:1 on warm |
| Surface | `--surface` | `#FFFFFF` | |
| Warm alternate surface | `--surface-warm` | `#F6F4F1` | price and agreement band only |
| Uniform black | `--black` | `#0E0E0E` | white text 19.30:1 · grey `#B9B4AD` 9.37:1 |
| Divider | `--line` | `#D9D5CF` | decorative only (1.46:1) |
| Strong line | `--line-strong` | `#8C8780` | 3.56:1 on white · 3.25:1 on warm, for field borders |
| Warning | `--amber` | `#FFB020` | ink text 10.07:1 |
| Success | `--green` | `#1F7A3A` | 5.38:1 on white |

Rules:
- Red is for the wordmark, the call button, the phone number and the "Adesso" tag. No more than about 10% of any screen.
- Red is never the danger colour. Safety warnings use amber with ink text.
- Black is the uniform: header and footer only. No dark bands inside the page.
- One warm band per page, on the price and agreement block.
- Light theme only. No gradients, no tints, no shadows.
- WhatsApp is an ink outline, never green.

## Typography
| Role | Family | Weights | Used for |
|---|---|---|---|
| Display | Barlow Semi Condensed | 700, 800, 800 italic | headings, phone number, prices, button labels, problem rows |
| Text | Atkinson Hyperlegible Next | 400, 700 | body, forms, addresses, captions |

- Barlow Semi Condensed comes from road-sign and DIN lettering, reads on a van, fits long Italian words on a phone, and its italic echoes RISOLTA.
- Atkinson Hyperlegible Next is built for reading under stress; 0/O and 1/l/I are clearly different, which matters for numbers and addresses.
- Scale: phone 14 / 17 / 20 / 24 / 30 / 38, desktop 14 / 18 / 22 / 26 / 40 / 56. Phone number 30 to 36px.
- Headings sentence case, tight (line height 1.05), ink. No eyebrow labels, no all-caps.
- `font-variant-numeric: tabular-nums` on every number. Check the served files carry tabular figures before launch.
- **Every price and time is set in Barlow, also inside a sentence** (class `.fig`). Found while building: Atkinson's slashed zero makes "€ 50,00" look struck through at small sizes, which on a price reads as a crossed-out offer. Company numbers (P.IVA, REA, CAP) stay in Atkinson, where telling 0 from O is the point.
- Not used: Inter, Geist, Roboto, Space Grotesk, Instrument Serif, Fraunces, Manrope, Sora, Figtree, DM Sans, Plus Jakarta, Outfit, Bricolage Grotesque, Titillium Web (reads as an Italian government site).

## Spacing and shape
- Spacing scale 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96. Sections 48px apart on phones, 80px on desktop.
- Content width 1152px; text lines up to 65 characters.
- Radius 4px on buttons and fields, 2px on tags. No pills.
- Borders: 1px dividers inside lists, 2px on outlined controls, 3px on the current fee row.
- No shadows.

## Layout
- Left-aligned, never centred.
- First screen on desktop: the promise and call on the left, the problem list on the right in two equal columns, so calling and routing are both in view. The right column is real content, never an illustration.
- First screen on a phone: H1, one line, call, WhatsApp, the fee for this hour, and the top of the problem list peeking in.
- Sections are deliberately uneven: a wide two-column first screen, a banded table, a single sentence with a search field, a photo with a fact list, a plain list of questions.

## Fifth round: more punch (6 December 2026)
Rexhino asked for a more exciting look. What changed, and what it overrides above:
- **Black first screens.** The first screen of every page (`.dark`) is uniform black with white type, joined to the black header and the breadcrumb. This replaces "content sits on white, black only for header and footer". On the home page the layout is unchanged (Rexhino asked for it back the same day): promise and call on the left, problem list on the right, both on black.
- **Photo with a red block.** A photo in a black first screen has a solid red block offset behind it (6px on phones, 14px on desktop). This is the one exception to "no shadow".
- **Live tag: removed (6 December 2026).** The client asked for the green-dot "Rispondiamo adesso, giorno e notte" pill to go and for nothing like it ever again. The hours are said in plain words in the text instead.
- **Highlighted words.** In a black first screen, `.hl` sets words in `--red-on-black` italic ("prezzo fisso" on the home page). One phrase per page at most.
- **Red strip of figures** (home): 24/7 · 9 mestieri · 133 comuni · € 61, in Barlow 800 italic, white on `--red` (5.9:1).
- **Slanted red mark** (56 × 5px, the angle of RISOLTA) above section headings.
- **Closing section** (`.closing`): the night photo behind an 82% black layer, heading at 44px (80px on desktop), call and WhatsApp. On the home page, the trade pages, Servizi, Pronto intervento, Prezzi, Zone servite, Chi siamo, Ozono and Videoassistenza. This is the one place with text over a photo; the line "Immagine di sfondo generata con IA" stays visible.

## Components
Built as specified in `website-building/local-emergency-service/rules/components.md`. Client-specific choices:
- **Call button**: red fill, "Chiama" in 700 upright, the number in 800 italic. 56px (64px in the hero).
- **WhatsApp button**: 2px ink outline, "Scrivi su WhatsApp".
- **Problem rows**: problem in Barlow 700 at 20 to 22px, trade in 14px muted text, caret at the right.
- **Fee table**: VAT-included column in Barlow 800; the current row has the slanted "Adesso" tag and a 3px red left border.
- **Safety warning**: "!" in a 28px amber square, bold ink text.
- **Header** (changed 2026-12-09 at the client's request): black, sticky at the top while scrolling (phones and desktop), a thin bottom border. On the left the **lockup**: the round badge (`/assets/brand/logo-badge.png`) and the long logo standing **upright** (`/assets/brand/logo-long-upright-on-dark.svg`, written by `scripts/logo-upright.js`: the same letters, RISOLTA skewed back 12°, a straight strip in three equal parts), centred on one line; badge 40 px and logo 30 px on phones, 52/40 px from 1200 px, 46/34 px between 900 and 1199 px; under 360 px the badge steps aside. On the right a solid red **Chiama** button (icon and word, 48 px, 4 px corners, never a bare icon); from 1200 px it adds the number. No pulse or any other motion on it. Menu panel items each carry an icon.
- **Service cards** (2026-12-09, `card()` in `content/media.js`; home page "Nove mestieri, un numero." and "Serve un altro mestiere?" on trade pages): a white card with a 1 px border, the photo at 4:3 (fixed, no layout shift) with the trade's icon in a white chip on it, "Immagine generata con IA" across the foot of an AI picture, the name, one line of what it fixes, "Vedi il servizio", and one 48 px action: **Chiama** (red) for urgent trades, **Scrivici** (WhatsApp, outlined) for booked services. Two columns on phones, three from 600 px, four from 900 px. On hover the photo zooms 4% and the border darkens; the card does not lift.
- **Bottom bar** (phones, every public page, always on screen except while the keyboard is open): five tabs, icon above word: Chiama (red fill), WhatsApp, Servizi (`wrench`), Prezzi (`tag`), Contatti (`envelope-simple`). The current page's tab is red with `aria-current`. `components/BottomBar.jsx`; replaces the old two-button call bar.
- **Post cards** (`components/PostCards.jsx`): the one place with a card, because a post is a thing you open: 3:2 picture, kind (Blog or Guida, and the trade), title, date, "Leggi". The whole card is the link. A picture that fails to load leaves a plain frame.
- **Blog strip** (`components/BlogStrip.jsx`): up to 3 latest posts, on the home page ("Consigli e guide.", before the closing section) and on each trade page (that trade's posts, "Da leggere su questo problema.", before the questions). Shows nothing when there are no posts. Pages mark the spot with `<!--BLOG_STRIP-->` or `<!--BLOG_STRIP:slug-->`.
- **Footer**: black, link groups, then the company data.
- **Focus ring**: 3px ink (white on black), 2px offset.

## Icons
Phosphor Bold. Interface icons: phone, WhatsApp, warning, caret, menu, close, copy, check, map pin, arrow. Ink or white.

Icon chips (changed on 6 December 2026: the client asked for icons on link rows and explanations, for visitors aged 30 to 80 who get overwhelmed easily). Every problem row ("Perde acqua"), trade row and short explanation list ("Come lavoriamo", ozono, roles) carries one chip: a 40px square, 4px radius, `#FBE9E9` fill, the icon in red at 22px; on black, a translucent white fill and a white icon. One style everywhere, never a colour per item. Trade icons (`TRADE_ICON` in `content/media.js`): Idraulico `drop`, Elettricista `lightning`, Fabbro e serramenti `key`, Spurghi `toilet`, Cambio gomma `tire`, Disinfestazione `bug`, Climatizzazione `snowflake`, Carpenteria metallica `hammer`, Sgombero `truck`, Sanificazione a ozono `wind`, Videoassistenza `video-camera`. Explanation lists are `ul.points`: chip, bold title, one sentence.

## Imagery
Changed on 6 December 2026 at Rexhino's request: the photos and films of the live site are used, AI images included, so no page has an empty frame. Rules that stay: every AI image carries the visible line "Immagine generata con IA"; no AI image stands in for a named person or a customer; photos have 4px corners, no shadow, no overlay text; on phones the hero photo comes after the call button and the fee. Real photos from [[Asset Checklist]] replace the AI ones as they arrive. Helpers and the photo-to-page map are in `content/media.js`.

Added on 6 December 2026 with the first batch of new pictures: the generated pictures show the technicians with the long logo on the back of the jacket; one with a misspelled logo is not acceptable and goes back for a retake. A photo is never enlarged beyond its file. Where a slot's crop would cut the subject, the photo's `focus` in `media-manifest.json` sets the `object-position`; a first-screen photo whose subject runs across the whole width is marked `wide` and stays 3:2 on wide screens (`.hero-photo.wide-subject`).

## Motion
Changed on 6 December 2026 at Rexhino's request ("make it more exciting"). On top of the feedback motions in `website-building/local-emergency-service/rules/motion.md`:
- Switched off again on 6 December 2026: blocks rising in while scrolling, the call button ringing, the red block sliding out and the numbers counting up (`motion()` in `lib/enhance.js` is no longer called). Moving things put older visitors off, and the rule file forbids them. The live dot is gone with the live tag.
- Photo tiles zoom 6% on hover and their arrow moves 4px.
- With `prefers-reduced-motion: reduce` none of this runs.

## Logo
Keep the wordmark. Three lockups to produce: horizontal (header, vans, invoices), stacked (polo chest, Google profile), compact ER monogram (favicon, WhatsApp avatar, drawn by hand at 16, 32 and 180px). Clear space is the height of the R. No shadows, outlines or gradients.

**The long logo (2026-12-06).** Rexhino asked for the logo of the link-preview picture and the film end card to be the long logo printed on the back of the uniform, not the ER monogram. It is `public/assets/brand/logo-long-on-dark.svg`, written by `scripts/brand-graphics.js` and checked against the photo `real-spurghi-videoispezione`: both words slanted 12°, EMERGENZA in silver (the one gradient allowed), RISOLTA in the uniform's red `#E41C24` with a thin white keyline, and under them a straight green-white-red strip in three equal parts, as wide as the word. On the uniform the strip curves up at the right end; Rexhino asked for it straight, not warped at the end. The green and the keyline belong to this logo only: they are not page colours. The header uses this long logo since 6 December 2026 (the client asked for it); the footer has no logo, only the company name in its data line. The client's own artwork file replaces this drawing when it arrives ([[Asset Checklist]]).

**The badge (2026-12-06).** The client's second logo is the round badge: the house, seven coloured trade wedges, EMERGENZA RISOLTA, "PRONTO INTERVENTO H24", the tricolour and "SEMPRE AL TUO FIANCO" in a chrome ring. Rexhino calls it the badge logo or icon. It is the client's artwork and is used as it is, never redrawn or regenerated: `public/assets/brand/logo-badge.png` (320 × 320 px, the copy Rexhino sent; a larger file is needed for anything above 320 px). It is the same badge the technicians wear on the chest. So there are two logos: the badge where a round icon is wanted, the long logo where a wide one is. Rexhino chose the badge for the browser tab and the home-screen icons (`favicon-32.png`, `favicon-48.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`); the long logo stays on the link-preview picture and the film end card.

## Seventh round (9 December 2026): what the client changed, overriding the lines above
- **Header**: the lockup is larger (badge 40 px and long logo 32 px on phones, 60/52 px from 900 px). Next to the red **Chiama** button an **EN** button opens the page in English through Google Translate (`components/Translate.jsx`; nothing loads from Google until the tap). Every link now lives behind the **burger**, on phones and computers: an icon-only 48 px square whose name "Menu" is read out; on wide screens it opens a 26 rem panel under its right edge. The text links of the desktop header are gone.
- **Icon chips in colour**: each trade and each idea has its own colour, white icon on a solid 12 px rounded square, the same shape and size everywhere (the colour comes from the icon, in `app/site.css`, "Icon chips in colour"). Water blue `#1C6FD1`, power amber `#B86E00`, locks slate `#3D4652`, drains green `#2E7D32`, tyres violet `#6A4BB8`, pests orange `#C94F12`, cooling cyan `#0B7F96`, metalwork steel `#5E6875`, clearance brown `#8A5528`, ozone teal `#0F857E`, video magenta `#B3164F`; price green, invoice blue, a person answers violet, who comes amber. Red stays for calling and for "what to do now". This replaces "one style, never a colour per item".
- **No AI lines**: the client asked for every "Immagine generata con IA" line to go, on photos, cards, the closing section and blog pictures. Replacing the generated pictures with real photos stays the goal ([[Asset Checklist]]).
- **First screen of the home page**: the headline is "Nove mestieri, un numero." with "Sempre disponibili." on its own line in red, upright and heavier, over a short slanted red rule (`.h1-strong`). The lead is "Pronto intervento a Milano e provincia. Di notte risponde una persona, non una segreteria." The words "con l'uscita a prezzo fisso", the fee line under the buttons and the row of four facts are gone, so the buttons lead straight into "Cosa si è rotto?". The page title no longer says "prezzo fisso". On trade pages the fee line stays, and reads "Uscita: € …" (no "adesso").
- **Home page order**: the first screen with "Cosa si è rotto?", then "Nove mestieri, un numero." (cards), then "Come lavoriamo.", then the four figures, urgent or can wait, prices, where we go (with the map), check us, ozone, posts, questions, closing.
- **No "Siamo una SRL di Cernusco sul Naviglio"**: the check-us section is headed "Controllaci prima di chiamare."; the Chi siamo title, description and headline no longer say "SRL di Cernusco" or "con sede a Cernusco". The company data (name, address, VAT number, REA) stays in that section and in the footer: the law asks for it on a company website.
- **Map**: in "Veniamo a Milano…", a Google map centred on Cernusco sul Naviglio at zoom 10 (Milano and the province around it), 16 px corners, 16:10 on phones, a wide 21:8 strip on computers. It loads only when the visitor taps "Mostra la mappa" (a Google map sets Google cookies), with "Apri in Google Maps" always there; before that a drawn cover shows the pin and the place.
- **Ozone and odour treatment**: one dark panel with 16 px corners, the photo beside the words on wide screens: "Su appuntamento", the heading, the lead, five uses as outlined pills (odours, mould, bacteria and viruses, homes and offices, vehicles), the machine and the course as two facts, then "Scopri la sanificazione all'ozono" (white) and "Chiedi un appuntamento" on WhatsApp (outlined). The time before going back in stays out until the client gives one figure: the old site says 20 minutes in one place and 30 to 40 in another.

## Eighth round (9 December 2026, later the same day): overriding the seventh where they differ
- **Translate in place**: the "EN" button now translates the page where it is (Google's page translator, loaded only on the first tap; `components/Translate.jsx`). It turns into "IT", which gives the Italian back, also in place. The choice is kept in Google's own cookie, so the next page opens in English. Google's own bar is hidden. The logo, the number and the button carry `translate="no"`.
- **Icons**: one style on the whole site, Phosphor **Duotone** (regular strokes, round caps, a soft fill of the same colour at 30 %), drawn from the site's own sprite `public/icons.svg` (only the icons in use, written by `scripts/icons.js` from `@phosphor-icons/core` since 2026-12-20: the icon font held up every page); there is no more Bold. Icons in a chip sit on a **dark tile** (`#18181B`, a 1 px white border at 8 %, 12 px corners), never on a filled colour square. Each trade and each idea keeps its own bright colour on that tile (water `#5AA9FF`, power `#FFC24A`, locks `#D5DBE3`, drains `#5BD47A`, tyres `#B9A3FF`, pests `#FF8F57`, cooling `#4FD6EC`, metalwork `#B0BAC6`, clearance `#E3AE78`, ozone `#43D1C6`, video `#FF78AC`, what to do now `#FF6B5E`).
- **"Cosa si è rotto?"** is a grid of twelve dark tiles (`.broke-grid`): 2 columns on phones (2 × 6), 3 from 600 px, 4 from 900 px, 6 from 1200 px (two rows of six). Twelve fills every row.
- **"Nove mestieri, un numero."** has a twelfth card, "Non sai chi serve?" (a dark frame with the question mark, "Tutti i servizi", "Scrivici" on WhatsApp), so the grid has no empty slot at 2, 3 or 4 columns. The separate "Tutti i servizi" link under the grid is gone.
- **"Controllaci prima di chiamare." is removed** from the home page. The company data stays in the footer, as the law asks. The footer line saying some images are made with AI is gone too.
- **Map**: a real, movable OpenStreetMap map, shown straight away (it sets no tracking cookies; a Google map would need consent before loading), around Cernusco sul Naviglio with Milano in view, credited "© OpenStreetMap", with "Apri in Google Maps" beside it. No drawn cover any more.
- **Ozone**: the uses are six small dark tiles with coloured icons (odours, mould, bacteria and viruses, homes and offices, vehicles, fabrics and upholstery), 2 × 3 on phones and 3 × 2 on wide screens.
- **Logo**: the lockup grows where there is room: 46/38 px from 600 px, 68/60 px from 900 px (header 92 px tall). Phones keep 40/32 px: the header is full at 375 px.
- **No white strip** between the closing section and the footer: they meet with a hairline.

## Ninth round (9 December 2026, evening): overriding the eighth where they differ
- **No pricing section on the home page** ("Paghi da € 61 a € 122…"): the prices stay on the Prezzi page and on every trade page.
- **"Cosa si è rotto?"** has left the black first screen: it is its own white section right after it. Twelve light tiles (white, 1 px border, 14 px corners, a soft shadow on hover): the icon on its tint, the problem, the trade. 2 / 3 / 4 / 6 columns, every row full. The gas warning stays under it.
- **Icons, third pass**: Phosphor Duotone everywhere; a chip is a soft tint of the icon's own colour (12 % on white, 16 % on black), never a heavy or dark fill. Google's palette: water and invoice blue `#1A73E8`, power amber `#C26401`, locks and "other" grey `#5F6368`, drains and price green `#188038`, tyres violet `#8430CE`, pests orange `#C5530A`, cooling cyan `#0B7D8C`, metalwork `#546E7A`, clearance brown `#8D4E1F`, ozone teal `#00796B`, video magenta `#C2185B`, what to do now red `#C5221F`; on black the light shade of each.
- **"Nove mestieri, un numero."** shows exactly the nine trades: borderless cards, the photo with 14 px corners and nothing on it, the trade's icon next to its name, one line, then a red "Chiama" and "Vedi il servizio". 3 × 3 from 600 px; on phones two columns with the ninth card across both. The ozone and video cards and "Non sai chi serve?" are gone from the grid.
- **Videoassistenza** has its own section after "Come lavoriamo": full width, the picture to the left edge, the words with room on the right on a warm ground (kind, heading, lead, three numbered steps, the "not for emergencies" note, "Richiedi la videoassistenza" and WhatsApp). Stacked on phones.
- **Map, third pass**: a live, movable map in a Google-like style: MapLibre GL (npm `maplibre-gl` 6.21, BSD licence) with OpenFreeMap's "Liberty" style (free, no account, no tracking cookies), centred on Cernusco sul Naviglio with Milano and the province in view, place names in Italian, a red pin labelled "Cernusco sul Naviglio", zoom buttons, the credit folded behind its (i). One finger scrolls the page on a phone (two move the map); the wheel scrolls the page on a computer (Ctrl + wheel zooms). The library loads only when the map comes near the screen (`liveMap()` in `lib/enhance.js`); its worker file is copied to `public/vendor/` before every build (`scripts/copy-vendor.js`, not committed). Without JavaScript, or if the map cannot start, an OpenStreetMap frame takes its place.

## Tenth round (9 December 2026, night)
- **"Come funziona" closes every page** (`components/HowItWorks.jsx`, in `SiteShell`): a black band (`#1F2227`) before the footer, three steps with drawings (Chiami o scrivi · Ti diciamo chi mandiamo · Il problema si risolve), Chiama and WhatsApp, and the 2D brand film beside them (`public/assets/video/come-funziona-2d-it.mp4`, from Media Production/incoming/films, silent, 34 s, starts only when asked). It replaces the old photo closing section on every page and the blog pages' closing.
- **Instruction drawings** (`content/pictos.js`): one hand-drawn SVG set on a 120 grid, 3 px round strokes in the text colour, one accent each, a red "no" sign for what not to do, a green tick for what is done. Service pages show "Mentre aspetti…" as numbered cards with a drawing each (one column on phones, up to three on wide screens) and "Dalla chiamata alla fattura" as five steps with a drawing each. The mapping step → drawing is `STEP_PICTOS` and `FLOW_PICTOS`; a new step needs its drawing added there.
- **The blog section is on every page** except the legal ones and News: where a page does not place it, it closes the page's content. With posts it shows the newest three (by service on a service page). With none, it shows three "cosa fare subito" guide cards made from the service pages' own first step, with their drawings, linking to the steps.
- **Services are the blog's own categories**: every service has `/blog/servizio/<service>` and `/guide/servizio/<service>` (kept out of Google while empty), and the lists link "Per servizio" to the services that have posts.

## Eleventh round (9 December 2026, late night): the blog laid out as Tolatiles', overriding the tenth where they differ
- **No stand-in cards**: the blog section shows only real posts. With none (or when the dashboard does not answer) it is not shown at all; the three "cosa fare subito" guide cards are gone.
- **List** (`/blog`, `/guide`, by category, by service): the black header with the lead and the red Chiama button; under it a bar of topics (Tutti, then the services and categories that have posts) as rounded chips, the current one black, sticky under the site header; then the cards on the warm ground, three per row on wide screens.
- **Cards** (`components/PostCards.jsx`): 14 px corners, no border, a light shadow that grows on hover (no movement); the picture 16:9; the services and categories as small blue tags with a tag icon; the title in Barlow (two lines at most), two lines of summary, the date and the minutes to read, then "Leggi l'articolo" above a hairline.
- **Article**: the black header holds the topics (translucent chips), the title, the lead, the date, the minutes to read and "Emergenza Risolta"; the cover sits over the header's bottom edge, 16:9 with 14 px corners. Below, the text (larger, 1.65 line height) beside a sticky help card (Chiama, WhatsApp) and the company's address; then the questions, a pale blue call-to-action box (Chiama, WhatsApp, the service page), sharing by WhatsApp and email (no other networks), and related posts as small cards with their picture.
- **Inside the text**: pictures at a third, half, three quarters or the full width of the text (chosen in the dashboard), 10 px corners; YouTube and Vimeo films in their players at 16:9, in the providers' no-cookie modes.

## Twelfth round (19 December 2026): Google Ads landing pages
Asked for in the Google Ads review of 18 December 2026 (every ad landed on the full site: 84 links, about 13 phone screens, no short form).
- **One page per service** at `/lp/<service>` (20 pages: the nine trades, apertura auto, the nine pest services, sanificazione a ozono), written by `content/landing.js` from the service pages' own words. Hidden from Google (noindex, out of the sitemap) and from the menu: only the ads link there. Point each ad group's final URL at its page, with `utm_campaign` and auto-tagging (gclid) on.
- **Shell** (`components/LandingShell.jsx`): the black header with the lockup (not a link) and Chiama with the number from 600 px; no burger, no EN, no blog, no "Come funziona". Footer: the company data, Privacy and Cookie only. On phones a bar with Chiama (red) and WhatsApp stays on screen.
- **Order**: first screen (the service page's headline, lead, Chiama, WhatsApp, "Non puoi parlare? Ti richiamiamo noi", the fee for this hour, the photo) · three points with icon chips · what we fix (rows, no links) · the call-back form (name, phone, town, what happened, privacy) · the price band · while you wait · call or write again.
- **Leads**: the form is `data-request="annuncio"` with the service in `data-ad-group`; `lib/enhance.js` adds `utm_*` and Google's click id from the address. The dashboard files it in Richieste as "Google Ads · <service>"; forms elsewhere on the site stay "Sito web".

## Thirteenth round (19 December 2026): Sanificazione e disinfestazione

The owner asked for the ozone page and the nine pest-control pages to be one group, under the services, in the menu, with one ad landing page for the campaign and tracking per ad group.

- **Addresses.** One hub, `/servizi/sanificazione-disinfestazione` (the trade "disinfestazione", renamed "Sanificazione e disinfestazione"; its slug stays, it is the dashboard's trade). Under it the nine pest pages (`/servizi/sanificazione-disinfestazione/<pest>`) and the ozone page (`…/sanificazione-ozono`). The old addresses (`/sanificazione-ozono`, `/servizi/disinfestazione`, `/servizi/disinfestazione/<pest>`) redirect for good (`next.config.mjs`); old links in the content are moved in one place (`moved()` in `content/generate.js`). The English twins keep their addresses.
- **Not "pest control by ozone".** The client's brief of 17 December holds: ozone is never offered against rodents, insects or mites. The group shares a hub; each page keeps saying what it does. On the ozone page this removed what the brief forbids: "Fino al 99,9%", "non lascia residui chimici", the re-entry minutes, and "L’ozono a supporto della disinfestazione" (mites, insects, rodents).
- **Hub order** (phone first): the first screen; then "Cosa ti serve? Scegli il tuo caso." with the ten services as short rows (photo, name, one line), so the visitor finds theirs at the second screen instead of the fourth; then while you wait, urgent or can wait, the price band, how it goes, who comes, the work, where we go, questions, other trades. "Dicci cosa vedi" and "Di cosa ci occupiamo" are gone from the hub: the list of services does their job.
- **Ozone page order:** first screen · what it is for, and "Serve altro se" (pests, leaks, mould: where to go instead) · how it goes in four steps, the safety note and the two photos side by side · price and appointment (the band, with Richiedi and WhatsApp) · where it is used · the machine, who uses it and the documents as short rows (small picture, title, text, PDF) · questions · "Insetti o topi? Serve la disinfestazione." with the nine pest pages. "Quattro cose da sapere" and "Cosa elimina" are gone (they repeated the steps and the list above). About 15 phone screens before, under 12 now, footer included.
- **Menu.** The burger has the group as one folding line, "Sanificazione e disinfestazione", which opens in place to "Tutti i servizi", the nine pests and ozone; "Vespe, topi, insetti" leads to the hub. The footer has a column for the group.
- **Ads.** One landing page for the campaign, `/lp/sanificazione-disinfestazione?servizio=<ad group>`: the server picks the ad group's headline, list, safety steps and WhatsApp text, and the form sends the ad group's name; the dashboard shows "Google Ads · Vespe e calabroni". The other trades keep their own `/lp/<service>`.

## Fourteenth round (19 December 2026): the Sanificazione e disinfestazione pages, short structure and photographs

Asked for by Rexhino: the pages had no clear structure and scrolled for 15 phone screens; the 3D pictures had to go **on these pages only**. The home page and the other eight trades keep their films and their layout.

- **One question per section, each answered once** (`content/pest-page.js`): first screen · three promises (slim strip) · "Cosa vedi? Scegli il tuo caso." · the price band · what we do, with a photo · while you wait · questions · other pests. Before, the same cases were listed three times (urgent, dicci cosa vedi, di cosa ci occupiamo) and the price was told three times. On the wasp page "while you wait" comes straight after the first screen: there somebody can get hurt.
- **The case row is the action**: red "Chiama" for what is urgent, "Foto" (WhatsApp, the case already written) for what can wait. On wide screens two columns, "Urgente: chiama" and "Può aspettare: basta una foto"; on phones one list.
- **Hub**: the ten services as rows with icons instead of 3D thumbnails (mouse, cockroach, ant, mosquito and wasp drawn in the Phosphor Duotone manner, `ANIMALS` in `content/media.js`), and three photographed jobs.
- **Photographs match the page's own pest.** First screen `svc-<slug>-4-ai`, work section `svc-<slug>-5-ai` (a close-up of the same job). Without `-ai`: licensed stock (Pexels), a stand-in until the client has its own: fleas and woodworm. Never another company's logo in frame, never a 3D frame, never ozone beside insects or rodents.
- **Out**: the town search (the area is in the questions), general blog posts (only posts about that very service show), "Dalla chiamata alla fattura" (the "Come funziona" band says it), the second price text.

## Fifteenth round (19 December 2026): home page order, new address

Asked for by Rexhino; the address comes from the client, with the company register extract.

- **"Cosa si è rotto?" is gone from the home page**: "Nove mestieri, un numero." does the same job. Its one safety line (smell of gas or burning: 112) stays, under the service cards.
- **Order**: first screen · nove mestieri · ozone · where we come, with the address · come lavoriamo · the rest as before.
- **New registered office: Via Gaetano Negri 8, 20123 Milano**, in the footer, contacts, company data, privacy page, blog, the data for Google and the contact card.
- **The map is a picture first** (`public/assets/maps/sede-wide.webp`, `sede-phone.webp`: MapLibre, OpenFreeMap "Liberty", no 3D buildings or shops, centred on 45.46524, 9.1842). The address is plain text. The movable map loads only on "Muovi la mappa". On a throttled phone the map was there after about 5 s and 2.4 MB; now under 0.6 s and under 80 KB. A new address needs new pictures.

## Sixteenth round (19 December 2026): tyre change is gone

Asked for by Rexhino: the company no longer offers tyre change; Sgombero takes its place in the grid.

- **Eight trades**, so every "nove mestieri" is "otto mestieri" ("eight trades" in English). Apertura auto stays what it was, a service outside the count.
- **Gone**: the service page, its English twin, its ad page, its places in the menus, footer, forms, job list, emergency guide, its photos and films. The old addresses redirect for good (`next.config.mjs`): `/servizi/cambio-gomma` and `/lp/cambio-gomma` to `/servizi`, `/en/services/tyre-change` to `/en/services`.
- **Home grid**: Sgombero is the fifth card, where tyre change was. Four columns from 900 px, two below, so no slot is empty. The phone menu's "Gomma forata" is now "Casa o cantina da svuotare".
- **Films cut, not remade.** `home-hero-it.mp4` goes from the sink straight to the air conditioner (11.8 s, was 13.8). `emergenza-risolta-16x9-it.mp4` and `come-funziona-2d-it.mp4` lose the "Nove mestieri." seconds with the tyre tile and keep "Un numero." (31.1 s, was 34). The sources in Media Production still hold the old cut: do the same there before the next export.
- **Apertura auto** had the tyre photo; it now has `svc-apertura-auto-v1-ai`, a crop of it with the technician and the car and no wheel: a stand-in until there is a photo of a car being opened.

## Seventeenth round (19 December 2026): the ad landing pages, second version

Asked for by Rexhino: the `/lp/` pages had "a bad ui"; make them as good as the pest-control pages, after research. Only the nine landing pages change (and the ten versions of the Sanificazione e disinfestazione one); the service pages stay.

- **One red action at a time.** The first phone screen had three "Chiama" (header, hero, bar). Now the big button is alone; the bar, and on wide screens the header's button, come when it has scrolled away (`html.lp-past`, `lib/enhance.js`). Without scripts the bar is always there.
- **Order:** photo, headline, the fee of this hour, call, WhatsApp, "Ti richiamiamo noi" / three promises / the visitor's case / price / the work / while you wait / questions / call-back form. Where somebody can get hurt (wasps) the safety steps come before the cases.
- **The case is the button** (`.case`, as on the pest pages): urgent ones call, the others open WhatsApp with the case already written. Grey icons, so red means "Chiama" only. Which row does what: `HOW` in `content/landing.js`.
- **Price early, in steps.** The fee table with "Adesso" on the current hours, beside what happens: the technician looks, says the price, you decide.
- **Calmer pages** for what is booked or planned: Sgombero says survey and quote first, ozone has its four steps, neither shows the fee of this hour up top.
- **Form: three fields** (town is now part of the free box), on a white card beside the company's name, VAT number and address.
- **Light:** the header badge is a small WebP here, and phones take the middle-size photo instead of the full one.
- **No reviews**: the company has none yet. When there are real ones they go under the first screen's buttons.

## Eighteenth round (19 December 2026): ready to replace the old site

- **Car battery is back** (`content/batteria.js`): service page in Italian and English and `/lp/batteria-auto`. Fixed price, written as in the running ad: "Avviamento: 70 € + IVA (85,40 € IVA inclusa)". Like Apertura auto it is outside the count of eight trades. Words and photographs from the old site.
- **The cookie question is one slim row** (`components/CookieBar.jsx`), directly above the sticky contact bar, at the foot of the screen where there is none. "Rifiuta" and "Accetta" are the same size, white with a black border: red stays for calling. Whenever a phone number, a WhatsApp button, a form's button or the keyboard would meet it, it steps aside and comes back after.
- **No colour or size of the rest changes.** The same two buttons are on the cookie page, where the current choice is filled in black.

## Nineteenth round (20 December 2026): what the SEO audit asked of the code

Asked for by Rexhino after the SEO audit of the test site. No colour, word or layout changes for the visitor, except where noted.

- **Icons from a sprite.** The Phosphor icon font (183 KB of CSS and a 161 KB font, both holding up the first paint) is gone. `scripts/icons.js` writes `public/icons.svg` with only the icons in use and turns every icon into an inline `<svg><use>`; the duotone back layer keeps its 25 % opacity. The drawn animal icons keep their own stroke rule (`.ic svg.ph:not(.ph-duotone)`). First paint on a phone: about 2.1 s → 0.9 s (Lighthouse, simulated).
- **Header badge** is the 204 px WebP (17 KB) instead of the 186 KB PNG.
- **The first-screen film** does not start by itself on a phone that asked to save data or is on 2G/3G: the still stays, a tap plays it.
- **First-screen photos load at once** on Zone servite and Chi siamo (they waited, lazily, and were the slowest part of those pages).
- **`<html lang="en">`** on the English pages.
- **Kept out of Google until finished**: accessibility statement, news, reviews (README, "Kept out of Google").
- **"Modulo non ancora collegato"** is no longer in the HTML of a form that is connected (`NEXT_PUBLIC_REQUESTS_URL` set at build), so Google never reads it.
- **Blog**: no page is written at build time (a build without the dashboard used to break every later post); the service tag of a post links only to a service the site still has (no more `/blog/servizio/cambio-gomma`); lists with fewer than three posts stay out of Google.
- **Titles and descriptions**: the site name only where the title fits 60 characters; the descriptions' closing line is "Uscita da € 61,00 IVA inclusa." (it was 104 characters long and pushed most of them past what Google shows).
- **Data for Google**: one business with an `@id`, its logo and picture; every service names it as provider, with the call-out fee (€ 61–122 VAT included) where it applies and the € 85,40 jump start on Batteria auto; the ozone page has its service and breadcrumb; posts name the business, with its logo, as publisher. JSON-LD now really escapes "<".


## 27 December 2026: the video ads

- **Sixteen vertical films with sound** (`content/ads-video.js`, the one list): a row to swipe on the home page (`#video`), and each film on its service page and ad page. The boiler film is only on the home page: there is no boiler page. Every row of more than one film, on the home, service and ad pages, moves on slowly by itself and goes round without an end, with no arrows and no bar (asked for on 27 December). It stands still while a film plays, under the mouse or a finger, for the keyboard, out of view, and for who asked for less motion.
- **A tap plays the film in the card itself**, over its cover, with sound and the browser's controls: no window over the page. One film at a time: another film, or the card going out of view, stops it and its cover is back. The round play button is in the middle of the cover, the length in the corner.
- **Nothing of a film loads before a tap**; phones get the files in `video/phone/`. The films are not in git: they are on the server in `~/emergenza-videos/web` and must be copied into `public/assets/video/` before a build in a fresh clone. A film whose files are missing is left out.
- **Speed**: notes and indentation leave the pages' HTML in the build, small pictures no longer list the big copies, and the still picture of "Come funziona" and the bold italic font are no longer fetched ahead.

## Battery page, new facts from the client (30 December 2026)

- **Jump-start by the hour** (`content/batteria.js`): 70, 100 or 120 € + VAT, in the look of the call-out fee table, with the row of this hour marked. The starting price reads "Avviamento: da 70 € + IVA (85,40 € IVA inclusa)", on the service page and on `/lp/batteria-auto`.
- **Service page only**: the client's headline, and the section "Collaborazioni e convenzioni" for businesses. No new styles.
