===== BEGIN PRO: GROWTH =====
Load when: designing an OEC, modeling a growth loop, sequencing a PLG/hybrid motion, scoring PQAs, or building an experiment whose validity is at risk (many comparisons, networked/marketplace interference, novelty effects). Base §Growth + §Metrics route here for the worked math. Numbers in the worked examples are illustrative; all others are point-in-time — re-derive on your own data.

**Also in this module, and only here:** Activation, retention, churn and channels · Prove a change without A/B tests · Behavioral economics for products.

**Contents:** 1. Funnel vs loop · 2. Growth-loop modeling · 3. PLG motion sequencing + hybrid-PLG · 4. Painted-door / fake-door test · 5. OEC design · 6. Experiment-design template · 7. Multiple-comparison correction · 8. Interference / SUTVA · 9. Novelty / primacy · Pitfalls · Activation, retention, churn and channels · Prove a change without A/B tests · Behavioral economics for products · From practice.

## 1. Funnel vs loop — model the right thing
- **Funnel** = one-shot, top-to-bottom (AARRR, McClure). Useful for diagnosing a *stage* leak. Fatal flaw: it has no engine — every cohort starts from paid input.
- **Loop** = the output of one turn re-feeds the input of the next (Reforge). Compounding, defensible, harder to copy. A funnel asks "where do users drop?"; a loop asks "what does a converted user *produce* that pulls in / re-activates the next user?"
- Rule: instrument the **loop**, report the funnel as its cross-section. If you can't name what the output re-feeds, you have a funnel pretending to be a loop — growth will stall the day you stop buying input.

## 2. Growth-loop modeling — the input→output re-feed math
Generic loop: `new_input(t+1) = output(t) × conversion`. The loop's *gain* K decides whether it amplifies or just leaks.

**Acquisition / viral loop.** K = invites_per_user × invite→signup conversion.
- Steady-state amplification of any base acquisition = `1 / (1 − K)` for K<1; K≥1 = runaway (rare, audit for fraud).
- *Worked (illustrative):* base = 1,000 organic signups/wk; each new user sends 2 invites; 8% convert → K = 0.16. Amplifier = 1/(1−0.16) = **1.19** → effective ~1,190 signups/wk. Doubling *either* factor → K=0.32 → amplifier **1.47**; the math is symmetric. Default to conversion anyway: more invites per user often lowers the accept rate, so volume rarely lifts K one-for-one.

**Engagement loop.** output = content/data/habit a user creates that pulls them (or others) back. Model as a **weekly return rate** r per active user (the share who come back the next period). Keep the two regimes separate — they have opposite signs:
- *With constant acquisition A:* the active base trends to a steady state `N → A / (1 − r)` (constant r). *Worked (illustrative):* A = 2k new actives/wk, r = 0.3 → N ≈ 2,000 / 0.7 ≈ **2,857** sustained actives.
- *Without new acquisition (constant-r model):* the base decays geometrically toward zero — 10k → ~3k → ~900 → … The missing floor is an artifact of constant r: real cohorts shed weak users first, so r rises and a healthy curve flattens above zero. Read that floor off the cohort curve (pro `metrics`, Retention curve); no floor = fix retention before buying acquisition.

The lever is r itself, measured by **killing the loop output** (e.g. notifications off) in a holdout and watching the return rate drop.

**Monetization loop.** revenue re-feeds **paid acquisition**. Self-funding iff `LTV > CAC` AND payback < cash runway. Reinvestable surplus per customer = LTV − CAC; recycle into CAC at the same unit economics → compounding spend. *Worked:* LTV $300, CAC $100, payback 4 mo → each customer funds ~2 more at the same CAC after payback; the loop is gated by **payback period**, not LTV:CAC ratio — a 3× ratio with 18-mo payback starves the loop if the cash runs out first (with cash to wait, up to 18 months rates as good in enterprise sales: Rachitsky, 2021).

Decision: pick the **one** loop that is your primary engine this stage (acquisition early, engagement mid, monetization at scale — they trade off). Don't run three half-instrumented loops.

## 3. PLG motion sequencing + hybrid-PLG (Verna)
Pure PLG is rare at scale — winners **layer** motions and sequence them (Elena Verna). Default sequence:
1. **PLG self-serve** — low TTV, freemium/trial, in-product upgrade triggers. Owns acquisition + activation + low-end expansion.
2. **Product-led sales (PLS)** layered on top — reps engage *only* accounts that cross a usage threshold.
3. **Marketing-led** demand-gen + **sales-led** outbound for segments PLG can't reach (high-ACV, compliance-gated, low-frequency).

**PQA > PQL.** B2B buys at the **account** level — score Product-Qualified *Accounts* (usage aggregated per logo), not lone-user PQLs, or sales chases noise.
- PQA score = **fit** (firmographic: ICP match, employee count, industry) × **engagement** (breadth: # active seats; depth: core-action frequency; velocity: week-over-week growth).
- *Worked routing table (illustrative):*

| Account | Fit (0-5) | Active seats | Core-actions/wk | WoW velocity | PQA | Route |
|---|---|---|---|---|---|---|
| Acme | 5 | 14 | 90 | +22% | high | PLS rep now |
|Bolt | 2 | 30 | 200 | +5% | mid (low fit) | nurture, don't staff |
| Cog | 5 | 3 | 12 | +40% | rising | watch; trigger at seat-threshold |

**Ring-fence PLS (critical).** Reps touch an account **only** past the usage threshold AND where self-conversion is unlikely (e.g. multi-team, security review pending). Do **not** let reps work accounts that would self-convert — that cannibalizes margin and inflates "sales-sourced" revenue. Measure PLS by *incremental* conversion over a self-serve holdout, not gross.
- Metrics: PQL/PQA, TTV, activation rate, free→paid (standard freemium 3-5% good, 8%+ great within ~6 months; directional), **NRR** (the PLG North Star; >100% healthy, ~120%+ best-in-class at mid/high ACV, far lower for cheap self-serve — directional/point-in-time).
- **Not** for high-touch, low-frequency, or compliance-gated buying — there, lead sales-led; PLG becomes a lead-gen feeder, not the engine.

## 4. Painted-door / fake-door test (demand before build)
Ship the **entry point** (button, menu item, pricing tier) → count intent (clicks / signups for "notify me") → show "coming soon." Cheap pre-build signal.
- Report **intent rate** = clicks ÷ exposed users, against a pre-set bar (e.g. "build only if >5% of exposed click — illustrative"). Segment the clickers (are they your ICP?).
- **Never leave it live** — repeated dead doors cost trust. One exposure window, then kill or build. Pair with a follow-up survey/concierge to confirm the click meant the job, not curiosity (novelty inflates first-touch).

## 5. OEC design — WORKED (short-term proxy that predicts long-term value)
**OEC** (Overall Evaluation Criterion, Kohavi/Tang/Xu) = the **one** metric an experiment optimizes — a short-term, in-window proxy chosen *because it predicts* the long-term goal you can't measure in two weeks. Set it (and guardrails) **before** launch; never pick metrics after peeking.

Steps:
1. **Name the long-term goal** you actually care about (6-mo retained revenue, LTV).
2. **List candidate short-term proxies** measurable inside the experiment window.
3. **Validate** each proxy: a cohort split only shortlists (engaged users self-select). Confirm on past experiments or a long-run holdout that *moving* the proxy moved the long-term outcome. Check **sensitivity** (does it move on real changes?) and **directional alignment** (no proxy that rises while value falls — Goodhart).
4. **Compose** into a single OEC (a primary metric, or a normalized weighted combo).
5. **Attach guardrails** — must-not-regress metrics that catch the proxy being gamed.

*Worked (illustrative — food-delivery app):*
- Long-term goal: gross profit in week 26 per original signup (inactive signups count as zero). Window: first 14 days.
- Candidates: sessions/signup, items browsed, **completed orders/signup (14d)**, push opt-in.
- Validation on prior cohorts: users with **≥3 completed orders in 14d** retained at 58% to week 26 vs 19% for <3 → shortlisted only (correlational, and retention is not profit). Adopt it once past tests that raised 14-day orders — discount tests included — also raised week-26 gross profit per original signup. "Sessions" rose with a confusing UI (users lost, clicking around) → *rejected* (rises while value falls).
- **OEC = completed orders per signup in first 14 days** (provisional until that check passes).
- **Guardrails (ship-blocking if they regress):** contribution margin per signup (promos lift orders and burn profit), median delivery-time SLA, refund/cancellation rate, support-contacts per order, app-crash rate, **unsubscribe rate**, and (regulated contexts) any consent/disclosure metric. A treatment that lifts the OEC but blows a guardrail does **not** ship.
- Rule: a stat-sig *tiny* OEC lift may still not be worth shipping once you price the opportunity cost (eng, complexity, surface risk) — judge effect size vs the next-best use of the slot, not just p<0.05.

## 6. Experiment-design template (fill-in, pre-commit before launch)
```
Hypothesis (causal WHY, not just WHAT): We believe [change] will [mechanism] →
  moving [OEC] because [reason]. (Raviv: state the why — that's the learning.)
OEC: ____   Guardrails (must-not-regress): ____, ____, ____
Unit of randomization: user / session / account / cluster / time-slice  (see §8)
Smallest lift worth shipping (B): __%   Max harm accepted (H): __%   Expected true lift (T, must be > B): __%
Sample-size input = T − B, not T: that powers the interval to clear B. Sizing on T only shows "above zero".
Power: 80%   α: 0.05 two-sided (0.01 for costly or surprising ships)
Required N / expected duration: ____ (don't peek; fix the horizon)
Validity gates: SRM check (does the split differ significantly from design?) · pre-period/A-A balance ·
  no overlapping confound in window (outage/holiday/price/PR/campaign) ·
  invariant-metric check (a metric the change should NOT move)
Pre-committed decision rule, read from the confidence interval (write before unblinding):
  invalid test → investigate, decide nothing.  breached guardrail → do not ship, whatever the OEC says.
  win: interval wholly above B →__    loss: wholly below −H →__    flat: wholly inside −H…B →__
  unclear: anything else → redesign or rerun bigger; never call it a win
Segments to read: STATIC pre-treatment only (country, device, signup cohort)
Multiplicity plan: # comparisons = __ ; correction = Bonferroni / BH (see §7)
Interference risk: none / networked / marketplace → design = __ (see §8)
Analysis: novelty/primacy date-segmentation plan (see §9)
```

## 7. Multiple-comparison correction (Bonferroni / Benjamini-Hochberg)
Testing many metrics, variants, or segments inflates false positives: at α=0.05, **20 independent comparisons → ~64%** chance of ≥1 false "win" (1−0.95²⁰). Correct it.
- **Bonferroni** — control family-wise error: use threshold **α/m** (m = # comparisons). m=10, α=0.05 → require p<0.005 each. Simple, conservative; right when any single false positive is costly (e.g. shipping a harmful change).
- **Benjamini-Hochberg (BH)** — control the **false-discovery rate** (expected share of false wins among declared wins); more powerful for screening many metrics. Procedure: sort p-values ascending p₍₁₎…p₍ₘ₎; find the largest i with **p₍ᵢ₎ ≤ (i/m)·α**; declare 1…i significant.
- *Worked BH (illustrative, m=5, α=0.05):* p = 0.001, 0.008, 0.02, 0.04, 0.21. Thresholds (i/m)·α = 0.01, 0.02, 0.03, 0.04, 0.05. Largest i with p₍ᵢ₎≤threshold: i=4 (0.04≤0.04). → declare the first **4** significant (Bonferroni at 0.01 would pass only the first 2). Choose BH for exploration, Bonferroni for a go/no-go safety call.

## 8. Interference / SUTVA — networked & marketplace deep designs
Standard A/B assumes **SUTVA**: one unit's treatment doesn't affect another's outcome. False in **two-sided marketplaces, social graphs, shared-supply, shared-budget** systems — treated users spill onto control (a treated rider depletes the same driver pool a control rider draws from), biasing the measured effect. Two fixes:
- **Cluster / geo randomization** — randomize whole self-contained units (city, market, region, company/team) instead of individuals, so spillover stays *within* an arm. Cost: far fewer effective units → less power; needs many balanced clusters and often CUPED/variance reduction. Use when interference is spatial/organizational (delivery markets, ride-hail cities, B2B per-account features).
- **Switchback randomization** — randomize **time windows** (e.g. 30-min slices) ON/OFF across the *entire* market, comparing on vs off periods. Each market is its own control over time; handles strong supply/demand coupling. Watch carry-over between adjacent slices (add washout buffers) and time-of-day confounds (balance the schedule). Use when the market is too coupled to split geographically (pricing, matching, surge).
- Always state the interference risk in the design doc; "we randomized by user" in a marketplace is a silent validity bug, not a detail.

## 9. Novelty / primacy — date-segment, trust the steady state
Week-1 lift is contaminated: **novelty** (curiosity spike that fades) or **primacy** (users re-learn a changed flow, effect *grows*). Don't read the launch spike as the durable effect.
- Plot the **daily/weekly treatment effect** over the window. Fades to baseline → novelty (don't ship on the spike). Rises then plateaus → primacy (the steady state is the real, larger effect).
- Segment **new vs existing** users: novelty hits existing users hardest; a new-user-only readout often shows the true long-run effect sooner.
- Extend the window past the decay/learning curve before committing; if you must decide early, decide on the **trend's asymptote**, not the integral.

## Pitfalls (fast scan)
- SRM/Twyman first — test the observed split against the planned one (against a planned 50/50, a 51/49 split is noise at 100 users and a broken test at 100,000); debug a significant mismatch or a surprising result before interpreting.
- Segment only on **static pre-treatment** attributes — slicing on post-treatment behavior invents fake wins.
- Don't A/B everything (Raviv) — low-traffic, strategic/irreversible, or un-instrumentable bets → use judgment + qualitative evidence; if you can measure the result and comparable customers are still waiting, compare those offered the change with those still waiting (our addition; weaker proof than a randomized test); state the hypothesis (why), not just the prediction (what).
- Regulated (fintech/health): consent, adverse-action, clinical-safety guardrails **gate** the test — not optional metrics.

---

## Activation, retention, churn and channels

In short: Many people sign up for your product, few are left a month later. This page helps you see who gets value (activation), stays (retention) or leaves (churn), what to fix first, and which channel to try.

Start here: Take one week’s sign-ups from last month. Count how many reached Setup, Aha and Habit (first card below), and fix the largest drop.

Use when: Why do sign-ups not become active users? · Subscribers leave: failed payment or real cancellation? · Who should get a save offer? · Which growth channel fits our product? · Is our retention good?

### Find the step or rate that matters

A rate is the share of people who pass a step. Find the one that holds growth back and work there first.

**Setup → Aha → Habit** (Reforge; course notes, 2021): three steps from sign-up to regular use. Setup: ready to get the core value. Aha: gets it for the first time. Habit: repeats the core action. In our view: report each as % of one week’s completed sign-ups; fix the largest drop first. A low aha rate is often a setup failure (no data, no team invited), not weak value. ⚠️ A product used once a year shows no habit step in your window.

**Activation-milestone test** (Rachitsky & Timen, survey, 2022): checks that your “activated” action (the milestone) makes people stay. Activation rate = users who reach the milestone ÷ completed sign-ups. Valid milestone: those users stay ≥2× as often as the others, and an experiment that pushes more people there raises retention (our view: push a random half of new people, compare it with the other half). Example (ours): a month later 50% of those users are active, 25% of the others: 2×. Median (middle product) 25%, SaaS (subscription software) 30% (self-reported, 500+ products).

**User-state model + CURR** (from Zynga and MyFitnessPal; daily version Duolingo, Mazal, 2023): sort daily active users (DAU) by last visit: New · Current · Reactivated (7–29 days away) · Resurrected (30+). CURR (current user retention rate) = share of current users back the next day; every state has such a return rate. Ask a data analyst (our view) to simulate DAU for three years: raise one return rate 2% a quarter, hold the rest. Repeat for each rate; work on the one with the largest effect. In that simulation CURR moved DAU 5× as much as the next rate. In four years CURR rose 21%, DAU 4.5× (with other projects). ⚠️ Copy the simulation, not the answer: suspect activation first, because people who never got the value have little reason to come back (our view; §Metrics). With ~90% of DAU Current, Duolingo now calls CURR “increasingly imprecise” (2023).

**Max MRR, the growth ceiling** (Jason Cohen, A Smart Bear): the most MRR (monthly recurring revenue) you can reach at today’s sales and losses. `MRR added per month (new customers + upgrades + returning customers) ÷ share of MRR lost per month (cancellations + downgrades)`. $1,000 a month at 5% loss never passes $20k ($1,000 ÷ 0.05); halve the loss and the ceiling doubles. It can fall while MRR rises, so chart both. ⚠️ This ceiling disappears only if upgrades grow in step with your revenue and cover the losses (NRR, net revenue retention, stays at 100% or more at any size). Then only market size limits you.

### Split churn before you fix it

Churn mixes customers who decide to leave with customers whose payment failed. A save offer (a deal to stay) can help only the first.

**Failed payments vs real cancellations** (Stripe, 2024; RevenueCat, 2026): report them apart, and name one person responsible for each (our view). Failed payments are 25% of lapsed subscriptions (Stripe), 31–32% of cancellations on Google Play, 14–15% on the App Store. Soft decline (temporary) → timed retries (Stripe default: up to 8 in 2 weeks). Hard decline (permanent) → ask for a new card; retries cannot work. ⚠️ Vendor data. Save offers cannot fix failed payments.

**Retention futility** (Eva Ascarza, Journal of Marketing Research, 2018): the customers most likely to leave may not be the best to target with an offer. Give the offer to a random half, no offer to the rest (control group). Per segment (customer type), `uplift = renewal rate with offer − without`; send it only where uplift is clearly above zero. Example (ours): 70% renew with it, 60% without: uplift 10 points. In two field experiments, targeting by response to offers beat targeting by risk. ⚠️ In a small B2B base (selling to companies), noise (chance) hides the effect. A red health score says who may leave, not who can be saved.

**Cancel-flow save offers** (Churnkey, 2025, 3M cancel sessions): when a customer cancels, ask the reason, match one offer: discount for budget, pause for low use. Keep “cancel now” visible; a hidden exit traps people (our view; → User harm, minors, abuse and moderation). Already left? Test the offer on a random half first (our view). Top stated reason: budget (33%). Accepted offers: 54% discounts, 19% pauses. ⚠️ Vendor data, no control group. Judge a save on net revenue per customer from the day of the offer, discount months included, against a random no-offer group.

### Channels

A channel is how new customers find you, such as search or ads. It must fit the product and earn back its cost.

**Product-channel fit** (Brian Balfour, 2017): build the product to the channel’s rules: virality (users bring users) needs quick benefits and broad appeal; SEO (getting found in search) from user content needs users who create it. Test one or two channels at a time. With fit, one channel brings 70%+ of growth (observed, not a target). ⚠️ Essay with company examples, no dataset. Fit ends when the platform changes rules.

**CAC payback per channel** (Aleph × Benchmarkit, 2025 data, 198 companies): months until a new customer repays CAC (customer acquisition cost). `sales and marketing cost to win new customers ÷ (their new MRR × gross margin, the share left after direct costs)`. Example (ours): $1,200 cost ÷ ($100 MRR × 80%) = 15 months. Whole-company median for B2B SaaS: 16 months, bottom quartile (slowest fourth) 24+; 11 where a customer pays under $5k a year (our example: $100 a month is $1,200 a year), 22 at $50–100k. Payback, not LTV:CAC (customer lifetime value ÷ CAC), limits how fast a paid channel can grow: money must come back before you spend it again (worked example → PRO: growth §2; good levels → Business case, forecast and budget). ⚠️ Averages across channels or missing salaries flatter it.

### Benchmarks (directional, point-in-time)

Outside numbers show whether yours is far off. They are rough (directional) and tied to their date (point-in-time).

|Metric |Levels |Who was measured|
|---|---|---|
|**User retention, month 6** good/great |among registered users: consumer social 25/45% · among buyers: consumer transactional 30/50% · among paid SaaS starts: consumer 40/70%, small and mid-market 60/80% · base not stated: enterprise SaaS 70–75/90% |opinion of 20 growth practitioners, 2020. ⚠️ Not comparable with D30 (day-30 retention) in §Metrics (this source gives no time window for “active”) or GRR below (yearly revenue)|
|**NRR** (net revenue retention: the same customers’ revenue, now ÷ before), B2B SaaS median (top quartile) |contract under $12k a year: 98% (106%) · $12–250k: 102–104% (109–115%) · over $250k: 106% (110%) |private companies over $1M ARR (annual recurring revenue), SaaS Capital survey, 2025; best-in-class is higher (§Growth: ~120%+)|
|**GRR**, B2B SaaS median |90–91% up to $250k a year · 95% above. GRR (gross) = NRR without upsell or price rises, never over 100% |same survey|
|**GRR/NRR**, AI-native (built on AI) median |over $250 a month: 70/85% (B2B SaaS in the same data: 70/89%) · $50–249: 45/61% · under $50: 23/32% |about 200 AI-native companies from $250k ARR, ChartMogul 2025. ⚠️ Not comparable with the survey|
|**Download to paid**, day 35 |hard paywall (subscribe first) 10.7% · freemium (free basics) 2.1%. Yearly subscribers kept after one year: hard paywall 27%, freemium 28% |mobile apps, RevenueCat 2026. ⚠️ Not free→paid as in §Growth (software sign-ups, ~6 months)|

⚠️ Do not copy a trial length. Across apps, 17–32 day trials convert 42.5%, 4 days or less 25.5% (RevenueCat, observed, not tested). In one SaaS firm’s randomized test, 7 days gave 5.59% more subscriptions than 30 days; 14 days gave no clear gain (Yoganarasimhan et al.).

### From practice

What people who do this work say about it, in their own words.

- Keep sign-up steps that show why the product fits. At MasterClass and Anthropic, questions decide what to recommend; at Mercury, added steps in a long form helped. He says the right extra steps raise conversion, gives no figures, and advises a test on your own flow. “cut friction when it doesn't add to the experience of helping a user understand why the product is for them” Amol Avasare, Head of Growth, Anthropic, Lenny's Podcast, April 2026.

- Cancel-reason lists can be noise: ask an open question. This page names budget as the top stated reason; at SmartBear, the first item in the list led until the order was random. He advises "What made you cancel?", wording from Groove; most people still will not answer. “So then we randomized the list so everyone saw a different order of the list, and now all the items were picked equally” Jason Cohen, founder of WP Engine and SmartBear, Lenny's Podcast, January 2026.

- Six months later, recheck customers you saved from failed payments. This page covers failed payments; at Shopify, better alerts gave a large early gain, but little lasting gain in merchant sales. He thinks those merchants were less committed. One company: keep a comparison group without alerts. “You look back six, 12 months. There was really no long-term lift.” Archie Abrams, VP Product and Head of Growth, Shopify, Lenny's Podcast, November 2024.

### Where to go next

No data on these steps: → Tracking plans and metric drops. Too few users to test: → Prove a change without A/B tests.

---

## Prove a change without A/B tests

In short: Your feature went live for everyone, and your boss asks if it worked. No randomized A/B test (chance decides who gets the change)? This page helps you find a fair comparison and say how sure you are.

Start here: Grade the last “it worked” you heard, 1 to 5 (first card). With only a before/after chart, find a similar group without the change.

Use when: It shipped to everyone; did it work? · Too few customers for a test? · Why do feature users stay longer? · How strong is our proof? · Can we trust our estimate? To randomize cities or time windows → PRO: growth §8.

What can you still use (our routing)? Launch order → random order. Promotion only → encouragement. Some untouched units (users, teams) → difference-in-differences. An untouched market → CausalImpact. Only past data → interrupted time series. A few customers → multiple baseline.

### Grade the claim

A claim says a change worked. Check its proof before others build plans on it.

**Maryland Scientific Methods Scale** (Sherman and others, 1997): grade each claim by its proof. (1) two things go together at one moment (correlation); (2) before/after, or a group not shown to be similar; (3) comparable units with and without the change; (4) several such units, other factors controlled; (5) random assignment. “Works” needs at least two level-3 studies with tests against chance (significance) and most evidence behind it. One comparable untouched group lifts a before/after chart from 2 to 3. ⚠️ Built for crime prevention; it does not say if results transfer.

### Pick the design

A design is a way to estimate what would have happened without the change. Take the one that fits (list at the top).

**Random-order staggered rollout** (stepped wedge, review: Brown and Lilford, 2006; wave sizes: Xiong and others, 2019–2023): launch in waves, their order drawn by lot; compare switched-on with waiting units in the same weeks. Near-optimal wave sizes: few, many, few if the effect takes several periods; equal if immediate. ⚠️ An order set by sales or volunteers is biased (unequal groups): use difference-in-differences. Waiting units must not feel the change.

**Encouragement design** (theory: Angrist, Imbens and Rubin, 1996; guide: Spotify, 2023): leave the feature on for all; randomize only who gets a nudge (a banner). Effect on users the nudge moved = outcome gap ÷ usage-rate gap, nudged vs not. Example (ours): per 100 people, the nudge adds 10 feature users and 2 renewals. 2 ÷ 10: for those 10, the feature raises renewals by about 20 percentage points. ⚠️ The nudge must not change the outcome by itself. A small usage gap makes the result unreliable (ask an analyst for the first-stage F, a check that the nudge moved usage: textbook minimum 10). Needs many users: with a 10-point usage gap, about 100 times (1 ÷ 0.1²) as many as a test where everyone offered uses it (our arithmetic).

**Difference-in-differences** (early uses: Semmelweis, 1840s; Snow, 1855; guide: Baker and others, 2025): compare how far two groups moved; levels may differ. Effect = (with the change, after − before) − (without it, after − before). Example (ours): use rises 40% to 50% with the change, 30% to 34% without: 10 − 4 = 6 points. In percent: 6 ÷ 44 (40 + 4, the level without the change), about 14%. Assumes both would have moved in parallel without the launch. In waves, never compare against already-switched units. ⚠️ The trend assumption cannot be tested. Parallel pre-launch lines prove little: the check may miss a gap (Roth, 2022).

**Interrupted time series** (tutorial: Bernal and others, 2017, formula corrected 2020): extend the old trend and measure the gap. Example (ours): 100 sales (b0) grow 2 a week (b1). Launch adds 10 at once (b2), then growth is 3 (b3 = 1). For analysts: Y = b0 + b1·time + b2·post + b3·(time − launch time)·post (Y: your metric; post = 0 before launch, 1 after). b0 + b1·time is the old trend. b2 is the jump and b3 the slope change, both measured from the old trend, not the old average. Write the expected shape before you look. ⚠️ Adjust for season. Another launch-week event gets the same credit.

**CausalImpact** (Brodersen and others, Google, 2015; R package): statistics software that forecasts your metric without the launch. Pick control series: numbers the launch cannot touch (another market). The model learns their pre-launch link to your metric. Effect = actual − forecast. Example (ours): your sales were twice another market’s. It now sells 60: forecast 120, actual 132, effect 12. ⚠️ If the launch moved a control, the effect can be too high, too low or false.

**Multiple-baseline design** (older design; US What Works Clearinghouse standards 5.0, 2022): compare each customer with its own past (baseline). Switch customers on at three or more dates. Claim cause only if at least three customers, each with a different date, move after that date, while waiting customers stay within their usual ups and downs. The standards’ top rating needs 6+ data points before and 5+ after, per customer; the lower, 3+. ⚠️ Made for education; using it on customers is our view. “Three” is a convention (2010 pilot standards).

### Catch a false win

A false win looks like success, but your change did not cause it. Check both traps before you report.

**Regression to the mean** (Francis Galton; formula via William Trochim; remedies: Linden, 2013): with no action, a group picked for extreme scores drifts toward the average (mean). With a straight-line link between periods, and the same average and spread, it closes about 100×(1−r)% of its gap (r: correlation between periods, all accounts; 1 is a perfect link). At r 0.5, half closes: a useless rescue plan for your worst accounts looks good. Pick on the average of several periods and hold some accounts back by lot. ⚠️ Small for units near the average.

**Intention-to-treat comparison** (lesson: Coronary Drug Project, 1980): group people by your offer, not their use. Do not compare users of the change with non-users: they already differ, and adjusting for user data may not fix that. Compare everyone offered the change, used or not, with everyone not offered it. No random offer? Use a design above. ⚠️ Low use dilutes the effect.

| Weak comparison | It showed | Better answer | Measured on |
|---|---|---|---|
| Ad viewers vs non-viewers, adjusted on 5,000+ user attributes | median lift (increase), upper/middle/lower funnel (path to purchase): 83/58/24% (machine learning), 173/176/64% (matching similar users) | randomized: 29/18/5% | 663 US Facebook ad tests, 2019–2020; product features untested |
| Took ≥80% of their placebo (dummy pills) vs less | 15.1 vs 28.3% died in five years | no drug effect possible | 2,789 men on placebo, heart-drug trial |
| Difference-in-differences, about 20 years of data, usual standard errors (error margins) | up to 45% of fake laws “significant” (looked real) | 5% expected; use one average before, one after | US women’s wages by state, published 2004 |

### Measure it

This measures your method, not the product. Learn how wrong it can be before others rely on it.

**Fake-launch test** (placebo test; early use: LaLonde, 1986; review: Imbens and Xu, 2025): test your method where the right answer is zero: on a pre-launch metric or with a fake, earlier launch date. If the effect is not near zero, do not claim cause. ⚠️ A pass is not proof; methods that agree can share one bias.

**Replay error** (after Gordon and others, 2022; this use is ours): old A/B tests have a trusted answer, with a confidence interval (likely range). Hide their control group (users without the change) and estimate the lift with your method. Quote the gap to the tested lift, and that range, beside your next claim.

### From practice

What people who do this work say about it, in their own words.

- Calculate how long a test must run before you start. With few customers, a power analysis shows the smallest effect a test can detect and the time needed. Opendoor often skipped it, Tolkin says. He accepts six months only for important questions that are hard to answer otherwise. “don't just force yourself into A/B testing without running the power analysis” Brian Tolkin, head of product at Opendoor, earlier Uber, Lenny's Podcast, August 2024.

- Skip the test if one month brings too few users. This page gives before/after a low grade (2 of 5); Verna finds it good enough for growth changes you can undo. She checks after 1, 7 and 28 days, but still tests big strategic changes and high-traffic pages. “My rule of thumb, if we cannot collect the sample size in the month, we shouldn't test it, period.” Elena Verna, growth adviser, earlier Amplitude, Miro and Dropbox, Lenny's Podcast, January 2025.

- A year of small test wins can add up to nothing. Cohen describes teams that keep A/B test winners for a year, yet conversion rates stay the same, because most wins were false; he excepts very sophisticated teams. Compare claimed wins with your main number (our step, any method). “you should be like 50 or a hundred percent better because you've stacked these things, and you look back, and like nothing's different” Jason Cohen, founder of WP Engine, four-time founder, Lenny's Podcast, January 2026.

### Where to go next

The change did not work: → Executive updates and bad news. The data is missing: → Tracking plans and metric drops.

---

## Behavioral economics for products

In short: Behavioral economics studies how people really choose. How you present a choice changes what people do, usually a little. This page helps you find what stops people, change it, and predict the gain.

Start here: Pick one step where users stop. Write who does what, by when: “new users do two workouts within seven days”, not “log in” (rule: consultancy Irrational Labs). Then ask the questions in COM-B diagnosis (first card below).

Use when: Why do they ask for it but not use it? · Should this be on by default? · Too many options? · Must it be faster? · How much gain to expect? · Is this help or a trick?

### Find what stops people

People stop for different reasons, and each needs its own fix. Ask them why, then check a long path step by step.

**COM-B diagnosis** (Michie, van Stralen & West, 2011; questions: Public Health England, 2019): behavior (B) comes from capability, opportunity and motivation. Ask people who stopped, and find which one is missing. Capability: do they know how? Opportunity: do they have the time and money, and does anything prompt them? Motivation: do they want this more than the alternatives? Match the fix: explain, change the step, or show the benefit sooner (examples ours). If they want something else, return to discovery, the search for what people need (our view; → PRO: discovery §6). ⚠️ Tested in a survey of health workers; no product case found.

**Sludge audit** (idea: Cass Sunstein; method: New South Wales government, 2024): friction slows people down; sludge is friction without a good reason. List every action and wait on a long path, such as a refund: how many finish, how long it takes, how hard it is (1 to 5). Remove, shorten or explain the worst. Keep friction that prevents harm: TikTok prompts on unverified videos cut shares by 24% (controlled test: another group saw the old version; told by the designers, size not given). ⚠️ Results we found: public services, no control group.

### Change the choice

Change what people must do before you change the words. The cards check what happens when people do nothing, and how many options they see. Two US nudge units tested nudges, small changes in how a choice is presented, in 126 trials. On average, redesigned choices gained 7.0 percentage points (20% to 27%, say; 12 trials), reminders 2.5, “others do this” messages 0.9. A pattern, not proof.

**Default check** (58 studies: Jachimowicz et al., 2019): a default is what happens when people do nothing. Pick what most users would choose with time to think (our view). Count the end result, not who keeps the default: on a German donation site, defaults changed single gifts but not the total; a higher default tip to the site did raise tips (Altmann et al., 2014). At nine US employers, savings defaults seemed to add 2.6% of pay; counting people who left or cashed out, 0.6% (Choi et al., 2024). For paid extras or users under 18: → User harm, minors, abuse and moderation. ⚠️ Usually strong at first; several studies found no effect.

**Four checks before you cut options** (Chernev, Böckenholt & Goodman, 2015): is the choice hard? Are options hard to compare? Are people unsure what they want? Do they want to finish fast? Mostly yes: recommend one option, then test a shorter list (our order). One Medical’s sign-up ended on one recommended provider, not a homepage: 20% more bookings (controlled test, employer-paid members, size not given). Mostly no: keep the range. ⚠️ In 50 earlier experiments, more options had an average effect near zero (2010).

### Change how it feels

Rory Sutherland (ad agency Ogilvy UK, author of *Alchemy*) argues that changing how a thing feels can beat an expensive change to the thing. He tells stories; “measured” marks other people’s results.

**Perceived-value check** (Rory Sutherland, talks, 2011–2024; steps ours): before you pay for “faster” or “more”, write what users doubt at that moment. Test one cheap change to what they see or know (story: wi-fi on Eurostar trains, not a shorter trip). Write the opposite of your plan and ask who would want it. Price too low to trust? Say what the offer leaves out (story: budget airline easyJet). ⚠️ Ideas, not proof: he says that marketing results do not always repeat.

**Wait audit** (David Maister, 1985; Sutherland’s story: London Underground countdown boards): for Maister, not knowing makes a wait feel longer. Show the true time, the reason, and that you have started. Measured: with live bus times on their phones, riders felt the wait as about 13% shorter (Watkins et al., Seattle, 2011; not a random test: they chose the app). Measured: when Uber explained each step of a shared-ride match, cancellations fell by 11% (controlled test, reported 2019, size not given). ⚠️ Track the real wait too: a nicer screen can hide a worse service (our view).

**Show the work** (Buell & Norton, 2011): people value a service more when they see its effort. Measured on a simulated travel site (118 people in four groups): 62% chose a 30-second wait that showed its work, not the same results at once; 42% with only a progress bar. Poor results reverse this. Stream AI answers as they are written, except those that a check or a person must approve first. Measured: the same text won 57% of decisive votes (no ties) streamed, 29% when shown at once (one site, 265 texts, 2026, not yet peer-reviewed). Add no delay: slower first answers cut follow-up questions. ⚠️ Show only real work.

### Expect small gains

A test with too few people can miss a small gain, so first decide what gain to expect. The table lists claims that promise too much.

**Realistic-lift rule** (DellaVigna & Linos, 2022): lift is the gain that a change brings. Nudges gained 8.7 points in 26 published papers, but 1.4 in the 126 trials above. A separate review of 200+ nudge studies, corrected for unpublished failures, showed no clear average effect; some nudges may still work (Maier et al., 2022). Plan for 1 to 2 points (our view). To see 17.3% rise to 18.7%, you need about 11,800 people per group (our arithmetic: 5% false alarms, 80% chance to see it). Twice the gain needs about a quarter of the people (same arithmetic). In 6,700 tests on websites, mostly shops and travel sites, 90% moved revenue under 1.2% (one vendor, 2017). ⚠️ The trials: mostly emails and letters; default changes left out.

|Stop quoting |Later evidence |Do this (our view) |
|---|---|---|
|“Losses feel twice as strong, so threaten a loss” |On average 1.96 times in one review, 1.31 in a review of risky choices (both 2024). Loss wording in pay contracts: effect 0.33 in the lab, 0.02 in the field (0 is none; we read only the abstracts) |Expect about zero gain |
|“A decoy tier sells the tier beside it” |A decoy is there only to make another option look better. 11 reliable effects in 91 attempts, chance level when words or pictures describe the options (2014). About 1% shift in 3.6 million UK wine purchases (2025; both abstracts only) |Test the page without it (→ PRO: pricing §6) |
|“Sign the form at the top and people tell the truth” |No effect in repeats (2020); original retracted, 2021 |Check the data people enter |

### Stay on the side of help

The same tools can help people or trick them. Check which before launch.

**Three rules and the regret test** (Richard Thaler, 2015; Nir Eyal, 2018): Thaler: never mislead; make “no” one click away; have good reason to believe the person gains. Eyal: if users knew all you know, would they still do it, or regret it? Ask a few users before launch and each test group a week after. Do not ship a version that wins sign-ups but loses on regret or refunds (both our view). For the screen, run the dark-pattern test (does it push or mislead people? → User harm, minors, abuse and moderation). ⚠️ Not a legal test.

### Measure it

Count both: did more people act, and did they get what they wanted?

Example: budgeting was one finance app’s most requested feature. A controlled test (9,035 people, 2019) showed more use but no clear change in spending. Measure again later: only 8% of 54 four-week gym programs had a measurable effect afterward (2021, abstract only).

### From practice

What people who do this work say about it, in their own words.

- Fix the return visit too, not only sign-up. At Headspace, sign-up questions and one recommended course doubled course starts, but meditation did not clearly rise. One likely reason: the course was hidden later. Show it when people return. Her firm's controlled test, size not given. “we got doubled course enrollments from this intervention, very impressive. And we did not get more people to meditate.” Kristen Berman, CEO and co-founder, Irrational Labs, Professor Game, September 2026.

- Do not preselect when choosing is the commitment. Let people pick their own goal. In his team's Duolingo tests, a button to refuse a streak goal won; a preselected, harder goal sped people up but lost clearly (no figures; the losing test changed two things). “that act of selecting, I think it's 30 days, I think it's 14 days, was where we were getting so much of the engagement” Jackson Shuttleworth, Group PM, Retention Team, Duolingo, Lenny's Podcast, December 2024.

- After a failure, show what the user did well. Test an encouraging screen after a failure. Chess.com showed best moves, not blunders, after a lost game: 25% more game reviews and 20% more subscriptions, he says (his company's experiment, size and length not given). “we flip it on its head and so we show you your brilliant moves, your best moves, and we have coach say something encouraging” Albert Cheng, Chief Growth Officer, Chess.com, Lenny's Podcast, October 2025.

### Where to go next

No test possible: → Prove a change without A/B tests. People act once, then stop: → Activation, retention, churn and channels.

---

## From practice: the everyday subjects

What people who do this work say about subjects of the base file, in their own words.

### Growth

- Make the product faster for the users you already have. After a failed 2018 redesign, Snap worked on speed for current users, mainly on Android; Sellis credits this with years of growth. He gives no Snap figures and ties the lesson to network products (more users, more value). “what we laser focused on after that was performance, particularly on Android, existing people who are already using the app just making it much, much faster” Peter Sellis, ex-Head of Product, Discord; first Snapchat PM, Lenny's Podcast, September 2026.
- Check a setting users ask for again after some months. With a time-ordered feed as the default, usage fell, Mosseri reports; over months, satisfaction in surveys fell too, though the choice may please at first. He gives no figures and says the business has an interest here. “you see not only does usage go down, overall sentiment goes down.” Adam Mosseri, Head of Instagram, Lenny's Podcast, July 2026.

In “From practice”, “this page” means the section on that subject. The quotes belong to the people quoted and to their publishers; the CC BY-SA license does not cover them.
===== END PRO: GROWTH =====
