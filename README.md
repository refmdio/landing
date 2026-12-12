# RefMD Landing Page (`refmd.io`)

Static landing page for [RefMD](https://github.com/refmdio/refmd), deployed to Cloudflare Pages at `https://refmd.io`.

## Structure

- `index.html` — Semantic HTML5 landing page with Open Graph, Twitter Card, and JSON-LD structured data (`Organization`, `WebSite`, `SoftwareApplication`, `FAQPage`)
- `styles.css` — Light/dark design system aligned with RefMD's IBM Plex Sans + monochrome palette
- `app.js` — Interactive workspace preview switcher, theme/language toggles, and clipboard helpers
- `assets/` — Brand icons and Open Graph social card (`refmd-social-card.png`)
- `robots.txt`, `sitemap.xml`, `site.webmanifest`, `_headers` — Search indexing and Cloudflare Pages headers

## Local Preview

```sh
python3 -m http.server 8080
```
