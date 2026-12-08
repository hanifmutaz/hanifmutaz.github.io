# HM Engineering V3: Portfolio content and release audit

Audit date: 8 December 2026. Source baseline: GitHub `hanifmutaz/hanifmutaz.github.io` at commit `bab0f21` (matched `assets/site.js`, `assets/site.css`, and `assets/i18n.js` by blob SHA). This patch does **not** change `index.html`, project screenshot files, or the four application repositories.

## Confirmed project status

| Project | Source repository | Publication status | Evidence and caveats |
| --- | --- | --- | --- |
| PM Monitoring Web | `hanifmutaz/MonitoringPMReskin` | Used operationally, confirmed by portfolio owner | Source includes PM Part/Line, ConMas read-only sync, maintenance schedules, inventory and access controls. No independently verified savings figures. |
| Production Dashboard, Production Department | `hanifmutaz/Production-Dashboard-PD` | Used operationally, confirmed by portfolio owner | Source includes line monitoring, multi-site scope, production report rules, Stop Time and exports. No independently verified production data accuracy or financial benefits. |
| Production Dashboard, Section Molding | `hanifmutaz/Dashboard-Productions-Molding` | Used operationally, confirmed by portfolio owner | Source includes machine KPIs, iPad kiosk, data quality and testing. Physical-device UAT and measured impact not supplied. |
| iPad Asset Management | `hanifmutaz/assetIpad` | In development, confirmed by portfolio owner | Source includes device lifecycle, role scope, configuration and credential access. Not presented as live or production deployed. |

## Content changes

- Moved reviewed project content initialization before language state is captured so switching `EN > ID > EN` does not revert to older, incomplete project descriptions.
- Refined both language datasets, aligning problem, approach, scope and features with the project repositories. Project source content and operational status are kept distinct.
- Added project status on cards and case studies. The role pill no longer attributes individual end-to-end ownership that the owner has not yet confirmed.
- Replaced About education placeholder with **Universitas Bani Saleh, Teknik Informatika** based on previously supplied personal information. Kept employment status and exact dates unspecified.
- Linked certificate cards to the existing public image files already in the repository. Certificate title-to-image pairing should be visually reviewed before final publication.
- Reset persistent header/footer text on route render, and fixed translated category filter activation.
- Kept HTML routes, screenshot names and the Hybrid V3 design unchanged.

## Explicit publication constraints

- Only sanitized screenshots may be used; the existing 12 project images are not replaced or altered by this patch. Sanitization does not guarantee clearance; review the published image pixels and company permission requirements.
- Do not show private IP addresses, credentials, line-level confidential totals, real asset serials or identifiable employees without authorization.
- No numerical cycle time reductions, financial savings, user counts, machine coverage or performance improvements are asserted without recorded evidence.
- The portfolio owner's experience and repository authorship do not, by themselves, prove sole authorship of every component. Individual roles remain to be confirmed.

## Still needed for a complete publication

- Confirm individual project contributions (frontend, API, database, data mapping, testing, deployment and collaboration) for all four projects.
- Confirm exact employment/KKP label and employment timeline, graduation/study dates and any remaining education details if they should appear publicly.
- Supply sanitized screenshots of the **iPad Asset Management** application if they can be published.
- Verify the existing certificates correspond to their image labels; review all sanitized images for residual private content.
- Supply approved email / LinkedIn URL and non-sensitive impact evidence where available.
- Review the legacy `/projects/*.html` and `/lab/*.html` pages for duplicate content and outdated presentation; later route them to V3 case studies as appropriate.
- Review root README, sitemap, SEO metadata and end-to-end mobile/browser behavior in a separate release pass.

## Validation completed for this patch

- `node --check` on `assets/site.js` and `assets/i18n.js`.
- Node.js VM test for featured-project ordering, EN-ID-EN round trips, status, project detail rendering, About institution and certificate asset references.
- `git diff --check` and clean `git apply --check`/`git apply` on a separate baseline copy.

These checks do not establish that the deployed GitHub Pages interface passes a full browser UI or accessibility audit.
