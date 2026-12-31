===== BEGIN PRO: METRICS =====
Load when: designing a North Star + input tree, building a growth-accounting/retention model, defining guardrails, picking a B2B or agent/AI outcome metric, building a value-driver tree (impact × controllability), or auditing a metric that "looks up" while value isn't. Base §Metrics routes here for the worked depth. All `~`/band numbers are directional / point-in-time — verify against your own data.

**Also in this module, and only here:** Tracking plans and metric drops.

**Contents:** 1. North Star + 3-5 input tree · 2. Guardrail taxonomy · 3. AARRR growth accounting · 4. HEART · 5. B2B North Star · 6. Agent / AI outcome metrics · 7. Failure mode · 8. Benchmark bands · 9. Value-driver tree · 10. R&D-portfolio meta-metrics · Tracking plans and metric drops · From practice.

## 1. North Star + 3-5 input tree — the WORKED decomposition
**Rule (Amplitude North Star Playbook):** ONE metric that captures delivered customer value + revenue, broken into **3-5 *movable* input metrics** that ladder to it multiplicatively or additively. Inputs must be (a) leading, (b) ownable by a team, (c) collectively ~explain the NSM. If an input can't be moved by a squad next quarter, it's a context metric, not an input.

**Method (do this on a whiteboard):**
1. State the value moment in one sentence ("a user listens to music they like").
2. Write the NSM as a *quantity of that value delivered over time* — not a count of events.
3. Algebraically factor it into breadth x frequency x depth (x quality). Each factor = one input.
4. Assign each input an owner + a guardrail it must not break.
5. Sanity-check: do the *actual* input values rebuild the reported NSM? If the tree is an exact identity and they don't, you're missing a factor or double-counting; if it only approximates the NSM, track the size of the gap. +10% on every input gives ×1.1ⁿ if the tree multiplies (3 inputs → +33%, 4 → +46%, 5 → +61%), +10% if it adds, in between if it mixes. That checks the arithmetic, not the cause: prove each lever by experiment.

**Worked — Spotify (illustrative numbers):**
`Time Spent Listening (NSM) = WAU x sessions/WAU/week x minutes/session`
| Input | Illustrative | Owner | Guardrail |
|---|---|---|---|
| WAU (breadth) | 220M | Growth | new-user D7 retention not down |
| sessions/user/wk (frequency) | 11 | Core/Home | skip-rate per session not up |
| minutes/session (depth) | 24 | Discovery/ML | "thumbs-down"/session not up |

NSM ≈ 220M x 11 x 24 = ~58.1B listener-minutes/wk (illustrative). A recommender that boosts minutes/session by autoplaying filler raises depth while *quality* (thumbs-down) degrades — Goodhart. That's why depth needs the satisfaction guardrail in the same row.

**Templates (fill in your own):**
- B2C habit: `Value = Active users x core-action frequency x success-rate-per-action`
- Content/marketplace consumption: `= consumers x sessions x items-consumed/session x completion-rate`
- Two-sided marketplace → **TWO trees** (supply liquidity + demand liquidity); the binding side (min(supply,demand)) is the real NSM.

**Re-validation:** every quarter, regress NSM against 90-day retention + revenue. If correlation has decayed, the NSM became a target and got gamed — re-derive. NSM is a proxy, never the goal.

## 2. Guardrail taxonomy — pair at least one, ideally one per input
Pick the guardrails that could move *against* the user while the NSM rises:
| Class | Example guardrail | Catches |
|---|---|---|
| Quality / health | error rate, p95 latency, crash-free % | "engagement" that's actually rage-clicking |
| Customer sentiment | CSAT, thumbs-down rate, support-ticket rate | depth bought by annoyance |
| Trust & safety | violation prevalence (violating views ÷ total views); report rate only as a side signal (it undercounts harm) | growth via toxic/unsafe content |
| Unit economics | gross margin, cost per active user, COGS/session | usage that loses money |
| Retention / churn | logo + revenue churn, dormancy rate | a spike that doesn't stick |

Counting-method drift (base §Metrics) applies here too: hold N-day vs rolling vs bracketed definitions fixed across the guardrail and the NSM.

## 3. AARRR growth accounting (Jonathan Hsu / Social Capital) — the WORKED math
**MAU decomposition** — everyone who ever used the product is in one of five states this month; the first three make up this month's MAU. The point is the *flows*, not the level:
- **New** — first-ever active this month
- **Retained** — active last month AND this month
- **Resurrected** — active before, not active last month, active again now
- **Churned** — active last month, NOT this month (a negative flow)
- **Dormant** — churned and still gone (the silent reservoir resurrection draws from)

**What to track at each AARRR stage (examples, ours):** Acquisition: signups by channel, CAC · Activation: share who finish onboarding, time to first value · Retention: retention curve by signup month, churn rate, DAU/MAU · Revenue: free-to-paid conversion, revenue per user, LTV · Referral: invites sent per user, share accepted · Resurrection: users back after a month away.

`MAU(t) = Retained + New + Resurrected` and `ΔMAU = (New + Resurrected) − Churned`.

**Worked (illustrative):** last month MAU 100k. This month: New +18k, Resurrected +6k, Churned −20k → MAU = 80k retained + 18k + 6k = 104k.
- **Quick Ratio = (New + Resurrected) ÷ Churned = (18+6)/20 = 1.2.** Below 1 = leaking faster than filling, regardless of how strong acquisition looks; most consumer apps sit just above 1 (Hsu); ~1-1.5 is decent, 2+ strong (directional). A QR of 1.2 off heavy acquisition is fragile — you're one acquisition dip from shrinking. ⚠️ These bands count *users*. The SaaS version counts *revenue* — (new + expansion MRR) ÷ (churned + contraction MRR) — and its classic investor bar is ~4 (Hamid, directional). Never grade one on the other's band.
- Diagnose *which flow* is the lever: shrinking churn usually beats buying new users, because churn compounds against every future cohort.

**L-day engagement histogram (Ln metric, Amplitude):** of the last 28 (or 30) days, on how many was each user active? Plot the distribution.
- Bimodal "smile" (mass at L1-3 AND L25-28) = a power-user core + a tourist tail → segment them; the average L-value hides both.
- Watch the **L28/L7 split** — daily-habit products want mass piling at the high end.

**Retention curve — read the FLOOR, not the slope:**
1. Plot % of a signup cohort still active by day (D1, D7, D14, D30, D60, D90).
2. The curve must **flatten to a non-zero asymptote** — that floor is your retained core; if it decays toward 0, you have no PMF, only churn-and-replace.
3. Compare cohorts over time: a *rising floor* (curve flattening higher) is the single best leading sign of product-market fit — better than any acquisition number.
4. Trace a retention problem **upstream** (base §Metrics): a low D1-D7 floor is almost always an **Activation / time-to-value** miss, not Acquisition. Fix the aha, not the ad spend.

**Vanity vs value gate:** Acquisition (signups, downloads, MAU level) is vanity; Activation/Retention/Revenue *flows* are value. Always pair a retention fix with a North-Star input + guardrail so you don't fix retention while degrading activation or monetization.

## 4. HEART (Google — Rodden, Hutchinson, Fu) — Goals→Signals→Metrics, worked for ONE feature
Feature/UX level, NOT company level. Pick the 1-2 rows the feature actually moves; don't fill all five for show. Each row: **Goal** (what good means) → **Signal** (observable behavior that indicates it) → **Metric** (the ratio you ship on a dashboard).

**Worked — "Saved Replies" in a support inbox (illustrative):**
| Dim | Goal | Signal | Metric (target, illustrative) |
|---|---|---|---|
| Happiness | agents trust the suggestion | post-use thumbs-up | ≥70% positive |
| Engagement | becomes part of the flow | replies sent via feature | ≥3 / agent / day |
| Adoption | new agents pick it up | % of active agents who used it in first week | ≥40% |
| Retention | sticks past novelty | % of week-1 users still using it week-4 | ≥60% |
| Task success | speeds resolution w/o errors | median handle-time + edited-before-send rate | −20% time, edit-rate <30% |

Task-success here carries the guardrail (edit-rate up = the suggestions are wrong; speed bought by sending bad replies). Alt lens when the question is *habit loss* rather than UX regression → trigger/hook-decay analysis, not HEART.

## 5. B2B North Star — NRR vs OMTM-by-stage
- **Default B2B NSM = Net Revenue Retention** (starting customers' recurring revenue now ÷ at the start: + expansion − contraction − churn, no new logos): >100% healthy, ~120%+ best-in-class (directional; mid/high ACV — band by price point). NRR is the one metric that proves land-and-expand works and survives a CFO. PLG variant: score Product-Qualified **Accounts**, not lone-user PQLs (base §Growth).
- But NRR is a **lagging** outcome — pair it with a stage-specific **OMTM (One Metric That Matters — Croll & Yoskovitz, *Lean Analytics*):** the single metric for your *current* constraint, which changes by stage:

| Stage / constraint | OMTM to obsess this quarter |
|---|---|
| Pre-PMF | % of accounts hitting the activation/aha event |
| Early expansion | seats/account growth or feature-attach rate |
| Scaling | NRR + gross logo retention |
| Efficiency | CAC payback months, magic number |

Run NRR as the durable scoreboard AND one OMTM as the focusing function — reporting only NRR lets a team coast on last year's expansions while the leading flow rots.

## 6. Agent / AI outcome metrics — count JOBS, not events
The moment the product acts on the user's behalf, event volume ("messages sent," "API calls") is vanity — a looping agent inflates it. Measure the **outcome**:
- **Resolved-without-handoff rate** (autonomous success) — the agent NSM.
- **Task success / goal-completion rate** vs a labeled set.
- **Time-to-resolution** and **turns-to-resolution** (fewer is better — the inverse of a chat product).
- **Cost per *successful* task** = (tokens + infra) ÷ resolved jobs — not cost per call; a 90%-success agent at 3x the cost-per-success of an 80% one may be worse.
- **Escalation-to-human rate** + **silent-failure rate** (acted wrong, no flag) — the dangerous one; instrument an observable signal or it's invisible.
Tie to base §Metrics AI three-tier stack: Quality (eval pass-rate) → Experience (task success, no-retry) → Unit economics (cost per successful task). A quality win that doesn't move experience is vanity; an experience win that blows the cost envelope isn't a win.

## 7. Failure mode — business-capture disguised as customer value
The most common metrics fraud: a metric that rises because the **business extracted more**, dressed up as the user **receiving more value**. The two move together in healthy products and *diverge* exactly when you're harvesting.
Tells, and the paired value metric that exposes each:
| "Value" metric going up | What it may actually be | Pair it with |
|---|---|---|
| Ad impressions / screen | more interruption, not more value | sessions/user, D30 retention |
| Time-in-app | confusion / dark-pattern friction | task-success, time-to-complete |
| Revenue per user | price-gouging a captive base | NRR, voluntary churn, CSAT |
| "Engagement" notifications | re-engagement spam | unsubscribe + uninstall rate |
| GMV (marketplace) | subsidy-driven, unprofitable | take-rate, contribution margin, repeat rate |

**Test:** for any NSM, write one sentence describing how it could rise *while the customer is worse off* (Goodhart). If no paired guardrail already on the dashboard would show that harm, the metric isn't safe to optimize. Count value the customer *received and would pay again for*, never value the business *captured this quarter*.

## 8. Benchmark bands (directional / point-in-time — verify current)
| Metric | Weak | Decent | Strong |
|---|---|---|---|
| Retention D1 (consumer app) | <25% | ~25-40% | 40%+ |
| Retention D7 (consumer app) | <10% | ~10-20% | 20%+ |
| Retention D30 (consumer app) | <5% | ~5-10% | 10%+ |
| DAU/MAU stickiness | <10% | ~20% | 50%+ (daily habit) |
| Quick Ratio (users, not MRR) | <1 (shrinking) | ~1-1.5 | 2+ |
| NRR (B2B SaaS, mid/high ACV) | <90% | 100-110% | 120%+ |
| Standard freemium free→paid (6 mo, self-serve) | <2.5% | 3-5% | 8%+ |

**PMF probe (Sean Ellis test):** ≥40% of activated users would be "very disappointed" without the product → signal of product-market fit. Survey *activated, recently active* users only (Superhuman: 2+ uses in the last two weeks); an unactivated cohort answers about a product they never experienced. State the segment and the number of answers: 16 of 40 (40%) fits a true 26-55% (95% interval, our calculation), and narrowing the segment alone moved Superhuman from 22% to 33% (Vohra, 2018).

## 9. Value-driver tree — the business-value twin of the North Star tree (L.E.K.)
The §1 North Star tree factors *customer* value into movable product inputs. The **value-driver tree** factors *enterprise/shareholder* value (NPV / operating profit) into the operating drivers a team can move — **price · volume · mix · cost · capital · retention** — then ranks them by **leverage, not by how aggressively you can manage them.** Use it to connect a product metric to dollars (business case, exec memo) and to catch the trap L.E.K. names directly: *companies "unintentionally reward managers for attaining performance measures which have little impact on value."* (L.E.K. Consulting, *Identifying & Managing Key Value Drivers*, Exec Insights XIX-36, © 2017.)

**3 steps (L.E.K.'s exact sequence):**
1. **Map** — disaggregate the top number into progressively smaller components "until you reach the level where daily operating management decisions reside" (operating margin → distribution cost → trucking → truck utilization). Document the linkages.
2. **Sensitivity test** — perturb each driver (±10%, or one unit) and measure ΔNPV; rank by the size of the swing (a **tornado**). The ranking routinely upends priorities: L.E.K.'s petroleum business obsessed over *industrial volume* (+10% ≈ $14M) and *trucking cost* (≈ $26–33M) — both near-zero — while *consumer/retail margin* ($485–681M), *retail investment* ($385M), *retail volume* ($321M) and *rail cost* ($281M) dwarfed them. *(All figures illustrative, from the L.E.K. case.)*
3. **Controllability filter** — keep only drivers management can actually move. The sharpest lesson of the case: the **single highest-impact driver, margin, was *uncontrollable*** (regulated pricing) — so it is **NOT a KPI**; it's a hedge / strategy problem. After filtering, the actual KPIs became the controllable high-impact drivers: **discounting, retail volume, investment, rail cost.**

**Value-driver matrix (value impact × controllability):**

| | Low value impact | High value impact |
|---|---|---|
| **High control** | Monitor (cheap to watch) | **Manage actively → these become your KPIs + tie to incentives** |
| **Low control** | Low priority — ignore | Hedge the downside / reconfigure strategy |

Two tests, **both required: significant value impact AND controllable.** Most ops lists fail because "every operating factor is treated as equally important" (L.E.K.).

**Tie-off:** assign each surviving driver an owner by type — *growth* → marketing/sales, *efficiency* → ops, *financial* (capital/WACC) → finance — and substitute value drivers into the performance/incentive system, **tailored by function**. Re-run sensitivity when the cost/revenue structure shifts — the ranking is point-in-time.

---

## 10. R&D-portfolio meta-metrics — platform efficiency & leverage (Meyer, Tertzakian & Utterback, MIT WP #124-95, 1995)
**Use when** you manage R&D across an *evolving product family* (a platform + its derivatives) and the call is *when to renew the architecture*, *how to benchmark engineering groups*, or *how to allocate R&D across families* — not single-project tracking. The default R&D metric, "slip" (plan vs actual), only grades forecasting; it says nothing about whether the *architecture* is paying off. These two ratios read the family, not the project, and need no accurate up-front estimate.

**The two ratios.**
- **Platform Efficiency `E = R&D cost of a follow-on product ÷ R&D cost of the platform`.** What fraction of the platform's build cost does each derivative cost? **≤ ~0.10** ("ten cents on the platform dollar") = a strong, reusable architecture; **rising toward 1.0** = a derivative costs what the platform did → the platform isn't leveraging (poor design). If learning is real, E should *fall* across successive derivatives; a *rising* E is the warning. *(A time-based variant swaps cost for elapsed dev time — same ratio; because platforms take longer than derivatives, that's the case for running renewal R&D concurrently.)*
- **Platform Leverage `L = product sales ÷ R&D cost`.** Commercial return per R&D dollar. Use *sales*, not profit (profit isn't kept consistently at product level). In a healthy family E falls as L rises.

**The renewal-timing read (the decision).** Rising E + falling L = the architecture is **saturating** (the S-curve flattening). The trap: this is invisible in annual budgets or product sales — only the ratios surface it. **Start renewal at the *leverage* peak — the first sign E begins to climb — while the platform still looks healthy** (note "efficiency" is a ratio where *low* is good, so a *rising* E, not a high one, is the saturation signal; don't wait for E to top out). A late start forces a crash effort (the paper's imaging family swung engineering allocation from **10% → 70% in a single year** — the signature of starting too late). Computable at three levels: individual product · platform version/family · *across* families (internal engineering-group benchmarking; inflation-correct with a CPI deflator across generations). A sudden efficiency spike can also flag **org dysfunction** — a charter moved between labs, key engineers gone, "charter wars" — not just tech limits; diagnose the cause before acting.

**Worked (the paper's measurement-systems firm, Family B):** five derivatives off one platform ran ~**0.11** efficiency until the fourth spiked to **0.42** (architecture at its limit); the third product returned **$259 in sales per R&D dollar** before leverage fell — management should have *started* renewal at that peak, not after a crash.

**Where it sits:** the §1 North-Star tree factors *customer* value; the §9 value-driver tree factors *enterprise* value; this factors *R&D-portfolio* health — the engineering-investment twin. Read E and L *with* product-change, quality, and market context (a fast-growing market flatters L; a supplier/component breakthrough can flatter E), and note they exclude manufacturing-engineering and market-introduction cost. Pair the renewal call with §Strategy share-vs-vary platform decisions. **Confidence: HIGH** (peer-tier MIT working paper; 20+yr dataset across five families).

---

## Tracking plans and metric drops

In short: Sign-ups fell, and your boss asks why. This page helps you check the number, find where and why it fell, and choose which user actions (events) to record.

Start here: Take one metric, such as weekly sign-ups. Write down what you measure, how, and what counts (see Operational definition below).

Use when: Why do two dashboards disagree? · Is this drop real? · Where did the drop happen? · What caused the drop? · Which events should we log? · How do we name events?

Order of checks (ours): definition, complete data, lost events, real change or noise, place, cause. Stop when one step explains the move.

### Trust the number first

Late data or a changed definition can look like a drop: check before you explain.

**Operational definition** (three-part form: W. Edwards Deming; via Cedric Chin, 2023): one exact counting rule per metric, in three parts: criterion (what you measure), test procedure (how), decision rule (what counts). Dashboards disagree? Compare these parts before the numbers. A new counting method starts a new series, not a movement in the old one. ⚠️ Makes numbers comparable, not true.

| Why two correct numbers differ | Google Analytics 4 (tracking tool; help pages, December 2026) | Do this (ours) |
|---|---|---|
| Unfinished day | processing 24–48 hours; some data up to 7 days late | wait 2 days; recheck after 7 |
| Channel credit moves | which ad or site gets the credit can change, up to 12 days after the key event (such as a purchase) | report no channel drop earlier |
| Device offline | stored events are ignored after 2 calendar days plus today | expect totals below those of your own system (server) |
| Counts are estimates | mostly under 1% off, sometimes more: 1,463 sessions (visits) in reports, 1,501 in BigQuery (database) (Google's example) | read a trend in one tool |

**Client event-loss rate** (Dmitriev et al., Microsoft, 2017): the share of app or browser (client) events that never arrive. 1 − (client events received ÷ matching server events). Example (ours): 950 client events ÷ 1,000 server events = 95%, so 5% lost. No server event? Number the events, count the gaps (events lost at the very end leave no gap). Loss is not random: in a Skype test, the new version kept the app awake longer and lost fewer events than the old one, so no client-event metric could be compared. ⚠️ The paper gives no acceptable level. Prefer server events for decisions.

### Decide if the drop is real

Some drops are normal ups and downs (noise), some are real (signal). This chart helps separate them.

**XmR chart** (Walter Shewhart, 1931; this form W. J. Jennett, 1942; via Donald Wheeler): a line chart with limits above and below (±) the mean (average). Limits = mean ± 2.66 × average gap (moving range, mR) between neighboring points (X). Example (ours): mean 100, average gap 10: limits 73.4 and 126.6. Signals: a week at 70, or one gap above 32.7. Investigate only: (1) a point outside the limits; (2) one gap above 3.27 × average gap; (3) three of four successive points nearer the same limit than the mean; (4) eight in a row on one side of the mean. About 3% false alarms for most real data; needs 6 points; limits settle at 10–15 (Chin). Fewer than 6? Go to the next step, the place, and say that noise is not ruled out (ours). Set the limits from earlier weeks, then check the new week (ours). ⚠️ Limits from ordinary standard deviation (spread) are too wide when something changed. Chart weekly values (ours); weekday cycles break daily charts.

### Find where it fell

A total hides which part fell, such as one browser.

**Split the ratio** (Dmitriev et al., 2017): beside every rate, such as clicks ÷ displays (times shown), show its top (numerator) and bottom (denominator). An MSN.com test moved a content block up the page: click rate per user fell 40%, but clicks rose 74%, displays 200%, and revenue rose too. ⚠️ If the denominator moves, a change in the rate may not be a change in quality: check who saw it and both counts first.
**Rate effect and mix effect** (Evelyn Kitagawa, 1955; via Das Gupta, US Census Bureau, 1993): a total rate can fall because segments (groups) got worse or weaker ones grew. Add up all segments: rate effect = (new rate − old rate) × average share; mix effect = (new share − old share) × average rate. Example (ours): phones: share 40%, then 60%; rate 6%, then 4%. (4% − 6%) × 50% = −1 percentage point. Example (ours): phones as before; computers: share 60%, then 40%, rate 15%. 20% × 5% − 20% × 15% = −2 points. Together: the full change. In our view, a mix effect points to acquisition (winning users), a rate effect to the product. ⚠️ Not proof of cause. Choose segments before you look.
**Adtributor** (Bhagwan et al., Microsoft, 2014): compares each segment's total with its forecast. Explanatory power = segment's change ÷ total change, both against forecast (totals, not rates). Example (ours): orders 100 below forecast, one browser 80 below: 80 ÷ 100 = 80%. Per dimension (browser, device), keep the smallest set of segments that together explain 67% of the change, each over 10% of the change. Suspect the dimension whose segment shares (parts of the total) moved most against forecast, not the biggest segment; compare the largest move in each dimension (our shortcut). ⚠️ One ad system, 128 unusual moves, 2013, checked against manual diagnosis: 95% right within its top three, 20% without the share test. Finds the place, not the cause.

### Name the cause

First rule out the guesses that do not fit the facts.

**IS / IS NOT** (Charles Kepner and Benjamin Tregoe, *The Rational Manager*, 1965): a table to rule out causes. Write what, where, when and how much is affected, and what could be but is not. List what differs and what changed. Test the cause that explains both columns with the fewest assumptions. A cause that hit everyone cannot alone explain one segment's drop. ⚠️ Until tested, report the cause as unknown. Asking why five times (“five whys”) tends to favor a timeline over the wider system (Peerally et al., health care, 2017).

### Decide what to track

A tracking plan lists the events you record. Collect no more than your questions need.

**Intent, success, failure events** (Crystal Widjaja, Reforge, 2020): per journey (such as sign-up), record the step before (intent, such as pressing “Sign up”), the completed action (success) and the failure between. Some failures send no event: count intent with no success and no recorded failure inside a set time (article: 5 minutes). Before you add an event, ask: if 99% of users did this, what would we do? No answer: leave it out. ⚠️ Practitioner advice. Add an owner (ours).
**Object + Action names, about 30 events** (Segment docs; Timo Dechau, 2023): how to name an event: Blog Post + Read; dates and values go in properties (details). Problems start above 30 unique event names, such as several names for one action. ⚠️ One consultant's experience; 40–50 may still work.
**Data collection review with an end date** (Mozilla, Firefox request form): no new event without a form: its question, why current data cannot answer it, how sensitive it is, how users opt out, and for how long (fixed date, 6 months renewable, or permanent with a named person). Check URLs, page titles and search boxes for personal data (Google). ⚠️ Not a legal check. Ask a lawyer: purpose, consent, storage time.

### Measure it

Two numbers show if you get better and faster at explaining drops.

Monthly (ours): % of investigations that end in a tested cause; median (middle) time from alert to place. By hand, Microsoft's ad team averaged 73 minutes to find the place (2014).

### From practice

What people who do this work say about it, in their own words.

- Look at the spread before you cut a weak channel. At DoorDash, referral looked below average, but it held two groups: great customers who referred others like them, and people in it only for free credit. The team recommended better fraud checks and caps. One company's account. “referral as a channel was a bit misleading when you would look at the average in terms of payback” Jessica Lachs, VP of analytics and data science, DoorDash, Lenny's Podcast, July 2024.

- Check the translated words before you blame the idea. A new feature fails? Look at what users enter, market by market. Translation was one cause of several: Instagram's first Close Friends version also confused people; the repair took two or three years, as he recalls it. “we looked at the data and people were only adding one close friend to their list because it was mistranslated as best friend in many markets” Robby Stein, VP of Product, Google Search; earlier a product leader at Instagram, Lenny's Podcast, October 2025.

- Check events against the tracking plan before release. Let the automatic checks on each code change (CI) test the tracking code against the plan's agreed format (schema). Snyk did this because its data was hard to trust; Williams claims “absolute confidence” since then, without figures. “now we test conformance to schema of the instrumented code in our CI processes” Ben Williams, VP of Product at Snyk at the time, Lenny's Podcast, November 2022.

### Where to go next

You must report the drop: → Executive updates and bad news. Your fix needs proof: → Prove a change without A/B tests.

---

## From practice: the everyday subjects

What people who do this work say about subjects of the base file, in their own words.

### Metrics

- Say your core value in words and in metrics. Write one line that says why people return every day, then give each part a metric shown to drive retention; he calls this proof hard. Snap and Discord, both consumer apps, used it to judge roadmap ideas. “If it's just metrics, it's kind of meaningless to people. If it's just a phrase, it doesn't get actioned day to day” Peter Sellis, former Head of Product at Discord, Lenny's Podcast, September 2026.

In “From practice”, “this page” means the section on that subject. The quotes belong to the people quoted and to their publishers; the CC BY-SA license does not cover them.
===== END PRO: METRICS =====
