===== BEGIN PRO: PRICING =====
Load when: you must set or defend an actual *number* — run a Van Westendorp or Gabor-Granger study, read a revenue-maximizing price off a curve, compose Good/Better/Best tiers, design price fences, price an outcome/AI feature against a cost envelope, or model whether a new tier expands or just relocates revenue. The base §Pricing names these tools; this module runs them. Numbers in the worked examples are **illustrative**; all rules of thumb are **directional / point-in-time — re-test on your own data.**

**Also in this module, and only here:** Price rises, discounts and billing.

Spine (don't skip the order): **EVC sets the ceiling → Van Westendorp finds the acceptable band → Gabor-Granger finds the revenue-max point inside that band → tier architecture + fences capture it → cohort model confirms it's incremental.** Value-based, never cost-plus (Ramanujam, *Monetizing Innovation* 2016; Campbell, ProfitWell/Paddle). Price is discovered from the customer, not derived from your costs.

**Contents:** 1. EVC · 2. Van Westendorp PSM · 3. Gabor-Granger · 4. Conjoint / MaxDiff · 5. WORKED EXAMPLE · 6. Tier architecture · 7. Price fences · 8. Outcome & AI pricing · 9. Cannibalization / cohort-migration model · Price rises, discounts and billing · From practice.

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
- **Anchoring:** the high Best tier makes Better look reasonable — list Best first/leftmost or most-prominent so it sets the reference. **Center-stage:** make **Better** the visually highlighted "recommended" tier (write "most popular" only if your sales show it) — most buyers pick the middle when one is framed as default. **Decoy (asymmetric dominance):** a tier that is clearly dominated by Better (slightly worse, nearly same price) is said to push choice toward Better. Do not count on it: 11 reliable effects in 91 attempts (Yang & Lynn, 2014, abstract), about a 1% shift in 3.6 million UK wine purchases (2025, abstract). Test the page without it; use sparingly and never deceptively.
- **Round vs charm signals (directional):** charm ($199, $49) signals *value/deal* — fits self-serve, monthly, prosumer, B2C. Round ($200, $2,000, $50k) signals *quality/trust/premium* — fits B2B annual, enterprise, sales-led. Match the signal to the buyer: $199/mo self-serve list, $2,000/yr round for the committed annual buyer.
- Each tier needs a **value metric** (Campbell) — the unit that scales with delivered value (seats, events, GB, resolved tasks). The bill should grow as the customer succeeds.

## 7. Price fences — let segments self-sort without arbitrage (taxonomy)
A fence is a rule that keeps a high-WTP buyer from taking the price meant for low-WTP buyers. Three families:
| Fence type | Mechanism | Examples | Watch-out |
|---|---|---|---|
| **Feature / product** | capability gating | advanced analytics, SSO/SAML, API limits, SLA, audit logs | gate SSO behind premium **only when moving up-market**; put it in the base tier for government or security-led buyers (CISA disagrees with gating — base §Pricing) |
| **Usage / metric** | quantity of the value metric | seats, events, rows, storage, calls, environments | the metric must be one the buyer already equates with "more value," and hard to game/under-report |
| **Segment / identity** | who or how they buy | student/nonprofit/region/PPP, channel, commitment term (annual vs monthly), volume/contract | identity fences need verification + must be defensible/fair; geographic fences invite grey-market arbitrage |

Rule: a fence holds only if the higher-WTP segment *can't easily jump it*, and it is legitimate only if the gating tracks real value, not artificial crippling.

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
- **Post-launch instrumentation (base §Pricing):** NRR, tier mix / attach rate, win rate by tier, and a **sales-cycle-length guardrail** (a new tier that adds a decision and slows deals can be net-negative even if mix looks good). Re-test pricing on new buyers ≥ quarterly and on every packaging or model-cost change; raise prices for existing subscribers less often (App Store, Dec 2026: a large rise, a second rise within 12 months, or a rise in some regions needs subscriber consent).

**Pre-lock blind-spot check (pricing is Type-1 / high-stakes → run the FULL check):** (1) which method am I trusting and what does the *other* say (PSM band vs G-G point vs EVC ceiling — name the disagreement)? (2) is my survey segment the real buyer, or a convenience sample? (3) are my benchmark ratios outlier-winner survivorship? (4) is "outcome pricing is inevitable" a recency artifact of cheap capital / current model prices? (5) contrarian: would a single simple price out-convert this whole architecture by removing choice friction? Name a concrete failure mode to watch.

---

## Price rises, discounts and billing

In short: Your company wants to raise prices, and someone asks how many customers you can lose. This page helps you answer, plan a fair rise, tell customers in time, and stop discounts that undo it.

Start here: Ask finance for your contribution margin: the price minus the costs that each sale adds. With it, the first card's formula shows how many sales a rise can lose before profit falls.

Use when: How many customers can a rise lose? · Why is the rise missing from revenue? · Will the rise seem fair? · Must subscribers agree? · Where do discounts leak? · Did the rise work? To set a price → PRO: pricing.

### Size the rise

A rise earns more per sale but can lose you sales. See how many you can lose, and how much of the rise reaches you.

**Break-even sales change** (Smith & Nagle, 1994): share of unit sales you can lose before a price rise (ΔP) costs profit = −ΔP ÷ (CM + ΔP); CM (contribution margin) = unit price − unit variable cost. Minus means sales lost. Use dollars for ΔP and CM, or percent of the old price. With a 50% margin, a 10% rise breaks even at −10 ÷ (50 + 10) = −17%; with 80%, at −11% (our arithmetic). High-margin software can lose fewer units, not more. ⚠️ A limit, not a forecast.

**Price-increase realization** (Simon-Kucher, 2025): achieved ÷ announced net (after-discount) price change (formula: our reading). Average: less than half. At half, a 10% rise is really 5%; at an 80% margin the break-even shrinks to −6% (our arithmetic). Forecast with your own ratio (our view). ⚠️ Consultancy figure; method and companies covered not shown.

**Software renewal uplift** (Vertice, 2026): contracts it manages rise 11% a year on average, small “tail” ones 13.1%, the rest 8.8%. Compare yours. ⚠️ Vendor data.

### Choose who pays, and say why

The same rise can seem fair or unfair. See what people accept, then choose who pays and what you say.

**Dual entitlement** (Kahneman, Knetsch & Thaler, 1986): people feel the customer is owed the reference price (usually the last one paid) and the firm its usual profit. Passing on higher costs was acceptable to 79%; raising snow-shovel prices after a storm was unfair to 82%. For a scarce car (no cost reason given), ending a $200 discount was acceptable to 58%, going $200 above list (the published price) to 29% (phone surveys, Canada, 1984–85, 101–130 people per question). Our view: if costs rose, say so; either way, end old discounts before lifting list price. ⚠️ Opinions, not purchases.

### Check consent before the date

With opt-in, the new price needs the customer's yes (consent); in an app store, silence ends the subscription. With opt-out, notice is enough; silence means the new price.

|Store rule, read December 2026 |Limits |If customers do nothing |⚠️|
|---|---|---|---|
|**App Store price-rise consent test** (Apple) |Consent if over 50% and over about US$5 a period (annual plans: US$50), second rise within 12 months, or the region requires it. Otherwise notice. First message before renewal. Consent case: weekly plans 7 days, monthly 27, longer plans 60. Notice case: 27 days |Consent case: expires. Notice case: new price |Thresholds differ by storefront (country or region)|
|**Google Play opt-in rise** (default) |30+ days' notice; higher charge 37+ days after you start |Canceled before that charge |May raise churn, the share of customers who leave (Google)|
|**Google Play opt-out rise** |Once per base plan (a billing option) per country in 365 days; cap: the greater of 50% or US$0.17 a day; 30 or 60 days' notice |New price |Listed countries and developers in good standing only; terms must reserve the right and give valid reasons; your in-app notice 30+ days before|

Both stores let existing subscribers keep the old price. So run quarterly price re-tests (→ PRO: pricing §9) on new buyers (our view).

**EU change-clause test** (Directive 93/13/EEC, Annex, 1993; consumer contracts): a change clause lets you change price or terms mid-contract. The clause may be unfair if the contract states no valid reason for the change, or a price rise gives no right to cancel if it becomes too high. The first point does not apply to open-ended contracts with reasonable notice and freedom to leave. National law can be stricter: in November 2026 a German appeal court (Düsseldorf; not final in December 2026) rejected a Vodafone clause because it named no reasons, although customers could cancel. If you sell online, the proposed Digital Fairness Act (11 November 2026) would require renewal reminders, online cancellation and a clear yes before free trials turn paid. Ask counsel: does our clause state reasons, can the customer leave, is silence enough? ⚠️ Not legal advice. US and UK not covered.

**Proration check** (Stripe docs, December 2026): proration splits the bill when a plan changes mid-cycle. Preview the invoice before you quote the change. By default an upgrade is billed later and a downgrade credit lowers the next invoice, without refund; monthly to yearly is billed at once.

### Stop the discount leak

The leak is the gap between list price and what customers pay. If it grows, a higher list price brings less.

**Pocket price waterfall** (Marn & Rosiello, 1992): list price − on-invoice discounts = invoice price; minus payment terms, volume bonus, promotions and freight = pocket price. Example (ours): list price $120, invoice price $100. A year-end bonus and freight (shipping you pay) take $20 (20%): pocket price $80. The second drop, which the invoice does not show, averaged 16.7–28.9% of invoice price at six goods companies. Plot pocket price against account size; bring low outliers in line with similar accounts. Software adds free months, unbilled extra use, price locks (our list). ⚠️ Customers seen as very profitable often sit at the low end.

**Quota-timing discount leakage** (our label; Larkin, 2014): under accelerating commission (the rate climbs with sales), sales reps cut prices in quarters when closing paid them more. Cost: 6–8% of revenue at one enterprise software vendor. Audit discount depth by rep and distance to quota (sales target) (our view). ⚠️ Abstracts only. Letting reps set prices can pay: an estimated 11% more profit at one car-loan lender; central price optimization could add up to 20% more (model; Phillips et al., 2015).

**Customer antagonism effect** (Anderson & Simester, 2010): a deep discount can annoy recent buyers. Those who had paid more for a discounted item in the three months before a deep-discount catalog placed 14.8% fewer orders over 28 months than after a shallow one (randomized, one publisher; few significant differences across all 55,047 customers). Leave them out, as the publisher did. **Discount depth by customer tenure** (same authors, 2004): deeper discounts raised later purchases by first-time buyers and cut them for established ones (three field tests, mail catalog). Judge groups separately. ⚠️ 2004 study: abstract only. Retail, not subscriptions or sales to companies (B2B).

### Measure it

Customers can also leave for other reasons. See which losses the rise caused, and if it paid off.

Our view: raise prices in random, dated batches of customers (app stores: by country; → Prove a change without A/B tests). After one renewal cycle, compare raised batches with those still waiting. The rise worked if raised batches lose a smaller extra share of units than the break-even for the realized rise. Extra share = (raised loss − waiting loss) ÷ (100% − waiting loss). Example (ours): raised batches lose 8% of units, waiting ones 5%: 3 ÷ 95 = 3.2% extra. Break-even (realized 5% rise, 80% margin): 5 ÷ (80 + 5) = 5.9%, so the rise worked. Count downgrades. The test needs units of about the same price and margin. If they differ, compare contribution (revenue − variable costs) per starting customer, raised against waiting: a few lost large customers can cost more than the rise brings.

### From practice

What people who do this work say about it, in their own words.

- A higher price can leave new signups unchanged. This page plans for lost sales; Cohen often sees new signups hold or rise, because very low prices put larger buyers off. His limits: small-budget buyers do drop away, and larger ones expect more. Stories, not data. “what often happens is you raise prices and signups don't change.” Jason Cohen, four-time founder, including WP Engine, Lenny's Podcast, January 2026.

- Among existing customers, raise prices for the heaviest users first. This page suggests random batches, which measure the effect better. To limit risk, Stiving advises starting with the most active customers and stopping where people start to leave; new customers come even earlier. He gives no data. “look at our customers on who uses our product the most, and we raise prices on them first” Mark Stiving, founder of Impact Pricing, CHURN.FM, June 2024.

- Say what "unlimited" covers before you change billing. When you move a plan from request counts to usage credit, state what is capped and what happens then. Cursor apologized and offered refunds for unexpected charges. Its Auto setting picks the AI model for the user. “We were not clear that “unlimited usage” was only for Auto and not all other models, which have at least $20 of included usage.” Michael Truell, co-founder and CEO of Cursor, an AI code editor, Cursor blog, July 2025.

### Where to go next

Too many customers leave: → Activation, retention, churn and channels. Finance wants a forecast: → Business case, forecast and budget.

---

## From practice: the everyday subjects

What people who do this work say about subjects of the base file, in their own words.

### Pricing

- Sell more of what the buyer values, not savings. Savings are a valid pitch but cap the price, he argues. In his simplified story, the same ad tool earns $5,000 a month pitched as half the cost, $40,000 as twice the leads. He admits some exaggeration. “sell more of what the company values like growth. It doesn't have to be growth.” Jason Cohen, four-time founder, including WP Engine, Lenny's Podcast, January 2026.

In “From practice”, “this page” means the section on that subject. The quotes belong to the people quoted and to their publishers; the CC BY-SA license does not cover them.
===== END PRO: PRICING =====
