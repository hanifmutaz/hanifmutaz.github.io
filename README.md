# HM Engineering V3 — Hybrid / DM Sans

This package is a deployable implementation of the approved full HTML mockup, retaining its layout and client-side interactivity. It does **not** overwrite any original `projects/`, `lab/`, `notes/`, or `img/` files in the user's GitHub repo; those can remain as legacy sources during migration.

## Preview

Open `index.html` in Chrome, or run `python -m http.server 8000` and browse to `http://localhost:8000/`.

## Deploy to the existing GitHub Pages repo

1. Back up or commit your current repository.
2. Copy the package's `index.html`, `assets/`, `.nojekyll`, `robots.txt`, `sitemap.xml`, and `404.html` into the **root** of `hanifmutaz.github.io`.
3. Preserve existing `projects/`, `lab/`, `notes/`, and `img/` directories. They are not needed by the new hash-router but contain original content and certificate assets for later migration.
4. `git add index.html assets .nojekyll robots.txt sitemap.xml 404.html && git commit -m "feat: redesign HM Engineering portfolio V3" && git push origin master`
5. In GitHub Settings > Pages, ensure branch deployment uses `master` and `/ (root)`; if existing workflows are configured, follow your current deployment setup instead.

## Implemented

- Visual identity matched to the approved Hybrid V3 mockup (DM Sans, cyan, graphite, responsive styling).
- Navigation, search (Ctrl/Cmd+K), featured projects, 14 project case study previews, four labs, journal, About, contact and 4 functional browser-side developer tools.
- Share metadata, favicon, sitemap and robots.txt.

## Content requiring owner's review before publishing

- Replace illustrative screenshots and demo numbers with cleared screenshots or approved anonymized images. Do NOT publish ConMas server details, credentials, operator identities or private company information.
- Verify every technical claim, project status and job chronology. The notes are marked as drafts.
- Complete About education dates, certifications' issuers / dates, and public LinkedIn / email links, where authorized.
- Review whether internal/private repository links should be public.

## Project files

- `index.html`: semantic HTML shell and SEO metadata.
- `assets/site.css`: original visual style + accessibility polish.
- `assets/site.js`: interactive project content and hash routing.
- `assets/favicon.svg`: HM monogram.

No build step, API key, database, npm or production backend is needed. Google Fonts requires network access for the DM Sans webfont; fallback font appears offline.
