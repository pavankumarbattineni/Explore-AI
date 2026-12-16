# plain
Every AI that recognises a stop sign owes it to people who drew boxes around stop signs on thousands of photos.

This work is called **labelling**: someone attaches the right answer to the raw material. Hundreds of thousands of people around the world do it, often for little money and almost without being seen.

The task has changed. In the past it was "cat or dog?" Today doctors write model solutions, lawyers rate reasoning and programmers compare two approaches. The simple part is increasingly done by models themselves, and people check them.

One thing has stayed the same: a model can only be as clear as its examples. If two careful people give different answers to the same question, the machine isn't to blame. The question was unclear, or there's more than one right answer.
# how
```steps
Define: Write down what each label means, with borderline cases and counter-examples.
Trial: Let several people label the same 100 examples.
Agree: Discuss the differences and improve the instructions.
Label: Work in batches, with hidden test questions in between.
Settle: Have disputed cases decided by a further person or by experts.
Audit: Draw samples, measure agreement, correct errors.
```

### Ways to need less handwork
| Technique | Idea |
|---|---|
| **Pre-labelling** | The model suggests, the person corrects |
| **Active learning** | Ask only about cases where the model is unsure |
| **Weak supervision** | Write many rough rules and combine their votes[^1711.10160] |
| **Distant supervision** | Use an existing database as labels |
| **Semi-supervised** | Let the model label unlabelled data if it's very sure |
| **Labels from models** | A strong language model labels, people audit |
| **Finding errors** | Show examples where label and model disagree strongly |

### For language models
Comparing two answers, writing model answers, marking single mistakes, drawing up [rubrics](topic:reward-models), and deliberately trying to lead the model astray. For *which is better?* quality matters more than quantity.

And more and more experts no longer label single answers. They build whole practice tasks with a check, which agents then learn from. See [RL environments](topic:rl-environments).

### Tools
| | |
|---|---|
| Text and everything else | [Label Studio](tool:label-studio), [doccano](tool:doccano), [Argilla](tool:argilla) |
| Images and video | [CVAT](tool:cvat), [FiftyOne](tool:fiftyone) |
| Finding errors | [Cleanlab](tool:cleanlab) |
| Writing rules | [Snorkel](tool:snorkel) |
| As a service | [Labelbox](tool:labelbox), [Scale AI](tool:scale-ai) (Meta has been a major investor [since 2025](https://scale.com/blog/scale-ai-announces-next-phase-of-company-evolution)) |

### The people behind it
Fair pay, clear instructions and psychological support for disturbing material aren't a luxury. Ask providers about them. Much of this work is done through online platforms. In June 2026 the International Labour Organization adopted [the first worldwide agreement](https://www.ilo.org/resource/article/new-ilo-convention-decent-work-platform-economy-key-questions-answered) on platform work. It also covers online work and the self-employed, but it binds only countries that ratify it. Who labels also matters for the content: what counts as an insult differs between regions and groups.
# maths
**Agreement beyond chance (Cohen's kappa).** With observed agreement $p_o$ and the agreement $p_e$ expected by chance:

$$
\kappa=\frac{p_o-p_e}{1-p_e}
$$

**Example.** Two people judge 100 comments. Both say "insult" for 45, both "harmless" for 35, and they disagree on 20. So $p_o=0.80$. Each said "insult" 55 times:

$$
p_e=0.55^2+0.45^2=0.505,\qquad\kappa=\frac{0.80-0.505}{0.495}=0.60
$$

That is usable, not excellent. And if 95% of all cases are harmless, two people who *always* say "harmless" have $p_o=100\%$ without any ability. That's why the correction is needed.

**Combining several votes.** If three people with accuracy $a$ decide by majority:

$$
a^3+3a^2(1-a)
$$

For $a=0.8$ that is $0.896$. Better still is to weight votes by reliability. With independent errors the optimal weight is

$$
w_j=\ln\frac{a_j}{1-a_j}
$$

One person with $95\%$ weighs $2.94$, one with $60\%$ only $0.41$. The expert outvotes seven of them.

**Where to ask?** Uncertainty sampling chooses the example with the highest entropy $H=-\sum_kp_k\log p_k$, that is, where the model is most undecided.
# wrong
> Labels are the truth.

They are judgements by people following instructions. Part of the disagreement is error, part a real difference of opinion. Average it away, and you lose that information.
