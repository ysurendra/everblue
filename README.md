# Everblu website (static)

Built from the "Everblu – Sitemap & IA" design canvas. Plain HTML/CSS/JS, no framework.

Pages: index.html (Home), about.html (About Us), contact.html.

## Edit and rebuild
- Home and Contact are assembled from `src/pages/*.html` + `src/sections/*.html` + `src/partials/*.html`.
  After editing anything in `src/`, run: `python3 build.py`
- about.html is standalone (edit it directly).
- Styles: `css/base.css` (shell: nav, menu, WhatsApp button) + one CSS file per section. Scripts: `js/shell.js` + one per section.
- Each page scrolls inside `.ev-scroll` (not the window); scroll animations depend on this.

## Preview
Open index.html in a browser, or run `python3 -m http.server 8000` in this folder and visit http://localhost:8000

## Still needed from the client (placeholders on the site)
[WHATSAPP NUMBER], [PHONE NUMBER], [ADDRESS], [BUSINESS HOURS], [RESPONSE TIME], WhatsApp link (wa.me/<number>),
social links (Instagram/LinkedIn/Facebook), Privacy/Terms pages, hero storyboard animation (H1 uses a placeholder image),
licence numbers / "XX" figures on About, form service endpoint (`FORM_ENDPOINT` in js/contact.js; until then forms open an email to sales@everblu.in).
# everblue
