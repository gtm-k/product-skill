# Maintaining the site

The site under `site/` is hand-built static HTML transcribed from `SKILL.md` and
`pro/*.md`. There is no build step and no generation pipeline, so content can
drift from the skill. This checklist is the whole drift-control story — run it
every time the skill changes.

## Sync checklist — on every `SKILL.md` / `pro/*.md` release

1. **Skill release** — note the new version (e.g. `v4.3`) and what sections changed.
2. **Grep the affected pages** — search `site/` for the framework names / numbers that moved: `grep -rl "<changed framework>" site/`. Every discipline page, PRO page, template and the search index is a candidate.
3. **Update the content + bump the stamp** — edit the matched pages, then bump every footer stamp `Built from SKILL.md vX.Y` to the new version (`grep -rl "Built from" site/`).
4. **Update `site/search-index.json`** — add / edit / remove entries (`name`, `oneliner`, `tags`, `url`) for any framework whose page, anchor, or one-liner changed. Keep it hand-maintained and in sync with the pages.
5. **Re-run the click-through** — serve `site/` locally and confirm every nav door, related-card, canon link and calculator still resolves (a link crawl over the local server), and spot-check the redirect shim on `site/index.html`.

## Notes

- **Accent** is lavender `#7c3aed` (design token `--accent` in `site/assets/site.css`); semantic tell-rust and fix-green are separate and not the brand accent.
- **Shared files** — `site/assets/site.css`, `site/assets/site.js`, and `site/tools/w/*` are shared across all pages; a change there touches every page, so re-run the full click-through after editing them.
- **Nav doors** are identical across pages; if you add or rename a top-level section, update the doors block on every page (they follow one template).
