===== BEGIN PRO: COMMERCIAL =====
**Business Case & Deals.** Load when: asking for money, forecasting, planning the year, working through a hiring freeze, or buying, partnering with or merging products. The base file has no section on these topics. Each framework names its author; "our view" and "ours" mark our own advice; the sign ⚠️ marks a limit. Law, store and vendor rules are dated: check them again before you act. Checked December 2026.

Topics: Business case, forecast and budget · Yearly plan and hiring freeze · Buy, partner, acquire, merge products.

---

## Business case, forecast and budget

In short: Your idea needs money, and your boss asks what it costs and brings. This page helps you write that business case, with numbers you can defend.

Start here: List what must be true for your idea to pay off. Test first what could kill the case or costs little to check (card: Discovery-driven planning).

Use when: Is this worth funding? · What forecast goes in the plan? · How much contingency? · Do the unit economics work? · How do I ask for headcount? · Are our forecasts improving?

### Forecast from the outside

“From the outside” means: look at what happened to other projects and companies before you trust your plan.

**Reference class forecasting** (theory: Kahneman & Tversky, 1979; projects: Bent Flyvbjerg, 2006): sets your contingency, the money for surprises. Sort real overruns of similar finished projects, your reference class, then add the overrun at the percentile that fits your risk: 50th (half stayed below it) if you fund many projects, 80th–90th for one with no reserve (higher if an overrun hurts more; our view). Example (ours): 10 projects, lowest overrun first; the eighth ran 60% over: add 60% to your budget (80th percentile). 1,471 IT projects averaged 27% over budget; one in six averaged 200% (Flyvbjerg & Budzier, 2011). Their stress test: would you survive your biggest tech project 400% over budget with 25–50% of its benefits? ⚠️ Large projects (average $167M), 92% at public agencies. Never hand-pick the class (our view).

**Forecast accuracy by novelty** (Kenneth Kahn, 2002): consumer and industrial firms rated their own accuracy one year after launch: cost reduction 72%, product improvement 65%, line extension (new variant) 63%, new use or market 54%, new category 47%, new to the world 40%. Give a range, wider with novelty (our view). ⚠️ Old; launch-stage forecasts; "accuracy" not defined.

**Growth endurance** (Bessemer, 2021): next year's growth rate ≈ this year's × 0.7 for private cloud companies (ARR, annual recurring revenue), × 0.8 for public ones. Example (ours): 50% growth this year → 50 × 0.7 = 35% next year. A plan that repeats this year's rate must name a new driver of growth (our view). ⚠️ The 0.7: one investor's portfolio, 2010 to mid-2021; untested for features.

### Build a case that can fail

Say in advance what would prove your case wrong. Then you can stop before all the money is spent.

**Discovery-driven planning** (McGrath & MacMillan, 1995; McGrath, 2010): for ideas with more guesses than facts. Work back from the profit you need to revenue and allowable cost; check both against the market and operations needed. Example (ours): $20,000 profit at 20% of sales needs $100,000 revenue; allowable cost is the other $80,000. List critical assumptions: deal killers and cheap-to-test ones first. Each checkpoint has a cost, assumptions to test and a decision: stop, redirect or continue. Release money per checkpoint. ⚠️ In our view, paperwork unless a failed checkpoint can stop the money; if most facts are known, use Stage-Gate's fixed phases (→ §Execution).

**Five-option shortlist** (HM Treasury Green Book, 2026): put your plan next to four others. Compare business as usual (the benchmark, even if it misses the goals), do minimum (just meets the goals, so it exposes needless extras, called gold plating), preferred, more ambitious, less ambitious. For headcount, make each option a number of people (our adaptation). ⚠️ The Green Book is for UK public spending.

**Switching value** (same Green Book, for social NPV, net present value to society): how wrong can one key assumption be? At its switching value, NPV (benefits minus costs, in today's money) turns negative or another option wins. The gap to your estimate is your headroom. A tornado chart (→ PRO: metrics §9) ranks assumptions; this shows which can kill the case. ⚠️ It hides assumptions that move together (our view).

**Value of information** (theory: Raiffa & Schlaifer, 1961; Howard, 1966; IT cases: Douglas Hubbard, 1999): is research worth its price? Chance of being wrong × cost of being wrong = expected loss, the most that research can be worth. Example (ours): 30% × $100,000 = $30,000. A $5,000 test can pay off, a $40,000 study cannot. The chance is your best guess: even at 10% ($10,000), the $5,000 test can pay off. Hubbard: most firms focus on estimating development cost, but cancellation risk and real use matter more. So test adoption before refining the build estimate. ⚠️ His consulting cases, no dataset.

### Check the unit economics

Does one customer (the unit) earn you more (LTV, lifetime value) than they cost to win (CAC, customer acquisition cost), and how soon? Check before the budget grows.

**LTV that moves with scale** (formula: a16z, 2015; critique: Bill Gurley, 2012, crediting Tren Griffin): LTV = monthly contribution margin per customer (payment minus cost to serve) ÷ monthly churn (share who leave). The inputs pull on each other: a higher price raises churn; more spend raises CAC and can bring weaker customers. So do not expect LTV:CAC to stay the same when the budget multiplies. ⚠️ Assumes constant churn; Gurley's view, no dataset.

**Payback at your real margin** (formula: Lenny Rachitsky, 2021; margins: Bessemer, 2026): payback months = CAC ÷ monthly gross profit (revenue minus delivery costs) per new customer; keep it below your cash runway (months of money left; → PRO: growth §2). Example (ours): CAC $300, gross profit $30 a month: 300 ÷ 30 = 10 months. Gross margin (gross profit ÷ revenue): AI products 50–60%, SaaS (subscription software) 80–90%; Bessemer's cloud portfolio averaged 65–70% (2021). At equal price and CAC, AI payback takes about 1.5 times as long as SaaS (1.2 times as long as Bessemer's portfolio), so a SaaS template can pass AI cases that fail (our arithmetic, midpoints). ⚠️ Investor's view; use your own costs (→ PRO: pricing §8, where surveyed firms aim for about 50% AI margin; against SaaS's 70–80%+, still about 1.5 times).

|Test |Levels |Based on |
|---|---|---|
|CAC payback, months |consumer: great <1, good 6, OK 12 · small business: great <6, good 12, OK 18 · enterprise: great <12, good 18, OK 24 |opinion of 16 growth experts on startups, Rachitsky, 2021 |
|Burn multiple: net burn (cash lost) ÷ net new ARR (above zero only) |<1 amazing · 1–1.5 great · 1.5–2 good · 2–3 suspect · >3 bad |rule of thumb for venture-stage (investor-funded) startups, David Sacks, 2020; seed-stage (first funding) startups may have 3; for startups whose salespeople sell to businesses, investor First Round accepts up to 5× at $500K–5M ARR but tells founders to aim near 1 (→ Zero to one, turnaround, public sector) |
|Rule of 40: growth + EBITDA margin ≥ 40% (EBITDA: profit before interest, taxes, depreciation, amortization) |40% of 124 firms beat it in 2017; 16% of 86 every year, 2013–2017 |public software firms, Bain, 2018 |

⚠️ Neither of the last two judges a feature.

### Ask for headcount

Headcount means people on your team. Before you ask for more, agree on the work and price the hire.

**Hierarchy of alignment** (Will Larson, 2024): agree in order: the problem, the approach, evidence that the team executes well today, then the ask. A refusal often hides disagreement at an earlier step; return to it with new evidence, such as what lost customers say (our view). Then price the hire: US, about 1.3 × annual salary before tools and recruiting (our arithmetic: wages 69.9% + paid leave 7.6% = 77.5% of private employers' cost, US Bureau of Labor Statistics, March 2026; 100 ÷ 77.5 = 1.29). ⚠️ Larson's experience, not a study.

### Measure it

Compare past forecasts with what happened: it corrects the next one and shows if you improve.

**Forecast error log** (Green Book, 2026): adjust each new case by average past forecast error on similar proposals, yours or a peer's. In our view: for every approved case, even if canceled, log actual ÷ forecast (1 = right) for cost, duration and benefit at the promised payback date. The median (middle value), which resists extreme values, is your next correction. Track the average distance from 1 too: errors in both directions can hide in a median of 1.

### From practice

What people who do this work say about it, in their own words.

- Size an idea by its number of digits first. Multiply at most three numbers. His example: 5,000 customers × €1,000 × 1–4% uptake gives €50,000–200,000 a year. Mironov uses it to agree on a few top ideas and drop weak ones, not for the whole backlog. “Our goal is NOT to be accurate or precise, but to quickly guess at the number of digits.” Rich Mironov, product leadership coach and interim CPO, Rich Mironov's Product Bytes, August 2025.

- Ask what number makes your team a good investment. Make that number the team goal, one step from a company goal (Christina Wodtke's idea). LeMay's example, a financial technology team, knew the extra value of a customer with several products, so it counted customers to convert. “what's the number we would need to hit to make this team feel like a good investment?” Matt LeMay, product consultant and author, Lenny's Podcast, August 2025.

- Ask what stops a higher gross margin. His example: a plan shows 40%. The answer can reveal the customer's alternative, and your margin may drop to that rival's unless you offer something different. He calls this a coarse test; some great businesses have low margins. “my next question is start at a 60% gross margin. Why does that not work?” Jason Droege, CEO of Scale AI, earlier Uber Eats, Lenny's Podcast, October 2025.

### Where to go next

Money approved: → Slices, dates, go/no-go, releases. Planning next year: → Yearly plan and hiring freeze.

---

## Yearly plan and hiring freeze

In short: Next year's plan is due, and hiring is frozen: open roles stay empty for now. This page helps you agree on a plan with leaders and teams, count the people you have, and choose which work stops.

Start here: Count the people in your team today, and count each open role as zero (see "Open roles are not capacity" below). Then list the work that this team cannot do next year.

Use when: How do we run annual planning? · Hiring is frozen: what is still real? · What do we stop? · Did we just copy last year? To split capacity (your team's time) between kinds of work → PRO: strategy §3.

### Run the planning rounds

The yearly plan says what teams will do next year and with how much money. Know the rounds between leaders and teams, so that your proposal comes in time.

**W Framework** (Rachitsky & Gilbreth, First Round Review, 2019): the plan goes between leaders and teams in four passes; drawn with leaders above and teams below, the path is a W. Context: leaders share the strategy. Plans: teams propose projects, with impact, resources and risks. Integration: leaders make one plan, fund or cut projects, and record why. Buy-in: teams confirm the plan. Aim for 3 bets (the big projects of the year), max 5; it is normal that 5–10% of the plan changes at buy-in; if leaders and teams drift apart, return to pass two or three. ⚠️ Experience at two companies; for firms above ~25 people.

**OP1 and OP2** (Amazon; Bryar & Carr, authors of *Working Backwards*, 2021): one yearly plan, written twice: first as a proposal, then corrected with real results. Each team writes an operating plan (OP1): a baseline (the work needed to reach the leaders' target), plus extra initiatives in priority order. In January, fourth-quarter results turn it into OP2, the plan of record (the final, official one). If results fall short, cut the lowest-ranked extras first (our inference). ⚠️ Insider account; planning runs June to January.

**Target ≠ forecast ≠ allocation** (Bjarte Bogsnes, Beyond Budgeting, talk posted 2021): these are three different jobs, and one budget number does all three badly. Target: what we want. Forecast: what we expect. Allocation: best use of scarce money and people. Run three processes, three numbers: if people expect their forecast to come back as the target for their bonus, they change the number they send. Example (ours): leaders set the target once (1,000 new customers), teams update the forecast monthly (800), leaders allocate per project (3 engineers). ⚠️ Practitioner argument, no study.

### Count the capacity you have

Capacity is how much work your teams can do with the people and money they have. Count it before you promise a project.

**Open roles are not capacity** (Katkar, Notion; Zhang, Linktree; First Round Review, 2024): an open role is a job with nobody in it yet. Count it as zero until somebody is hired and has learned the job (ramp time). Approve few hires early in the year, more later. Ask each team what it cannot do; a short list warns that the team may be too optimistic. In a freeze, subtract a year of leavers too (our view), because nobody replaces them; the result is your team at the end of the year. US information-sector quits averaged 1.3% of employees a month in 2025 (BLS, Bureau of Labor Statistics), about 15% a year (our arithmetic). ⚠️ Two firms' practice; use your own quit rate.

**Partition dependence** (Bardolet, Fox & Lovallo, Strategic Management Journal, 2011): the org chart (the partition of a company into units) shapes who gets money: each business unit tends toward an equal share. Example (ours): a unit split into three tends to get three shares, not one. Our counter: write down what each bet needs before you show the chart; split the money by team and by bet; compare. ⚠️ Company divisions, not product teams; from the abstract, which does not say how strong the effect is.

### Choose what stops

What stops is work (projects, features, tasks), not people. When nobody new joins, stopping old work makes room for something new.

**Subtraction neglect** (Adams et al., Nature, 2021): to improve something, people tend to add; they miss the option to remove. In a lab task (Klotz, 2021), 61% removed a block when told that removing is free, 41% without that hint. So run a "what we stop" pass before new requests: each team lists its work and marks what can end; leaders decide (our inference). ⚠️ Not tested on budgets.

**Zero-base decision packages** (Peter Pyhrr, Texas Instruments, 1969; review by GAO, the US government's audit office, 1997): start each budget from zero, not from last year's number: every unit (a team or department) makes its case again. Per unit, compare ways to do the job, then price several funding levels (packages), one below today's, each with its expected results. Rank packages across units, but compare core work only with core, growth with growth, new bets with new bets (our rule); fund the most important first. Example (ours): a support team's packages: $600,000, email only; $1 million (today), phone too; $1.2 million, weekends too. ⚠️ From 1977, many US federal agencies set the low level at an arbitrary share, generally 75–90% of current funding, which "precluded genuine zero-basing" (ruled out a real start from zero); one study estimated 229% more first-year paperwork. Zhang of Linktree calls staffing scenarios (one plan per possible team size) wasteful: use them only when the budget is really cut or when you ask for more people (our view; → Business case, forecast and budget).

**Team-size floor** (Will Larson, 2018): the floor is the smallest size at which a team still works as a team. In steady state (normal times), plan 6–8 engineers per team; plan 8 if one engineer and a backup must be on duty at all hours to fix failures (two-tier 24/7 on-call). Example (ours): 14 engineers today make 2 teams of 7, not 4 small ones; in a freeze with 15% leavers, about 12 remain at the end of the year, still 2 teams of 6. Teams shrink when open roles stay empty: under 4 is not a team, so merge it or stop its work (our step). ⚠️ One author's rule of thumb; Linear's project teams are often 2–4 people.

### Measure it

The new plan can still be last year's plan with a new date. One number tells you if you made new choices.

**Reallocation rate** (Lovallo et al., Strategic Management Journal, 2020): the share of the budget that moved from one bet or product area to another since last year. Our version: add up |share this year − share last year| over all bets or areas, divide by 2. The upright lines mean: ignore a minus sign. Example (ours): one bet goes from 40% to 25%, one from 10% to 25%, the rest stay: (15 + 15) ÷ 2 = 15%. Near 0%: you copied last year. In several thousand firms over 18 years, more reallocation went with higher profitability, except the most extreme shifts. ⚠️ Correlation, not proof of cause, across business units; from the abstract. Larson (2023) warns engineering leaders against frequent changes. Our view: review every 6–12 months (→ PRO: strategy §16), then hold the split.

### From practice

What people who do this work say about it, in their own words.

- Agree now what each checkpoint result will change. Start with a cautious plan, and write down which number opens a role and which lowers the plan. Mansuri's advice was for founders' revenue plans in the 2022 downturn; using it for open roles is our step. “in advance so that there's no debate about what to do when you actually get there” Sahil Mansuri, CEO and founder, Bravado, Lenny's Podcast, December 2022.

- Find work several teams rank second or third, with no owner. At Whatnot, leaders list every six months what the company must get done, then name one accountable person for each item. Verrilli regularly moves about 20 product managers between topics; with fixed teams this is harder (our view). “there's this thing that's second or third priority in a bunch of different teams' roadmaps. That feels really important. Who owns that?” Tom Verrilli, Chief Product Officer, Whatnot, Lenny's Podcast, August 2026.

- Agree on a product strategy before the planning season starts. Settle the strategy with everybody earlier in the year. By his own report, Doshi's plan for Stripe Connect then took about three days; many peers spent four to six weeks. You still have to divide people between teams. “a real product strategy that I had gotten alignment on with everybody, my planning for this major product for Stripe took me like three days” Shreyas Doshi, advisor and coach, former Stripe product leader, Lenny's Podcast, October 2024.

### Where to go next

The plan is agreed and work starts: → Slices, dates, go/no-go, releases. You need money for one bet: → Business case, forecast and budget.

---

## Buy, partner, acquire, merge products

In short: Your boss asks: build the missing feature, find a partner or buy a company? This page helps you choose, test the deal, and move customers when products merge.

Start here: Name one thing your product lacks. Ask the first card's four questions: the first yes is your route.

Use when: Build it, sign a supplier or buy the company? · Is this bid too cheap? · What does a marketplace keep? · What do we check before signing? · How do we merge products, and how fast? · Do customers stay after the move?

### Choose the route

The route is how you get a skill or technology that your product lacks. If you sign a supplier, check its bid; if you buy a company, test the deal first.

**Resource pathways** (Capron & Mitchell, *Build, Borrow, or Buy*, 2012; via review and article): ask in order, stop at the first yes. Are our resources close to what we need and better than rivals'? Build. Can a contract define the resource and the relationship? Contract. Are the partner's goals aligned, with few points of contact? Ally. Can we name the milestones for joining the companies, and keep the key people? Acquire. If none: try a complex alliance or partial acquisition, or change the goal. They put buying last, arguing it succeeds least; our scoring table (→ PRO: strategy §5) can put it first when speed decides. In their telecom study, firms using several routes were more likely to survive five years: 12% more than build-only firms, 26% more than buy-only, 46% more than alliance-only. ⚠️ One industry; correlation, not proof.

**Should Cost Model** (UK Cabinet Office, *The Sourcing Playbook*, version 4, 2023): before bids arrive, estimate whole-life cost (set-up, running, upkeep, management and exit over the contract's life) three ways: in-house, market (with supplier risk and profit), mixed. Judge bids against the market estimate, not the lowest bid. For complex services, the Playbook tells UK departments to send abnormally low bids (over 10% below either the average bid or the estimate) to the Cabinet Office for review. In a company, ask the bidder what is missing (ours). Example (ours): with an estimate of $100,000, question bids under $90,000. ⚠️ UK public-buying policy that predates the Procurement Act 2023; no outcome data.

### Check the partner route

This partner is not the ally above. It is a channel: a reseller or marketplace that sells for you. Check that you are ready, and what it keeps of each sale.

**Channel readiness** (David Skok, "The 8 Dangers of Channel Sales", 2009): warnings turned into four checks: you made the first sales yourself · a channel already sells similar products to your buyer · you create the demand; resellers prefer products in demand · you take no direct orders, unless clear rules cover them. If one fails, sell it yourself (ours). ⚠️ Practitioner essay, no data.

**AWS Marketplace fees** (AWS seller guide, read December 2026; % of pre-tax contract value): what Amazon's software store keeps per sale. Public offer: SaaS (software you host) 3%, server image or container (software the buyer runs) 20%. Private offer (for one buyer): 3% under $1M, 2% from $1M, 1.5% from $10M; renewals 1.5%. Through a channel partner: +0.5 point. Prefer private offers for server products (ours). Example (ours): on a $50,000 sale, a $1,500 fee (3%) instead of $10,000 (20%). ⚠️ One vendor's changing price list, with exceptions; the reseller's own share is extra.

### Test the deal

Before you buy a company, name what you gain and what needs repair. Both affect the price.

**Acquirer base rate** (King et al., *Strategic Management Journal*, 2004, meta-analysis: pooled studies): the usual result (base rate): acquirers' performance fell modestly on average. So start your case at zero gain; add only gains whose cause you can name (ours). ⚠️ We read only the abstract; company results, not product purchases; no proof of the often-quoted 70–90% failure rate.

**Code audit before signing** (Black Duck open-source risk report, 2026): this audit checks open-source parts (public code) and their licenses (rules of use). Of 947 commercial codebases audited 2024–2025, 68% had open-source license conflicts, 59% had conflicts that affect distribution (shipping the software) and 93% had parts with no development in 2+ years. Conflict is the norm: ask a lawyer which ones block your use; price the rework. ⚠️ Vendor data; audited code is not a random sample.

### Merge the products, move the customers

After buying, you may own two products for one job. Decide how far to join them (integration), how fast, and how customers move.

**Integration type** (Haspeslagh & Jemison, *Managing Acquisitions*, 1991; via a later retrospective): how much must the sides depend on each other (interdependence), and how much freedom (autonomy) keeps what you paid for? Settle this before you sign (ours).

|Type |Interdependence · autonomy |Choose when the value is |Product plan (ours)|
|---|---|---|---|
|Absorption |high · low |shared operations and assets |One product survives|
|Symbiosis |high · high |skills to transfer between cultures |Connect first, merge in steps|
|Preservation |low · high |their own culture; you add only management skill |Separate roadmap|

⚠️ From case studies.

**Integration speed by relatedness** (Homburg & Bucerius, *Strategic Management Journal*, 2006; via working paper): relatedness means how alike target markets (customers) and strategies are. Across 232 same-industry mergers in Central Europe (1996–1999), speed of marketing and sales integration had no significant overall effect on self-reported return on sales (profit ÷ sales). Similar target markets, different strategy: faster did worse. Different target markets, similar strategy: faster did better. Similar target markets: no reason to hurry (ours). Example (ours): both serve dentists: take your time. You serve dentists, they serve vets, both are cheap: speed may help. ⚠️ Survey of acquirers' managers; 17.8% responded.

**Solo roll or dual roll** (Billington, Lee & Tang, *MIT Sloan Management Review*, 1998): a roll replaces an old product. Supply risk: can you deliver? Demand risk: will customers buy? Supply and demand risk both low: solo roll, the old product sold out by launch day. Either one significant: dual roll, sell both for a period. Either way, agree what would change the plan. For software (ours): set the old product's end date first; even a solo roll needs customer notice: 6+ months for companies, 3+ for consumers (→ §Execution). Check the contract too. ⚠️ Based on physical goods.

**Derisk, Enable, Finish** (Will Larson, 2018): three steps to retire an old system. For "teams", read "customers" (ours). Move the hardest one or two teams first; easy ones give false confidence. Automate the easy 90% (rule of thumb). Block new use of the old system, send tickets (tasks) to the remaining teams, then finish it yourself. Left to users, a move "will never organically finish" (Hyrum Wright, *Software Engineering at Google*, 2020). ⚠️ Written for internal systems; customers also need notice, price and contract terms.

### Measure it

Retention means customers stay. Here you see if the move drives them away.

**Retention at the move** (Kocaman et al., *International Journal of Research in Marketing*, 2023): among 4,659 Benelux (Belgium, Netherlands, Luxembourg) customers of 30 enterprise software brands (2011–2016), 69% of moves from on-premise (own servers) to cloud stayed with the same brand, against 97–98% in years without a move. Our test: recurring revenue (like subscriptions) of moved customers 3 and 12 months later ÷ before, against similar unmoved customers. If moved customers lag, pause the next wave. Example (ours): moved customers went from $100,000 to $90,000 (90%), unmoved ones kept 99%: pause. ⚠️ Cloud moves, not mergers; customers chose when to move.

### From practice

What people who do this work say about it, in their own words.

- Give customers a reason to move before you end support. This page sets the old product's end date first. Fugere starts with a reason to move, but says it is usually too weak. Ending support makes customers compare rivals, so symplr delays it; he gives no loss figures. “you are inviting your customers to pick their head up and look around in the market” Brian Fugere, then Chief Product Officer at symplr, Product Thinking, October 2024.

- Expect a bought product to slow down first. This page says buying can come first when speed decides. Crusson ran Statuspage's integration into Atlassian: new hiring steps, forecasts and long roadmaps interrupt the team. Cases differ, he says; Statuspage later became a huge success. “you don't expect the business to join and keep running at exactly the same pace, because going to be a big slowdown before it accelerates again” Tanguy Crusson, Head of Jira Product Discovery, Atlassian, Lenny's Podcast, June 2024.

- Test a partner deal by hand before you build. DoorDash built an integration for a hotel chain and it flopped. Yandell says to try one site by hand first. That also shows who must care: here the franchise owners (independent operators), not only head office. “we should have gone out and tested this at one hotel” Keith Yandell, corporate and business development lead, DoorDash, Lenny's Podcast, February 2023.

### Where to go next

You need money for the route: → Business case, forecast and budget. You depend on a supplier: → Supplier shocks and lock-in.

In “From practice”, “this page” means the section on that subject. The quotes belong to the people quoted and to their publishers; the CC BY-SA license does not cover them.
===== END PRO: COMMERCIAL =====
