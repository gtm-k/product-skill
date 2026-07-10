# product-skill

Stack: hand-built static site in `site/` — plain HTML/CSS/JS, no framework, no build step. Vendored GSAP in `site/assets/vendor/` (enhancement only; every page renders without JS).

Canonical content: `SKILL.md` (v4.2) + `pro/*.md`. Transcribe faithfully — never paraphrase numbers; each page footer stamps `Built from SKILL.md v4.2`.

Design system: `site/assets/site.css` + `site/assets/site.js` (tokens/primitives ported from the live landing page).

Deploy: copy `site/` to the `gh-pages` branch (under `/v2/` during preview). Verify on the DEPLOYED URL, not `file://` — all URLs are relative (project-page subpath).

Internal docs & planning (PRD, VISION, PLAN, reviews) live in the private `gtm-k/prd/product-skill` repo — never commit them here.
