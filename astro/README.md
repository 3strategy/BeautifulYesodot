# Astro labs

The Hebrew object lab lives at `/labs/object-lab/`, with entry points `#objects`, `#gs`, `#properties`, `#ef`, and `#navigation`. Its Astro source is under `astro/src/pages/`; that directory maps to `/labs/`.

Use Node 24 and the site's existing Ruby/Bundler setup.

- Run `npm ci`, then `npm run serve` from the repository root to preview the combined site.
- Run `npm run dev:astro` for live editing of Astro lessons.
- Run `npm run build` to generate the combined `_site/` output.

Astro builds into the generated `labs/` directory. Jekyll wraps lessons marked with `main[data-lab-lesson]` in its shared base layout, including the navbar, course selector, search, and footer, and publishes them in `_site/labs/`. Astro-only development retains its standalone header. The `astro/` source is excluded from the published site. GitHub Pages must use **GitHub Actions** as the publishing source so the workflow can build both parts. The workflow passes the public origin and base path to Astro before building Jekyll.

Lessons declare their course with `data-menu-set` and may supply a plain `data-title` for headings with visual line breaks. Keep lesson styles scoped to their own wrapper so they do not restyle the shared navbar. The generator preserves Astro scripts and styles without running Liquid over the generated lesson content.

## Object lab checks

- `node --test tests/object-lab.test.mjs` checks the bounded teaching models and the real downloadable snippet.
- After the combined build, `npx playwright test tests/object-lab.spec.js tests/astro-navigation.spec.js tests/sequence-navigation.spec.js --workers=4` checks the browser exercises, shared Astro navigation, and existing course route. Set `ASTRO_SITE_DIR` to an isolated build directory for the lab/navigation checks; set `ASTRO_BASE_PATH=/preview` to exercise a prefixed navigation build.
- `dotnet run --project tests/fixtures/object-lab-ef/ObjectLabCheck.csproj` verifies the illustrated behavior against C# and SQLite/EF Core. It uses an in-memory connection, applies a fixture migration, and never touches a course database.
- Build with `PAGES_BASE=/preview` and inspect `/preview/labs/object-lab/` when changing paths. Restore a normal build afterward.

The `gs` template is read from `cs/gs.snippet` at build time. Interactive editors expand known templates; they do not evaluate arbitrary C#. Progress is browser-local and optional. The lab adds no graded submission, accounts, or changes to the Razor companion project.
