# akucera.eu

Personal site of Antonín Kučera. Static Astro + Tailwind CSS v4, deployed to GitHub Pages on every push to `main` (`.github/workflows/deploy.yml`).

## Commands

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Dev server (see `AGENTS.md` for background mode) |
| `npm run build`   | Build to `./dist/`                          |
| `npm run preview` | Preview the build                           |

## Structure

- `src/data/content.ts` holds all copy for both languages (`contentEN`, `contentCS`) and the list of talks. Edit text here, not in components.
- `src/components/Home.astro` is the single homepage body. `src/pages/index.astro` (English), `src/pages/cs/index.astro` (Czech) and `src/pages/en/index.astro` (legacy URL, canonical to `/`) only pass the language.
- `src/components/Speaking.astro` renders the talks chart and table, sorted by date; talk counts per year are computed from the data.
- `src/components/SubstackArticles.astro` reads the Substack RSS feed at build time, newest first, with a static fallback list. The English page hides Czech posts (`writing.hideCzechPosts`): the feed has one language for the whole blog, so a post counts as Czech when its title contains Czech diacritics. The Czech page shows all posts.
- `src/pages/antonin-kucera-data-strategist-head-of-bi.astro` is the long bio page (English only).

## Languages

English lives at `/`, Czech at `/cs/`. The `hreflang` tags in `src/layouts/Layout.astro` follow that mapping.

## Design

Editorial look, chosen to stand apart from generic dark tech templates and to put the "data-informed, not data-driven" message first:

- Light paper background, ink text and one accent color (cobalt `#1F3FAE`). No gradients, glows or emoji.
- Newsreader (serif) for headings, Inter for text, JetBrains Mono for dates and labels.
- Tokens live in `src/styles/global.css` (`@theme`): `paper`, `ink`, `ink-soft`, `muted`, `line`, `field`, `accent`. Use them as Tailwind classes (`bg-paper`, `text-accent`), never raw slate or indigo classes.
