# Yesodot technology TODO

Deferred review from 14 December 2026. Schedule these changes in a later phase, one at a time, with teacher and student feedback between releases. Keep course content, menu choices and branding local.

## Deployment and checks

- [ ] Reconcile the Pages API’s `errored` status with the successful latest deployment and working live responses. Check the current deployment and certificate before changing any setting. HTTPS enforcement was already enabled.
- [ ] Align `.github/workflows/main.yml` with Mivney’s working action versions after review. The comparison was checkout v4 → v7, configure-pages v5 → v6, upload-pages-artifact v3 → v5 and deploy-pages v4 → v5. Preserve Yesodot’s Astro build and object-lab check. Check the runner logs for the old Node 20 warning.
- [ ] Adapt Mivney’s build hashes and separate post-deployment verification job. Use the Yesodot homepage, a course lesson with its menu query, `/labs/object-lab/`, shared styles, scripts and search JSON. Check gzip and identity responses. Confirm that HTTP 200 with zero bytes fails and a temporary stale response recovers after retry.
- [ ] Review the eight differing shared npm lockfile versions. Decide whether any Yesodot pages need the extra React/MDX pipeline before adding dependencies.

## Shared features to review

- [ ] Port optional MP4 poster support from Mivney’s `_includes/mp4.html`. Test deferred loading with posters and preserve metadata loading for videos without posters.
- [ ] Review the `.hebrew` wrapper and Mermaid sequence text, arrow and actor-line contrast fixes in `assets/css/custom-styles.css`. Adapt the Mermaid rendering tests for both themes and mobile widths.
- [ ] Coordinate the language selector fix with Mivney. Test switching narration after navigation updates the query or fragment. Preserve the live menu selection when clearing a one-visit language override.
- [ ] Assess demand for Mivney’s collection animations, hex diagrams, binding comparison wrapping and RTDB diagram scrolling. Bring over only the components used by Yesodot lessons.
- [ ] Compare coverage for deep links, swipe navigation, search and code diffs with Mivney’s tests. Preserve the Russian course styles, configured empty menus, disclosure controls and translation links.

**PDF.js decision** — Yesodot remains the shared host for both sites. Keep `/assets/pdfjs/web/viewer2.html` stable and test an existing Mivney questionnaire and its direct PDF fallback before viewer updates.

Related work is tracked in [Mivney’s TODO](https://github.com/3strategy/BeautifulMivney/blob/main/docs/TODO.md).
