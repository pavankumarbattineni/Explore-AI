# plain
Two cooks start with the same stock. One seasons it for fish, the other for vegetables. Pour the two soups together and, surprisingly often, you get one that goes with both.

You can do that with AI models. If two of them come from the same original and were then trained differently, you can average their numbers. No training, no data, a few minutes on an ordinary computer. And the result can often do what both could.

That sounds impossible. Billions of finely tuned numbers, simply averaged? It works only because both began at the same point and neither moved far away. Mix models with *different* origins and all you get is noise.

Hobbyists fill whole leaderboards with such mixtures. Large laboratories use the technique more quietly, to combine specialists and to smooth out training.
# how
### The methods
| Method | Idea |
|---|---|
| **Model soup** | Average several runs of the same task. Steadier than the best single one[^2203.05482] |
| **Task arithmetic** | Difference between trained model and original = a skill. Can be added *and subtracted*[^2212.04089] |
| **SLERP** | Go along an arc and not a straight line, so the length is kept. For two models |
| **TIES** | Drop small changes first, and let the majority decide where signs conflict |
| **DARE** | Delete changes at random and enlarge the rest. Surprisingly often it does no harm |
| **Layer stacking** | Put layers of two models on top of each other |
| **Mixture of experts** | Place complete models side by side as [experts](topic:mixture-of-experts), with a router |
| **Evolutionary merging** | Let an algorithm try thousands of mixing ratios |
| **Averaging over time (EMA)** | Average the states of *one* training run |

[mergekit](tool:mergekit) supports most of them. Cohere describes merging as part of how its model [Command A](model:cohere-command-a) was made[^2504.00698].

Some makers now take a detour: they let one model learn from several specialists by [on-policy distillation](topic:on-policy-distillation). That costs training, but the specialists needn't lie close together.

### What it's good for
- **Combining skills:** one model for a language and one for mathematics.
- **Taking something away:** subtract the direction "toxic answers".
- **Protection from forgetting:** average the retrained model with its original.
- **Adapters:** mix several [LoRA](topic:lora) notes, for example two drawing styles.

### A sensible procedure
```steps
Check the family: Same original, same size, same vocabulary.
Measure: Test every candidate separately on all the tasks.
Mix: Begin with half and half, then vary the share per model.
Compare: Against each parent and, if possible, against training on both data sets.
Read along: Look at real answers, because some mixtures score well and babble.
```

### Limits
It's hard to predict what will work. Leaderboards reward mixtures that contain test answers by way of a parent. And the licences of *all* parents apply to the child.
# maths
**General form.** With original $\theta_0$ and trained models $\theta_i$:

$$
\theta=\theta_0+\sum_i\lambda_i\,\tau_i,\qquad\tau_i=\theta_i-\theta_0
$$

$\tau_i$ is the **task vector**. $\lambda_i>0$ adds a skill, $\lambda_i<0$ removes it.

**Why averaging helps.** In one dimension, near a common valley with bottom $\theta^*$, let $L=(\theta-\theta^*)^2$. Two runs end at $\theta^*+1$ and $\theta^*-0.6$, with losses $1$ and $0.36$. Their average lies at $\theta^*+0.2$ with loss $0.04$. Random errors in different directions cancel out.

**When it goes wrong.** If there is a hill between two valleys, the average lies on the hill. Networks can have their units in any order without changing their function. Two networks trained *separately* therefore nearly always lie in different valleys. A common original keeps them in the same one.

**SLERP** between $a$ and $b$ with angle $\Omega$:

$$
\text{slerp}(a,b;t)=\frac{\sin((1-t)\Omega)}{\sin\Omega}\,a+\frac{\sin(t\Omega)}{\sin\Omega}\,b
$$

At a right angle and $t=0.5$ the plain average shrinks to $1/\sqrt2=71\%$ of the length. SLERP keeps 100%.

**DARE** deletes each change with probability $p$ and divides the rest by $1-p$. The expected value stays the same:

$$
(1-p)\cdot\frac{\tau}{1-p}+p\cdot0=\tau
$$
# wrong
> That can't possibly work.

It works because relatives lie in the same valley. With models that don't share an origin your doubt is justified: the mixture produces nonsense.
