===== BEGIN PRO: PRODUCT-TYPES =====
**Hardware & Special Settings.** Load when: building or selling a physical product, starting from zero, turning a product around, or working in the public sector. The base file has no section on these topics. Each framework names its author; "our view" and "ours" mark our own advice; the sign ⚠️ marks a limit. Law, store and vendor rules are dated: check them again before you act. Checked December 2026.

Topics: Hardware build gates and cost · Physical product: stock and returns · Zero to one, turnaround, public sector.

---

## Hardware build gates and cost

In short: Your prototype works, and the factory wants your yes. This page helps you judge each trial build, prove the product lasts, and see what a good unit costs.

Start here: Write down what your next build must prove, and how many units may fail: its exit test (first card). Agree with your team now: a miss means a repeat.

Use when: Does this build pass? · Pre-orders before approval? · How many test units? · How to lower unit cost? · Safety complaint: how fast to report? · Did cost fall, or just move?

### Pass the build, or repeat it

A build is a trial run before mass production. Its gate, the exit test, keeps known problems away from customers.

**EVT, DVT, PVT exit tests** (industry practice; Anna-Katrina Shedletsky, Instrumental, 2015): three builds: engineering, design, production validation tests. Exit test missed: repeat the build, whatever the deadline. Business gates → §Execution.

| Build | Exit test | Warning sign | Usual units |
|---|---|---|---|
| EVT | One version meets function, performance and reliability requirements | 3D-printed parts | 100–1,000 |
| DVT | High confidence in fixes for all unacceptable yield loss (failed units), on production-tool parts (from final molds, say) | Side versions of 20 units: call it EVT2 (second EVT) | 300–2,000 |
| PVT | Production yield (share of units that pass) at production speed on at least one line | Experimental units in parallel | 1,000–20,000 |

⚠️ One vendor’s electronics experience. Contract manufacturer Komaspec’s PVT pilots: 20–100 units (2026).

**Hard-tool kickoff** (Instrumental, Build Better Handbook, undated): order hard (production) tools, such as molds, only after EVT reliability tests pass. After a major EVT failure, adding an EVT2 delays you 6–9 weeks; pushing on with unproven tools, 8–11. In our view, any open issue that could change a part blocks its tool order. ⚠️ Vendors’ experience, and they differ: Instrumental’s ideal is after DVT, yet its DVT exit needs parts from those tools; Komaspec orders at EVT exit. Both agree: not before EVT passes.

**Approval before delivery** (US radio regulator FCC, 47 CFR 2.801, 2.803, 2.907 and 2.1043; EU CE marking; read December 2026): US offers and ads for any device that can emit radio energy, even unintentionally, generally need authorization first. Conditional sales contracts (delivery depends on approval) are excepted only if a prominent notice tells buyers this, and what you owe them if approval fails. Other conditions apply: ask a lawyer. End-user delivery still waits. US certification covers units identical to the tested sample, except permitted changes; in our view, send DVT units, not EVT. EU: selling under your own brand makes you the manufacturer. Where an EU law requires CE marking, your claim to meet its rules, you are responsible for it. ⚠️ Ask counsel (a lawyer): which route applies? Does our pre-order page fit the exception? Which changes reopen approval?

### Prove it survives

A unit that works today can fail next year. Find weak points early; test enough units.

**HALT, highly accelerated life test** (Gregg Hobbs; named 1988): during design, step up heat, cold, vibration and voltage far beyond normal use on a few units until something breaks. Fix, repeat. Tests planned to pass hide weak links. ⚠️ Gives no reliability figure (Collins and others, 2024).

**Zero-failure sample size** (classical binomial; ReliaSoft): how many units to test before claiming reliability (share that lasts). Confidence: how sure you are; ln: natural logarithm. Units needed, none failing = ln(1 − confidence) ÷ ln(reliability). Example (ours): 90% confidence, 90% reliability: ln(0.1) ÷ ln(0.9) = 21.9, so 22 units. One failure: claim not proven. Fix the cause, then test a new full set (our view). Our arithmetic, at 90% confidence: 99% reliability needs 230; “five tested, none broke” shows only about 63% reliability. At 95% confidence, 99% needs 299 (shortcut “rule of three”: 300; → Rivals, win/loss and deals). ⚠️ Units must match production and run the full period claimed; later wear-out unknown.

### Cut the cost of a good unit

A good unit is fit to ship. Each extra part or step costs money and can go wrong.

**DFA minimum-part test** (Geoffrey Boothroyd, late 1970s; Peter Dewhurst from 1980): design for assembly: must each part exist? Does it move against the others, need another material, or have to be separate for (dis)assembly? Three noes: candidate to merge. DFA Index (higher is better) = minimum parts × 3 seconds ÷ estimated assembly time. Example (ours): 5 necessary parts, 60 seconds to assemble: 5 × 3 ÷ 60 = 0.25. In the textbook’s motor drive (estimates), 19 parts became 7 and a unit cost $15.95 less, tools included, only $0.95 of it labor. Payback units (our arithmetic) = tool cost ÷ unit saving before tool cost. ⚠️ Vendor source. Keep wear parts separate, or repairs cost more.

**Rolled throughput yield** (Six Sigma practice; figures Andrew “bunnie” Huang, 2026): the chance to pass every step without repair. Multiply the first-pass yields of all steps. Fifty steps at 99% each give about 60%; 100 steps, under 40%. Example (ours): of 100 units, 99 are left after step one, 98 after two, about 60 after fifty. Remove steps before you polish one. ⚠️ Assumes independent failures. Yield after rework (repair) hides the loss.

### Budget for what comes back

Some units come back broken. Plan repair money and spare parts, and report dangers fast.

**Warranty claims and accrual rates** (Warranty Week, US-based manufacturers’ SEC (stock-market regulator) filings, 2025 data): an accrual adds money to the reserve for later claims. Claims paid, and reserve added, each ÷ product sales. All industries 1.30% and 1.43%; computers 1.11% and 1.05%; consumer electronics 1.38% and 1.50%. In our view: reserve expected claims × cost per claim, then compare rates. Example (ours): $100,000 sales, 20 claims at $50: reserve $1,000, a rate of 1%. ⚠️ Not a target. Apple, Microsoft and Google missing; Garmin paid $96M of consumer electronics’ $108M.

**Last-time buy** (supplier policies; EU Regulation 2023/1670): the final order before a supplier drops a part. Last order (our arithmetic) = remaining production + warranty units + spares − stock. Months to order after notice, normally: Texas Instruments up to 12, then up to six for delivery; Toradex at least 6 (read December 2026). The EU rule covers smartphones and slate tablets, from June 2025: listed spare parts must stay available for at least 7 years after the model’s last placement on the market, so extra sales years move the date. ⚠️ Other products, markets: ask counsel.

**US safety-defect clock** (product-safety regulator CPSC, 16 CFR 1115.14, amended 1992; read December 2026): time limits for reporting unsafe products. Clear information, even one complaint, can start the 24-hour limit at once. In our view: the same day, give a fire or injury complaint to the responsible officer and a lawyer; they decide if you must report. No officer named? Ask your boss today. Three limits, none counting weekends or holidays: ordinarily at most 5 days for information to reach the responsible officer; an investigation that “should not exceed 10 days” unless the firm shows longer is reasonable; a report within 24 hours of information that reasonably supports a reportable defect, safety-rule breach or serious-injury risk. The 5 and 10 days are upper limits, not waiting time. ⚠️ US consumer products only.

### Measure it

This number shows if a unit really got cheaper.

**Cost per good unit** (our test): (parts + assembly + test + rework + scrap) ÷ units that ship + tool cost ÷ forecast units + warranty accrual per unit. Example (ours): $9,500 ÷ 95 units + $10,000 tools ÷ 5,000 units + $1 = $103. Compute at each build. If the parts bill falls and this does not, the cost moved into assembly, yield, tools or warranty. ⚠️ Includes tools, unlike unit margin (CM I; → PRO: strategy §2). Leaves out freight, duty and returns of units that work.

### From practice

What people who do this work say about it, in their own words.

- Fix price and other main goals early; change them rarely. This page names three builds; she counts four or five in total, each about three to five months. In her example, halving a $300 price target midway wastes much early work. Holding goals steady is hard. “halfway through you say, "Oh, it actually has to be $150," you've almost burned a lot of that early time” Caitlin Kalinowski, hardware leader, formerly OpenAI, Meta and Apple, Lenny's Podcast, May 2026.

- Put every detail that matters on the supplier's drawing. In his first hardware product, a run of 500 lamps, a drawing lacked the knob spacing. It came out 0.5 mm larger than intended; with a thicker coating, some knobs scraped, and 1,000 were remade before shipment. “Anything you don’t specify will fail to meet the implicit specification.” Simon Berens, founder of lamp company Brighter, Simon's Newsletter, February 2026.

- Expect three generations before the margin arrives. He reports that the first iPods and iPhones made no money, and that Nest needed several generations. Our caution: these products won in the end, so this is no reason to fund one that nobody wants. “make the product, fix the product after you get customer feedback and then make the business, which means make the margins” Tony Fadell, co-creator of iPod, iPhone and Nest thermostat, Lenny's Podcast, June 2026.

### Where to go next

You go on sale: → Physical product: stock and returns. The plan needs money: → Business case, forecast and budget.

---

## Physical product: stock and returns

In short: The factory needs your order, and nobody knows yet how many will sell. This page helps you choose a number, see what buyers want, stay in stock and learn why units come back.

Start here: Ask one reseller, such as a shop, how many units it received and sold last month. Sold divided by received is sell-through (second part): it hints if units sell or only ship. Ask for the stock left, too.

Use when: How many units to buy? · Did it sell, or only ship? · How much safety stock? · Why do units come back? · Should we tighten the return policy? · What did a wrong buy cost? For warranty and spare parts → Hardware build gates and cost.

### Decide how many to buy

Buy too few units and you run out (a stockout). Buy too many and you pay for the leftovers. Find your type of product first; then size one buy, or split it.

**Functional or innovative product** (Marshall Fisher, Harvard Business Review (HBR), 1997): steady goods and short-lived goods need different supply. Functional: life cycle over 2 years, 5–20% contribution margin (price minus the cost of one more unit, as % of price), 10% forecast error, 1–2% stockouts; run for low cost. Innovative: 3–12 months, 20–60% margin, 40–100% error, 10–40% stockouts; pay for speed. Your type is the one that fits most numbers (our view). Lost margin = margin × stockout rate (share of demand you cannot serve): 40% × 25% loses 10% of the sales you could have made. ⚠️ No sample given.

**Newsvendor critical ratio** (Edgeworth, 1888; ratio: Arrow, Harris and Marschak, 1951; via Columbia notes): like a newspaper seller, you buy once, before you know demand. Cu ÷ (Cu + Co); Cu = profit lost per unit short (price minus cost), Co = loss per unit left over. Buy to that percentile of demand (enough units in that share of cases). A parka that earned $14.50 or, unsold, lost $5.00 gave 14.50 ÷ 19.50, about 74%: average forecast 1,200, standard deviation 130 (usual distance from average), make 1,285 (HBR, 1994). People under-order high-margin, over-order low-margin items (experiments, Schweitzer and Cachon, 2000). ⚠️ One buy, known demand spread.

**Accurate response** (Fisher, Hammond, Obermeyer and Raman, HBR, 1994): split the buy by how sure you are. Ask each forecaster alone. Commit early where the numbers agree; hold factory capacity, buy the rest after first orders. One firm’s women’s parkas (1992–93 sales, modeled): stockouts and markdowns (price cuts) cost 10.2% of sales with no late buy, 1.8% with all late; 30% late gave nearly half the saving. Choose variants (such as color) late too → PRO: strategy §18. ⚠️ Fashion, not hardware; the second run must land in season.

### Read real demand

Demand is what people want to buy. Your figures can hide it: units lie unsold in a shop, or buyers find an empty shelf.

**Sell-through against sell-in** (retail practice): sell-through = units sold to end buyers ÷ units received, same period. Example (ours): 60 sold ÷ 100 received = 60%. Sales of older stock count, too, so read it beside the units still on the shelf. Nothing received: no ratio, look at the stock. Sell-in is what you shipped; unsold units become reseller stock. Write sell-through data into reseller contracts, as IBM, HP and Apple did (Lee and others, 1997). ⚠️ Shopify’s “good” 70–80% has no sample.

**Censored demand** (definition: Mersereau, 2015; estimate: Fisher and others, 1994): sales leave out buyers who found an empty shelf, so a stocked-out week shows a floor, not demand: the rest stays hidden (censored). Log unfilled orders, or scale up: a steady seller out of stock after week 8 of 10 could have sold 25% more. ⚠️ Assumes even sales, no switch to other items.

**Bullwhip effect** (causes: Lee, Padmanabhan and Whang, 1997): orders swing more than sales. Causes: re-forecasting from orders, batching (few, large orders), promotions, shortage gaming. In a shortage, share units out by past sales (ours: what each reseller sold to buyers before the shortage), not order size, or resellers over-order, then cancel. ⚠️ Not everywhere: in US data, wholesale shows it; retail and most manufacturing generally do not (Cachon, Randall and Schmidt, 2007). In a shortage, keep the sharing rule anyway (our view).

### Keep it in stock

Safety stock is the extra units you hold in case demand jumps or a delivery is late.

**Safety stock: cycles versus fill rate** (form: Peter L. King, APICS, 2011): Safety stock = Z × √(LT × σD² + (σLT × Davg)²), LT = lead time (order to delivery) plus review time (between stock checks), in weeks if demand is weekly; σD = standard deviation of demand, σLT = the same for LT, Davg = average demand. Z (a multiplier) rises with your target: 1.65 for 95%, 2.33 for 99% (41% more safety stock). Example (ours): Z 1.65, LT 4 weeks (3 delivery + 1 between checks), σD 15, σLT 1, Davg 40: 1.65 × √(4 × 15² + (1 × 40)²) = 1.65 × 50, so 83 units. The percentage counts reorder cycles without a stockout, not units filled (fill rate); ask which a target means. ⚠️ Needs demand history and independent, roughly normal (bell-curve) variation; in our view poor for launches, end of life and rare orders.

### Manage returns

Returned units cost money, and often nothing is broken. Learn why they come back.

**No trouble found** (“false failure returns”: Ferguson, Guide and Souza, 2006): the unit works; the buyer had another reason. In our view, test every returned unit, log one reason, name its owner: quality (defective), setup (works, could not install), pre-sale information (works, not what the buyer expected), other (works, no clear reason). The maker carries most of the cost, but mainly the retailer can act. So, as the maker, pay the retailer for each unit by which no-trouble-found returns stay below an agreed target. ⚠️ HP tried this; the gain is modeled.

| Return rate | Reasons, % of returns | Who was measured |
|---|---|---|
| US retail 15.8% of sales, online 19.3% | not split | large merchants’ 2025 estimate, National Retail Federation with a returns vendor |
| Consumer electronics 11–20%, base not stated | 68% no trouble found, 27% remorse, 5% defective | about 100 executives, Accenture, 2011 (copy) |
| HP inkjet printers 5% of net sales | 40% did not fit the need, 27.5% could not install, 20% defective, 12.5% convenience | one firm, 2006 paper |
| Bosch power tools 2.6% of net sales | consumer tools: 60% defective, 40% other | same paper |

Zero is not the goal: one apparel catalog’s simulated profit peaked at 13% returns, against 16% actual (Petersen and Kumar, 2010). ⚠️ Old or broad; measure yours per channel.

**Responsive or efficient returns chain** (Blackburn, Guide, Souza and Van Wassenhove, 2004): once a unit is back, should handling be quick or cheap? Ask how fast a returned unit loses value. Fast (HP printers: 1% loss a week): pay for speed, sort unused units at the store. Slow (Bosch tools: 1% a month): cut handling cost. Rates: their 2006 model. ⚠️ Two firms only.

**Five levers of return policy** (Janakiraman, Syrdal and Freling, 21 papers, 2016): Easier money terms (full refund) and effort terms (less hassle) raise purchases; wider scope (more returnable items) raises returns; a longer time window (the days a buyer has to send a unit back) and cash refunds (exchange) lower returns, so do not cut the window first. Ask counsel (a lawyer): which return rights apply per country, such as the EU’s 14 days after delivery to cancel most consumer purchases online, then 14 more to send them back (read December 2026)? ⚠️ Directions only (abstract and university summary).

### Measure it

The gap between units bought and units wanted costs money. This number shows how much.

**Mismatch cost** (Fisher and others, 1994; formula ours): (units short × lost margin + units left × write-down (value lost)) ÷ sales, per product. Example (ours): (20 short × $30 + 50 left × $8) ÷ $20,000 sales = 5%. Compare seasons: lower is better. The parkas above: 1.8% to 10.2% (modeled). Sell-through alone rewards buying too little. ⚠️ Units short are an estimate.

### From practice

What people who do this work say about it, in their own words.

- Test whether you survive if growth misses the forecast. Before a big order, work out the cash left if sales fall short (our step). Ring ordered for $480 million in 2017 sales and got there; by Siminoff's report, merely doubling 2016 sales would probably have ended it. “if we did $340 million, we probably would’ve gone out of business, because we would’ve had an extra $100 million of inventory just sitting there.” Jamie Siminoff, founder of Ring, leads it at Amazon, The Peel Podcast, October 2026.

- Take small deposits before you pay for production. Berens did this before crowdfunding and manufacturing his lamp, to know that sales could carry the project. He gives no count of deposits. Our note: $10 proves less than a sale at list price (MSRP). “setting up a simple website where people could pay $10 to get a steep discount off the MSRP” Simon Berens, founder of Brighter, Simon's Newsletter, February 2026.

- In a shortage, protect current customers before new ones. Compare how fast stock falls with how fast you can refill it, and stop sales to new customers in time. Modi reports this kept 70,000 subscribers supplied; infant formula is a product people cannot go without. “six months, we kept our website off and we didn't grow the business last year and we continued to serve our current subscribers” Laura Modi, co-founder and CEO, Bobbie, Lenny's Podcast, April 2023.

### Where to go next

Units come back broken: → Hardware build gates and cost. Your buy needs a budget: → Business case, forecast and budget.

---

## Zero to one, turnaround, public sector

In short: You take over a product with few customers, no growth, or no aim to earn money. This page helps you name the situation, choose work that fits, and check the result.

Start here: Give your product one of the five names in the first card. Start-up: read Zero to one. Turnaround or realignment (growth has stopped or users leave): read Turnaround. Public service or charity: read Public and non-profit.

Use when: Will our cash last? · Do we have product-market fit? · Pivot or stop? · How do we restart growth? · What should a public service measure? · Will a funder believe our results?

### Name the situation

New products and troubled ones need different work. Name yours, then check if your money lasts.

**STARS** (Michael Watkins, *The First 90 Days*; HBR, 2009): five business situations, by first letter: start-up (new), turnaround (in crisis), accelerated growth (growing fast), realignment (drifting into trouble), sustaining success (doing well). In our view, label each product, not the company. Turnaround: people see the crisis, so act fast. Realignment: people may deny the trouble, so show evidence first. ⚠️ Advice, no outcome data.

**Default alive or default dead** (Paul Graham, 2015): with flat costs and recent revenue growth, do you reach profit before cash runs out? Months to profit: n = ln(costs ÷ revenue) ÷ ln(1 + growth), all monthly, 10% = 0.1; round up. Alive if your cash covers the sum of the monthly losses (costs − revenue) until revenue reaches costs (ours). In spreadsheets, ln is LN. Example (ours): costs $121K, revenue $100K, growth 10%: n = 2; losses $21K, then $11K: you need $32K. The formula needs a loss, some revenue and growth above zero. With a loss and no growth, or falling revenue, you are default dead; with a profit, you are already alive. Write down plan B and its switch date. Slow growth usually means a weak product; hiring rarely helps. ⚠️ Too hopeful: cloud firms' growth usually slows (→ Business case, forecast and budget).

### Zero to one: find fit, or stop

Zero to one leads from an idea to a product people need. Product-market fit (PMF) means they would miss it. Test before building more.

**Superhuman PMF engine** (Rahul Vohra, 2018, on Sean Ellis's 40% test, → §Metrics): ask: "How would you feel if you could no longer use the product?" The score is the share who answer "very disappointed"; 40% passes. Below it, do not pay for growth yet (ours). Survey users active at least twice in two weeks, once each; about 40 answers give a direction. Narrow to the roles that answer "very disappointed"; split the roadmap (→ Requests, surveys and PM time). Superhuman's score: 22% (100–200 users to ask), then 33% by narrowing alone (our view: name the group), then 58% after three quarters of product work. ⚠️ 40% from 40 answers fits true scores of 26–55% (95% interval, ours). After narrowing, 50% from 18 answers fits 29–71%: ask more people in that group (ours).

**Levels of Product-Market Fit** (First Round; Lenny's Newsletter, 2024): a two-way ladder (you can slip back); work on your row's last column. ARR: annual recurring revenue. NRR: net revenue retention, the same customers' revenue, now ÷ before. Regretted churn: good customers lost. Burn multiple: cash burned ÷ net new ARR (won minus lost; it must be above zero). Example (ours): burn $2M, win $1.5M ARR, lose $0.5M: 2 ÷ (1.5 − 0.5) = 2×. Six months of low usage, easy replacement or no shared favorite feature: probably stuck at level 1. Change target user, problem, promise or product.

|Level|Customers · ARR|NRR · regretted churn|Burn multiple|Work on next|
|---|---|---|---|---|
|1 Nascent|3–5 · up to $500K|too early|n/a|Satisfaction|
|2 Developing|5–25 · $500K–5M|100%+ · 10–20%|up to 5×|Demand|
|3 Strong|25–100 · $5–25M|>110% · <10%|1–3×|Efficiency|
|4 Extreme|100+ · $25M+|>120% · <10%, listed as "churn"|0–1×|New product, market or buyer|

⚠️ One investor's benchmarks for sales-led B2B firms (salespeople sell to businesses), method unpublished; looser on burn than investor David Sacks (→ Business case, forecast and budget).

**Scientific approach to pivot or stop** (Camuffo, Gambardella and others, 2020, 2024): write why the idea creates value, list what must be true, set a pass mark (our step), test, then continue, change direction (pivot) or stop. Four randomized trials, 759 start-ups and small firms, Italy and London: 34% stopped overall, founders trained this way 9.8 points more often than others with standard training (2020 trial alone: too small to tell). More made exactly one radical pivot (new promise or customer group: +8.3 points), fewer over two (−3.7 points). ⚠️ Founders, not product teams; no proof that stopping was right.

**Rule of three** (Hanley and Lippman-Hand, *JAMA*, 1983; → Rivals, win/loss and deals): losing 0 of 10 design partners (early customers) proves little; true churn may still be up to 26% (95% bound): 1 − 0.05^(1/n). Above n = 30 partners: 3/n. ⚠️ Churn use is ours; assumes independent, typical partners.

### Turnaround: find the lever

Growth has stopped or users leave. The lever is the change that helps most; find it before you copy others.

**User-state model for stalled growth** (Jorge Mazal, Duolingo, 2023; → Activation, retention, churn and channels): before you copy a tactic, simulate which user-state rate (such as new users staying) moves daily users most. Choose work that raises this rate. For each tactic you copy, ask why it works there, why it might fail here, what to adapt. Duolingo skipped this twice: a limit on tries, copied from a game, left retention (users who return) unchanged; a reward for inviting friends, copied from Uber, raised new users by only 3%. ⚠️ One consumer app.

**Retrench, then recover** (Robbins and Pearce, 1992): cut costs and assets, then rebuild. Disputed: on the same 32 US textile firms, Barker and Mone (1994) found "little evidence" that turnaround needs cuts; Robbins and Pearce disagreed. In 1990s packaged software, a growing market, recovery rose with new products, alliances and acquisitions, and fell with asset cuts and product withdrawals (Ndofor and others, 2013). In our view, name what each cut funds. ⚠️ Association, not proven cause, from abstracts; weaker firms may cut more.

### Public sector and non-profit: replace revenue

Public services and charities do not exist to earn money. They need other measures, and proof for funders.

**Strategic triangle** (Mark Moore, *Creating Public Value*, 1995): align three answers before you build: what public value (who gains what), whose legitimacy and support (who must agree), which operational capacity (whose staff and systems can run it)? User satisfaction is not enough: citizens, taxpayers and elected representatives judge the value. ⚠️ Diagnostic only.

**GOV.UK four service KPIs** (Government Digital Service, 2021; mandatory for UK central government): cost per transaction: all-channel cost ÷ completed transactions · completion: completed ÷ started digital transactions · digital take-up: completed digital ÷ all-channel transactions · user satisfaction: percentage from five-point ratings. Example (ours): 800 start online, 600 finish; 400 finish by phone; total cost £5,000: £5 each, completion 75%, take-up 60%. Measure the old service first. A refused application is a completed transaction. ⚠️ A minimum, no pass marks.

**Nesta Standards of Evidence** (Puttick and Ludlow, 2012, after Project Oracle): five levels of evidence: 1 logical case · 2 users changed, cause unproven · 3 control or comparison group shows cause · 4 independent teams confirm it · 5 manuals and systems repeat it. A before/after survey reaches only level 2. Ask which level and scale the funder needs (ours): another scale, Maryland, differs at levels 3–5 (→ Prove a change without A/B tests). ⚠️ Grades evidence, not how much changed.

**Doer and payer at scale** (Starr and Hattendorf, Mulago, 2015; Starr, 2019): to reach many people, pick one doer (delivers) and one payer (funds). Doer: government, NGOs (charities), businesses, rarely you. Payer: customers, philanthropy, government, foreign aid ("mostly gone for now", Starr, 2025). Is it big enough, simple enough for that doer, cheap enough against that payer's spend today? If no such doer delivers anything as complex, simplify. Example (ours): a reading app: schools (doer) already run harder programs; parents (payer) already pay more for tutors. ⚠️ Funder's checklist, no outcome data.

### Check it worked

Pick your sign of success before starting.

In our view: zero to one, newer sign-up groups (cohorts) keep a larger share of users long-term (→ PRO: metrics §3); turnaround or realignment, active users grow again (whole company: default alive); public service, cost per transaction falls, completion and satisfaction hold.

### From practice

What people who do this work say about it, in their own words.

- Report a new product by customer gates, not active users. Inside a large company, set three gates: 10 customers have their problem solved, 100 prove it in varied settings, 1,000 manage without your help. The numbers are one Atlassian team's choice, not a standard. “we've got 10, 100, 1,000, and then people can understand exactly where we're at there, and the types of questions we're trying to answer” Tanguy Crusson, Head of Jira Product Discovery, Atlassian, Lenny's Podcast, June 2024.

- Agree on a learning period before you promise growth. When newer customer groups look weaker than older ones, test new levers instead of tuning old ones. Slack did this in its self-service business; Weiss says growth in new paying customers later doubled. One company's own account. “We had to say for the next six months, we're probably not going to drive any impact at all. It's only going to be about learning.” Noah Weiss, Chief Product Officer at Slack, Lenny's Podcast, July 2023.

- Open a public service in waves, not all at once. Direct File, the US tax agency's free filing service (closed in 2025), opened to staff, then in short public windows, then to everyone eligible. The first filer's bug was fixed before the public arrived. The team's own account. “the first filer encountered a bug that would have been catastrophic had the product been widely available” Merici Vinton, former Deputy of Direct File at the IRS, with two co-authors, UC Berkeley Executive Fellowship in Applied Technology Policy, February 2026.

### Where to go next

Users leave: → Activation, retention, churn and channels. Funders want proof: → Prove a change without A/B tests.

In “From practice”, “this page” means the section on that subject. The quotes belong to the people quoted and to their publishers; the CC BY-SA license does not cover them.
===== END PRO: PRODUCT-TYPES =====
