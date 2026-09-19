# doneazasange.ro — Codex project

Responsive, dependency-free website prototype for FDBS. Open `index.html` directly or serve this folder with any static web server.

The Romanian approved copy is implemented in the interface. HU/EN routing/content fields are represented in `cms-schema.json`; Romanian, Hungarian and English are published together.

## Content architecture

- Donation eligibility and process
- Searchable FAQ
- National donation-centre directory with diacritic-insensitive search, geolocation sorting, interactive markers and Google Maps handoff
- Proiecte actuale: eligibility-criteria project and Donorium
- Fixed historical gallery timeline with deterministic daily rotation
- Consent-gated analytics hooks
- SEO metadata, accessible navigation and responsive header/footer

Centre contact details and unconfirmed donor schedules intentionally remain editable CMS fields.

## Continue in Codex

Open this folder as the workspace/project root. Codex will automatically read `AGENTS.md`, which contains the durable content rules, file map, FAQ workflow, image-pool workflow and verification expectations.

### Update FAQs

Request or apply FAQ changes directly in `faq-data.js`. The site no longer depends on an Excel refresh step. `FAQ-site-updated.xlsx` remains in the repository only as a historical archive; the older workbook and refresh scripts are retained as legacy reference material.

### Update daily image pools

1. Add or remove approved photographs from the relevant pool folder.
2. Run `refresh-image-pools.cmd`.
3. Refresh the website.

### Search metadata and public centre directory

Run `node generate-seo.cjs` after editing published pages, `data.js`, `app.js`, or FAQ content and before publishing. It updates the embedded JSON-LD, `centre.json`, and `sitemap.xml` from the current source without changing visible copy. Commit `.seo-state.json` with these generated files so unchanged pages retain their sitemap dates. Do not deploy the generator or `.seo-state.json`.

`centre.json` contains 48 current public centre records with source page URLs, original schedules, contacts, notes and the schedule date displayed by the site when available. Its generation date is not a claim that a centre was contacted or verified. Incomplete hours are retained as text and omitted from structured opening-hour specifications. Centres are independent directory entries, not departments of FDBS.

Published languages are Romanian, Hungarian and English. Maintain translated URL variants and reciprocal hreflang together.

## English version
- The user requested the English version in September 2026. Maintain the 64 English routes under `en/` alongside Romanian and Hungarian.
- Translation source: `i18n/en.json`; generated browser dictionary: `i18n/en.js`; shared runtime: `locale.js`.
- Run `node generate-en.cjs` with Playwright available, then `node generate-seo.cjs` before publishing. Run `node verify-en.cjs` for route and interaction checks.
- Preserve official centre names, street addresses, medical values and original documents. English download labels identify Romanian source documents.
- Publish `en/`, `i18n/en.js`, the shared runtime and generated metadata. Do not publish source JSON, generators, tests or `.seo-state.json`.
