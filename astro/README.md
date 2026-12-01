# Astro labs

Yesodot currently has no Astro lessons. When you add a lesson, put its Markdown or MDX page under `astro/src/pages/`. That directory maps to `/labs/`.

Use Node 24 and the site's existing Ruby/Bundler setup.

- Run `npm ci`, then `npm run serve` from the repository root to preview the combined site.
- Run `npm run dev:astro` for live editing of Astro lessons.
- Run `npm run build` to generate the combined `_site/` output.

Astro builds into the generated `labs/` directory. Jekyll copies its files into `_site/labs/` and excludes the `astro/` source. GitHub Pages must use **GitHub Actions** as the publishing source so the workflow can build both parts. The workflow passes the public origin and base path to Astro before building Jekyll.
