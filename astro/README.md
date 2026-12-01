# Astro labs

The Hebrew object lab lives at `/labs/object-lab/`, with entry points `#objects`, `#gs`, `#properties`, `#ef`, and `#navigation`. Its Astro source is under `astro/src/pages/`; that directory maps to `/labs/`.

Use Node 24 and the site's existing Ruby/Bundler setup.

- Run `npm ci`, then `npm run serve` from the repository root to preview the combined site.
- Run `npm run dev:astro` for live editing of Astro lessons.
- Run `npm run build` to generate the combined `_site/` output.

Astro builds into the generated `labs/` directory. Jekyll copies its files into `_site/labs/` and excludes the `astro/` source. GitHub Pages must use **GitHub Actions** as the publishing source so the workflow can build both parts. The workflow passes the public origin and base path to Astro before building Jekyll.

## Object lab checks

- `node --test tests/object-lab.test.mjs` checks the bounded teaching models and the real downloadable snippet.
- After the combined build, `npx playwright test tests/object-lab.spec.js tests/sequence-navigation.spec.js --workers=4` checks the browser exercises and existing course route.
- `dotnet run --project tests/fixtures/object-lab-ef/ObjectLabCheck.csproj` verifies the illustrated behavior against C# and SQLite/EF Core. It uses an in-memory connection, applies a fixture migration, and never touches a course database.
- Build with `PAGES_BASE=/preview` and inspect `/preview/labs/object-lab/` when changing paths. Restore a normal build afterward.

The `gs` template is read from `cs/gs.snippet` at build time. Interactive editors expand known templates; they do not evaluate arbitrary C#. Progress is browser-local and optional. The lab adds no graded submission, accounts, or changes to the Razor companion project.
