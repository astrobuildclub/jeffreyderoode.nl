# Jeffrey de Roode

Repo: [`mieras/jeffreyderoode.nl`](https://github.com/mieras/jeffreyderoode.nl) · Bedrijf: MIERAS

## Stack

- Astro 7, statisch, zonder CMS. Node 22 (zie `.nvmrc`), minimaal 22.23.4.
- Tailwind 3 via PostCSS: `postcss.config.mjs`, `tailwind.config.mjs` en `src/styles/tailwind.css`.
- GSAP voor animaties, Swiper voor de carrousels.
- Projecten staan als Markdown in `src/content/projects/`, met het schema in `src/content.config.ts`.
- De filmlijst komt tijdens de build uit een Google Apps Script (`src/components/FilmList.astro`).

## Lokaal draaien

```bash
npm ci
npm run dev
```

## Deploy

### Branches

| Branch | Deploy | URL |
|---|---|---|
| `main` | Productie | https://jeffreyderoode.nl |
| `staging` | Branch deploy (goedgekeurde features, nog niet live) | https://staging--jdr2024.netlify.app |
| PR's | Deploy preview | link in de PR |

Features gaan via een PR naar `staging`. Naar `main` alleen gebundelde releases (PR `staging → main`) en hotfixes. Commits met alleen documentatie (`*.md` in de root, `.github/`) starten geen build; Markdown-content in `src/content/` wel. Zie `~/Code/_standards/DEPLOY.md`.

Netlify: team All This, site [`jdr2024`](https://app.netlify.com/projects/jdr2024).
