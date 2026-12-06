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
- **Live tag.** "Rispondiamo adesso, giorno e notte" with a green dot (`#3DDC84`), above the heading on every page whose first button is the call.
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
- **Header**: black, reversed wordmark (white EMERGENZA, `#FF4A3D` RISOLTA), number in the header on desktop.
- **Footer**: black, link groups, then the company data.
- **Focus ring**: 3px ink (white on black), 2px offset.

## Icons
Phosphor Bold. Interface icons: phone, WhatsApp, warning, caret, menu, close, copy, check, map pin, arrow. Ink or white.

Service icons, home page only (asked for by Rexhino on 6 December 2026, for quick access by trade): one per service in the "Sai già chi ti serve?" list. Idraulico `drop`, Elettricista `lightning`, Fabbro e serramenti `key`, Spurghi `toilet`, Cambio gomma `tire`, Disinfestazione `bug`, Climatizzazione `snowflake`, Carpenteria metallica `hammer`, Sgombero `truck`, Sanificazione a ozono `wind`, Videoassistenza `video-camera`. Ink, 26px, beside the name, on a hairline row. No tile, no circle, no colour per service: that is what kept the old site's coloured trade marks looking generated, and those stay retired. Problem rows ("Perde acqua") stay text only.

## Imagery
Changed on 6 December 2026 at Rexhino's request: the photos and films of the live site are used, AI images included, so no page has an empty frame. Rules that stay: every AI image carries the visible line "Immagine generata con IA"; no AI image stands in for a named person or a customer; photos have 4px corners, no shadow, no overlay text; on phones the hero photo comes after the call button and the fee. Real photos from [[Asset Checklist]] replace the AI ones as they arrive. Helpers and the photo-to-page map are in `content/media.js`.

Added on 6 December 2026 with the first batch of new pictures: the generated pictures show the technicians with the long logo on the back of the jacket; one with a misspelled logo is not acceptable and goes back for a retake. A photo is never enlarged beyond its file. Where a slot's crop would cut the subject, the photo's `focus` in `media-manifest.json` sets the `object-position`; a first-screen photo whose subject runs across the whole width is marked `wide` and stays 3:2 on wide screens (`.hero-photo.wide-subject`).

## Motion
Changed on 6 December 2026 at Rexhino's request ("make it more exciting"). On top of the feedback motions in `website-building/local-emergency-service/rules/motion.md`:
- Below the first screen, blocks rise in (18px, 500ms) as they enter the screen. Only with JavaScript, only for elements that start below the screen, so nothing is hidden without the script.
- The live dot beats three times, the call button in a black first screen rings twice, the red block slides out from behind the first photo. All stop within five seconds.
- The two whole numbers in the red strip (9, 133) count up once.
- Photo tiles zoom 6% on hover and their arrow moves 4px.
- With `prefers-reduced-motion: reduce` none of this runs.

## Logo
Keep the wordmark. Three lockups to produce: horizontal (header, vans, invoices), stacked (polo chest, Google profile), compact ER monogram (favicon, WhatsApp avatar, drawn by hand at 16, 32 and 180px). Clear space is the height of the R. No shadows, outlines or gradients.

**The long logo (2026-12-06).** Rexhino asked for the logo of the link-preview picture and the film end card to be the long logo printed on the back of the uniform, not the ER monogram. It is `public/assets/brand/logo-long-on-dark.svg`, written by `scripts/brand-graphics.js` and checked against the photo `real-spurghi-videoispezione`: both words slanted 12°, EMERGENZA in silver (the one gradient allowed), RISOLTA in the uniform's red `#E41C24` with a thin white keyline, and under them a straight green-white-red strip in three equal parts, as wide as the word. On the uniform the strip curves up at the right end; Rexhino asked for it straight, not warped at the end. The green and the keyline belong to this logo only: they are not page colours. The header and footer still use the flat wordmark until Rexhino says otherwise. The client's own artwork file replaces this drawing when it arrives ([[Asset Checklist]]).

**The badge (2026-12-06).** The client's second logo is the round badge: the house, seven coloured trade wedges, EMERGENZA RISOLTA, "PRONTO INTERVENTO H24", the tricolour and "SEMPRE AL TUO FIANCO" in a chrome ring. Rexhino calls it the badge logo or icon. It is the client's artwork and is used as it is, never redrawn or regenerated: `public/assets/brand/logo-badge.png` (320 × 320 px, the copy Rexhino sent; a larger file is needed for anything above 320 px). It is the same badge the technicians wear on the chest. So there are two logos: the badge where a round icon is wanted, the long logo where a wide one is. Rexhino chose the badge for the browser tab and the home-screen icons (`favicon-32.png`, `favicon-48.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`); the long logo stays on the link-preview picture and the film end card.
