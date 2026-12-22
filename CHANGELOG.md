# Changelog

Alle noemenswaardige wijzigingen aan dit project. Nieuwste bovenaan.
Format gebaseerd op [Keep a Changelog](https://keepachangelog.com/nl/1.1.0/).

Categorieën: **Toegevoegd**, **Gewijzigd**, **Opgelost**, **Verwijderd**, **Beveiliging**, **Onderhoud**.

Eerdere wijzigingen (vóór oktober 2026) staan alleen in de git-geschiedenis.

## [Unreleased]

### Gewijzigd
- Credits in de footer: "website by mieras.xyz" in plaats van "design + development allthis.digital".
- Repo verhuisd van `astrobuildclub` naar `mieras`; links en bedrijf in README, `AGENTS.md` en `package.json` bijgewerkt.
- Deploy-workflow volgens `_standards/DEPLOY.md`: features via PR naar `staging` (branch deploy op `staging--jdr2024.netlify.app`), gebundelde releases naar `main`. Branch protection op `staging`.
- `netlify.toml`: geen build bij commits met alleen documentatie (`*.md` in de root, `.github/`). Markdown-content in `src/content/` start wel een build.
- `netlify.toml`: de regel voor het overslaan van builds vergelijkt nu ook met `HEAD^`, zodat een release niet ongemerkt wordt overgeslagen. Buildcommando is `npm ci && npm run build`.

### Beveiliging
- Van 37 naar 4 `npm audit`-meldingen, geen kritieke of hoge meer. De 4 (gemiddeld) zitten in `svgo` binnen Astro en hebben nog geen fix binnen Astro 7.

### Onderhoud
- Astro 5 → 7. Content collection via `src/content.config.ts` met de glob-loader. `compressHTML: true` houdt de oude omgang met spaties.
- `cssTarget` ingesteld, zodat de responsive layout ook op iOS 15.4 tot en met 16.3 blijft werken.
- Tailwind 3 draait rechtstreeks via PostCSS; `@astrojs/tailwind` ondersteunt Astro 6 en hoger niet.
- Filmposters zonder vaste hoogte, zodat Astro ze niet bijsnijdt.
- Kleine updates: autoprefixer, gsap, prettier en prettier-plugin-tailwindcss.
- Ongebruikte pakketten verwijderd: motion, solid-js, scramble-text, shiki, postcss-value-parser.
- `.github/dependabot.yml`: wekelijkse updates naar `staging`, gegroepeerd (Astro, minor/patch).
- `AGENTS.md`, `CLAUDE.md` en `CHANGELOG.md` toegevoegd; secties voor stack, lokaal draaien en deploy in `README.md`.
