# plain
A school report with one average grade tells you little. You want to know: which subject, which exam, who marked it, and did the pupil perhaps know the questions beforehand?

It's the same with language models. "92% in the benchmark" sounds exact. But 92% of *what*? School questions? Programming? And was the test in the training data?

There are two kinds of evaluation, and you need both. Public tests tell you which models are worth considering at all. Your *own* test, made of fifty real tasks from your work, tells you which one is right for you.

The second one hardly anybody does. It takes an afternoon, and it's worth more than any ranking.
# how
### The ways of measuring
| Way | How it works | Strong at | Weak at |
|---|---|---|---|
| **Fixed questions** | Multiple choice or a short answer | Cheap, repeatable | Can be learned by heart |
| **Run the result** | Does the program pass its tests? | Objective | Only where it can be checked |
| **People vote** | Two anonymous answers, which is better?[^2403.04132] | Real questions, taste | Style and length win too |
| **[A model marks](topic:llm-as-judge)** | With a list of criteria[^2306.05685] | Scales | Has preferences of its own |
| **Experts** | Specialists check | The most accurate | Expensive, slow |
| **Whole tasks** | Hours of work with tools | Close to real use | Costly, see [evaluating agents](topic:agent-evaluation) |
| **Live test** | Two versions with real users | The truth | Only after release |

### Well-known tests
| Test | Measures |
|---|---|
| **MMLU** | Knowledge from 57 subjects[^2009.03300]. Practically solved |
| **GPQA** | Questions at PhD level that can't simply be looked up[^2311.12022] |
| **Humanity's Last Exam** | 2,500 very hard questions by specialists[^2501.14249]. A later check could confirm only 668 of them as they stood, and repaired 1,143[^2602.13964] |
| **SWE-bench** | Repairing real software faults. Its best-known part, *Verified*, has leaked |
| **ARC-AGI** | Working out new puzzles. In version 3 they are small games without instructions[^2603.24621] |
| **HELM** | Many aspects at once, including [fairness](topic:bias-fairness)[^2211.09110] |

Every test ages. First nobody can do it, then everyone can, then the differences are only noise.

### How tests wear out
- **They leak.** In February 2026 OpenAI [stopped reporting](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/) SWE-bench Verified. The leading models it tested could repeat some of the solutions from memory.
- **They contain mistakes.** In the successor *SWE-Bench Pro*, 480 of 731 tasks had to be repaired or removed[^2610.24206].
- **They're solved.** On ARC-AGI-3 the best models managed less than 1% in March 2026. In September one reached [almost 100%](https://arcprize.org/blog/astra). With a simpler program around it, the *same* model got 63%.

What helps: tasks written from scratch, as in DeepSWE[^2607.07946], questions that stay secret, and new ones at regular intervals. More under [coding agents](topic:coding-agents).

### Build your own test
```steps
Collect: 50 real tasks, including 10 difficult ones and 5 that can't be solved.
Define: What does a good answer contain? Write it down before you look.
Run: Several models, same settings, each task three times.
Mark: Check automatically what can be checked. Read the rest blind.
Understand: Sort the mistakes into groups. That's the most valuable part.
Keep: Run it again at every change of model or prompt.
```

### Six questions for any table
1. Which version, and with how much thinking time?
2. One attempt, or the best of many?
3. Could the questions have been in the training data (**contamination**)?
4. Who measured, the manufacturer or somebody independent?
5. Is the gap larger than the noise?
6. Which program and which tools surrounded the model?

### Tools
[LM Evaluation Harness](tool:lm-eval-harness), [LightEval](tool:lighteval) and [HELM](tool:helm) run public tests. [LangWatch](tool:langwatch), [TruLens](tool:trulens), [Galileo](tool:galileo) and [Patronus](tool:patronus) measure your own application. [Arena](tool:arena) and [Artificial Analysis](tool:artificial-analysis) publish comparisons.
# maths
**How much noise is there?** With $n$ questions and the score $p$:

$$
\text{SE}=\sqrt{\frac{p(1-p)}n}
$$

80% on 200 questions: $\text{SE}=2.8$ points. With 95% certainty the true value lies between 74.5% and 85.5%. 78% and 81% can't be told apart.

**How many questions do you need?** To detect a difference $d$ with reasonable certainty (80% power):

$$
n\approx\frac{16\,p(1-p)}{d^2}
$$

For 3 points at $p=0.8$: about 2,840 questions *per model*. For 10 points 256 are enough. If both models answer the *same* questions, you need far fewer, as you only count the cases where they differ.

**Ranking from votes.** As in chess, a lead of $D$ points means a winning rate of $\frac1{1+10^{-D/400}}$. 20 points are only 52.9%: out of 100 duels the "better" one wins 53.

**Best of many.** If a model solves a task with $p=0.3$ per attempt, then with 10 attempts

$$
1-0.7^{10}=97\%
$$

at least once. "Pass@10" and "pass@1" are completely different claims.

**Contamination.** If 20% of the questions are known and always right, and the model really manages 60%, the table shows $0.2+0.8\cdot0.6=68\%$.
# wrong
> Number one on the leaderboard is the best for me.

It's the best at *that* test. Your invoices, your language and your customers weren't in it. Fifty examples of your own decide.
