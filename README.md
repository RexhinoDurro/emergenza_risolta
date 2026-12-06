# Emergenza Risolta: website

Website of EMERGENZA RISOLTA SRL, pronto intervento in Milan and its province (emergenzarisolta.eu).

This first version is a static site: plain HTML, CSS and a little JavaScript, no framework.

- `site/` is the site as it is served. `site/index.html` (the home page) is written by hand and holds the shared header and footer.
- `build/build.js` writes every other page from the content in `build/*.js`. Run `node build/build.js`; it needs nothing installed.
- `DESIGN.md` is the design system: colours, type, spacing, components.

To look at it: `python -m http.server 4173 --directory site`, then open http://localhost:4173.
