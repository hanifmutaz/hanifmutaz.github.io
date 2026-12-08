# HM Engineering — Hanif Mu'taz

Personal engineering portfolio: manufacturing dashboards, ConMas i-Reporter integration, preventive maintenance and internal tools.
Live site: https://hanifmutaz.github.io/

## How it works

- `index.html` + `assets/site.js` + `assets/site.css`: single-page app with a hash router (`#/projects`, `#/project/<id>`, `#/lab`, `#/tools`, `#/about`, `#/contact`). No build step, no dependencies.
- `assets/i18n.js`: English / Indonesian content and UI strings.
- `p/<id>/index.html`: plain, crawlable case-study pages generated from the same data (for search engines and link previews). `sitemap.xml` lists them.
- `projects/`, `lab/`, `notes/`: small redirect stubs for URLs of the previous site version.
- `assets/projects/`: sanitized project screenshots. `assets/certs/`: certificate images (WebP).

## Editing content

1. Edit the data arrays (`projects`, `labs`, ...) in `assets/site.js` and the EN/ID overrides in `assets/i18n.js`.
2. Regenerate the static pages and sitemap: `node tools/build-static.mjs` (Node 18+).
3. Syntax check: `node --check assets/site.js && node --check assets/i18n.js`.
4. Contact page: set `CONTACT.email` / `CONTACT.linkedin` in `assets/site.js` to show those cards.
5. The Journal is hidden until real articles exist (the `notes` data and page code are still in `site.js`).

## Publishing rules for screenshots

Everything in this repository is public. Before adding a screenshot, check it at full resolution: no production figures, no credentials or internal addresses, no identifiable people, and company permission for logos and data. Blur numbers, not just the surrounding area.
