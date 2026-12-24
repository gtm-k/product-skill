===== BEGIN PRO: PRICING =====
Load when: you must set or defend an actual *number* — run a Van Westendorp or Gabor-Granger study, read a revenue-maximizing price off a curve, compose Good/Better/Best tiers, design price fences, price an outcome/AI feature against a cost envelope, or model whether a new tier expands or just relocates revenue. The base §Pricing names these tools; this module runs them. All numbers below are **illustrative**; all rules of thumb are **directional / point-in-time — re-test on your own data.**

Spine (don't skip the order): **EVC sets the ceiling → Van Westendorp finds the acceptable band → Gabor-Granger finds the revenue-max point inside that band → tier architecture + fences capture it → cohort model confirms it's incremental.** Value-based, never cost-plus (Ramanujam, *Monetizing Innovation* 2016; Campbell, ProfitWell/Paddle). Price is discovered from the customer, not derived from your costs.

## 1. EVC — the value ceiling (Nagle & Holden, *Strategy & Tactics of Pricing*)
`EVC = price of next-best alternative + monetized value of your differentiation − switching cost.` This is the ceiling WTP *can* reach; it is not the price. Start by testing a premium of ~10–25% of the *quantified differentiation value* (directional; Ramanujam: 10–20% of value is great for classic SaaS, while the best autonomous, attributable AI charges 25–50%) — leave the rest as the customer's surplus or you kill adoption.
- **Fill-in:** alternative $____ + differentiation $____ (quantify in the customer's unit: hours saved × loaded rate, error cost avoided, revenue unlocked) − switching $____ = **EVC $____/period.**
- Judgment: a large EVC–WTP gap is a question before it is a price. Is the value estimate wrong, is this the wrong segment, is switching costlier than you think, or is the value not believed? Only the last one is a communication job.

## 2. Van Westendorp PSM — the acceptable band (Peter van Westendorp, 1976)
Survey the *target segment only* (~100+ responses, directional). Four questions, asked about your specific product:
1. **Too cheap** — at what price so low you'd doubt the quality?
2. **Cheap / a bargain** — at what price is it a good deal?
3. **Expensive** — at what price does it start to feel expensive but you'd still consider it?
4. **Too expensive** — at what price is it so high you'd never consider it?
Plot cumulative curves (too-cheap and cheap descending; expensive and too-expensive ascending). Read the **four intersections**:
| Point | Intersection of | Reads as |
|---|---|---|
| **PMC** Point of Marginal Cheapness | too-cheap × expensive | floor — below this, quality doubt costs you sales |
| **OPP** Optimal Price Point | too-cheap × too-expensive | price where resistance is balanced/minimized |
| **IPP** Indifference Price Point | cheap × expensive | the "normal/expected" price; median WTP; where a market leader often sits |
| **PME** Point of Marginal Expensiveness | cheap × too-expensive | ceiling — above this, too-expensive dominates |

**Range of Acceptable Pricing = PMC → PME.** OPP and IPP sit inside it.
- Read the *distribution*, not the average — a bimodal too-expensive curve = two segments hiding in one survey; split and tier to each.
- Limitation (say it out loud): PSM measures *stated* price perception, not purchase intent or volume — it bounds the band, it does **not** pick the price. That's Gabor-Granger's job. Never ship a price on PSM alone.

## 3. Gabor-Granger — demand & the revenue-max price (André Gabor & Clive Granger)
Inside the PSM band, test **discrete price points**: "at $X, how likely are you to buy?" (binary, or top-2-box of a Likert) across 4–6 prices. Build the demand curve = % accepting at each price, then:
`Revenue index(P) = P × acceptance(P).` The price that **maximizes the revenue index is your revenue-max price** (assuming ~zero marginal cost; for high-COGS or AI features, maximize `P × accept × margin%` instead — see §8).
- Gabor-Granger gives revenue-max and the demand elasticity; it does **not** test packaging or feature trade-offs.
- Bias watch: respondents over-accept hypothetical prices — discount stated acceptance, and validate the top candidate with a real fake-door/checkout test before locking.

## 4. Conjoint / MaxDiff — *what goes in which tier* (Green & Rao conjoint; Louviere MaxDiff)
PSM/G-G price the *whole product*; conjoint prices the *parts* so you can compose tiers.
- **Choice-based conjoint (CBC):** show bundles (features × price), force trade-off choices, estimate **part-worth utility** per feature and the **WTP for each attribute** (utility gain over the without-feature level ÷ the size of the price coefficient). Use it to decide which features are tier-movers vs. table stakes, and to simulate share/revenue under a proposed Good/Better/Best lineup.
- **MaxDiff** (best–worst scaling): cheaper, no price; ranks features by relative importance when you only need "what do they value most?" to slot Leaders vs Fillers (base §Pricing). Use MaxDiff to *triage the feature list*, conjoint to *price the bundle*.
- Map outputs to Ramanujam's **Leaders / Fillers / Killers:** high WTP + tier-mover = Leader (lead the tier, charge for it); low WTP = Filler; a bundle worth *less* with the feature than without it = Killer — never bundle a Killer with a Leader.

## 5. WORKED EXAMPLE — EVC → PSM → Gabor-Granger → defended price (all numbers illustrative)
B2B analytics product, new "**Pro**" tier, target = mid-market data teams.
- **EVC:** next-best tool $200/mo + differentiation (saves an analyst ~5 hrs/mo × $60/hr loaded = $300/mo) − switching cost ~$50/mo = **EVC ceiling ≈ $450/mo.** Capturing 25% of the $300 differentiation ≈ $75 premium over the alternative → value-based target ~$275 (top of the 10–25% range); ceiling $450. Headroom exists; WTP, not value, will bind.
- **PSM (n≈150):** PMC $120 · OPP $180 · IPP $210 · PME $320. **Acceptable band $120–$320**, optimal ~$180.
- **Gabor-Granger** across $150/$200/$250/$300: accept 70% / 55% / 38% / 22%. Revenue index = 105 / **110** / 95 / 66 → **highest tested point: $200/mo.**
- **Reconcile — name the disagreement:** value says ~$230–$275 (alternative $200 + 10–25% of the $300); PSM optimal $180 / ceiling $320; G-G best tested point $200. PSM and G-G agree on ~$180–$200; value sits above both, so WTP binds. **Defended list price: $199/mo** — next to the best tested point, inside the band, but just under the alternative, so it captures none of the differentiation yet. **Defense in one line:** "Next to the best price we tested on stated demand; the gap to ~$230–$275 is either unproven value or a wrong estimate — prove the 5 hrs with buyers, then re-test." Annual: **$2,000/yr** (round, ~16% off — see signals below).

## 6. Tier architecture — Good / Better / Best
- **Inter-tier ratio ~1 : 2.5–3 : 5** (directional). With Better = $199 → Good ≈ $79 (the "1"), Best ≈ $399 — the 5× top tracks the ratio ($79 × 5 ≈ $395, rounded up to a charm/anchor point). Want a higher Best ($499–$599)? Fine — but that's *stretching above 5×* as a deliberate price anchor, so call it that; don't present $499–$599 as a clean derivation from a 5× ratio, because it isn't.
- **Anchoring:** the high Best tier makes Better look reasonable — list Best first/leftmost or most-prominent so it sets the reference. **Center-stage:** make **Better** the visually highlighted "most popular" — most buyers pick the middle when one is framed as default. **Decoy (asymmetric dominance):** a tier that is clearly dominated by Better (slightly worse, nearly same price) pushes choice toward Better; use sparingly and never deceptively.
- **Round vs charm signals (directional):** charm ($199, $49) signals *value/deal* — fits self-serve, monthly, prosumer, B2C. Round ($200, $2,000, $50k) signals *quality/trust/premium* — fits B2B annual, enterprise, sales-led. Match the signal to the buyer: $199/mo self-serve list, $2,000/yr round for the committed annual buyer.
- Each tier needs a **value metric** (Campbell) — the unit that scales with delivered value (seats, events, GB, resolved tasks). The bill should grow as the customer succeeds.

## 7. Price fences — let segments self-sort without arbitrage (taxonomy)
A fence is a rule that keeps a low-WTP buyer from taking the high-WTP price. Three families:
| Fence type | Mechanism | Examples | Watch-out |
|---|---|---|---|
| **Feature / product** | capability gating | advanced analytics, SSO/SAML, API limits, SLA, audit logs | gate SSO behind premium **only when moving up-market**; put it in the base tier for government or security-led buyers (CISA disagrees with gating — base §Pricing) |
| **Usage / metric** | quantity of the value metric | seats, events, rows, storage, calls, environments | the metric must be one the buyer already equates with "more value," and hard to game/under-report |
| **Segment / identity** | who or how they buy | student/nonprofit/region/PPP, channel, commitment term (annual vs monthly), volume/contract | identity fences need verification + must be defensible/fair; geographic fences invite grey-market arbitrage |

Rule: a fence is legitimate only if the lower-WTP segment *can't easily jump it* and the gating tracks real value, not artificial crippling.

## 8. Outcome & AI pricing — cost-per-task envelope + margin-inversion caveat
Seats erode where agents do the work, not wherever AI appears. Human-in-loop → seat, or seat + metered usage. Autonomous → **consumption** (per run, output or token) by default; **outcomes** (per resolved ticket, per successful match) only if the result is observable, attributable to you, and contractible — used by ~10% of the vendors in Bain's hybrid-meter comparison, with solid evidence only in customer support (Bain, 2026). Before launch, write down what counts as "resolved", the baseline, whose system measures it, and the dispute rule. Inference is **variable COGS**, so model `P × accept × margin%`, not `P × accept`.
**Cost-per-task envelope (fill-in):**
`cost per successful outcome = (tokens/attempt × $/token + infra/attempt) × attempts per success.` Cheaper tokens ≠ cheaper outcome: a model upgrade or wider agent scope can eat the drop — re-run this envelope on each.
- Illustrative: $0.04/attempt × 1.8 attempts per resolution = **$0.072 COGS per resolved ticket.** Price per resolved ticket $0.50 → margin on tokens + infra ~86%. Set a **margin floor** (e.g. ≥70%) as a guardrail metric — on this tokens + infra basis only. Don't hold full gross margin to it: the median *target* AI margin in a 2026 survey was ~50% vs SaaS's 70-80%+.
- **Margin-inversion caveat (the trap):** pure outcome pricing inverts margin the moment model cost > price captured — a hard task that needs 6 retries, or a model-price/usage spike, can make a "win" lose money. Mitigations: a per-outcome **cost ceiling / circuit-breaker**, a retry cap, a customer spending limit, hybrid floor (committed allowance + overage — floors revenue *and* makes the buyer's base bill forecastable), and re-pricing rights on model-cost change. **Credits** hedge margin but aren't a value metric — publish what one unit of work burns. Hold the envelope as a *live guardrail*, not a launch-day assumption.
- Map to the base **AI three-tier metric stack:** quality (eval pass-rate) → experience (resolved-without-handoff) → **unit economics (cost per *successful* task, margin envelope).** Delight that loses money per successful task doesn't ship.

## 9. Cannibalization / cohort-migration model — is the tier *incremental*?
A new tier that just relocates revenue you already had is a loss dressed as a win. Decompose monthly:
`Net-new revenue = (net-new customers × tier price) + (upsell from lower tiers × Δprice) − (existing customers downgrading × Δprice) − (new buyers diverted from a higher tier × Δprice) − churn delta.` Count each buyer once: net-new = no purchase otherwise. With material COGS (§8), run it on contribution (price − cost to serve), and then include lateral moves: same price, but a different cost to serve can turn the total negative.
- **Cohort split:** tag every buyer of the new tier as **net-new / upsell / lateral / downgrade / diverted** (would have bought a higher tier). Only net-new + upsell are expansion; the rest is migration. Measure churn delta separately, in the same monthly dollars. Track for ≥2–3 cohorts before declaring success.
- **Decision rule:** ship/keep the tier only if the net-new line above is positive (expansion − migration − churn delta, on contribution margin where COGS is material) *and* the guardrails below hold; otherwise re-test.
- **Post-launch instrumentation (base §Pricing):** NRR, tier mix / attach rate, win rate by tier, and a **sales-cycle-length guardrail** (a new tier that adds a decision and slows deals can be net-negative even if mix looks good). Re-test pricing ≥ quarterly and on every packaging or model-cost change.

**Pre-lock blind-spot check (pricing is Type-1 / high-stakes → run the FULL check):** (1) which method am I trusting and what does the *other* say (PSM band vs G-G point vs EVC ceiling — name the disagreement)? (2) is my survey segment the real buyer, or a convenience sample? (3) are my benchmark ratios outlier-winner survivorship? (4) is "outcome pricing is inevitable" a recency artifact of cheap capital / current model prices? (5) contrarian: would a single simple price out-convert this whole architecture by removing choice friction? Name a concrete failure mode to watch.
===== END PRO: PRICING =====
