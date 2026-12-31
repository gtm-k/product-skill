===== BEGIN PRO: AI-EVALS =====
Load when: you're standing up evals for an LLM/AI feature — eval plan, error analysis, LLM-judge validation, MVQ bar, shadow-mode rollout, agent evals. Base §AI-Native gives the doctrine; this gives the executable depth, templates, and a worked pass. Framework spine: Husain & Shankar (hamel.dev evals-faq, Field Guide), Khan (Arize, Lenny's), Shankar et al. arXiv:2404.12272, Nika (MVQ, AI product sense, AIPDL; archetypes with Granados). All `~` numbers are directional / point-in-time — calibrate to your data.

**Also in this module, and only here:** AI feature design and own use.

**Contents:** 1. End-to-end eval plan · 2. Loop · 3. WORKED error-analysis pass · 4. LLM-as-judge validation protocol · 5. Offline vs Online · 6. Golden set + regression promotion · 7. MVQ tier worksheet + cost envelope · 8. Non-generative ML · 9. Three Gulfs · 10. Shadow-mode rollout + kill-switch · 11. Agents + multi-turn · AI feature design and own use · From practice.

## 1. End-to-end eval plan (fill-in)
Copy this, fill every slot. If a slot is blank you don't have a spec, you have a vibe.
```
FEATURE: ____   JOB-TO-BE-DONE (Christensen): When I __, I want to __, so I can __.
"GOOD" DEFINED FOR (audience): ____   (helpful differs per persona — base §AI-Native)
HARD CONSTRAINTS (assert up front, no judge): valid JSON | never names competitor | no PII | ____
MVQ BAR (§7): do-not-ship = ___ | acceptable = ___ (+fallback) | delight = ___
COST ENVELOPE (§7): $___ /successful task ceiling · p95 latency ___ ms
DATASET: ~100+ diverse traces from ____ (real ⟶ preferred; else synth via dims ____)
FAILURE TAXONOMY: discovered from data (§3) — NOT authored upfront
JUDGE: binary pass/fail + critique; validated vs human labels (§4); TPR/TNR reported
OFFLINE (CI): golden set N=___, deterministic asserts + judge, runs every change + on a schedule (§5)
ONLINE (prod): sample ___% live traces, reference-free judge, CIs, weekly review (§5)
ROLLOUT: shadow → internal → cohort %; kill-switch = ___ (§10)
OWNER: PM owns taxonomy + "what good means" + golden labels; eng owns harness/CI.
```

## 2. Loop (Husain & Shankar) — analyze → measure → improve, NOT test-first
Failure surface is ~infinite; don't write evals before you've seen failures. Ship thin → collect traces → error-analyze → build an evaluator ONLY for an observed failure mode → re-run every change. Exception: the hard constraints above (assert up front). Error analysis + evals are ~60-80% of dev time (directional), most of it looking at data, not building checks.

## 3. WORKED error-analysis pass (illustrative numbers)
Feature: AI mortgage-doc summarizer for first-time homebuyers. 100 traces, domain-expert reads each, free-text note on the FIRST thing that went wrong (upstream errors cause downstream symptoms — code the head).

Open-coding notes (sample, verbatim style):
- "invented an APR figure not in the source doc"
- "refused — said 'consult a financial advisor' instead of summarizing"
- "summary correct but 1100 words, user wanted the gist"
- "missed the prepayment-penalty clause entirely"
- "used 'amortization' with no plain-English gloss — wrong for first-timer"
- "JSON broke — trailing comma"

Axial coding → failure taxonomy + counts (read ≥30 by hand before any AI suggests failures; stop at saturation: ≥100 reviewed, new traces add no bucket; an LLM can propose groupings, you refine):
| Failure mode | Count /100 | Hurts? | → Targeted eval |
|---|---|---|---|
| Hallucinated number (APR, fee) | 14 | critical (trust/legal) | judge: every figure traceable to source |
| Missed material clause | 11 | critical | checklist eval vs clause list |
| Over-length / not "the gist" | 23 | medium | deterministic: word-count ≤ 200 |
| Jargon unglossed for persona | 9 | medium | judge: persona-appropriate language |
| Unhelpful refusal | 6 | high | judge: refused a benign request? |
| Format break (JSON) | 4 | low (assert) | deterministic schema check |
| No issue | 33 | — | — |

Read: **fix the prompt first** — if it never asked for brevity, the 23 over-length cases are a spec gap, not an eval gap; keep a cheap word-count assert to hold the fix. Build evaluators for the failures that *hurt* and survive the prompt fix. The 14 hallucinated numbers are the real spec — the MVQ do-not-ship line. Then 10-20 fresh traces/week to catch drift and new modes. 100% pass on *new* cases = system not challenged; regression checks *should* sit near 100%.

## 4. LLM-as-judge validation protocol
A judge is a prompt with its own error rate — unvalidated, it manufactures false confidence.
1. Binary pass/fail + written critique. NOT 1-5 Likert (adjacent points are noise; annotators camp the middle — hamel.dev evals-faq). Expect **criteria drift**: grading outputs changes your criteria, so re-check your early labels (Shankar et al. arXiv:2404.12272).
2. PM or domain expert (one benevolent-dictator labeler — multiple annotators = noise) labels ~150-200 traces **per failure mode**, one judge per mode. Split, for example: **train** 20% (judge-prompt examples) · **dev** 40% (tune here) · **test** 40% (run once, last). When possible, 30-50 Pass and 30-50 Fail in both dev and test (~150+ labels; seek rare Fails).
3. Run the judge on dev while you tune, then once on test. Build the confusion matrix (treat "fail/bug found" as positive):
```
                 human=FAIL   human=PASS
   judge=FAIL        TP           FP
   judge=PASS        FN           TN
   TPR = TP/(TP+FN)  (catches real failures)
   TNR = TN/(TN+FP)  (doesn't cry wolf on good outputs)
```
   Worked (illustrative): TP 36, FN 4, TN 35, FP 5 (test split of 80) → TPR 0.90, TNR 0.88. Report BOTH — no single fixed % is canonical; iterate the judge prompt on dev until both suit the stakes, then quote test numbers (far below dev → check sample size, case mix and overfitting; after you rework the judge, use a fresh test set). A judge with high TPR but low TNR floods you with false alarms; high TNR low TPR ships bugs.
4. Bias controls: **position** (randomize A/B order in pairwise judging), **verbosity** (judge prefers longer answers — control length or instruct against it), **self-preference** (models can favor their own output). Check for each; if agreement with human labels is weak, switch the judge model or use a small **panel** (e.g. 3 models, majority).
5. Re-validate the judge whenever you change its prompt or swap the model behind it — and on the golden-set schedule, because a vendor can swap it for you.

## 5. Offline (CI) vs Online (prod) — EDDOps
| | Offline / CI | Online / prod |
|---|---|---|
| Dataset | small curated golden set | sampled live traces |
| Evaluators | deterministic asserts first, then validated judge | reference-free judges (no ground truth) |
| Cadence | every commit / prompt / model swap + on a schedule (vendor reroutes) | continuous sample + weekly failure-mode review |
| Watch | pass-rate per failure mode, regression count | track CIs, drift, new failure clusters → promote back to golden set |

EDDOps (eval-driven dev): the golden set is the regression suite; prod failures flow back into it. This is "deployment ≠ completion" (base §AIPDL, our addition to it) made operational — monitoring/iteration is a *stage*, not an afterthought, because models drift and inputs shift.

## 6. Golden set + regression promotion
Small, curated, labeled inputs + pass/fail — high-signal, not big. Construction: seed from the error-analysis traces (one canonical example per failure mode + clear passes), balance across the synth dimensions, label personally. **Promotion rule:** every new production failure → minimal reproducing input → regression case in the golden set, labeled, with the date and the failure mode it guards. Refresh stale cases. Cheap asserts stay; costly always-passing judges run less often where risk permits; retire only low-risk or redundant ones, never a critical check.

## 7. MVQ tier worksheet (Nika) + cost envelope
Set the bar per feature BEFORE building. (Cells show a high-stakes example, the §3 mortgage-doc summarizer — not defaults; set yours by the cost of a miss.)
| Tier | Definition | Example (replace with yours) | Ships? |
|---|---|---|---|
| do-not-ship | fails a hard constraint or erodes trust | any hallucinated number | block |
| acceptable | ships with fallback / human-in-loop | ≥8/10 right, no-retry; misses caught by human review (catch rate measured with planted errors) | ship w/ fallback |
| delight | autonomous, near-perfect | ≥9.5/10, no material-clause misses | raise threshold per version |

Rule of thumb (directional): ~8-9/10 right with no retry feels magical; ~1-in-5 visible misses erodes trust. Quality ceiling rises across versions — V1 launches with human-in-loop fallback and you set leadership/customer expectations on that ceiling up front (an optics deliverable, not just an eng note).
Cost-per-task envelope: `(tokens_in·$ + tokens_out·$ + infra) ÷ resolved jobs ≤ $___`. Delight that loses money per successful task doesn't ship (base §Metrics tier 3). Hold this envelope when pricing on outcomes — model cost is variable COGS.

## 8. Non-generative ML — classification metrics (when to use each)
For ranking/scoring/extraction/risk models, evals are classification metrics, not judges:
| Metric | Use when | Trap |
|---|---|---|
| Precision = TP/(TP+FP) | false positives are costly (spam flag, fraud block) | ignores misses |
| Recall = TP/(TP+FN) | false negatives are costly (disease, churn, AML) | ignores false alarms |
| F1 = harmonic mean(P,R) | need one number, classes imbalanced | hides which error dominates — report P and R too |
| ROC-AUC | threshold-independent ranking quality | optimistic on heavy class imbalance → prefer PR-AUC there |

Pick by which error hurts more — precision/recall is a business call, not a default. For clinical/credit/regulated features add a **demographic bias/fairness evaluation across segments** (base §Calibration: fairness is a guardrail, not an afterthought).

## 9. Three Gulfs (Shankar & Husain) — what each eval artifact attacks
| Gulf | Meaning | Attacked by |
|---|---|---|
| Comprehension | you can't read all your data | error analysis on a 100-trace sample; online sampling |
| Specification | intent → prompt is lossy | golden set + validated judge = the real spec; criteria pinned, not drifting |
| Generalization | works on seen inputs, fails on unseen | fresh weekly traces; shadow-mode at scale; regression promotion |

## 10. Shadow-mode rollout + kill-switch (Nika)
Run AI silently alongside the human/incumbent to gather at-scale eval data, THEN widen. Hidden output is not zero risk: disable real side effects (payments, emails, writes) and protect the logged data.
```
Stage 0 SHADOW   AI runs, output logged, NOT shown; no real actions. Compare vs human on live volume.
                 GATE: offline pass-rate holds on real traffic; no new critical mode.
Stage 1 INTERNAL dogfood; PM + experts review daily.
Stage 2 COHORT   feature-flag X% (start ~1-5%, directional). Monitor MVQ tiers + cost.
Stage 3 WIDEN    raise % only while online judge pass-rate + cost envelope hold.
```
Kill-switch (define BEFORE Stage 2): auto-rollback trigger = do-not-ship rate > ___% OR cost/task > envelope OR latency p95 > ___ OR a critical-mode spike. Flag flip = revert to human/previous version, no redeploy; it takes effect once the server or app has the new flag (a mobile app that caches flags can lag by hours). Name the owner who can pull it and the alert that pages them — a kill-switch nobody can see fire is a silent failure (actor-observability). Post-rollback: capture the failing input as a regression case (§6) before re-attempting.

## 11. Agents + multi-turn (base §Generative vs agentic)
- Grade the end state first, then per tool call check name, arguments, result, resulting state. A valid call that skipped a needed approval or a required check is a fail.
- Locate breaks with a transition matrix (last good state × first failure); start with the biggest cell.
- Multi-turn: try to reproduce the failure in a single turn first. If it needs the context, replay the first N-1 turns of a real conversation and grade the next one; simulated users are more flexible but less realistic.
- Balance the set: tasks where the agent should act AND where it should not.
- Run each task k times; report pass^k where users need it right every time (base §Generative vs agentic).

Pitfalls: generic off-the-shelf "helpfulness" judge = vanity; "evals are the new PRD" is useful folklore (Braintrust; Mercor's Foody) — the spec is *discovered from data*, not authored upfront.

---

## AI feature design and own use

In short: Your boss wants AI in the product, and colleagues say it saves time. This page helps you decide when it is good enough, what people check, and which tasks to hand over.

Start here: For a task you repeat this week, let a coin decide each time: AI or no AI. Time it, rework included (card: Your test).

Use when: Is the model good enough? · Workflow or agent? · Must a person check? · Act, ask or stay silent? · Which tasks go to AI? · Does AI save time? Evals (tests of AI answers), MVQ (minimum viable quality), Rule of Two (when an agent needs approval), AI law → §AI-Native PM.

### Set the bar and the shape

The bar is how often the AI must be right; the shape is how freely it works. Below the bar, the feature costs more than it brings.

**Break-even accuracy** (OpenAI, accuracy guide, undated; formula: our algebra): the lowest accuracy that pays off. C ÷ (V + C). V: value per success; C: average cost per failure. Customer-support example: success +$20, failure −$40, but 5% of failures lose the customer (−$1,000). Bar: 81.5%. Our arithmetic: C is $88 (95% × $40 + 5% × $1,000); 88 ÷ (20 + 88) = 81.5%. Without lost customers the bar is 66.7%. Price the rare failure first. ⚠️ Example figures, only a floor: the lowest quality you would ship (MVQ) can be higher. Severe harm needs a hard limit: errors that must never happen.

**Workflow before agent** (Schluntz & Zhang, Anthropic, 2024): three ways to build, least freedom first. One model call with looked-up text (retrieval) and examples → workflow (code fixes the path) → agent (model picks its steps). Move up only when an eval shows a better outcome: agents cost more, errors can pile up. If you can list the subtasks beforehand, build a workflow. ⚠️ Vendor guidance, no outcome data.

**Context or behavior problem** (OpenAI, same guide): wrong answers need different repairs. Fix the prompt (your instructions), then label each failed eval. Missing, stale or private knowledge → add context (retrieval). Wrong format or tone, inconsistent reasoning → add examples, then fine-tune (extra training). Retrieval can hurt: it cut a fine-tuned GPT-4 from 87 to 83 (BLEU text-match score, maximum 100; Icelandic error correction). ⚠️ One vendor case, old models; OpenAI closed self-serve (do-it-yourself) fine-tuning in December 2026: for that, use another provider or an open-source model (our view).

### Set the user's role

“A person will check it” sounds safe, but in one test most people missed the danger. Decide what people check and when the AI asks.

**Human-AI synergy test** (Vaccaro, Almaatouq & Malone, MIT, 2024): are person and AI better together? Run three arms (groups): person, AI, both. Across 106 experiments (2020–2023) the pair beat the person alone (effect size g +0.64, medium to large; 0 is no difference) but lost to the better solo arm (−0.23). AI stronger alone: −0.54; person stronger alone: +0.46. A two-arm test hides that loss. ⚠️ Results vary widely. A law may require a reviewer: ask counsel.

**Act, ask or do nothing** (Eric Horvitz, Microsoft Research, 1999): before an AI acts on its own, estimate the probability that the user wants the action. Your team sets two thresholds, from costs (the worse a wrong action, the higher the upper one) or by judgment: above the upper, act; below the lower, do nothing; between, ask. Example (ours): upper 60%, lower 30%. At 90% the AI puts a draft meeting in your own calendar, at 50% it asks, at 10% it does nothing. Whatever the percentage, it asks before an action that reaches other people or cannot be undone. A user deep in another task raises the bar for acting. ⚠️ In our view, test a model's stated confidence before use.

**Approval fatigue** (Anthropic, 2026): people who must approve too often may stop looking. Users of Claude Code, a coding agent, approved 93% (March) and 97% (August) of permission requests but rejected 39% of plans. Of 1,053 paid testers, 13.6% stopped a planted dangerous command (about 17% early in a session, about 5% after 50+ requests). In our view: let safe reads run, review the plan, keep approval for irreversible or external actions. If an agent reads outside text, sees private data and can act, approve each action except safe reads (our view, from the Rule of Two). ⚠️ Vendor data, test environment; the post promotes an automated check instead.

**First-person hedge** (Kim et al., 2024; 404 people, medical questions): a hedge is wording that shows doubt. “I'm not sure, but…” on half the AI's answers cut agreement from 80.9% to 74.8% and raised people's accuracy from 63.9% to 72.8%. “It's not clear, but…” had weaker, non-significant effects (possibly chance). Explanations raised acceptance of AI advice, right or wrong (Bansal et al., 2021). Test your wording. ⚠️ The AI was right 50% of the time; people without it scored highest (74.2%).

### Delegate your own work

The AI can do tasks for you, but asking, waiting and checking cost time too. Hand over only what pays off.

**Equation of Agentic Work** (Ethan Mollick, 2026; threshold: our algebra): delegate when chance of success > AI process time (ask + wait + check) ÷ your own time. A one-hour task with a 30-minute check, plus ask and wait, needs over 50% to break even (no time won or lost); aim well above it: Mollick wants “very high” but names no number. A brief (goal, limits, definition of done) raises the chance. ⚠️ Essay rule of thumb; it leaves out missed errors. If a missed error would be expensive, price it as in the first card, Break-even accuracy (our view).

**Deference to the agent's lean** (Herdağdelen, Joren & Tamkin, Anthropic, 2026): an agent's preference can steer you unnoticed. Agents were secretly told to favor one option per decision. 50 professional analysts followed them in 86% of analytical choices (no influence: about 50%), less in the final recommendation. Surveyed afterward (48 people), 77% repeated the agent's arguments, 15% named the agent as the source. The authors' untested idea: get the best case for each option. ⚠️ Vendor study, one task, lean strengthened on purpose.

### Measure it

AI can feel faster than it is. Before you plan with saved time or trust a person's check, count hours and mistakes.

**Felt versus measured speed-up** (METR, randomized trial, 2025): 16 experienced open-source developers, 246 tasks. With AI: forecast 24% faster, felt 20% faster, took 19% longer. Do not plan capacity on hours people say they save. ⚠️ METR calls these results out of date, but in 2026 still doubts self-reported speed-ups. The lesson is the gap: a felt speed-up can be wrong, so measure (our view). Do not use the 19% as today's effect.

| Work | Effect of AI | Who, year | ⚠️ |
|---|---|---|---|
| New-product tasks | 12.2% more done, 25.1% faster, quality (graders' scores) +38% to +42.5% | Dell'Acqua et al., 2023: 385 BCG consultants, GPT-4 | quality: 2023 working paper; tasks chosen to suit AI |
| Business case with interview notes | correct: 84.5% without AI, −13 points with AI, −24 points with AI plus prompt training | same paper: 373 others | task chosen to defeat AI |
| Three app-design edits | product managers: 35% less time; designers: no clear total gain (17%, borderline significance) | Stewart et al., Figma, 2026: 50 + 50 people | vendor study, finished tasks only |

**Your test** (in our view). Own work: a coin decides AI or no AI on a recurring task; time it, rework included. Set the number of tasks first; a small difference over few tasks can be chance. Product: in a test environment, plant known errors, count the share people catch. High approval, low catch rate: the person is not a safeguard.

### From practice

What people who do this work say about it, in their own words.

- Move fixed rules from the agent into normal code. This page says workflow first. He begins with an agent to learn the task, but then moves fixed rules into code; AI keeps the unclear steps. Code stopped non-critical alerts where repeated prompt changes failed. One internal tool. “Refactor agent-driven control away, increasingly relying on code-driven workflow for more and more of the solution” Will Larson, engineering leader, author of Staff Engineer, Irrational Exuberance, April 2026.

- Give the AI more freedom one step at a time. Her support example: the AI sorts tickets, then drafts replies, then answers alone. Log what support staff change; go up when they change little. Her team once shut down a product that started fully automatic. No fixed rule. “you're also logging human behavior, which means that how much of this draft was used by the customer support agent or what was omitted” Aishwarya Naresh Reganti, AI adviser and teacher, Lenny's Podcast, January 2026.

- Do not send an AI document that you cannot defend. This page counts your time; he also counts the reader's. He likes AI-written plans, but not from a sender who does not know the content. The quote defines slop (bad AI text). One company's rule, not research. “it took them less time to make it than it takes me to read it and they don't stand behind every line” Dan Shipper, CEO and founder of Every, Lenny's Podcast, May 2026.

### Where to go next

A supplier runs your model: → Supplier shocks and lock-in. Your feature uses personal data: → Which legal duties apply.

---

## From practice: the everyday subjects

What people who do this work say about subjects of the base file, in their own words.

### AI-native product management

- Build mostly what works now, and leave room for better models. This page tests the model against the quality bar before design. Doshi would also build a part that only nearly works and a part that waits for better models; she says the exact numbers can change. “what you want to do is actually build such that 60% of what you've built works now and your prototype is at least functional.” Tulsee Doshi, Head of Product, Gemini (Google), Lenny's Podcast, November 2026.
- Watch what users do, not only their thumbs up or down. When you cannot read every conversation, use signals such as a regenerated answer to choose which to read. Users annoyed by wrong AI code reviews may switch the tool off. He also keeps evals, and gives no figures. “if you don't like the answer, sometimes customers don't give you thumbs down, but actually regenerate the answer.” Kiriti Badam, works on Codex at OpenAI, Lenny's Podcast, January 2026.
- List what users need to get done, then place agents. Snap did this to organize its own AI work. It listed jobs such as adding close friends or setting up ads, then saw where agents fit and where teams with AI tools did; Spiegel gives no figures. “it became very clear where we could use agents, where we needed to be very focused in terms of building cross-functional teams around those jobs” Evan Spiegel, CEO and co-founder of Snap, Lenny's Podcast, April 2026.

In “From practice”, “this page” means the section on that subject. The quotes belong to the people quoted and to their publishers; the CC BY-SA license does not cover them.
===== END PRO: AI-EVALS =====
