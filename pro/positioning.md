===== BEGIN PRO: POSITIONING =====
Load when: deriving positioning end-to-end (the full Dunford 5 components), validating a statement, building an insight-led sales pitch, picking a market category, handling buyer≠user, or planning a de-risked launch. Base §GTM gives the pointers; this is the worked depth. Attributions: Dunford (*Obviously Awesome* — the 5-component method; *Sales Pitch* — insight-led pitch), Moore (*Crossing the Chasm* — beachhead, whole-product), Biddle (DHM hard-to-copy test), Dixon & McKenna (*The JOLT Effect* — 40–60% no-decision, indecision/FOMU), Perri (launch = risk reduction), Yien via Rachitsky (explained non-goals + problem sign-off, in the §Templates PRD).

**Also in this module, and only here:** Rivals, win/loss and deals.

**Contents:** 1. Positioning is deliberate, not inherited · 2. The Dunford 5-component derivation · 3. The "so what?" ladder + frame stress-tests · 4. Validation battery · 5. Pick the category · 6. The one-line statement + buyer ≠ user · 7. The sales pitch build · 8. The real B2B enemy is indecision · 9. Launch = risk reduction, not a date · 10. Keep positioning alive in the org · Rivals, win/loss and deals · From practice.

## 1. Positioning is deliberate, not inherited
- **Default positioning is an accident of history** (Dunford): you named the product against the alternatives that existed the week you started, and never revisited it. The job is to *choose* the frame that makes your value obvious — not to describe the product.
- Positioning ≠ messaging ≠ narrative. **Positioning** = what it IS and for whom (PM owns). **Messaging** = how to say it (Marketing owns). **Narrative** = how to tell it in context (Sales owns). Misnaming positioning as "a tagline problem" sends you to copywriting when the frame itself is wrong.
- **Contrarian — positioning is a living hypothesis, not a monument.** Pre-PMF, a formal statement can be premature; treat it as something you test as a sales pitch on qualified prospects (§7) and revise, not a fixed artifact you defend.

## 2. The Dunford 5-component derivation — in order, each feeds the next (WORKED)
Derive **in sequence**; reversing it (starting from the category you wish you were in) is how teams end up positioned against a market that doesn't want them. **Before component 1, decide *what* you are positioning** (product, suite or company) **and for whom** — in B2B, the **deal champion** who builds the shortlist and recommends it to the economic buyer (Dunford, 2nd ed.).
1. **Competitive alternatives** — what the customer uses *if you don't exist*. **Always include "do nothing"/status quo — usually your #1 competitor.** A spreadsheet, a junior hire, an internal script all count.
2. **Unique attributes** — capabilities/features you have that the alternatives do *not*. Be ruthless: "easier to use" is not unique; a specific mechanism is.
3. **Value** — what those attributes let the customer *do that they care about*. Reach it with the **"so what?" ladder** (§3).
4. **Best-fit customers** — the segment that cares *most* about that value (best-fit, not all-addressable). The characteristics that make a buyer fall in love fast.
5. **Market category** — the frame of reference that makes the value obvious and sets the buyer's expectations.

**Worked (illustrative — a metrics/analytics product, default-positioned as "yet another BI dashboard tool"):**
- **Alternatives:** Tableau/Looker (head-to-head BI), *and* "do nothing — analysts hand-write SQL per request, metric definitions live in 40 conflicting dashboards." The status quo is the real incumbent.
- **Unique attributes:** metric definitions are **git-versioned, code-reviewed, and compiled to one semantic layer** every tool queries. Unique against workbook BI and ad-hoc SQL — maybe *not* against Looker or another governed semantic layer (LookML is Git-versioned and open to other tools over JDBC). Check the buyer's actual setup.
- **Value ("so what?" applied):** *consistent, governed numbers* — "revenue" means the same thing in every dashboard, board deck, and Slack message; ends the "whose number is right?" fire drill; audit-ready.
- **Best-fit customers:** mid-to-large data teams (≥5 analysts, illustrative) where **conflicting metrics already caused a visible, expensive mistake** — they care most. NOT the solo analyst at a 10-person startup (no pain yet → §5 chasm).
- **Market category:** reframe from "BI dashboard tool" (a crowded, feature-compared market where git-versioning reads as a quirky checkbox) to **"metrics / semantic governance layer"** — a frame where versioned definitions are the *whole point*, not a feature.
- Judgment: the category choice (step 5) is where the work pays off — in "BI tool" the differentiator is invisible; in "metrics layer" it's the whole point. Same product, opposite win rate.

## 3. The "so what?" ladder + frame stress-tests
- **"So what?" ladder (attributes → value):** ask "so what?" of each unique attribute until you land on something a buyer would *pay* for. *git-versioned defs → so what? → numbers can't silently diverge → so what? → board/finance trust the same source → that's the value.* Stop laddering when the next "so what?" is a business outcome, not a feature.
- **DHM hard-to-copy test (Biddle):** a differentiator a competitor can ship next quarter is a **feature, not positioning**. Ask: does this make customers **D**elighted, is it **H**ard to copy, is it **M**argin-enhancing (does it improve unit economics)? Position on attributes that survive a rival's roadmap.
- **JTBD job-story:** frame the underlying need as *"When [situation], I want to [motivation], so I can [outcome]"* — keeps the value customer-anchored, not feature-anchored.
- **Sell what's on the truck:** position the product you **ship today**, not the roadmap. AI capability is increasingly *table stakes* — use rivals' future moves to test durability (§4), but pitch only shipped value; address roadmap on the roadmap, not in the pitch.

## 4. Validation battery — run all three before you lock the frame
A frame that reads well to *you* is worthless; these are the falsification tests. (Dunford's own test is live: run the §7 pitch on qualified prospects.) Fail any → the component above it is wrong; go back, don't patch the words.
| Test | How to run it | Pass / Fail signal |
|---|---|---|
| **Customer-mirror** | Read the value statement to 5–8 best-fit customers cold. Ask them to describe, in *their* words, what the product does and who it's for. | **Pass:** they echo your value (often better than you wrote it). **Fail:** they reach for the old category ("oh, a dashboard thing") → your category (step 5) didn't land. |
| **Substitutability swap-test** | Swap your product name for the closest competitor's in the statement. Re-read. | **Pass:** the statement now reads *false* (the differentiator is yours alone). **Fail:** it still reads true → you've described the category, not your position. Most generic positioning dies here. |
| **Durability** | Could a rival copy the attribute in 2–3 moves, or the next model/tech shift absorb it? | **Pass:** the differentiator is structural / hard-to-copy (DHM). **Fail:** a rival or a base-model upgrade neutralizes it next quarter → it's a feature; re-derive on a durable attribute. |
- Worked: swap in the *closest* rival, not the easiest. *"Tableau workbooks compile every metric from one code-reviewed source"* reads **false** for workbook-only deployments. For Looker, check whether the buyer already compiles every metric from one code-reviewed source. If yes, differentiation fails for that buyer: go back to step 2. If not, keep testing the claim (see §6). Customer-mirror catches the failure mode where buyers still say "BI tool" → if so, the category frame needs more education or a narrower beachhead (§5).
- Cadence: re-run customer-mirror every quarter and after any major competitor launch — positioning rots silently as the market moves around you (§10 monthly sync is the early-warning system).

## 5. Pick the category — 3 market-frame strategies + the chasm
**Choose the frame with eyes open (Dunford). Decision rule: take the cheapest frame your differentiation can actually win in.**
| Strategy | What it is | Cost / when to pick it |
|---|---|---|
| **Head-to-head** | win an existing market *as defined* | **Cheapest demand** (buyers already shopping) — pick when you can out-execute incumbents on their own terms. Don't pick if your edge is invisible in their feature-compare grid. |
| **Big-fish-small-pond** | sub-segment a market you can dominate | **Best default for challengers** — own a niche convincingly, then widen. Pick when a clear sub-segment feels your value most. |
| **Create-a-new-game** | define a new category | **Highest cost** — you must *build the demand* and educate the buyer. Pick ONLY when no existing frame fits AND you can fund years of category education. Most "new category" plays should have been big-fish. |
- Our worked example sits between big-fish ("governance layer for data teams") and create-a-new-game ("metrics layer") — pick big-fish first unless you can fund category education.
- **Moore — beachhead & the chasm (early markets):** crossing from early adopters (buy vision) to the early majority (buy references) requires a **beachhead**: one narrow segment you dominate completely before expanding. Pick it on (a) a compelling reason to buy *now*, (b) a **whole product** you can actually complete for them, (c) word-of-mouth density (they talk to each other). **Do not spread thin pre-chasm** — the early majority wants a safe, proven choice for *their* exact use case, not a flexible tool for everyone.

## 6. The one-line statement (Moore template) + buyer ≠ user
A compression check on the §2 work — Moore's template, not Dunford's (she rejects fill-in-the-blank statements). Never how you derive the position, and not the pitch:
```
For [best-fit segment] who [need/JTBD],
[product] is a [market category]
that [single most important benefit/value].
Unlike [primary alternative — incl. status quo],
our product [the differentiating attribute that delivers the benefit].
```
- Filled (worked): *"For data teams who can't trust that 'revenue' means the same thing twice, [Product] is a metrics governance layer that gives every dashboard one audited, version-controlled definition. Unlike BI tools bolted onto ad-hoc SQL, our product compiles every metric from one code-reviewed source."*

**Two positioning statements when buyer ≠ user (PLG / bottom-up B2B).** When the person who *adopts* isn't the person who *pays*, one statement can't serve both — the end-user cares about the job; the economic buyer cares about ROI, risk, and control. Write **both**, keep them coherent (same product, two value frames), and route each to the right surface.
| | End-user statement (drives **adoption**) | Economic-buyer statement (drives **purchase**) |
|---|---|---|
| Cares about | getting the job done today, low friction | ROI, risk reduction, governance, total cost |
| Lands on | the product (in-app, docs, free tier) | the sales deck, security review, the order form |
| Worked value frame | *"ship a trustworthy metric in minutes — no waiting on the data team"* | *"end the 'whose number is right?' fire drill org-wide; audit-ready governance, fewer board-deck errors"* |
- Failure mode: a bottom-up product that only writes the user statement gets viral adoption and then **stalls at procurement** because no one armed the buyer's ROI case (and vice versa: an ROI-only frame that never wins the user gets shelfware). Map the §7 pitch and §10 sales motion to whichever statement the deal is currently stuck on.
- **Pressure-test each statement** before locking: does it survive a hostile read? Is the alternative real (and does it include status quo)? Is the benefit a value or a feature? Is the target *narrow enough* to fall in love? Then run the §4 battery on it.

## 7. The sales pitch build — insight-led, not product-led (Dunford, *Sales Pitch*)
A pitch has two parts: **the insight** (a POV that reframes how the buyer should *evaluate* options) and **the differentiated value**. **Lead with the insight, never the company.** Two-act arc: **setup** (insight → reframe the buying criteria) → **follow-through** (your product satisfies the criteria you just reset).
1. **Insight / setup** — the non-obvious truth about the buyer's problem. *"Every team you query trusts a different 'revenue' number, and you only find out in the board meeting."* If they nod here, you've reframed the buying criteria toward your strengths.
2. **Alternatives & their inherent tradeoffs** — name the options *including status quo*, and the structural weakness each carries. *BI-on-ad-hoc-SQL → fast but ungoverned; warehouse-only → governed but no self-serve; do-nothing → silent divergence.* Be fair; fairness earns trust.
3. **"The way we see it" — perfect-world criteria** — the 3–4 things a *perfect* solution would do, **stacked toward what only you deliver** (governed AND self-serve AND auditable). The setup pays off here.
4. **Follow-through — introduce the product** — map each capability → a criterion → a value. Not a feature tour; a criteria-satisfaction walk.
5. **Proof** — references (the early-majority currency), data, a live demo of the exact JTBD. One on-segment reference beats five generic ones.
6. **The ask + de-risk the decision** — see §8; the failure mode here is not losing to a rival, it's the deal stalling.

## 8. The real B2B enemy is indecision — JOLT (Dixon & McKenna, *not* Dunford)
> ⚠️ **"40–60% of B2B deals end in no-decision" is the JOLT Effect — Dixon & McKenna, *The JOLT Effect* — NOT Dunford.** The bigger enemy is the customer's **FOMU (fear of messing up)**, not a competitor — and it is a *separate* stall from status-quo preference (56% vs 44% of no-decision losses in their study). Status quo → dial *up* the cost of inaction. Buyer agrees to change but won't commit → dial *down* the fear of buying. The status-quo playbook backfires on that second buyer (their data).
- **J — Judge the indecision:** qualify on *ability to decide*, not just ability to buy — moderate → forecast a later close, severe → disqualify. Then read the driver: *valuation* (which option or package?) → O; *lack of information* (enough homework done?) → L; *outcome uncertainty* (will it work for us?) → T.
- **O — Offer a recommendation:** don't lay out 12 options and "let them decide" — that *increases* FOMU. Tell them what you'd choose for their situation, and why.
- **L — Limit the exploration:** stop feeding endless information requests (their data: ~16% win rate when reps keep indulging them). Instead show your own expertise, pre-empt unasked objections, say what *not* to buy (42%+).
- **T — Take risk off the table:** pilots, success guarantees, staged rollouts, opt-out clauses, proof-of-value periods — make "yes" feel safe.
- Pair with positioning: a sharp frame *reduces* FOMU because the buyer can clearly see this is built for *their* exact situation. Our view: some indecision is a positioning symptom, not only a sales one.

## 9. Launch = risk reduction, not a date (Perri)
**De-risk on three questions BEFORE committing — any one unproven and the launch is theater:**
- **Valuable** — does it solve a real problem? (evidence, not assertion)
- **Adoptable** — can users find it and succeed with it? (onboarding, discoverability)
- **Viable** — can you support and sustain it? (cost, ops, COGS envelope)

**Mechanics:** feature-flag to a small cohort first → watch real failure modes → widen (no big-bang). Ship a **cohesive bundle** — related changes as one coherent narrative, not a dribble of half-features.

**Phased plan (directional / point-in-time):**
- **Pre (~8–12 wk):** beta, sales/support **enablement**, **pricing + positioning locked**, success metrics + guardrails defined, launch tier/config confirmed.
- **Launch:** coordinated product/marketing/sales/support; internal comms *before* external; the §2 components and §7 pitch are the source of truth for all messaging.
- **Post (~4–8 wk):** adoption + retained-value metrics, iterate, retro.

**Launch-readiness checklist (fill-in):**
```
Valuable: evidence the problem is real + painful = [____]
Adoptable: activation path instrumented? discoverability tested? = [Y/N]
Viable: support/ops/COGS sustainable at scale? = [Y/N]
Positioning passed §4 battery + components, pitch and statement(s) LOCKED (no live edits during launch)? = [Y/N]
Buyer-statement + user-statement both armed (if buyer≠user)? = [Y/N]
Enablement: sales/support trained on pitch + objections + JOLT de-risk? = [Y/N]
Flagged rollout cohort + rollback plan? = [____]
Success metric (adoption/retained value, NOT ship-count) + guardrails = [____]
```
> ⚠️ **Optics-velocity trap:** ship-count and launch velocity are vanity. A launch nobody adopts moved no outcome — measure **adoption and retained value**, not the press hit. (For the launch spec itself, the §Templates **10-section PRD** carries the Non-Goals + Narrative sections a launch needs.)

## 10. Keep positioning alive in the org (enterprise / sales integration)
- **Ownership split + monthly PM↔Sales sync:** PM owns positioning, Marketing owns messaging, Sales owns narrative. Monthly: Sales brings **top-5 loss reasons + top-5 customer requests**; PM shares upcoming releases + positioning guidance. This loop catches drift (and §4 customer-mirror failures) before they become a rewrite.
- **Customer-committed roadmap:** when Sales promises a feature to close a deal, gate on (1) strategy fit, (2) how many *other* customers need it, (3) true cost incl. maintenance — separate customer-funded builds from the roadmap.
- **Deal-breaker escalation:** when the CRO escalates, make opportunity cost visible — *"Here's what we'd deprioritize to do this; want that trade?"* Score one-off-vs-generalizable × deal value vs. maintenance/opp-cost × reversibility → build / yes-with-conditions / no-with-alternative.
- **Aumayr split (mature orgs):** **Strategic PM** owns market strategy, pricing, positioning; **Operational PM** owns backlog and delivery — don't let positioning become an afterthought squeezed between sprints.

Regulatory note: in the US, every objective ad claim needs a reasonable basis before it runs, in most sectors (FTC; banks, federal credit unions and some carriers answer to other regulators). In fintech/healthcare, claims in positioning and launch copy are also **compliance-gated** (substantiation and fair-balance rules) — find out which approvals the rules ask for, plan a legal review before launch, and an unsubstantiated benefit claim can block the launch outright.

---

## Rivals, win/loss and deals

In short: You lost a deal to a rival, and the seller blames the price. This page helps you find the real reason, decide when to answer a rival, and judge bids and pilots.

Start here: Ask a buyer you lost about 90 days ago what decided it, and who ranked first before they met you (first two cards).

Use when: Why do we lose to this rival? · A rival moved: do we answer? · What goes on a battlecard? · Bid on this RFP? · Did the pilot pass? · Are we beating this rival more often?

### Find out why you lose

Win/loss is the study of finished deals: why buyers chose you or a rival. Without the buyer's own answer, you may fix the wrong thing.

**Win/loss by buyer interview** (common practice; sampling: Klue, 2025; → §GTM, go-to-market): interview the buyer, not your seller, to test Sales' loss reasons. Per group of similar deals: 10+ interviews, half wins, half losses, about 90 days after the decision. Fewer interviews, or older deals (memory fades), give only a hint (ours). Klue expects about 60% of won and 30% of lost buyers to accept; in our view, invite twice as many losses. In 954 closed deals, sales-call recordings missed 77% of the reasons buyers named (Clozd, read in 2026). ⚠️ Both vendors sell interviews; Clozd shows no method.

**Pre-contact favorite** (6sense, 2025): 94% of buying groups ranked vendors before first contact, then bought from that favorite 77% of the time (about 4,000 buyers, three regions). In our view, ask lost buyers: "Which vendor ranked first before you met us?" If a rival did, count the loss apart: it is weak proof that price decided, and a battlecard (notes on a rival, for the seller) often comes too late. Try to be known before first contact (ours). ⚠️ Vendor press release; another line says 80%. The favorite may just fit best.

### Rank rivals, then hold or answer

A rival cuts its price and your team wants to react today. First see which rivals cost you most, then answer or hold (do nothing yet).

**Competitor Coefficient** (Conor Bond, Crayon, 2023): share of your deals where rival X appears ÷ share of those you win (win rate); higher = bigger threat. Crayon's made-up example: 50% of deals ÷ 5% win rate = 10; ÷ 10% = 5. ⚠️ Vendor formula; it overreacts to low win rates: the score doubles, but losses per 100 deals go from 45 to 47.5. In our view, a doubled score alone is no alarm: rank by deals lost too; write battlecards for the top few.

**Three questions on a rival's reaction** (Coyne and Horn, HBR, 2009): answer these before your move. (1) Will it react: does it see your move, feel threatened, can it answer in time? (2) Which options will it consider? Usually fewer than four: what it did last time, a copy of your product, a price match. (3) Which looks best on simple, short-term measures? 17% of companies surveyed did not react to a rival's major move. ⚠️ Abstract only; no sample size.

**Hold or answer** (our table, three sources):

|Rival's move |Default answer |Source |⚠️|
|---|---|---|---|
|Price promotion or ad burst |Hold first. No reaction was most common and often sound; firms that hit back often used ineffective tools. Answer if buyers you lose start to name the promotion (ours). |Steenkamp and others, 2005: top-3 brands, 400+ Dutch supermarket categories |Abstract and 2002 draft read; not software sold to businesses.|
|Low-cost entrant |Neither ignore it nor start a price war. Differentiate (be clearly different; works only sometimes), or run a low-cost unit, if it and your main business help each other. If not, sell solutions (product plus service) or become low-cost. |Nirmalya Kumar, HBR, 2006 |Abstract only; company cases.|
|Large firm eyes your niche |Could the niche add 10%+ to that firm's revenue? At $500M–1B, that is $50–100M (our arithmetic). Below that, expect no attempt. |Jason Cohen, 2024, rule of thumb |Fails if that firm bundles your function free (→ §Strategy).|

### Arm the seller

The seller, not you, is in the room when a buyer names a rival. Give them a short card whose claims are legal.

**Fact, Impact, Act battlecard** (Klue, 2023): one sentence of fact about the rival; why it helps you win, and with which buyers; the seller's move: a question, a demo, a customer story, or what not to say. In our view, add source, date and owner. ⚠️ Vendor template, no results shown.

**Comparative-claim test** (EU Directive 2006/114/EC, Article 4; checked December 2026): ads that compare you with a rival must meet all eight conditions. Among them: the comparison does not mislead or denigrate, and "objectively compares one or more material, relevant, verifiable and representative features". Ask a lawyer: is a hand-picked feature "representative"? Does a seller's slide count as advertising? Which national rules apply? ⚠️ EU only.

### Decide on the bid and the pilot

The next deal may bring an RFP (request for proposal, a formal invitation to bid) or a pilot (a trial before the purchase). Set your rule first.

**RFP go/no-go with PWin** (bid-industry practice; Loopio version, 2026): default to no bid. Decline if you miss a must-have. Score each success factor 1–10. PWin (win probability) in % = 10 × the sum of (score × weight). The × 10, and weights that total 100%, are our scaling. Example (ours): fit 10 × 50% = 5, price 2 × 50% = 1; sum 6 × 10 = 60%. Loopio's bands: above 70% strong, 50–70% weigh the bid cost, below 50% long shot: keep the default, no bid (ours). ⚠️ A self-score, not a probability (our view): do not compare it with the 39% of RFPs that teams win on average (Loopio, 1,500+ teams, 2026; 45% over 2019–2026). In our view, reset the bands from your own past bids.

**Traffic-light pass marks** (Avery and others, *BMJ Open*, 2017, for clinical trials): before the pilot, set bands per measure: green go, amber amend, red stop. Example (ours): pilot users active each week: 50%+ go, 30% to under 50% amend, below 30% stop. The authors advise targets for new participants per site per month, not a total by a date: sites start late. In our view, do the same for new pilot users; agree on the bands and a fix for each amber result with the buyer. ⚠️ Expert advice, untested on commercial pilots.

**Rule of three for clean pilots** (explained by Hanley and Lippman-Hand, *JAMA*, 1983; origin unknown): how many clean (failure-free) runs are enough? 0 failures in n runs (n = number of runs, 30+) still allows a true failure rate up to 3/n (95% confidence). Example (ours): a product that fails 1 run in 100 still shows 30 clean runs about 3 times in 4. 30 clean runs: up to 10%. In our view, runs needed = 3 ÷ the failure rate the buyer accepts: 3 ÷ 0.01 = 300 for 1%. ⚠️ Needs independent, realistic runs; one failure raises 3/n to about 4.7/n (ours).

### Measure it

One number shows if this works: how often you win against each rival.

**Head-to-head win rate** (Dave Kellogg, 2025): work on rivals exists to raise this number. Our formula: won ÷ (won + lost) where rival X was present; leave out no-decisions (the buyer chose nobody) and count them apart (→ §GTM). Example (ours): 5 won, 5 lost, 2 no-decisions: 5 ÷ 10 = 50%. ⚠️ Show the deal count: 5 wins in 10 fits any true rate from 24% to 76% (our 95% likely range, by Wilson's formula).

### From practice

What people who do this work say about it, in their own words.

- Let an AI agent reread the record of lost deals. The seller blamed price for Vercel's biggest loss that quarter. An agent read messages, emails and calls; Grosser concluded the team had not shown the value. Economic buyer: budget holder. One deal; still interview buyers. “it said actually you lost because you never really got in touch with an economic buyer” Jeanne DeWitt Grosser, COO at Vercel, Lenny's Podcast, November 2025.

- Ask for the commitment date before the pilot starts. For big-company deals, ask your main contact when the contract could be signed and who must be involved. If the commitment is another quarter away, she would delay the pilot. Her rule of thumb, no figures. “if this is a successful pilot, how far out are we from a commitment from you guys?” Jen Abel, GM of Enterprise Sales at State Affairs, Lenny's Podcast, August 2026.

- Learn from the deals you win, not only rescue calls. PMs get pulled into lost causes with poor-fit buyers, while good-fit deals close without them, so their picture of a good customer is skewed. Her remedy, for positioning work: hear from Sales what works in most deals. “I have worked with companies where product teams become over-exposed to bad deals and under-exposed to good ones.” April Dunford, positioning consultant, author of Obviously Awesome, Lenny's Newsletter, March 2026.

### Where to go next

You lost on price: → Price rises, discounts and billing. The new customer must stay: → Activation, retention, churn and channels.

---

## From practice: the everyday subjects

What people who do this work say about subjects of the base file, in their own words.

### Go-to-market

- Ask for the sale before you offer a pilot. Our PRO positioning module uses pilots to reassure hesitant buyers. Snyder, who helps early startups, accepts one only if the buyer's process needs it. He has yet to see design partners, early users who advise you, help. “you recruit a design partner who "buys into your vision for the product," and they give a bunch of feedback and never buy from you.” Rob Snyder, author of The Power of Pull, Lenny's Podcast, October 2026.
- Rewrite your message when you enter a new region. By the time Apple pushed the iPod into Europe, its US message spoke to late buyers. In Europe it had not taken off, and people adopted technology later. Fadell's recollection; he gives no sales figures. “We ran the same marketing as we were doing in the US in Europe. And the thing is it didn't resonate with the early adopters.” Tony Fadell, co-creator of iPod and iPhone, Nest founder, Lenny's Podcast, June 2026.

In “From practice”, “this page” means the section on that subject. The quotes belong to the people quoted and to their publishers; the CC BY-SA license does not cover them.
===== END PRO: POSITIONING =====
