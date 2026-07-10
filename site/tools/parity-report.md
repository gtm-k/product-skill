# Tool parity report — Phase 5a

Five interactive tools ported from the dc-runtime React class in
`gh-pages-site/index.html` (`<script type="text/x-dc">` → `class Component`) to
self-contained vanilla JS under `site/tools/w/`. Parity is the critical check:
each widget must be **behaviour-identical** to the old page.

## Result

| Check | Rows | Pass |
|---|---|---|
| Compute functions, run **in the browser** against the widget's own code | 43 | 43 / 43 |
| DOM path (real inputs / clicks → rendered text) | 8 scenarios | all match compute |
| Live cross-check — RICE, driven on the deployed old page | 3 scenarios | 3 / 3 |
| Live cross-check — EVC, driven on the deployed old page | 4 scenarios | 4 / 4 |
| Console errors on the hub | — | 0 |
| Horizontal overflow @ 390px | — | 0px (RICE table scrolls inside its container) |

Method: `fixtures.json` holds source-derived expected outputs. The harness
`fetch()`es it in the browser at `http://127.0.0.1:8917/tools/index.html` and
calls `window.psTools.<tool>.compute(...)` — the exact function the DOM uses —
for every row, then also drives the real inputs/buttons and reads rendered text.
Live ground truth was captured with headless Chromium on
`https://gtm-k.github.io/product-skill/` (public, read-only browsing; nothing
pushed): the hydrated widgets were driven with the fixture inputs and their
rendered outputs recorded.

Legend: **expected** = derived from source · **actual** = this widget in-browser ·
**live** = deployed old page (— = not separately driven; the source IS the old page).

---

## 1. RICE scorer — `w/rice.js`

`score = effort>0 ? (reach·impact·(conf/100))/effort : 0`;
display `raw≥100 ? round(raw) : round(raw·10)/10`.
Verdict precedence: `conf<50 → "kill · <50%"` (overrides rank) · rank0/rank1 → `"ship ✓"` · rank2 → `"defer"` · else `"park"`.

### Input parsing (`clampNum`)
| input | expected | actual | note |
|---|---|---|---|
| `"49"` | 49 | 49 | value−1 of kill rule |
| `"50"` | 50 | 50 | boundary |
| `"51"` | 51 | 51 | value+1 |
| `""` | 0 | 0 | empty → 0 |
| `"abc"` | 0 | 0 | non-numeric → 0 |
| `"-5"` | 0 | 0 | negative clamps to 0 |
| `"2.5"` | 2.5 | 2.5 | decimal preserved |

### Scoring & verdicts
| fixture | row | expected (score / verdict) | actual | live |
|---|---|---|---|---|
| book preset | A · In-app onboarding | 2400 / ship ✓ | 2400 / ship ✓ | 2400 / ship ✓ |
| book preset | B · Enterprise SSO | 158 / park | 158 / park | 158 / park |
| book preset | C · Shared workspaces | 1000 / ship ✓ | 1000 / ship ✓ | 1000 / ship ✓ |
| book preset | D · Dark mode | 428 / defer | 428 / defer | 428 / defer |
| conf 49 → kill overrides rank0 | X | 490 / kill · <50% | 490 / kill · <50% | — |
| conf 49 | Y | 400 / ship ✓ | 400 / ship ✓ | — |
| conf 50 → not killed | X | 500 / ship ✓ | 500 / ship ✓ | — |
| conf 51 → not killed | X | 510 / ship ✓ | 510 / ship ✓ | — |
| effort 0 → score 0 (sole row) | Z | 0 / ship ✓ | 0 / ship ✓ | — |
| sub-100 rounding (80/3 → 26.7) | R | 26.7 / ship ✓ | 26.7 / ship ✓ | — |
| all-zero (conf 0<50 → kill) | E | 0 / kill · <50% | 0 / kill · <50% | — |

Live RICE was also driven on the book rows with row A mutated (a 4-row context),
and this widget reproduces it byte-for-byte:

| live scenario | live (score / verdict) | this widget |
|---|---|---|
| book, row A conf → 49 | 1307 / kill · <50% | 1307 / kill · <50% |
| book, row A effort → 0 | 0 / park | 0 / park |

Note on the effort-0 verdict: it depends on rank **within the full set**. As a
sole row it is rank 0 → `ship ✓` (fixture); inside the 4-row book set a 0-score
row sinks to the bottom → `park` (live). Both are the source's behaviour, and the
widget matches the live page for the identical input. No divergence.

Verdict colours are also parity-checked (`#7fbf9e` ship, `rgba(240,235,224,.6)`
defer, `rgba(240,235,224,.5)` park (raised from .4 for 4.6:1 contrast, prov-review finding 1), `#c98a6a` kill) and match.

---

## 2. Positioning statement builder — `w/positioning.js`

`"For " + (target||"[target]") + " who " + (need||"[need]") + ", we are a " + (category||"[category]") + " that " + (benefit||"[benefit]") + ". Unlike " + (alt||"[alternative]") + ", " + (diff||"[differentiation]") + "."`

| fixture | expected = actual | live |
|---|---|---|
| book preset | `For mid-market RevOps teams who trust their forecast, we are a revenue-intelligence platform that the board number is defensible every quarter. Unlike spreadsheets and gut feel, we reconcile CRM and billing in real time.` | — |
| all empty | `For [target] who [need], we are a [category] that [benefit]. Unlike [alternative], [differentiation].` | — |
| partial (target + diff) | `For solo designers who [need], we are a [category] that [benefit]. Unlike [alternative], nobody else ships offline-first.` | — |

---

## 3. Pricing / EVC calculator — `w/evc.js`

`evc = max(0, alt+diff−sw)`; `capLow = round(alt + 0.10·diff)`; `capHigh = round(alt + 0.25·diff)`;
`good = capLow`; `better = round(good·2.75)`; `best = round(good·5)`;
`fmt(n) = "$" + (round(n)||0).toLocaleString()`.

### Input parsing (`clampNum`)
| input | expected | actual |
|---|---|---|
| `"1200"` | 1200 | 1200 |
| `""` | 0 | 0 |
| `"abc"` | 0 | 0 |
| `"-100"` | 0 | 0 |
| `"10.5"` | 10.5 | 10.5 |

### Compute (EVC / capture band / Good–Better–Best)
| fixture (alt / diff / sw) | expected | actual | live |
|---|---|---|---|
| book preset (1200 / 900 / 250) | $1,850 · $1,290 – $1,425 · $1,290 / $3,548 / $6,450 | same | **same** |
| clean 10/25% edges (0 / 1000 / 0) | $1,000 · $100 – $250 · $100 / $275 / $500 | same | **same** |
| switching-cost floor (100 / 50 / 500) | $0 · $105 – $113 · $105 / $289 / $525 | same | **same** |
| rounding (0 / 15 / 0) | $15 · $2 – $4 · $2 / $6 / $10 | same | **same** |

All four EVC scenarios match the deployed old page exactly, including the two
that exercise the formula's edges (10%/25% capture band) and its half-up
rounding (`0.10·15 = 1.5 → 2`, `2·2.75 = 5.5 → 6`, `112.5 → 113`).

---

## 4. Blind-spot tagger — `w/blindspot.js`

High stakes + 5/5 → `"✓ Full check passed · confidence <LEVEL> — …"`;
high stakes + <5 → `"⚠ <n>/5 named · confidence caps at MODERATE …"` (level **not** interpolated here);
routine → `"Blind spot: … · confidence <LEVEL>."`

| fixture | expected = actual | live |
|---|---|---|
| high, 0/5, MODERATE | `⚠ 0/5 named · confidence caps at MODERATE until all five are addressed, not gestured at.` | — |
| high, 5/5, HIGH | `✓ Full check passed · confidence HIGH — all five blind spots named, act with the stated conviction.` | — |
| high, 3/5, VERY HIGH | `⚠ 3/5 named · confidence caps at MODERATE until all five are addressed, not gestured at.` | — |
| routine, LOW | `Blind spot: [most load-bearing assumption] · counter-take: [strongest opposing view] · confidence LOW.` | — |
| routine, SPECULATIVE | `Blind spot: [most load-bearing assumption] · counter-take: [strongest opposing view] · confidence SPECULATIVE.` | — |

The partial-high branch faithfully **ignores** the selected confidence level (it
always reads "caps at MODERATE") — verified for the 3/5 + VERY HIGH case.
DOM check confirmed the 5/5 tag interpolates the live confidence value
(`… confidence MODERATE — …`) and that the checklist hides under routine stakes.

---

## 5. Task router — `w/router.js`

`task.key → routeMap[key]` (10 disciplines + templates); `null → no card`.

| fixture (task key) | expected = actual (num / title / tagline) | live |
|---|---|---|
| `prioritization` | 03 / Prioritization / Match the method to the decision. | — |
| `gtm` (Sharpen positioning) | 06 / GTM / Position deliberately; launch to de-risk. | — |
| `gtm` (Plan a launch — shared key) | 06 / GTM / Position deliberately; launch to de-risk. | — |
| `templates` | T / Templates / Pick one, fill it, lead with the decision. | — |
| `career` | 10 / Career / Bet on judgment, not headcount. | — |
| `null` | no card (empty prompt) | — |

Enhancement over the old page (not a parity change): the old router scroll-jumped
to an in-page section; the hub has no such section, so each result now links to
its guide page (`../guide/<discipline>/`, `ai → ../guide/ai-native/`,
`templates → ../templates/`). The routing **logic** — which discipline a task
maps to — is unchanged.

---

## Findings & deviations

1. **EVC cap band is independent of switching cost _and_ of the EVC floor.**
   `capLow`/`capHigh` are computed from `alt` and `diff` only. So when switching
   cost sinks EVC to `$0`, the cap band and tiers stay positive
   (`$105 – $113`, `$105 / $289 / $525`). This looked like a candidate bug, so it
   was driven on the **live page** — which produces the identical values. The
   widget replicates the source exactly; the quirk is inherited, not introduced.

2. **Money formatting is locale-dependent by design.** `fmt` uses bare
   `Number.toLocaleString()` (en-US grouping → comma thousands), matching the
   source. Identical output in the same runtime as the old page; both captures
   ran in the same headless Chromium, so grouping matched.

3. **Live-driver selector ambiguity (test-tooling only, not a widget issue).** On
   the old page the positioning inputs also carry `data-field="alt"`/`"diff"`
   (text), colliding with the price inputs. The first EVC live pass drove the
   positioning fields by mistake and had to be re-driven filtering on
   `type === "number"`. The ported widgets are immune — each tool is a separate
   mount with unique `tl-*` classes.

4. **RICE effort-0 verdict is rank-relative** (see §1 note) — expected behaviour,
   reproduced.

No behavioural divergences remain. Every fixture row matches source-derived
expected, this widget's in-browser output, and (where driven) the live page.
