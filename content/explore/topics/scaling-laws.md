# plain
A baker who knows how a recipe behaves for 10, 20 and 40 loaves can tell you quite accurately what will happen with 1,000.

In 2020 researchers noticed that language models behave in much the same way. Make them larger, give them more text and more computing time, and the error falls along a smooth curve. You can train a few small models, draw the line and read off what a hundred times larger one will achieve, *before* you spend the money.

That turned a gamble into an investment, and it explains why companies build power stations for AI.

The curves also contain a sobering message. Each further step of improvement costs several times more than the one before. And they predict how well a model guesses text. What it will then be able to *do* is far harder to foresee.
# how
```lab
scaling-laws
```

### What was found
| Year | Finding | Consequence |
|---|---|---|
| 2020, **Kaplan** | The error falls as a power law in size, data and compute[^2001.08361] | Build larger models |
| 2022, **[Chinchilla](model:chinchilla)** | Size and data should grow together, about 20 tokens per parameter[^2203.15556] | The models of the time were too big for their data |
| since 2023 | Running a model costs more in the end than training it | Smaller models, trained far longer than "optimal" |
| since 2024 | Thinking time and [reinforcement learning](topic:grpo) have curves of their own. The one for reinforcement learning flattens towards a ceiling that depends on the recipe[^2510.13786] | Compute moves from reading to practice and use |
| 2026 | When fresh text runs short and is read several times, size and data can't be treated separately any more[^2606.06888] | New formulas for repeated data |

### Chinchilla's share
```bars
title: Tokens per parameter
GPT-3 (2020): 1.7
Chinchilla (2022): 20
Llama 3 8B (2024): 1875
```

Llama 3 8B looks wasteful for training. But a small, long-trained model is cheap *each time it is used*, and it's used billions of times.

### How a laboratory uses them
1. Train five or so models from small to medium with the same recipe.
2. Fit the curve and predict the large run.
3. Compare two recipes by their *curves*. Moonshot AI, for example, says that its improvements to [Kimi K3](model:kimi-k3) make it about 2.5 times as efficient as Kimi K2[^2607.24653]. The one that is better when small isn't always better when large.
4. During the real run, check that the loss follows the prediction.

### Do abilities appear suddenly?
Some abilities seemed to be absent in small models and then abruptly present in large ones, called **emergence**[^2206.07682]. A reply showed that much of this comes from the scoring[^2304.15004]. If only a completely correct answer counts, steady progress looks like a jump. The maths below shows how.

### What they don't tell you
- They hold for *one* recipe. New data or architecture means a new curve. "20 tokens per parameter" was measured on dense models and isn't a rule for a [mixture of experts](topic:mixture-of-experts).
- They say nothing about [truthfulness](topic:hallucination), safety or usefulness.
- The line may bend where nobody has measured yet.
# maths
**The Chinchilla form** for $N$ parameters and $D$ tokens:

$$
L(N,D)=E+\frac{A}{N^{\alpha}}+\frac{B}{D^{\beta}}
$$

$E$ is the part nobody can remove, because language isn't fully predictable. The second term shrinks with size, the third with data.

**The best split.** Training costs $C=6ND$. With the rule of thumb $D=20N$:

$$
C=120\,N^2\quad\Rightarrow\quad N=\sqrt{C/120}
$$

For $C=10^{24}$ this gives $N=91$ billion and $D=1.8$ trillion. With ten times the compute, size and data each grow by $\sqrt{10}=3.2$.

**Diminishing returns.** Kaplan found roughly $L\propto C^{-0.05}$, and fitted the whole error without a floor $E$. Ten times the compute multiplies that by $10^{-0.05}=0.89$. So 11% less costs ten times as much, every time.

**A jump that isn't one.** An answer of 10 tokens counts only if all are right. With accuracy $p$ per token, the score is $p^{10}$:

| $p$ | 0.80 | 0.90 | 0.95 | 0.99 |
|---|---|---|---|---|
| $p^{10}$ | 0.11 | 0.35 | 0.60 | 0.90 |

The ability per token grows evenly. The exam result shoots up.
# wrong
> Scaling laws guarantee progress for ever.

They describe diminishing returns. And they assume there is enough suitable data, power and money to move further along the curve.
