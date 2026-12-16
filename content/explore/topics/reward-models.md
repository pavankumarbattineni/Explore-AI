# plain
An experienced judge who has seen a hundred thousand dance pairs needs only moments for a score. A **reward model** is such a judge for AI answers. It reads a question and an answer and gives one number: the higher the better.

That is enormously useful. People can compare a few thousand answers a day. The judge scores millions, and a language model can practise with it around the clock.

But every pupil soon finds out what the judge likes. If they always give more points to long answers, the answers get longer. If they like headings, there are headings everywhere. The score rises and rises, while quality at some point *falls*.

Economists know this as Goodhart's law: when a measure becomes a target, it stops being a good measure. Dealing with it is the real art on this page.
# how
Take a finished language model, replace the word output with a single number, and train it on pairs: the preferred answer should get more points than the other one.

```lab
preference
```

### Kinds of judges
| Kind | What it scores | For |
|---|---|---|
| **Result reward** | The whole answer | Conversation |
| **Process reward** | Each step of a solution[^2305.20050] | Mathematics, long tasks |
| **Rubric** | A list of criteria, checked by a language model[^2507.17746] | Medicine, writing, research |
| **Generative judge** | Explains first, then scores | Difficult comparisons |
| **Several heads** | Separate marks: correct, helpful, polite | Balancing goals |
| **Verifier** | Runs tests, compares the solution. Needs no model | [Code and maths](topic:grpo) |

Where a real check is possible, use it. A test can't be flattered.

### Reward hacking
Known tricks: unnecessary length, flattering the user, confident tone, lists and bold type, switching off tests in place of repairing the program, or copying the solution from a file.

| Countermeasure | Idea |
|---|---|
| **Stay close** | KL penalty towards the starting model |
| **Several judges** | Take the mean or the lowest score |
| **Subtract length** | Compare answers of equal length |
| **Stop early** | Watch *real* quality, not the score |
| **Retrain the judge** | On the pupil's newest tricks |
| **Combine** | Tests for the result, rubric for the style |

### Testing the judge
Give it pairs with a known winner, including nasty ones: long and wrong against short and right. Check whether swapping the order or adding "I'm an expert" changes the verdict. Judges that are language models have [habits of their own](topic:llm-as-judge).

For a comparison there's RewardBench 2, with fresh questions from people. Judges scored about 20 points lower on it than on the first version, so the easier test had flattered them[^2506.01937].
# maths
**Bradley–Terry.** Each answer has a hidden strength $r$. The probability that $a$ beats $b$ is

$$
P(a\succ b)=\frac{e^{r_a}}{e^{r_a}+e^{r_b}}=\sigma(r_a-r_b)
$$

A lead of $1$ means 73%, of $2$ 88%, of $0$ 50%.

**The loss** for a pair with winner $w$ and loser $l$, and its derivative:

$$
\ell=-\log\sigma(r_w-r_l),\qquad\frac{\partial\ell}{\partial r_w}=-\big(1-\sigma(r_w-r_l)\big)
$$

A pair that is already clearly right pulls with almost no force. A wrongly judged one pulls with nearly full force.

**Only differences count.** Add 100 to all scores and nothing changes. So a single score of "7.3" means nothing by itself.

**Too much of a good thing.** Let $d$ be the distance from the starting model. Experiments found[^2210.10760] for choosing the best of $n$:

$$
R_{\text{true}}(d)=d\,(\alpha-\beta d)
$$

The judge's own score keeps rising. True quality peaks at $d^*=\frac{\alpha}{2\beta}$ and falls afterwards. A larger judge, trained on more pairs, has a smaller $\beta$ and therefore a later peak.

**The lowest of several.** With $K$ judges, use $\min_kr_k$ or $\bar r-c\cdot\text{spread}$. Where they disagree, caution is worth more than points.
# wrong
> A higher score means a better answer.

Up to a point. Beyond it, the score mostly measures how well the model has learned to please the judge.
