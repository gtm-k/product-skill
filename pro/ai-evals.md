===== BEGIN PRO: AI-EVALS =====
Load when: you're standing up evals for an LLM/AI feature — eval plan, error analysis, LLM-judge validation, MVQ bar, shadow-mode rollout, agent evals. Base §AI-Native gives the doctrine; this gives the executable depth, templates, and a worked pass. Framework spine: Husain & Shankar (hamel.dev evals-faq, Field Guide), Khan (Arize, Lenny's), Shankar et al. arXiv:2404.12272, Nika (MVQ, AI product sense, AIPDL; archetypes with Granados). All `~` numbers are directional / point-in-time — calibrate to your data.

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
2. PM or domain expert (one benevolent-dictator labeler — multiple annotators = noise) labels ~100-200 traces **per failure mode**, one judge per mode. Split, for example: **train** 20% (judge-prompt examples) · **dev** 40% (tune here) · **test** 40% (run once, last). When possible, 30-50 Pass and 30-50 Fail in both dev and test (~150+ labels; seek rare Fails).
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
| acceptable | ships with fallback / human-in-loop | ≥8/10 right, no-retry; misses caught by human review | ship w/ fallback |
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
Kill-switch (define BEFORE Stage 2): auto-rollback trigger = do-not-ship rate > ___% OR cost/task > envelope OR latency p95 > ___ OR a critical-mode spike. Flag flip = instant revert to human/previous version, no redeploy. Name the owner who can pull it and the alert that pages them — a kill-switch nobody can see fire is a silent failure (actor-observability). Post-rollback: capture the failing input as a regression case (§6) before re-attempting.

## 11. Agents + multi-turn (base §Generative vs agentic)
- Grade the end state first, then per tool call check name, arguments, result, resulting state. A valid call that skipped a needed approval or a required check is a fail.
- Locate breaks with a transition matrix (last good state × first failure); start with the biggest cell.
- Multi-turn: try to reproduce the failure in a single turn first. If it needs the context, replay the first N-1 turns of a real conversation and grade the next one; simulated users are more flexible but less realistic.
- Balance the set: tasks where the agent should act AND where it should not.
- Run each task k times; report pass^k where users need it right every time (base §Generative vs agentic).

Pitfalls: generic off-the-shelf "helpfulness" judge = vanity; "evals are the new PRD" is useful folklore (Braintrust; Mercor's Foody) — the spec is *discovered from data*, not authored upfront.
===== END PRO: AI-EVALS =====
