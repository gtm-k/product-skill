# product-skill

Stack: hand-built static site in `site/` — plain HTML/CSS/JS, no framework, no build step. Vendored GSAP in `site/assets/vendor/` (enhancement only; every page renders without JS).

Canonical content: `SKILL.md` (v5.0) + `pro/*.md`. Transcribe faithfully — never paraphrase numbers; each page footer stamps `Built from SKILL.md v5.0`.

Installable skill: `site/download/product-skill.zip` holds `SKILL.md`, `LICENSE.md` and `pro/*.md` in a folder `product-skill/`. Make it again after each change to those files; it must be identical to them.

Design system: `site/assets/site.css` + `site/assets/site.js` (tokens/primitives ported from the live landing page).

Deploy: **NEVER push to any public remote (branches or gh-pages) without the owner explicitly approving that push.** All work stays on local branches; previews = local HTTP server (`python -m http.server` in `site/`). When the owner approves publishing: copy `site/` to `gh-pages`; all URLs are relative (project-page subpath) — verify on the deployed URL after an approved push.

Internal docs & planning (PRD, VISION, PLAN, reviews) live in a separate private repository — never commit them here.
