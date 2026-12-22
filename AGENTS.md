# AGENTS.md: jeffreyderoode.nl

Instructies voor AI-agents (Claude Code, Cursor, Codex) en ontwikkelaars die aan dit project werken.
Lees eerst `README.md` voor context en `CHANGELOG.md` voor recente wijzigingen.

## Project
- Klant: Jeffrey de Roode · Bedrijf: MIERAS · SLA: TODO
- Stack: Astro 7, Tailwind 3 (via `postcss.config.mjs`), geen CMS, statisch, Node 22 (zie `.nvmrc`)

## Werkwijze
- Werk nooit direct op `main`. Branch vanaf `staging` → PR naar `staging` → deploy preview → merge. Naar `main` alleen gebundelde releases en hotfixes, volgens `~/Code/_standards/DEPLOY.md` (elke productiedeploy kost Netlify-credits).
- Branchnamen: `feat/…`, `fix/…`, `chore/…`, `docs/…`.
- Commit nooit `.env`-bestanden of tokens. Nieuwe variabelen: naam toevoegen aan `.env.example` en de README.
- Variabelen met `PUBLIC_` komen in de browser terecht: nooit voor tokens.

## Documentatie bijhouden (verplicht)
- Elke wijziging die je commit: voeg een regel toe onder `## [Unreleased]` in `CHANGELOG.md`.
- Bij een release (`staging → main`): zet `[Unreleased]` om naar een datumkop.
- Verandert setup, env, stack of deploy? Werk `README.md` bij.

## Conventies
- Moderne CSS: custom properties, OKLCH-kleuren, logical properties, container queries waar zinvol.
- Toegankelijkheid: WCAG 2.2 AA. Semantische HTML, focus-states, `prefers-reduced-motion` respecteren.
- AVG: geen tracking of third-party embeds zonder consent.
- SEO en AI readiness (meta, JSON-LD, sitemap, robots, `llms.txt`) volgens `~/Code/_standards/SEO.md`.

## Projectspecifiek
- `compressHTML: true` in `astro.config.mjs` laten staan: met de standaard van Astro 7 plakken de titels in de marquee aan elkaar.
- `cssTarget` in `astro.config.mjs` laten staan: zonder die regel valt de responsive layout weg op iOS 16.3 en ouder.
- Filmposters (`ProjectItem.astro`) alleen een `width` geven: met een `height` erbij snijdt Astro ze bij.
- `FilmList.astro` haalt de films tijdens de build op bij een Google Apps Script. Mislukt dat, dan slaagt de build met een lege lijst. Controleer elke preview op de filmlijst.
- Projecten staan als Markdown in `src/content/projects/`. Een wijziging daar start wel een Netlify-build (zie `ignore` in `netlify.toml`).
- De Netlify-site heet `jdr2024` (de oude site `jeffreyderoode` is uit 2024 en niet meer gekoppeld).
