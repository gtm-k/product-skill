===== BEGIN PRO: DELIVERY =====
**Delivery & Platform.** Load when: cutting a release into slices, setting dates, calling go or no-go, handling debt, bugs, outages and rewrites, or running an API, an internal tool or a data product. The base file has no section on these topics. Each framework names its author; "our view" and "ours" mark our own advice; the sign ⚠️ marks a limit. Law, store and vendor rules are dated: check them again before you act. Checked December 2026.

Topics: Slices, dates, go/no-go, releases · Debt, bugs, outages and rewrites · APIs, internal tools, data products.

---

## Slices, dates, go/no-go, releases

In short: Your boss wants a date, and you have none yet. This page helps you give one you can defend, cut work when time runs short, and release with care.

Start here: Count the work items your team finished in each of the last 7–25 weeks. They feed your first forecast (second card).

Use when: When will it be done? · The date slips: cut, extend or stop? · How do I split a story? · Who approves the release? · Can we recall a bad build? · How big should the announcement be?

### Give a date

Others plan around the date you name. These cards show when to promise one, and how to forecast it from past work.

**High-integrity commitment** (Marty Cagan, SVPG, 2012): ask for discovery time to check value (customers want it), usability, feasibility (you can build it) and business viability (it works for the business), then promise what ships and when. Asked today, name the day you will commit (our view). ⚠️ Keep these few; the roadmap stays undated (→ §Org).

**Monte Carlo throughput forecast** (Troy Magennis, Throughput Forecaster sheet, 2015, updated 2021): this sheet runs through your backlog (items left) 500 times, at the speed of random past weeks. Enter the items left, choose “Data”, add items finished per week (throughput) for 7–25 recent weeks. Quote the date 85% of runs meet (convention). Backlog ÷ average throughput: often only about 50% odds. Example (ours): 20 items left ÷ 5 a week = 4 weeks, a date you could miss about half the time. ⚠️ Enter the split rate (pieces per item), or the date is too early.

**Schedule bands p10, p50, p90** (Todd Little, IEEE Software, 2006): how long projects took against their first estimate: actual time ÷ first estimate, 106 software projects at one company, 1999–2002: median (p50, half stay below) 1.8, p90 (90% stay below; p10: 10%) 3.25× p10. Even late in a project, the time left was, in proportion, about as uncertain as at the start: the relative band did not narrow. So keep giving two dates, p50 and p90 (our view). In our view: multiply new estimates by your finished projects’ p50 and p90 ratios (→ Business case, forecast and budget). Example (ours): with ratios 1.5 (p50) and 2 (p90), an estimated 10 weeks become 15 at even odds, 20 at 90%. ⚠️ These estimates were often targets; at another company, p50 was 1.1, p90 1.7.

**Service level expectation and work item age** (The Kanban Guide, 2025): how long one work item should take: SLE = a number of days + the share of past items finished in that time (cycle time: start to finish), e.g. 85% within eight days. Example (ours): 17 of your last 20 items took eight days or less: 17 ÷ 20 = 85%. Compare each open item’s age (time since start) with it; act before it misses. ⚠️ Forecasts one item, not a release.

### Cut scope, not the date

Scope is how much you build. When the date slips, these cards help you choose which parts (slices) to cut.

**Appetite and circuit breaker** (Ryan Singer, Shape Up, 2019): fix the time first (the appetite: 1–2 or 6 weeks), then cut scope to fit. Unfinished at the deadline: no extension by default (the circuit breaker); rework the plan before you bet more time. Rarely, add a couple of weeks for must-haves with no unsolved problem (only building is left). Ask: “Could we ship without this?” Judge “good enough” against what customers have today. ⚠️ One company’s practice. Not for contractual or legal dates (our view; → §Prioritization, MoSCoW: must, should, could, won’t have).

**User story map** (Jeff Patton, Better Software, 2009): a map of the work: activities (what users do) left to right, detailed stories (user tasks) below, release slices across. Test: tell your top-priority user’s whole journey with only the first slice. If you need the second, the release is too thin. ⚠️ The map cannot name the top user; business strategy must.

**Story-splitting patterns** (Richard Lawrence, Peter Green, Humanizing Work, 2020): split a story by operation (create, change, delete), business rule, data or input method, not by architecture layer (screen, database). Workflow: build the simple end-to-end case first, not step by step. Choose the split that lets you throw a slice away: your cut when the date slips (our view). ⚠️ Complex work: build one or two slices, learn, repeat.

### Decide go, no-go or stop

Go means release, no-go means wait, stop means halt midway. Know who decides, what to watch and what you can take back.

**Canary against a control** (Google SRE Workbook, 2018): send a small traffic share (canary) to the new version; compare its error rate with that of the old one (control) over the same period. Far higher: roll back (undo); similar: widen. Added errors = canary share × extra failure rate (canary − control): 5% × 20% = 1%. Release settings (configuration) in stages too (skipped before two Cloudflare outages, late 2025). ⚠️ A handful of requests is no signal. Release freeze (releases paused) → Debt, bugs, outages and rewrites.

**Peer review over approval boards** (DORA, State of DevOps, 2019): no evidence that formal external review (from outside the team) goes with fewer failed changes; respondents who had it were 2.6× more likely to be low performers. Use peer review at check-in (a colleague checks code), automated tests and extra scrutiny for high risk. A launch needs one named approver (our view). Keep sign-offs that regulation, contract or safety requires; ask lawyers about segregation of duties (a second person approves). ⚠️ Survey, not proof of cause; change approval only.

**Store rollouts: halt is not rollback** (Google and Apple documentation, 2026): a halt stops the spread; a rollback restores the old version.

| Lever | How it widens | What a stop does | ⚠️ |
|---|---|---|---|
| App Store phased release | 1/2/5/10/20/50/100% of auto-update users, days 1–7 | Pauses, up to 30 days in total | Anyone can download it by hand |
| Google Play staged rollout | You raise the %; updates only | No more users get it; those who have it keep it until you ship a fixed version | Halt at 100% works, but late |
| Server-side flag | An on/off switch on your server: you choose who gets it | Turns the feature off without an update | Default in Firebase (Google’s app platform): the app checks at most once per 12 hours, so a stop can lag; add the real-time listener |

Play may show an app less once 1.09% of the app’s daily users have a user-perceived crash, 0.47% a user-perceived freeze (ANR, app not responding), or 8% for either on one phone model (28-day average; sooner after a spike). In our view: risky mobile code without a flag is a one-way door (no way back from phones that have it); at each step, compare the new version’s daily crash and freeze rates with the old version’s; far higher: halt. ⚠️ Firebase Crashlytics (crash reports) shows both crash-free users and crash-free sessions; Play counts users.

### Tell users, then check

First tell users: the more people notice the change, the bigger the announcement. Then count how many of your dates held, to see if they are too tight or too loose.

**Announcement tiers** (PostHog handbook, read December 2026): size the news by how many users notice. New product: page and launch plan. Most users, or action needed: email, blog, in-app pop-up. Some, but not the majority: changelog (list of changes) and in-app note. Few (most notice nothing): weekly changelog line. ⚠️ One company’s guideline, without percentages.

**Date hit rate** (in our view): dates met ÷ dates given at 85%. Example (ours): 17 of 20 dates met: 17 ÷ 20 = 85%. Aim for 85%, the odds you gave: near 50% you probably quote averages; near 100%, you may pad (add spare time). ⚠️ On 20 dates with true 85% odds, chance alone gives 14–20 met (95% range, rarely fewer).

### From practice

What people who do this work say about it, in their own words.

- Late scope cuts can remove what made the work worthwhile. This page says to cut scope to fit the deadline. Singer, the method's author, adds that cutting the core late disappoints everyone, and almost no team can bear to cancel. Settle that core before work starts. “we can't just cut off what we agreed to that made this thing valuable.” Ryan Singer, creator of Shape Up, formerly at 37signals, Lenny's Podcast, March 2025.

- Have a rough version working after 10% of the time. Use it to test your main assumption inside the company; a mistake found at 80% moves the date. Yu credits skilled engineers who accept a rough first version; Linear's staff also use the product daily. “by the time 10% of it has passed, you have a workable solution.” Nan Yu, Head of Product, Linear, Lenny's Podcast, January 2025.

- Answer an imposed date with options and their risks. He asks which approaches fit the date, then lets his manager choose between plans with different risks. He speaks only for organizations he has worked in. He thinks only small, well-understood work can be estimated accurately. “I go back to my manager with a risk assessment, not with a concrete estimate.” Sean Goedecke, staff software engineer, seangoedecke.com, January 2026.

### Where to go next

You must report a slipped date: → Executive updates and bad news. You ask if the release worked: → Prove a change without A/B tests.

---

## Debt, bugs, outages and rewrites

In short: Engineers want time to repair poor code (debt), sales wants features, and last night the product was down. This page helps you decide what comes first, and what to do in an outage.

Start here: Ask your engineers which poor code they change most often. Repair that first; poor code that rarely changes can stay (second card).

Use when: Is debt slowing our delivery? · Features or stability first? · Is more uptime worth the cost? · Which bugs do we fix now? · Must features stop for a rewrite? · How bad is this outage?

### Find what slows you down

Before you ask for repair time, find where time goes: into slow releases, or poor code that slows every change.

**DORA five metrics** (DevOps Research and Assessment, Google; since 2014, fifth metric 2024): how fast (throughput, first three rows) and how safely (instability, last two) new code goes live. Track each service against its own past. Fix the largest bottleneck; smaller changes help both. ⚠️ Easily gamed as a goal; shows delivery, not value (→ §Anti-patterns).

|DORA survey 2025: 4,867 respondents in total, self-reported|Middle answer (our reading)|Best answer, % who gave it|
|---|---|---|
|Change lead time, commit (saved code) to live|1–7 days|under 1 hour: 9.4%|
|Deployment (release) frequency|weekly to monthly|several a day: 16.2%|
|Failed-deployment recovery time|1–24 hours|under 1 hour: 21.3%|
|Change fail rate (undone or urgently repaired)|8–16%|up to 2%: 8.5%|
|Rework rate (unplanned bug-fix deployments)|8–16%|up to 2%: 6.9%|

**Interest test for debt** (metaphor Ward Cunningham, 1992; test Martin Fowler, 2019): poor code is like a debt: its interest is the extra effort per change. Example (ours): a change takes 2 days in clean code, 5 in poor: 3 days of interest. Ten changes: 30 days. Repair (pay down) poor code that changes often; leave poor but stable code. In our view, start with poor code that next quarter's roadmap touches and argue from missed dates, not ugly code. "Code Red" (Tornhill & Borg, 2022; 39 codebases, 30,737 files): the 350 worst-rated files had 15× the defects per file of healthy ones, 124% more development time per issue and 9× the maximum time. ⚠️ Vendor score (CodeScene), correlation only.

### Agree the rule before the argument

Features and repairs need the same people. Agree in advance when releases stop, which bugs get fixed and how much time repairs get.

**Error budget policy** (Google Site Reliability Engineering, SRE; example by Steven Thurgood, 2018): how much failure you accept before releases stop. Budget = 1 − SLO (service level objective, your reliability target); a 99.9% SLO allows 1,000 errors per 1,000,000 requests. Budget left: ship. Whole budget spent in the four weeks up to today: halt all releases except P0 (top priority) and security fixes until the SLO is met again. One incident over 20% of that budget: postmortem (written review) with a P0 action. ⚠️ In our view, without prior sign-off the freeze is only a request.

**Price of the next nine** (Google SRE book, 2016): on $1M revenue, 99.9% → 99.99% uptime (one more nine) is worth $900; fund it only if it costs less. Compare both for the same period, such as a year (ours). Value = revenue × availability gained. Hard dependencies (services you cannot run without) multiply if they fail independently: a 99.99% service on two 99.99% dependencies gives 99.97% (AWS), so you never get above your weakest dependency: look at that one before you pay for more uptime (our view). 99.9% allows 43.2 minutes down a month, 99.99% 4.32 (SRE availability table). ⚠️ Assumes equal requests; ignores lost customers and contract penalties.

**Zero-bugs policy, or Shape Up triage** (Linear, 2025; Ryan Singer, Basecamp, 2019): two companies' ways to sort bugs by urgency (triage). Linear first cleared about 175 open bugs, other projects paused; now it fixes or rejects every new one: 48 hours for high priority, 7 days for the rest, no backlog (waiting list). Shape Up lets only a crisis interrupt; other bugs wait for the break between cycles (fixed work periods) or the yearly bug cycle, or compete for the next cycle. In our view, argue from user pain, not "early fixes are cheaper": in 171 projects (2006–2014, Menzies et al.), later fixes did not take consistently more effort (pre-delivery bugs, one development process). ⚠️ Two single-company practices, no outcome data.

**Headroom** (eBay practice; Marty Cagan, SVPG, 2007): give engineering 20% of capacity for upkeep before you plan features, 30% or more in bad shape (our sign: poor code slows most changes). Example (ours): in a two-week sprint, 5 people have 50 working days; 10 go to upkeep. John DeWyze (Shopify, 2023) proposes 25%: 10% in code being changed, 10% repairs on the team's list, 5% only to plan large debt, then pitched to leaders (→ §Prioritization). ⚠️ Rules of thumb.

### Replace without stopping

A rewrite builds an old system again in new code. Do it in pieces, so that the product keeps running.

**Strangler Fig with expand-migrate-contract** (Martin Fowler, 2004; Joshua Kerievsky, 2006): like a fig that overgrows a tree, new code replaces the old, one slice at a time. Expand (support old and new), migrate users, contract (shrink: delete the old). Example (ours): build a new checkout beside the old, move customers, delete the old. Refuse "same as the old system" as a spec (what to build); it rebuilds unused features (Cartwright, Horn & Lewis, 2021; rare exceptions, for single parts: screens that experts use at high speed by keyboard, fixed calculations). Rewrite estimates are often wildly optimistic (Cagan). ⚠️ Essays, no outcome data. Without the contract step you may end worse off; put deletion in scope.

### Run the incident, then learn

An incident is an outage or similar sudden problem. Judge how bad it is, tell customers, then change what caused it.

**Severity ladder and triggers** (PagerDuty docs; Google SRE, 2016): SEV is severity (how bad); 1 is worst. SEV-1: a critical failure for a large number of customers, a severe one long enough to break your contract (SLA), or exposed customer data: tell the public and executives (→ Which legal duties apply); SEV-2: many customers blocked; SEV-3: minor customer impact; SEV-4: no effect on use; SEV-5: cosmetic. Example (ours): most customers cannot upload files: SEV-2. A few cannot: SEV-3. One report is slow: SEV-4. A wrong icon: SEV-5. Unsure: take the more severe. Declare an incident if it needs a second team, customers see it, or an hour's analysis fails. Tell customers the effect and a workaround, never a fix time (PagerDuty, customer liaison). ⚠️ Before an incident, set each level's limit (% of customers affected); the source gives no number.

**Blameless postmortem** (Google SRE, 2016, 2018): a written review after an incident. Set triggers in advance, such as any data loss or a rollback (release undone). Name causes, not people. Each action gets one owner, a ticket and its own priority. In thousands of Google postmortems (2010–2017), code releases triggered 37% of outages, configuration (settings) pushes 31%; in our view, review configuration like code. ⚠️ One company's mix.

**MTTR is too noisy for a goal** (Štěpán Davidovič, Google SRE, 2021): MTTR, mean time to recover, moves a lot by chance. With incident duration cut 10% in simulation, it looked worse in 20–40% of runs (three companies, 103–609 incidents each, 2019). Medians (middle values) did not help. Measure the step you changed, such as detection. DORA recovery time shares this weakness (in our view). ⚠️ Exceptions: very many similar incidents, dramatic cuts.

**Did the debt work pay?** In our view: compare development time per issue, a quarter before and after, in fixed and untouched poor code (→ Prove a change without A/B tests).

### From practice

What people who do this work say about it, in their own words.

- Count the reasons why users have a bad day. At Stripe, software writes a record (log line) when a user probably met a problem, such as an error page or late payout. Chart the reasons, then choose which to remove. Use it when unsure what to measure. “make a user having a bad day chart, emit a log line and count it as a bar chart” Jeff Weinstein, product lead at Stripe, Lenny's Podcast, July 2024.

- Stop new features when customer measures are in the red. Ramp tracked support load, satisfaction scores and tickets from confused customers for each team. Past the limit, a team had to fix these before it shipped new features. He gives no limit values and no measured result. “the moment that these things are under the red, you can't ship new features” Geoff Charles, then VP of Product at Ramp, Lenny's Podcast, August 2023.

- A rewrite in pieces has a cost too: temporary code. This page advises rewriting in pieces. Sumner moved his tool to a new language in one go, using his employer's AI. He changed little behavior and had tests independent of the old code: 19 known faults, since fixed. “An incremental rewrite adds temporary code that you hope gets deleted eventually, and would be painful in the short-medium term.” Jarred Sumner, creator of Bun; works at Anthropic, Bun blog, July 2026.

### Where to go next

Leaders ask about the outage: → Executive updates and bad news. Repairs need dates: → Slices, dates, go/no-go, releases.

---

## APIs, internal tools, data products

In short: Your users are developers or other teams who build on your API (the way other programs use yours), your internal tools or your data. Can a small change ship today? This page helps you decide, win users over, and offer data they can rely on.

Start here: Take the next planned change and ask an engineer: can old programs still build, connect and get what they expect (first card)? If not, it needs a new version.

Use when: Is this API change safe to ship? · How long must we keep the old version? · Is our internal platform worth it? · Can people rely on this dataset?

### Change it without breaking callers

Callers are programs that use your API. A small change can stop them, so learn what is safe and how to retire old versions.

**Three-layer compatibility test** (Google AIP-180, 2019): the callers' existing code must still compile into a program (source), communicate (wire) and get what a reasonable developer expects (semantic). Breaking: removed or renamed field, changed type or default, new required request field. A new optional field is safe if requests without it work as before. A clean schema diff (same fields, same types) is not proof: IPv6 values, longer internet addresses, in an IPv4 text field are still text but break callers built for shorter ones. Hyrum's Law: with enough users, somebody depends on every observable behavior. ⚠️ GitHub lists a new value in a fixed list (enum) as non-breaking; Google asks for caution in responses. AI agent callers: → §Calibration.

**Consumer-driven contracts** (Ian Robinson, 2006): each team that uses the API (consumer) states what it uses as automated tests; the team that owns it (provider) runs them in every build and sees whom a change breaks. In public Java libraries (Maven Central), 2005–2018, most breaking changes hit code no client used; 7.9% of client projects would break on the next release (Ochoa et al., 2021). ⚠️ Fits one company or a closed group of known callers. For a public API, log use per field and caller (in our view).

**Date-pinned versions + retirement clock** (Stripe, Brandur Leach, 2017; Google AIP-181; RFC 8594, 9745): keep (pin) each account on the version of its first call; put breaking changes only in a new dated version, never inside one. Stripe: almost 100 incompatible upgrades in six years; two breaking releases yearly since 2024. To retire (our sequence): publish at launch how long a version works, have engineers add Deprecation and Sunset HTTP headers (notes in each reply: outdated since, ends on), contact owners of remaining callers, refuse calls. ⚠️ Every live version costs upkeep; both headers are only hints.

| Policy page (read December 2026) | Old version works | Then |
|---|---|---|
| Shopify, versioned APIs | 12+ months from release | calls answered by oldest supported version |
| GitHub REST | 24+ months after the next version | error 410 Gone |
| Meta Graph API | 2 years after the next version | calls answered by next oldest version |
| Microsoft Graph | 24+ months after deprecation notice | retired |

⚠️ Choose your own period (above: 12+ to 24+ months), in our view at least as long as the notice below; a contract or law may demand more. These periods do not replace notice: also tell customers early (§Execution: 6+ months before the last day for enterprise, 3+ for consumer). To leave a beta (test version), Google recommends 180 days (AIP-185). Even an announced version switch (Shopify, Meta) can break unchanged callers; a silent one gives no warning.

**SLO as a ceiling** ("Don't overachieve", Google SRE book, 2016): a service level objective (SLO) is your reliability target. If you run far above the published target, callers build on the level they see. Google's Chubby service got a planned outage in any quarter without a real miss of the target, exposing hidden dependencies. ⚠️ Internal service; warn callers first (in our view).

### Get teams to use it, and show the value

A platform is a set of tools that one team builds for the others. The first two cards are about getting teams to use it, the last two about whether it is worth the money.

**Time to first call, TTFC** (described by Postman, 2021; test, 2023): a new developer's time, sign-up → first successful call, from logs or by watching developers try. With a collection of ready-to-run requests: 1.7 to 56 times faster than without. All tested APIs had documentation; in our view, try a runnable example before more pages. ⚠️ Vendor data, few APIs. A first call is not lasting use.

**Platform adoption ladder** (CNCF Platform Engineering Maturity Model, 2023): how teams come to use a platform, in four levels: erratic (here and there) → extrinsic push (pushed by others) → intrinsic pull (own wish) → participatory (users contribute). A mandate (an order) is only level 2. Level 3: teams choose it over building their own. ⚠️ Under a mandate, usage proves little; count exception requests and workarounds (in our view).

**Platform J-curve** (DORA, Google's research on software delivery; nearly 3,000 professionals, 2024): productivity by platform age: early gains, a dip, recovery. Users (89% of respondents) against non-users: individual productivity +8%, team performance +10%, throughput (how fast changes ship) −8%, change stability −14% (more failures and rework). Where compulsory for all tasks: throughput −6% (base not stated). Plan for the dip: agree on it with the funder first (in our view). ⚠️ Associations, not cause: unstable teams may be those building platforms.

**DX Core 4** (Noda and Tacho, DX, 2024): four developer experience (DX) numbers, read together: diffs (pull requests, code changes) per engineer, never tracked by person · Developer Experience Index, one score from 14 survey questions to developers · change fail rate (DORA metric, share of changes that fail; levels → Debt, bugs, outages and rewrites) · % of time on new capabilities. No targets or rewards on diffs. ⚠️ Vendor framework, proprietary questions. Its 13 minutes saved weekly per developer per index point is a correlation on self-reported data.

### Run data as a product

Other teams build reports and decisions on your data. As a product, it has an owner and a promise about its quality.

**Data as a product** (Zhamak Dehghani, 2019, 2020; Kiran Prakash, 2024): one named owner, one domain (business area), published SLOs. If its job needs more than two sentences, it is probably ill-defined. The owner answers for data quality, user satisfaction (NPS, Net Promoter Score) and consumers' time to find and use it. ⚠️ Practitioner principles, no outcome study.

**Data contract** (Andrew Jones, 2021): the producing team publishes a versioned schema (fields and types) designed for consumers, not a copy of its database tables, and guards it like a customer API (avoids breaking changes). ⚠️ The producer does the work, others benefit; agree on capacity first (in our view).

**Data downtime** (Barr Moses, Monte Carlo, about 2019): how long your data is wrong or missing. Incidents per period × (average time to detect + average time to resolve). Example (ours): 4 incidents in a month, found after 3 hours, fixed 5 hours later: 4 × (3 + 5) = 32 bad hours; resolution takes longer: speed it up first. Two incidents on the same data at the same time: count those hours once. In our view: many incidents → prevent; slow detection → monitor; slow resolution → name owners, write runbooks (repair guides). ⚠️ Vendor metric; detecting more incidents raises it (in our view); average time to resolve varies a lot by chance (→ Debt, bugs, outages and rewrites).

### Check that it worked (in our view)

Shipping it does not prove that people followed. Take the one number for your kind of product.

API: callers still on the old version on its announced last day (aim: zero); an engineer can count them in the logs. Platform: % of teams free to leave that stay; under a mandate, exception requests and workarounds. Data: days from request to first use.

### From practice

What people who do this work say about it, in their own words.

- Avoid the breaking change first; a new version comes last. This page explains dated versions. In his view versions confuse users, and each one adds endpoints (API addresses) to test and support. He accepts one when a change is worth that cost, never for neatness. One engineer's opinion. “In short, you should only use API versioning as a last resort.” Sean Goedecke, software engineer, seangoedecke.com, August 2025.

- Do not start an internal platform team too early. Her rough line is 50 or more engineers. Then consider one when several teams solve the same problem themselves, or growth creates a problem that needs its own team. Her judgment, not a measured limit. “you have 50 plus engineers. I don't think this is the kind of thing that you start when you are 10 engineers, right?” Camille Fournier, former head of platform engineering, Two Sigma, Lenny's Podcast, September 2024.

- Start data contracts where teams want new data streams. Look first for a team that needs new data. At GoCardless, teams whose services use other services' data adopted most; analytics and data science teams came more slowly. His report after six months, on a vendor's blog. “our best adoption has come when teams want new data streams versus trying to migrate over services that are already in production.” Andrew Jones, GoCardless, Monte Carlo blog, July 2022.

### Where to go next

The safe change needs a date: → Slices, dates, go/no-go, releases. Changes often fail: → Debt, bugs, outages and rewrites.

---

## From practice: the everyday subjects

What people who do this work say about subjects of the base file, in their own words.

### Execution, lifecycle and PRDs

- Say what a prototype is for, however finished it looks. This page lets a validated prototype lead the spec. Ambrosino, who builds an AI coding app, warns that an early idea can now look finished, so a polished look no longer shows that the risks were checked. “you do not want to over anchor on this thing that was meant to be an exploration, but now it looks so production ready” Andrew Ambrosino, product and engineering lead, Codex app, OpenAI, Lenny's Podcast, June 2026.
- Write who, what and why; drop the "As a user" format. Our PRD (product requirements) template has user stories but sets no wording. Patton calls "As a user, I want" a beginner's aid; after you learn the three parts, use plain words and spend time talking with the team. “The important part about the story isn't what you wrote, it's the conversation and the building of shared understanding” Jeff Patton, product coach, author of User Story Mapping, Lenny's Podcast, December 2026.
- Check who depends on a feature before you remove it. This page lets falling usage start a sunset. Verrilli blames averages for most of his worst decisions: a feature that only 3% use can be all that one group does (his example), so measure that dependence first. “actually it's only 3% of something, but there's a group of people for whom it's 100% of what they do.” Tom Verrilli, chief product officer at Whatnot, earlier Twitch, Lenny's Podcast, August 2026.

In “From practice”, “this page” means the section on that subject. The quotes belong to the people quoted and to their publishers; the CC BY-SA license does not cover them.
===== END PRO: DELIVERY =====
